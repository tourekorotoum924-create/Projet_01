import {
  type ReactNode,
  useCallback,
  useEffect,
  useLayoutEffect,
  useReducer,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  COULEURS,
  DELAI_LIGNE_DROITE,
  EPAISSEURS,
  HAUTEUR_INITIALE,
  HAUTEUR_MAX,
  HISTORIQUE_MAX,
  LARGEUR,
  MAX_POINTS_TRAIT,
  PAS_EXTENSION,
  RAYON_GOMME,
  ZOOM_MAX,
  cleStockage,
  normaliser,
  tailleTexte,
  type DonneesBrouillon,
  type ElementBrouillon,
  type Fond,
  type Formule,
  type ModeGomme,
  type Outil,
  type PositionBarre,
  type Trait,
} from "./types";
import {
  boite,
  brouillonEnPng,
  intersecte,
  couperLignes,
  dessinerElement,
  dessinerElements,
  dessinerPage,
  dessinerSegment,
  preparerTrait,
  presqueDroit,
  simplifier,
  toucheElement,
  type Boite,
} from "./dessin";
import { useRetourFerme } from "./hooks";
import { htmlFormule, mesurerFormule } from "./formule";
import { ClavierMaths, latexVersEcriture } from "../clavier-maths";
import "./Brouillon.css";

export type BrouillonProps = {
  /** Identifiant de la question : un brouillon distinct par question. */
  questionId: string;
  /** Texte de l'énoncé (LaTeX entre $…$ accepté) : copiable dans le brouillon. */
  enonce?: string;
  /** Énoncé mis en forme, affiché en haut du plein écran (sinon : le texte brut). */
  enonceAffiche?: ReactNode;
  /** Brouillon venant du serveur (à mémoriser avec useMemo côté parent). */
  initial?: DonneesBrouillon | null;
  /** Appelé après chaque modification. Si la promesse échoue, un nouvel essai a lieu. */
  onChange?: (donnees: DonneesBrouillon) => void | Promise<void>;
  /** Affiche « Joindre à ma réponse » : reçoit l'image PNG et les données. */
  onJoindre?: (image: Blob, donnees: DonneesBrouillon) => void | Promise<void>;
  /** Affichage seul (enseignant) : on peut zoomer et se déplacer, pas écrire. */
  lectureSeule?: boolean;
  /** Enregistre aussi dans le navigateur (true par défaut). */
  sauvegardeLocale?: boolean;
  /** Hauteur de la zone hors plein écran, en CSS (par défaut : format 4/3, 70vh au plus). */
  hauteurVisible?: string;
  /** Délai sans modification avant d'appeler onChange, en ms (600 par défaut).
   *  La copie locale, elle, est écrite presque tout de suite. */
  delaiServeur?: number;
  /** Permet au parent de forcer l'envoi (par exemple juste avant de remettre un quiz).
   *  Reçoit une fonction d'envoi, renvoie de quoi la désinscrire. */
  enregistrerVidage?: (vider: () => Promise<void>) => () => void;
  className?: string;
};

/* ------------------------------------------------------------------ */
/* Historique (annuler / rétablir)                                     */
/* ------------------------------------------------------------------ */

type Etat = { pile: ElementBrouillon[][]; index: number };
type Action =
  | { type: "ajouter"; element: ElementBrouillon }
  | { type: "remplacer"; elements: ElementBrouillon[] }
  | { type: "effacer" }
  | { type: "annuler" }
  | { type: "retablir" }
  | { type: "charger"; elements: ElementBrouillon[] };

const ETAT_INITIAL: Etat = { pile: [[]], index: 0 };

function reducteur(etat: Etat, action: Action): Etat {
  const courant = etat.pile[etat.index];
  const empiler = (suivant: ElementBrouillon[]): Etat => {
    const pile = [...etat.pile.slice(0, etat.index + 1), suivant].slice(-HISTORIQUE_MAX);
    return { pile, index: pile.length - 1 };
  };
  switch (action.type) {
    case "ajouter":
      return empiler([...courant, action.element]);
    case "remplacer":
      return empiler(action.elements);
    case "effacer":
      return courant.length ? empiler([]) : etat;
    case "annuler":
      return etat.index > 0 ? { ...etat, index: etat.index - 1 } : etat;
    case "retablir":
      return etat.index < etat.pile.length - 1 ? { ...etat, index: etat.index + 1 } : etat;
    case "charger":
      return { pile: [action.elements], index: 0 };
  }
}

/* ------------------------------------------------------------------ */
/* Préférences de l'élève (gardées d'une question à l'autre)           */
/* ------------------------------------------------------------------ */

type Preferences = { barre: PositionBarre; gomme: ModeGomme };
const CLE_PREFERENCES = "sira:brouillon:preferences";

function lirePreferences(): Preferences {
  try {
    const p = JSON.parse(localStorage.getItem(CLE_PREFERENCES) ?? "{}") as Partial<Preferences>;
    return {
      barre: p.barre === "gauche" || p.barre === "droite" ? p.barre : "haut",
      gomme: p.gomme === "fine" ? "fine" : "trait",
    };
  } catch {
    return { barre: "haut", gomme: "trait" };
  }
}

/* ------------------------------------------------------------------ */
/* Petits types internes                                               */
/* ------------------------------------------------------------------ */

type Vue = { z: number; tx: number; ty: number };
type Taille = { l: number; h: number; dpr: number };
type Pointeur = { x: number; y: number; type: string };
type Statut = "pret" | "attente" | "ok" | "erreur";
/** Écriture en cours au clavier mathématique ; `remplace` : formule existante qu'on modifie. */
type Saisie = { x: number; y: number; valeur: string; remplace?: Formule };
type TraitActif = {
  id: number;
  trait: Trait;
  type: string;
  debut: number;
  droit: boolean;
  ancre: [number, number];
  minuteur: number;
};
type GommeActive = { id: number; dernier: [number, number]; pos: [number, number] };
type Geste = { ids: [number, number]; d0: number; m0: [number, number]; vue0: Vue; debut: number; bouge: boolean };
type Glisser = { id: number; depart: [number, number]; vue0: Vue };
type GlisserRail = { id: number; y0: number; ty0: number; facteur: number };

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const pressionDe = (e: PointerEvent) => (e.pointerType === "pen" ? e.pressure || 0.5 : 0.5);

/* ------------------------------------------------------------------ */
/* Composant                                                           */
/* ------------------------------------------------------------------ */

export default function Brouillon({
  questionId,
  enonce,
  enonceAffiche,
  initial,
  onChange,
  onJoindre,
  lectureSeule = false,
  sauvegardeLocale = true,
  hauteurVisible,
  delaiServeur = 600,
  enregistrerVidage,
  className,
}: BrouillonProps) {
  const zoneRef = useRef<HTMLDivElement>(null);
  const fondRef = useRef<HTMLCanvasElement>(null);
  const encreRef = useRef<HTMLCanvasElement>(null);
  const directRef = useRef<HTMLCanvasElement>(null);

  const [etat, dispatch] = useReducer(reducteur, ETAT_INITIAL);
  const elements = etat.pile[etat.index];
  const [hauteur, setHauteur] = useState(HAUTEUR_INITIALE);
  const [fond, setFond] = useState<Fond>("quadrille");
  const [outil, setOutil] = useState<Outil>("stylo");
  const [couleur, setCouleur] = useState(COULEURS[0].valeur);
  const [epaisseur, setEpaisseur] = useState(EPAISSEURS[1].valeur);
  const [prefs, setPrefs] = useState<Preferences>(lirePreferences);
  const [pleinEcran, setPleinEcran] = useState(false);
  const [menu, setMenu] = useState<null | "palette" | "plus">(null);
  const [saisie, setSaisie] = useState<Saisie | null>(null);
  const [statut, setStatut] = useState<Statut>("pret");
  const [message, setMessage] = useState<string | null>(null);
  const [, rafraichir] = useReducer((n: number) => n + 1, 0);

  // Valeurs lues par le dessin (qui se fait hors du rendu React).
  const elementsRef = useRef(elements);
  elementsRef.current = elements;
  const hauteurRef = useRef(hauteur);
  hauteurRef.current = hauteur;
  const fondActuelRef = useRef(fond);
  fondActuelRef.current = fond;

  const vueRef = useRef<Vue>({ z: 1, tx: 0, ty: 0 });
  const tailleRef = useRef<Taille>({ l: 0, h: 0, dpr: 1 });
  const pointeurs = useRef(new Map<number, Pointeur>());
  const ignores = useRef(new Set<number>());
  const traitActif = useRef<TraitActif | null>(null);
  const gommeActive = useRef<GommeActive | null>(null);
  const masques = useRef(new Set<ElementBrouillon>());
  const geste = useRef<Geste | null>(null);
  const glisser = useRef<Glisser | null>(null);
  const glisserRail = useRef<GlisserRail | null>(null);
  const stylusVu = useRef(false);

  const modifie = useRef(false);
  const renvoyer = useRef<ElementBrouillon[] | null>(null);
  const enAttente = useRef<{ id: string; donnees: DonneesBrouillon } | null>(null);
  const questionIdRef = useRef(questionId);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  const minuteurReessai = useRef(0);
  const minuteurMessage = useRef(0);

  const fermerPleinEcran = useRetourFerme(pleinEcran, () => setPleinEcran(false));

  /* ---------- Repères : écran (px CSS de la zone) ↔ page (unités logiques) ---------- */

  const base = () => tailleRef.current.l / LARGEUR;
  const echelle = () => base() * vueRef.current.z;
  const versLogique = (x: number, y: number): [number, number] => {
    const k = echelle() || 1;
    const v = vueRef.current;
    return [(x - v.tx) / k, (y - v.ty) / k];
  };
  const posZone = (e: { clientX: number; clientY: number }): [number, number] => {
    const r = zoneRef.current!.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  const zoneVisible = (): Boite => {
    const [x0, y0] = versLogique(0, 0);
    const [x1, y1] = versLogique(tailleRef.current.l, tailleRef.current.h);
    return { x0, y0, x1, y1 };
  };
  const contraindre = (v: Vue): Vue => {
    const { l, h } = tailleRef.current;
    const z = clamp(v.z, 1, ZOOM_MAX);
    const k = (l / LARGEUR) * z;
    return {
      z,
      tx: clamp(v.tx, Math.min(0, l - LARGEUR * k), 0),
      ty: clamp(v.ty, Math.min(0, h - hauteurRef.current * k), 0),
    };
  };
  const hauteurMinVue = () => {
    const { l, h } = tailleRef.current;
    if (!l) return HAUTEUR_INITIALE;
    const necessaire = Math.ceil(h / (l / LARGEUR) / PAS_EXTENSION) * PAS_EXTENSION;
    return clamp(necessaire, HAUTEUR_INITIALE, HAUTEUR_MAX);
  };

  /* ---------- Peinture des trois calques ---------- */

  const contexte = (c: HTMLCanvasElement | null) => {
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return null;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, c.width, c.height);
    return ctx;
  };
  const versPage = (ctx: CanvasRenderingContext2D) => {
    const { dpr } = tailleRef.current;
    const k = echelle() * dpr;
    const v = vueRef.current;
    ctx.setTransform(k, 0, 0, k, v.tx * dpr, v.ty * dpr);
  };

  const peindreFond = () => {
    const ctx = contexte(fondRef.current);
    if (!ctx || !tailleRef.current.l) return;
    versPage(ctx);
    dessinerPage(ctx, fondActuelRef.current, hauteurRef.current, zoneVisible(), 1 / echelle());
  };

  const peindreEncre = () => {
    const ctx = contexte(encreRef.current);
    if (!ctx || !tailleRef.current.l) return;
    versPage(ctx);
    dessinerElements(ctx, elementsRef.current, zoneVisible(), masques.current);
    const t = traitActif.current;
    if (t && t.trait.outil === "gomme") dessinerElement(ctx, t.trait);
  };

  const peindreDirect = () => {
    const ctx = contexte(directRef.current);
    if (!ctx || !tailleRef.current.l) return;
    const t = traitActif.current;
    if (t && t.trait.outil === "stylo") {
      versPage(ctx);
      dessinerElement(ctx, t.trait);
    }
    const g = gommeActive.current;
    if (g) {
      const { dpr } = tailleRef.current;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.beginPath();
      ctx.arc(g.pos[0], g.pos[1], RAYON_GOMME, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(148, 163, 184, 0.25)";
      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 1.5;
      ctx.fill();
      ctx.stroke();
    }
  };

  const aPeindre = useRef({ fond: false, encre: false, direct: false, ui: false });
  const raf = useRef(0);
  const planifier = (quoi: Partial<typeof aPeindre.current>) => {
    Object.assign(aPeindre.current, quoi);
    if (raf.current) return;
    raf.current = requestAnimationFrame(() => {
      raf.current = 0;
      const a = aPeindre.current;
      aPeindre.current = { fond: false, encre: false, direct: false, ui: false };
      if (a.fond) peindreFond();
      if (a.encre) peindreEncre();
      if (a.direct) peindreDirect();
      if (a.ui) rafraichir();
    });
  };
  const changerVue = (v: Vue) => {
    vueRef.current = contraindre(v);
    planifier({ fond: true, encre: true, direct: true, ui: true });
  };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  /* ---------- Taille de la zone ---------- */

  useLayoutEffect(() => {
    const zone = zoneRef.current;
    if (!zone) return;
    const ajuster = () => {
      const l = zone.clientWidth;
      const h = zone.clientHeight;
      if (!l || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2); // au-delà, aucun gain visible et plus lent
      const ancienne = tailleRef.current;
      for (const c of [fondRef.current, encreRef.current, directRef.current]) {
        if (!c) continue;
        c.width = Math.round(l * dpr);
        c.height = Math.round(h * dpr);
      }
      tailleRef.current = { l, h, dpr };
      const minimum = hauteurMinVue();
      if (minimum > hauteurRef.current) {
        hauteurRef.current = minimum;
        setHauteur(minimum);
      }
      const ratio = ancienne.l ? l / ancienne.l : 1;
      const v = vueRef.current;
      vueRef.current = contraindre({ z: v.z, tx: v.tx * ratio, ty: v.ty * ratio });
      peindreFond();
      peindreEncre();
      peindreDirect();
      rafraichir();
    };
    ajuster();
    const observateur = new ResizeObserver(ajuster);
    observateur.observe(zone);
    return () => observateur.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------- Sauvegarde ---------- */

  /** Copie dans le navigateur. `envoye` : cette version est aussi sur le serveur. */
  const ecrireLocal = useCallback(
    (id: string, donnees: DonneesBrouillon, envoye: boolean) => {
      if (!sauvegardeLocale) return;
      try {
        localStorage.setItem(cleStockage(id), JSON.stringify({ ...donnees, envoye }));
      } catch {
        /* stockage plein ou indisponible */
      }
    },
    [sauvegardeLocale],
  );

  const envoiEnCours = useRef<Promise<void> | null>(null);
  const viderRef = useRef<() => Promise<void>>(async () => {});
  const viderSauvegarde = useCallback(async () => {
    const p = enAttente.current;
    if (!p) {
      await envoiEnCours.current; // rien de neuf, mais un envoi est peut-être en route
      return;
    }
    enAttente.current = null;
    window.clearTimeout(minuteurReessai.current);
    const avecServeur = Boolean(onChangeRef.current);
    ecrireLocal(p.id, p.donnees, !avecServeur);
    const envoi = (async () => {
      try {
        await onChangeRef.current?.(p.donnees);
        if (!enAttente.current) {
          if (avecServeur) ecrireLocal(p.id, p.donnees, true);
          if (p.id === questionIdRef.current) setStatut("ok");
        }
      } catch {
        if (p.id === questionIdRef.current) setStatut("erreur");
        if (!enAttente.current) enAttente.current = p;
        minuteurReessai.current = window.setTimeout(() => void viderRef.current(), 5000);
      }
    })();
    envoiEnCours.current = envoi;
    await envoi;
  }, [ecrireLocal]);
  viderRef.current = viderSauvegarde;

  // Le parent peut forcer l'envoi (remise d'un quiz) et attendre qu'il soit fini.
  useEffect(() => enregistrerVidage?.(() => viderRef.current()), [enregistrerVidage]);
  useEffect(() => () => window.clearTimeout(minuteurReessai.current), []);

  // Chargement quand la question change (à déclarer AVANT l'effet de sauvegarde).
  useEffect(() => {
    questionIdRef.current = questionId;
    let d = initial ? normaliser(initial) : null;
    let aRenvoyer = false;
    if (sauvegardeLocale) {
      try {
        const brut = localStorage.getItem(cleStockage(questionId));
        if (brut) {
          const objet = JSON.parse(brut) as { envoye?: boolean };
          const local = normaliser(objet);
          // La copie locale gagne si le serveur n'a rien, ou si elle contient des
          // modifications pas encore envoyées (réseau coupé, page fermée trop tôt…).
          if (local && (!d || objet.envoye === false)) {
            aRenvoyer = objet.envoye === false && Boolean(onChangeRef.current);
            d = local;
          }
        }
      } catch {
        /* données illisibles : brouillon vide */
      }
    }
    modifie.current = false;
    renvoyer.current = aRenvoyer ? (d?.elements ?? null) : null;
    traitActif.current = null;
    gommeActive.current = null;
    masques.current.clear();
    dispatch({ type: "charger", elements: d?.elements ?? [] });
    const h = Math.max(d?.hauteur ?? HAUTEUR_INITIALE, hauteurMinVue());
    hauteurRef.current = h;
    setHauteur(h);
    setFond(d?.fond ?? "quadrille");
    setSaisie(null);
    setStatut("pret");
    vueRef.current = { z: 1, tx: 0, ty: 0 };
    return () => void viderSauvegarde(); // enregistre la question précédente avant de changer
  }, [questionId, initial, sauvegardeLocale, viderSauvegarde]);

  useEffect(() => {
    // Copie locale pas encore envoyée : on la renvoie dès qu'elle est chargée.
    if (renvoyer.current && renvoyer.current === elements) {
      renvoyer.current = null;
      modifie.current = true;
    }
    if (!modifie.current) return;
    const donnees: DonneesBrouillon = { version: 2, fond, hauteur, elements };
    enAttente.current = { id: questionId, donnees };
    setStatut("attente");
    const local = window.setTimeout(() => ecrireLocal(questionId, donnees, !onChangeRef.current), 400);
    const serveur = window.setTimeout(() => void viderSauvegarde(), delaiServeur);
    return () => {
      window.clearTimeout(local);
      window.clearTimeout(serveur);
    };
  }, [elements, fond, hauteur, questionId, viderSauvegarde, ecrireLocal, delaiServeur]);

  /* ---------- Repeindre quand les données changent ---------- */

  useLayoutEffect(() => {
    peindreEncre();
    peindreDirect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [elements]);

  useLayoutEffect(() => {
    vueRef.current = contraindre(vueRef.current);
    peindreFond();
    peindreEncre();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hauteur, fond]);

  /* ---------- Molette et pavé tactile ---------- */

  useEffect(() => {
    const zone = zoneRef.current;
    if (!zone) return;
    const surMolette = (e: WheelEvent) => {
      const unite = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? zone.clientHeight : 1;
      const v = vueRef.current;
      let suivante: Vue;
      if (e.ctrlKey || e.metaKey) {
        const [mx, my] = posZone(e);
        const k0 = base() * v.z;
        const lx = (mx - v.tx) / k0;
        const ly = (my - v.ty) / k0;
        const z = clamp(v.z * Math.exp(-e.deltaY * unite * 0.002), 1, ZOOM_MAX);
        const k = base() * z;
        suivante = { z, tx: mx - lx * k, ty: my - ly * k };
      } else {
        const dx = (e.shiftKey ? e.deltaY : e.deltaX) * unite;
        const dy = e.shiftKey ? 0 : e.deltaY * unite;
        suivante = { ...v, tx: v.tx - dx, ty: v.ty - dy };
      }
      const c = contraindre(suivante);
      // Si le brouillon est déjà en butée, on laisse la page défiler normalement.
      if (c.z !== v.z || Math.abs(c.tx - v.tx) > 0.1 || Math.abs(c.ty - v.ty) > 0.1) {
        e.preventDefault();
        vueRef.current = c;
        planifier({ fond: true, encre: true, direct: true, ui: true });
      }
    };
    zone.addEventListener("wheel", surMolette, { passive: false });
    return () => zone.removeEventListener("wheel", surMolette);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------- Actions ---------- */

  const afficherMessage = (texte: string) => {
    setMessage(texte);
    window.clearTimeout(minuteurMessage.current);
    minuteurMessage.current = window.setTimeout(() => setMessage(null), 1800);
  };
  useEffect(() => () => window.clearTimeout(minuteurMessage.current), []);

  const agir = (action: Action) => {
    modifie.current = true;
    dispatch(action);
  };

  const fixerHauteur = (h: number) => {
    const nouvelle = clamp(h, HAUTEUR_INITIALE, HAUTEUR_MAX);
    if (nouvelle === hauteurRef.current) return;
    hauteurRef.current = nouvelle;
    modifie.current = true;
    setHauteur(nouvelle);
  };

  /** Ajoute de la place automatiquement quand on écrit près du bas de la page. */
  const etendreSiBesoin = (b: Boite) => {
    let h = hauteurRef.current;
    while (b.y1 > h - PAS_EXTENSION / 3 && h < HAUTEUR_MAX) h += PAS_EXTENSION;
    fixerHauteur(h);
  };

  const ajouterElement = (el: ElementBrouillon) => {
    agir({ type: "ajouter", element: el });
    etendreSiBesoin(boite(el));
  };

  const ajouterPlace = () => {
    setMenu(null);
    if (hauteurRef.current >= HAUTEUR_MAX) {
      afficherMessage("La page est déjà à sa taille maximale");
      return;
    }
    fixerHauteur(hauteurRef.current + PAS_EXTENSION);
    const v = vueRef.current;
    changerVue({ ...v, ty: v.ty - PAS_EXTENSION * echelle() * 0.8 });
  };

  const annuler = (avecMessage = false) => {
    if (etat.index === 0) return;
    agir({ type: "annuler" });
    if (avecMessage) afficherMessage("↶ Annulé");
  };

  const donneesActuelles = (): DonneesBrouillon => ({ version: 2, fond, hauteur, elements });

  /** Taille du texte tapé : lisible sur l'écran où l'élève écrit (16, 20 ou 26 px selon l'épaisseur),
   *  convertie en unités de la page. Sur téléphone, le texte est donc plus grand sur la page. */
  const tailleEcrite = (ep = epaisseur) => {
    const pixels = ep <= 2 ? 16 : ep <= 4 ? 20 : 26;
    return clamp(Math.round(pixels / (echelle() || 1)), 12, 96);
  };

  const validerSaisie = () => {
    if (!saisie) return;
    const source = saisie.valeur.trim();
    const ancienne = saisie.remplace;
    setSaisie(null);
    if (!source) {
      // Formule vidée : on la retire
      if (ancienne) agir({ type: "remplacer", elements: elements.filter((el) => el !== ancienne) });
      return;
    }
    if (ancienne && ancienne.source === source) return;
    const taille = ancienne?.taille ?? tailleEcrite();
    const formule: Formule = {
      type: "formule",
      x: saisie.x,
      y: saisie.y,
      source,
      couleur: ancienne?.couleur ?? couleur,
      taille,
      ...mesurerFormule(source, taille),
    };
    if (ancienne) {
      agir({ type: "remplacer", elements: elements.map((el) => (el === ancienne ? formule : el)) });
      etendreSiBesoin(boite(formule));
    } else {
      ajouterElement(formule);
    }
  };

  /** Formule sous le doigt (la plus récente d'abord), pour la modifier. */
  const formuleEn = (x: number, y: number): Formule | undefined => {
    const marge = 6 / echelle();
    for (let i = elements.length - 1; i >= 0; i--) {
      const el = elements[i];
      if (el.type !== "formule") continue;
      const b = boite(el);
      if (x >= b.x0 - marge && x <= b.x1 + marge && y >= b.y0 - marge && y <= b.y1 + marge) return el;
    }
    return undefined;
  };

  const copierEnonce = () => {
    setMenu(null);
    if (!enonce?.trim()) return;
    // L'énoncé (souvent écrit en LaTeX) devient des lignes de formules : fractions et racines bien affichées
    const taille = tailleEcrite(2);
    const [, yHaut] = versLogique(0, 0);
    let y = Math.max(10, yHaut + 10);
    const lignes = couperLignes(latexVersEcriture(enonce), taille * 0.9, LARGEUR - 60)
      .split("\n")
      .filter((ligne) => ligne.trim());
    const nouvelles: Formule[] = lignes.map((source) => {
      const formule: Formule = { type: "formule", x: 20, y, source, couleur: "#475569", taille, ...mesurerFormule(source, taille) };
      y += formule.hauteur + taille * 0.3;
      return formule;
    });
    if (!nouvelles.length) return;
    agir({ type: "remplacer", elements: [...elements, ...nouvelles] }); // un seul « annuler » pour tout l'énoncé
    etendreSiBesoin(boite(nouvelles[nouvelles.length - 1]));
    afficherMessage("Énoncé copié dans le brouillon");
  };

  const joindre = async () => {
    setMenu(null);
    if (!onJoindre) return;
    const d = donneesActuelles();
    try {
      const image = await brouillonEnPng(d);
      await onJoindre(image, d);
      afficherMessage("📎 Brouillon joint à la réponse");
    } catch {
      afficherMessage("⚠️ Impossible de joindre le brouillon");
    }
  };

  const telecharger = async () => {
    setMenu(null);
    try {
      const image = await brouillonEnPng(donneesActuelles());
      const url = URL.createObjectURL(image);
      const lien = document.createElement("a");
      lien.href = url;
      lien.download = `brouillon-${questionId}.png`;
      lien.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 2000);
    } catch {
      afficherMessage("⚠️ Téléchargement impossible");
    }
  };

  const toutEffacer = () => {
    setMenu(null);
    if (elements.length && window.confirm("Effacer tout le brouillon ? (Tu pourras encore annuler.)")) {
      agir({ type: "effacer" });
    }
  };

  const changerPrefs = (modif: Partial<Preferences>) =>
    setPrefs((p) => {
      const suivantes = { ...p, ...modif };
      try {
        localStorage.setItem(CLE_PREFERENCES, JSON.stringify(suivantes));
      } catch {
        /* pas grave */
      }
      return suivantes;
    });

  const reinitialiserZoom = () => {
    const v = vueRef.current;
    const yHaut = -v.ty / echelle();
    changerVue({ z: 1, tx: 0, ty: -yHaut * base() });
  };

  /* ---------- Trait en cours ---------- */

  const tracerNouveaux = (t: TraitActif, depuis: number) => {
    const c = t.trait.outil === "gomme" ? encreRef.current : directRef.current;
    const ctx = c?.getContext("2d");
    if (!ctx) return;
    ctx.save();
    versPage(ctx);
    preparerTrait(ctx, t.trait);
    for (let i = Math.max(1, depuis); i < t.trait.points.length; i++) dessinerSegment(ctx, t.trait, i);
    ctx.restore();
  };

  const terminerTrait = (t: TraitActif, garder = true) => {
    window.clearTimeout(t.minuteur);
    traitActif.current = null;
    if (!garder) {
      if (t.trait.outil === "gomme") peindreEncre();
      peindreDirect();
      return;
    }
    const points = t.droit ? t.trait.points : simplifier(t.trait.points);
    ajouterElement({ ...t.trait, points });
  };

  /** Garder le doigt immobile en fin de trait le transforme en ligne droite. */
  const armerLigneDroite = (t: TraitActif) => {
    if (t.trait.outil !== "stylo" || t.droit) return;
    window.clearTimeout(t.minuteur);
    t.minuteur = window.setTimeout(() => {
      if (traitActif.current !== t || t.droit) return;
      const p = t.trait.points;
      const premier = p[0];
      const dernier = p[p.length - 1];
      const longueurEcran = Math.hypot(dernier[0] - premier[0], dernier[1] - premier[1]) * echelle();
      if (p.length < 4 || longueurEcran < 30 || !presqueDroit(p)) return;
      t.droit = true;
      t.trait.points = [
        [premier[0], premier[1], 0.5],
        [dernier[0], dernier[1], 0.5],
      ];
      navigator.vibrate?.(8);
      peindreDirect();
    }, DELAI_LIGNE_DROITE);
  };

  /* ---------- Gomme « trait entier » ---------- */

  const gommerEntre = (a: [number, number], b: [number, number]) => {
    const rayon = RAYON_GOMME / echelle();
    const etapes = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / rayon));
    let touche = false;
    for (const el of elementsRef.current) {
      if (masques.current.has(el)) continue;
      for (let s = 0; s <= etapes; s++) {
        const x = a[0] + ((b[0] - a[0]) * s) / etapes;
        const y = a[1] + ((b[1] - a[1]) * s) / etapes;
        if (toucheElement(el, x, y, rayon)) {
          masques.current.add(el);
          touche = true;
          break;
        }
      }
    }
    if (touche) planifier({ encre: true, ui: true }); // ui : les formules effacées disparaissent aussi
  };

  const annulerGomme = () => {
    gommeActive.current = null;
    masques.current.clear();
    peindreEncre();
    peindreDirect();
  };

  /* ---------- Pointeur : souris, doigt, stylet ---------- */

  const demarrerGlisser = (id: number, pos: [number, number]) => {
    glisser.current = { id, depart: pos, vue0: { ...vueRef.current } };
  };

  const surAppui = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const type = e.pointerType;
    const pos = posZone(e);
    if (type === "pen") stylusVu.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    pointeurs.current.set(e.pointerId, { x: pos[0], y: pos[1], type });
    if (menu) setMenu(null);
    if (!saisie) zoneRef.current?.focus({ preventScroll: true }); // pour Ctrl+Z

    if (type === "touch") {
      const doigts = [...pointeurs.current.entries()].filter(([, p]) => p.type === "touch");
      if (doigts.length === 2 && !geste.current) {
        // Deuxième doigt : on abandonne le trait commencé et on passe en zoom / déplacement.
        const t = traitActif.current;
        if (t && t.type === "touch") terminerTrait(t, false);
        if (gommeActive.current) annulerGomme();
        glisser.current = null;
        const [[ia, a], [ib, b]] = doigts;
        geste.current = {
          ids: [ia, ib],
          d0: Math.hypot(a.x - b.x, a.y - b.y) || 1,
          m0: [(a.x + b.x) / 2, (a.y + b.y) / 2],
          vue0: { ...vueRef.current },
          debut: performance.now(),
          bouge: false,
        };
        return;
      }
      if (doigts.length > 2 || geste.current) {
        ignores.current.add(e.pointerId);
        return;
      }
      // Avec un stylet (ou en lecture seule), un doigt sert à se déplacer.
      if (stylusVu.current || lectureSeule) {
        demarrerGlisser(e.pointerId, pos);
        return;
      }
    }

    if (type === "mouse" && (e.button === 1 || (lectureSeule && e.button === 0))) {
      e.preventDefault();
      demarrerGlisser(e.pointerId, pos);
      return;
    }
    if (lectureSeule || (type === "mouse" && e.button !== 0)) return;
    if (traitActif.current || gommeActive.current) {
      ignores.current.add(e.pointerId);
      return;
    }
    e.preventDefault();

    if (saisie) {
      validerSaisie(); // toucher ailleurs valide le texte en cours
      return;
    }
    const [x, y] = versLogique(pos[0], pos[1]);
    if (y < 0 || y > hauteurRef.current) return;

    if (outil === "texte") {
      const existante = formuleEn(x, y);
      setSaisie(
        existante
          ? { x: existante.x, y: existante.y, valeur: existante.source, remplace: existante }
          : { x, y, valeur: "" },
      );
      return;
    }
    if (outil === "gomme" && prefs.gomme === "trait") {
      masques.current.clear();
      gommeActive.current = { id: e.pointerId, dernier: [x, y], pos };
      gommerEntre([x, y], [x, y]);
      peindreDirect();
      return;
    }
    const t: TraitActif = {
      id: e.pointerId,
      type,
      debut: performance.now(),
      droit: false,
      ancre: pos,
      minuteur: 0,
      trait: {
        type: "trait",
        outil: outil === "gomme" ? "gomme" : "stylo",
        couleur,
        epaisseur,
        points: [[x, y, pressionDe(e.nativeEvent)]],
      },
    };
    traitActif.current = t;
    armerLigneDroite(t);
  };

  const majGeste = (g: Geste) => {
    const a = pointeurs.current.get(g.ids[0]);
    const b = pointeurs.current.get(g.ids[1]);
    if (!a || !b) return;
    const d = Math.hypot(a.x - b.x, a.y - b.y);
    const m: [number, number] = [(a.x + b.x) / 2, (a.y + b.y) / 2];
    if (Math.abs(d - g.d0) > 10 || Math.hypot(m[0] - g.m0[0], m[1] - g.m0[1]) > 10) g.bouge = true;
    const k0 = base() * g.vue0.z;
    const lx = (g.m0[0] - g.vue0.tx) / k0;
    const ly = (g.m0[1] - g.vue0.ty) / k0;
    const z = clamp((g.vue0.z * d) / g.d0, 1, ZOOM_MAX);
    const k = base() * z;
    changerVue({ z, tx: m[0] - lx * k, ty: m[1] - ly * k });
  };

  const surDeplacement = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const p = pointeurs.current.get(e.pointerId);
    if (!p) return;
    const pos = posZone(e);
    p.x = pos[0];
    p.y = pos[1];

    const g = geste.current;
    if (g && g.ids.includes(e.pointerId)) {
      majGeste(g);
      return;
    }
    const gl = glisser.current;
    if (gl && gl.id === e.pointerId) {
      changerVue({
        ...gl.vue0,
        tx: gl.vue0.tx + pos[0] - gl.depart[0],
        ty: gl.vue0.ty + pos[1] - gl.depart[1],
      });
      return;
    }
    const gm = gommeActive.current;
    if (gm && gm.id === e.pointerId) {
      const xy = versLogique(pos[0], pos[1]);
      gommerEntre(gm.dernier, xy);
      gm.dernier = xy;
      gm.pos = pos;
      planifier({ direct: true });
      return;
    }

    const t = traitActif.current;
    if (!t || t.id !== e.pointerId) return;
    if (t.droit) {
      const [x, y] = versLogique(pos[0], pos[1]);
      t.trait.points[1] = [x, y, 0.5];
      planifier({ direct: true });
      return;
    }
    const groupes = e.nativeEvent.getCoalescedEvents?.() ?? [];
    const evenements = groupes.length ? groupes : [e.nativeEvent];
    const avant = t.trait.points.length;
    for (const ev of evenements) {
      const [cx, cy] = posZone(ev);
      const [x, y] = versLogique(cx, cy);
      const pts = t.trait.points;
      const dernier = pts[pts.length - 1];
      if (Math.hypot(x - dernier[0], y - dernier[1]) * echelle() < 0.75) continue;
      pts.push([x, y, pressionDe(ev)]);
    }
    if (t.trait.points.length > avant) tracerNouveaux(t, avant);
    if (Math.hypot(pos[0] - t.ancre[0], pos[1] - t.ancre[1]) > 5) {
      t.ancre = pos;
      armerLigneDroite(t);
    }
    // Trait très long : on le découpe pour garder le dessin fluide.
    if (t.trait.points.length >= MAX_POINTS_TRAIT) {
      const dernier = t.trait.points[t.trait.points.length - 1];
      const suite: TraitActif = { ...t, minuteur: 0, trait: { ...t.trait, points: [dernier] } };
      terminerTrait(t);
      traitActif.current = suite;
    }
  };

  const surRelachement = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const id = e.pointerId;
    pointeurs.current.delete(id);
    if (ignores.current.delete(id)) return;

    const g = geste.current;
    if (g && g.ids.includes(id)) {
      geste.current = null;
      const autre = g.ids[0] === id ? g.ids[1] : g.ids[0];
      if (pointeurs.current.has(autre)) ignores.current.add(autre);
      // Tapotement rapide à deux doigts = annuler.
      if (!g.bouge && performance.now() - g.debut < 300 && !lectureSeule) annuler(true);
      return;
    }
    if (glisser.current?.id === id) {
      glisser.current = null;
      return;
    }
    const gm = gommeActive.current;
    if (gm && gm.id === id) {
      gommeActive.current = null;
      if (masques.current.size) {
        const restants = elementsRef.current.filter((el) => !masques.current.has(el));
        masques.current.clear();
        agir({ type: "remplacer", elements: restants });
      }
      peindreDirect();
      return;
    }
    const t = traitActif.current;
    if (t && t.id === id) terminerTrait(t, !(e.type === "pointercancel" && performance.now() - t.debut < 150));
  };

  /* ---------- Rail de défilement ---------- */

  const appuiRail = (e: ReactPointerEvent<HTMLDivElement>, facteur: number) => {
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    glisserRail.current = { id: e.pointerId, y0: e.clientY, ty0: vueRef.current.ty, facteur };
  };
  const deplacementRail = (e: ReactPointerEvent<HTMLDivElement>) => {
    const r = glisserRail.current;
    if (!r || r.id !== e.pointerId) return;
    changerVue({ ...vueRef.current, ty: r.ty0 - (e.clientY - r.y0) * r.facteur });
  };
  const finRail = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (glisserRail.current?.id === e.pointerId) glisserRail.current = null;
  };

  /* ---------- Clavier ---------- */

  const surClavier = (e: ReactKeyboardEvent<HTMLElement>) => {
    const balise = (e.target as HTMLElement).tagName;
    if (balise === "TEXTAREA" || balise === "INPUT") return;
    if (e.key === "Escape") {
      if (menu) setMenu(null);
      else if (pleinEcran) fermerPleinEcran();
      return;
    }
    if (lectureSeule || !(e.ctrlKey || e.metaKey)) return;
    const touche = e.key.toLowerCase();
    if (touche === "z" && !e.shiftKey) {
      e.preventDefault();
      annuler();
    } else if (touche === "y" || (touche === "z" && e.shiftKey)) {
      e.preventDefault();
      agir({ type: "retablir" });
    }
  };

  /* ---------- Affichage ---------- */

  const { l: lZone, h: hZone } = tailleRef.current;
  const vue = vueRef.current;
  const kAff = (lZone / LARGEUR) * vue.z;
  const hPage = hauteur * kAff;
  const railVisible = lZone > 0 && hPage > hZone + 1;
  const hPouce = railVisible ? Math.max(40, (hZone / hPage) * hZone) : 0;
  const course = Math.max(1, hZone - hPouce);
  const topPouce = railVisible ? (-vue.ty / Math.max(1, hPage - hZone)) * course : 0;

  const visibleMaintenant = lZone > 0 ? zoneVisible() : null;
  const formulesVisibles = elements.filter(
    (el): el is Formule =>
      el.type === "formule" &&
      el !== saisie?.remplace &&
      !masques.current.has(el) &&
      (visibleMaintenant === null || intersecte(boite(el), visibleMaintenant)),
  );

  const peutAnnuler = etat.index > 0;
  const peutRetablir = etat.index < etat.pile.length - 1;
  const texteStatut = {
    pret: "",
    attente: "Enregistrement…",
    ok: onChange ? "Enregistré ✓" : "Enregistré sur cet appareil ✓",
    erreur: "⚠️ Non enregistré · nouvel essai…",
  }[statut];

  const styleZone: CSSProperties | undefined =
    hauteurVisible && !pleinEcran ? { height: hauteurVisible, aspectRatio: "auto", maxHeight: "none" } : undefined;

  const outils: [Outil, string, string][] = [
    ["stylo", "✏️", "Stylo"],
    ["gomme", "🧽", "Gomme"],
    ["texte", "T", "Texte et maths (fractions, racines, π…)"],
  ];

  const barre = !lectureSeule && (
    <div
      className={`brouillon__barre brouillon__barre--${prefs.barre === "haut" ? "horizontale" : "verticale"}`}
      role="toolbar"
      aria-label="Outils du brouillon"
    >
      {outils.map(([valeur, icone, nom]) => (
        <button
          key={valeur}
          type="button"
          className="brouillon__bouton"
          aria-pressed={outil === valeur}
          aria-label={nom}
          title={nom}
          onClick={() => {
            if (saisie) validerSaisie();
            setOutil(valeur);
            setMenu(null);
          }}
        >
          <span aria-hidden="true" className={valeur === "texte" ? "brouillon__icone-texte" : undefined}>
            {icone}
            {valeur === "texte" && <sup className="brouillon__icone-demi">½</sup>}
          </span>
        </button>
      ))}

      <button
        type="button"
        className="brouillon__bouton"
        aria-expanded={menu === "palette"}
        aria-label={outil === "gomme" ? "Type de gomme" : "Couleur et épaisseur"}
        title={outil === "gomme" ? "Type de gomme" : "Couleur et épaisseur"}
        onClick={() => setMenu(menu === "palette" ? null : "palette")}
      >
        {outil === "gomme" ? (
          <span aria-hidden="true" className="brouillon__mini">
            {prefs.gomme === "trait" ? "trait" : "fine"}
          </span>
        ) : (
          <span
            aria-hidden="true"
            className="brouillon__pastille"
            style={{ background: couleur, width: 10 + epaisseur * 1.5, height: 10 + epaisseur * 1.5 }}
          />
        )}
      </button>

      <span className="brouillon__separateur" aria-hidden="true" />

      <button
        type="button"
        className="brouillon__bouton"
        disabled={!peutAnnuler}
        aria-label="Annuler"
        title="Annuler (Ctrl+Z ou tapoter à deux doigts)"
        onClick={() => annuler()}
      >
        ↶
      </button>
      <button
        type="button"
        className="brouillon__bouton brouillon__secondaire"
        disabled={!peutRetablir}
        aria-label="Rétablir"
        title="Rétablir (Ctrl+Y)"
        onClick={() => agir({ type: "retablir" })}
      >
        ↷
      </button>
      <button
        type="button"
        className="brouillon__bouton"
        aria-pressed={pleinEcran}
        aria-label={pleinEcran ? "Quitter le plein écran" : "Plein écran"}
        title={pleinEcran ? "Quitter le plein écran" : "Plein écran"}
        onClick={() => (pleinEcran ? fermerPleinEcran() : setPleinEcran(true))}
      >
        {pleinEcran ? "✕" : "⛶"}
      </button>
      <button
        type="button"
        className="brouillon__bouton"
        aria-expanded={menu === "plus"}
        aria-label="Plus d'options"
        title="Plus d'options"
        onClick={() => setMenu(menu === "plus" ? null : "plus")}
      >
        ⋯
      </button>
    </div>
  );

  const panneau = menu && !lectureSeule && (
    <>
      <div className="brouillon__voile" onPointerDown={() => setMenu(null)} />
      <div className={`brouillon__panneau brouillon__panneau--${prefs.barre}`} role="dialog" aria-label="Options">
        {menu === "palette" && outil === "gomme" && (
          <div className="brouillon__section">
            <p className="brouillon__titre">Gomme</p>
            {(
              [
                ["trait", "Trait entier", "Touche un trait pour l'effacer en entier"],
                ["fine", "Gomme fine", "Efface seulement la partie touchée"],
              ] as const
            ).map(([valeur, nom, aide]) => (
              <button
                key={valeur}
                type="button"
                className="brouillon__option"
                aria-pressed={prefs.gomme === valeur}
                onClick={() => {
                  changerPrefs({ gomme: valeur });
                  setMenu(null);
                }}
              >
                <strong>{nom}</strong>
                <span>{aide}</span>
              </button>
            ))}
          </div>
        )}

        {menu === "palette" && outil !== "gomme" && (
          <div className="brouillon__section">
            <p className="brouillon__titre">Couleur</p>
            <div className="brouillon__ligne">
              {COULEURS.map((c) => (
                <button
                  key={c.valeur}
                  type="button"
                  className="brouillon__couleur"
                  style={{ background: c.valeur }}
                  aria-pressed={couleur === c.valeur}
                  aria-label={c.nom}
                  title={c.nom}
                  onClick={() => setCouleur(c.valeur)}
                />
              ))}
            </div>
            <p className="brouillon__titre">{outil === "texte" ? "Taille du texte" : "Épaisseur"}</p>
            <div className="brouillon__ligne">
              {EPAISSEURS.map((ep) => (
                <button
                  key={ep.valeur}
                  type="button"
                  className="brouillon__bouton"
                  aria-pressed={epaisseur === ep.valeur}
                  aria-label={ep.nom}
                  title={ep.nom}
                  onClick={() => {
                    setEpaisseur(ep.valeur);
                    setMenu(null);
                  }}
                >
                  {outil === "texte" ? (
                    <span style={{ fontSize: tailleTexte(ep.valeur) * 0.7 }}>A</span>
                  ) : (
                    <span className="brouillon__pastille" style={{ background: couleur, width: ep.valeur + 4, height: ep.valeur + 4 }} />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {menu === "plus" && (
          <div className="brouillon__section">
            <button
              type="button"
              className="brouillon__entree brouillon__etroit"
              disabled={!peutRetablir}
              onClick={() => agir({ type: "retablir" })}
            >
              ↷ Rétablir
            </button>

            <p className="brouillon__titre">Fond</p>
            <div className="brouillon__ligne">
              {(
                [
                  ["quadrille", "Quadrillé"],
                  ["ligne", "Ligné"],
                  ["blanc", "Blanc"],
                ] as const
              ).map(([valeur, nom]) => (
                <button
                  key={valeur}
                  type="button"
                  className="brouillon__puce"
                  aria-pressed={fond === valeur}
                  onClick={() => {
                    modifie.current = true;
                    setFond(valeur);
                  }}
                >
                  {nom}
                </button>
              ))}
            </div>

            <button type="button" className="brouillon__entree" onClick={ajouterPlace}>
              ➕ Ajouter de la place
            </button>
            {enonce?.trim() && (
              <button type="button" className="brouillon__entree" onClick={copierEnonce}>
                📋 Copier l'énoncé dans le brouillon
              </button>
            )}
            {onJoindre && (
              <button type="button" className="brouillon__entree" onClick={() => void joindre()}>
                📎 Joindre à ma réponse
              </button>
            )}
            <button type="button" className="brouillon__entree" onClick={() => void telecharger()}>
              ⬇ Télécharger l'image
            </button>

            <p className="brouillon__titre">Barre d'outils</p>
            <div className="brouillon__ligne">
              {(
                [
                  ["haut", "En haut"],
                  ["gauche", "À gauche"],
                  ["droite", "À droite"],
                ] as const
              ).map(([valeur, nom]) => (
                <button
                  key={valeur}
                  type="button"
                  className="brouillon__puce"
                  aria-pressed={prefs.barre === valeur}
                  onClick={() => changerPrefs({ barre: valeur })}
                >
                  {nom}
                </button>
              ))}
            </div>
            <p className="brouillon__aide">Tu écris de la main gauche ? Mets la barre à droite.</p>

            <button type="button" className="brouillon__entree brouillon__danger" disabled={!elements.length} onClick={toutEffacer}>
              🗑 Tout effacer
            </button>

            <p className="brouillon__titre">Astuces</p>
            <ul className="brouillon__astuces">
              <li>
                T½ : touche la page pour écrire avec le clavier maths (fractions a/b, racines √, π, e, puissances).
                La touche ▸ fait sortir d'une fraction ou d'une racine. Touche une formule pour la modifier.
              </li>
              <li>Deux doigts : zoomer et se déplacer.</li>
              <li>Tapoter avec deux doigts : annuler.</li>
              <li>Garder le doigt immobile à la fin d'un trait : ligne droite.</li>
              <li>Ordinateur : molette pour défiler, Ctrl + molette pour zoomer.</li>
            </ul>
          </div>
        )}
      </div>
    </>
  );

  const classes = [
    "brouillon",
    `brouillon--barre-${lectureSeule ? "haut" : prefs.barre}`,
    pleinEcran ? "brouillon--plein-ecran" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={classes} aria-label="Brouillon" onKeyDown={surClavier}>
      {pleinEcran && enonce?.trim() && (
        <details className="brouillon__enonce" open>
          <summary>Énoncé</summary>
          <div className="brouillon__enonce-texte">{enonceAffiche ?? enonce}</div>
        </details>
      )}

      <div className="brouillon__corps">
        {barre}
        {panneau}

        <div className="brouillon__cadre">
          <div
            ref={zoneRef}
            className={`brouillon__zone brouillon__zone--${lectureSeule ? "lecture" : outil}`}
            style={styleZone}
            tabIndex={-1}
          >
            <canvas ref={fondRef} className="brouillon__calque" aria-hidden="true" />
            <canvas ref={encreRef} className="brouillon__calque" aria-hidden="true" />
            <div className="brouillon__formules" aria-hidden="true">
              {formulesVisibles.map((f, i) => (
                <div
                  key={i}
                  className="brouillon__formule"
                  style={{ left: f.x * kAff + vue.tx, top: f.y * kAff + vue.ty, fontSize: f.taille * kAff, color: f.couleur }}
                  // HTML produit par KaTeX à partir de l'écriture de l'élève (aucune commande LaTeX tapée n'est reprise)
                  dangerouslySetInnerHTML={{ __html: htmlFormule(f.source) }}
                />
              ))}
            </div>
            <canvas
              ref={directRef}
              className="brouillon__calque brouillon__calque--actif"
              onPointerDown={surAppui}
              onPointerMove={surDeplacement}
              onPointerUp={surRelachement}
              onPointerCancel={surRelachement}
              onContextMenu={(e) => e.preventDefault()}
            />

            {saisie && (
              <div
                className="brouillon__formule brouillon__formule--saisie"
                style={{
                  left: saisie.x * kAff + vue.tx,
                  top: saisie.y * kAff + vue.ty,
                  fontSize: (saisie.remplace?.taille ?? tailleEcrite()) * kAff,
                  color: saisie.remplace?.couleur ?? couleur,
                }}
                aria-hidden="true"
                dangerouslySetInnerHTML={{ __html: saisie.valeur.trim() ? htmlFormule(saisie.valeur) : "▍" }}
              />
            )}

            {railVisible && (
              <div className="brouillon__rail" aria-hidden="true">
                <div
                  className="brouillon__pouce"
                  style={{ top: topPouce, height: hPouce }}
                  onPointerDown={(e) => appuiRail(e, (hPage - hZone) / course)}
                  onPointerMove={deplacementRail}
                  onPointerUp={finRail}
                  onPointerCancel={finRail}
                />
              </div>
            )}

            {vue.z > 1.01 && (
              <button type="button" className="brouillon__zoom" onClick={reinitialiserZoom} title="Revenir à 100 %">
                {Math.round(vue.z * 100)} % ✕
              </button>
            )}

            {!lectureSeule && texteStatut && (
              <span className={`brouillon__statut brouillon__statut--${statut}`} aria-live="polite">
                {texteStatut}
              </span>
            )}
            {message && (
              <span className="brouillon__message" role="status">
                {message}
              </span>
            )}
          </div>

          {saisie && (
            <ClavierMaths
              valeur={saisie.valeur}
              onChange={(valeur) => setSaisie({ ...saisie, valeur })}
              onValider={validerSaisie}
              onAnnuler={() => setSaisie(null)}
              libelleValider={saisie.remplace ? "Modifier" : "Placer"}
            />
          )}
        </div>
      </div>
    </section>
  );
}
