import {
  HAUTEUR_INITIALE,
  LARGEUR,
  PAS_EXTENSION,
  pasFond,
  type DonneesBrouillon,
  type ElementBrouillon,
  type Fond,
  type Formule,
  type Point,
  type Texte,
  type Trait,
} from "./types";

export type Boite = { x0: number; y0: number; x1: number; y1: number };

export const police = (taille: number) =>
  `${taille}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;

/* ------------------------------------------------------------------ */
/* Traits                                                              */
/* ------------------------------------------------------------------ */

export function largeurTrait(t: Trait, pression: number) {
  if (t.outil === "gomme") return t.epaisseur * 4;
  return t.epaisseur * (0.6 + 0.8 * pression);
}

export function preparerTrait(ctx: CanvasRenderingContext2D, t: Trait) {
  ctx.globalCompositeOperation = t.outil === "gomme" ? "destination-out" : "source-over";
  ctx.strokeStyle = t.couleur;
  ctx.fillStyle = t.couleur;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
}

function milieu(a: Point, b: Point): [number, number] {
  return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
}

/** Segment lissé qui se termine au point i (i >= 1) : sert au dessin en direct. */
export function dessinerSegment(ctx: CanvasRenderingContext2D, t: Trait, i: number) {
  const p = t.points;
  const depart: [number, number] = i === 1 ? [p[0][0], p[0][1]] : milieu(p[i - 2], p[i - 1]);
  const arrivee = milieu(p[i - 1], p[i]);
  ctx.lineWidth = largeurTrait(t, (p[i - 1][2] + p[i][2]) / 2);
  ctx.beginPath();
  ctx.moveTo(depart[0], depart[1]);
  ctx.quadraticCurveTo(p[i - 1][0], p[i - 1][1], arrivee[0], arrivee[1]);
  ctx.stroke();
}

/** Fin du trait, ou simple point si l'élève a seulement tapoté. */
export function dessinerFin(ctx: CanvasRenderingContext2D, t: Trait) {
  const p = t.points;
  const n = p.length;
  if (n === 1) {
    ctx.beginPath();
    ctx.arc(p[0][0], p[0][1], largeurTrait(t, p[0][2]) / 2, 0, Math.PI * 2);
    ctx.fill();
    return;
  }
  const debut = milieu(p[n - 2], p[n - 1]);
  ctx.lineWidth = largeurTrait(t, p[n - 1][2]);
  ctx.beginPath();
  ctx.moveTo(debut[0], debut[1]);
  ctx.lineTo(p[n - 1][0], p[n - 1][1]);
  ctx.stroke();
}

function dessinerTrait(ctx: CanvasRenderingContext2D, t: Trait) {
  const p = t.points;
  ctx.save();
  preparerTrait(ctx, t);
  if (p.length === 1) {
    dessinerFin(ctx, t);
  } else if (p.every((q) => q[2] === p[0][2])) {
    // Pression constante (souris, doigt) : un seul chemin, beaucoup plus rapide.
    ctx.lineWidth = largeurTrait(t, p[0][2]);
    ctx.beginPath();
    ctx.moveTo(p[0][0], p[0][1]);
    for (let i = 1; i < p.length; i++) {
      const m = milieu(p[i - 1], p[i]);
      ctx.quadraticCurveTo(p[i - 1][0], p[i - 1][1], m[0], m[1]);
    }
    ctx.lineTo(p[p.length - 1][0], p[p.length - 1][1]);
    ctx.stroke();
  } else {
    for (let i = 1; i < p.length; i++) dessinerSegment(ctx, t, i);
    dessinerFin(ctx, t);
  }
  ctx.restore();
}

function dessinerTexte(ctx: CanvasRenderingContext2D, el: Texte) {
  ctx.save();
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = el.couleur;
  ctx.font = police(el.taille);
  ctx.textBaseline = "top";
  el.contenu.split("\n").forEach((ligne, k) => ctx.fillText(ligne, el.x, el.y + k * el.taille * 1.25));
  ctx.restore();
}

/** Les formules sont affichées par-dessus le canvas (mise en forme KaTeX). Dans une image
 *  exportée, on écrit à la place ce que l'élève a tapé. */
function dessinerFormuleEnTexte(ctx: CanvasRenderingContext2D, el: Formule) {
  dessinerTexte(ctx, { type: "texte", x: el.x, y: el.y, contenu: el.source, couleur: el.couleur, taille: el.taille * 0.9 });
}

export function dessinerElement(ctx: CanvasRenderingContext2D, el: ElementBrouillon, formulesEnTexte = false) {
  if (el.type === "trait") dessinerTrait(ctx, el);
  else if (el.type === "texte") dessinerTexte(ctx, el);
  else if (formulesEnTexte) dessinerFormuleEnTexte(ctx, el);
}

/* ------------------------------------------------------------------ */
/* Boîtes englobantes (pour ne dessiner que ce qui est visible)        */
/* ------------------------------------------------------------------ */

let ctxMesure: CanvasRenderingContext2D | null | undefined;
export function mesurerTexte(texte: string, taille: number) {
  if (ctxMesure === undefined) {
    ctxMesure = typeof document !== "undefined" ? document.createElement("canvas").getContext("2d") : null;
  }
  if (!ctxMesure) return texte.length * taille * 0.55;
  ctxMesure.font = police(taille);
  return ctxMesure.measureText(texte).width;
}

const cacheBoites = new WeakMap<ElementBrouillon, Boite>();
export function boite(el: ElementBrouillon): Boite {
  const connue = cacheBoites.get(el);
  if (connue) return connue;
  let b: Boite;
  if (el.type === "trait") {
    let x0 = Infinity;
    let y0 = Infinity;
    let x1 = -Infinity;
    let y1 = -Infinity;
    for (const [x, y] of el.points) {
      if (x < x0) x0 = x;
      if (y < y0) y0 = y;
      if (x > x1) x1 = x;
      if (y > y1) y1 = y;
    }
    const m = largeurTrait(el, 1) / 2;
    b = { x0: x0 - m, y0: y0 - m, x1: x1 + m, y1: y1 + m };
  } else if (el.type === "formule") {
    b = { x0: el.x, y0: el.y, x1: el.x + el.largeur, y1: el.y + el.hauteur };
  } else {
    const lignes = el.contenu.split("\n");
    const w = Math.max(0, ...lignes.map((l) => mesurerTexte(l, el.taille)));
    b = { x0: el.x, y0: el.y, x1: el.x + w, y1: el.y + lignes.length * el.taille * 1.25 };
  }
  cacheBoites.set(el, b);
  return b;
}

export const intersecte = (a: Boite, b: Boite) => a.x0 <= b.x1 && a.x1 >= b.x0 && a.y0 <= b.y1 && a.y1 >= b.y0;

export function dessinerElements(
  ctx: CanvasRenderingContext2D,
  elements: readonly ElementBrouillon[],
  vue?: Boite,
  masques?: ReadonlySet<ElementBrouillon>,
  formulesEnTexte = false,
) {
  for (const el of elements) {
    if (masques?.has(el)) continue;
    if (vue && !intersecte(boite(el), vue)) continue;
    dessinerElement(ctx, el, formulesEnTexte);
  }
}

/* ------------------------------------------------------------------ */
/* Géométrie                                                           */
/* ------------------------------------------------------------------ */

export function distanceSegment(px: number, py: number, ax: number, ay: number, bx: number, by: number) {
  const dx = bx - ax;
  const dy = by - ay;
  const l2 = dx * dx + dy * dy;
  const t = l2 ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l2)) : 0;
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

/** Le point (x, y) touche-t-il cet élément ? (gomme « trait entier ») */
export function toucheElement(el: ElementBrouillon, x: number, y: number, rayon: number) {
  const b = boite(el);
  if (x < b.x0 - rayon || x > b.x1 + rayon || y < b.y0 - rayon || y > b.y1 + rayon) return false;
  if (el.type !== "trait") return true;
  if (el.outil === "gomme") return false;
  const p = el.points;
  if (p.length === 1) return Math.hypot(x - p[0][0], y - p[0][1]) <= rayon + largeurTrait(el, p[0][2]) / 2;
  for (let i = 1; i < p.length; i++) {
    const marge = rayon + largeurTrait(el, p[i][2]) / 2;
    if (distanceSegment(x, y, p[i - 1][0], p[i - 1][1], p[i][0], p[i][1]) <= marge) return true;
  }
  return false;
}

/** Réduit le nombre de points d'un trait sans changer sa forme (Ramer-Douglas-Peucker). */
export function simplifier(points: Point[], epsilon = 0.35): Point[] {
  const n = points.length;
  if (n <= 2) return points;
  const garder = new Uint8Array(n);
  garder[0] = 1;
  garder[n - 1] = 1;
  const pile: [number, number][] = [[0, n - 1]];
  while (pile.length) {
    const [a, b] = pile.pop()!;
    let dmax = 0;
    let idx = -1;
    for (let i = a + 1; i < b; i++) {
      const d = distanceSegment(points[i][0], points[i][1], points[a][0], points[a][1], points[b][0], points[b][1]);
      if (d > dmax) {
        dmax = d;
        idx = i;
      }
    }
    if (idx > 0 && dmax > epsilon) {
      garder[idx] = 1;
      pile.push([a, idx], [idx, b]);
    }
  }
  return points.filter((_, i) => garder[i]);
}

/** Le trait ressemble-t-il déjà à une ligne droite ? (évite de transformer l'écriture) */
export function presqueDroit(points: Point[], tolerance = 0.12) {
  const a = points[0];
  const b = points[points.length - 1];
  const longueur = Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (!longueur) return false;
  const marge = Math.max(4, longueur * tolerance);
  return points.every((p) => distanceSegment(p[0], p[1], a[0], a[1], b[0], b[1]) <= marge);
}

/** Coupe un texte en lignes qui tiennent dans largeurMax. */
export function couperLignes(texte: string, taille: number, largeurMax: number) {
  return texte
    .split("\n")
    .map((paragraphe) => {
      const lignes: string[] = [];
      let ligne = "";
      for (const mot of paragraphe.split(/\s+/)) {
        const essai = ligne ? `${ligne} ${mot}` : mot;
        if (ligne && mesurerTexte(essai, taille) > largeurMax) {
          lignes.push(ligne);
          ligne = mot;
        } else {
          ligne = essai;
        }
      }
      lignes.push(ligne);
      return lignes.join("\n");
    })
    .join("\n");
}

/* ------------------------------------------------------------------ */
/* Page, fond et export                                                */
/* ------------------------------------------------------------------ */

/** Dessine la feuille blanche et son quadrillage (le contexte est dans le repère logique). */
export function dessinerPage(
  ctx: CanvasRenderingContext2D,
  fond: Fond,
  hauteur: number,
  vue: Boite,
  epaisseurLigne: number,
) {
  ctx.save();
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, LARGEUR, hauteur);
  if (fond !== "blanc") {
    const pas = pasFond(fond);
    const yMin = Math.max(0, vue.y0);
    const yMax = Math.min(hauteur, vue.y1);
    ctx.strokeStyle = "#dbe3ee";
    ctx.lineWidth = epaisseurLigne;
    ctx.beginPath();
    for (let y = Math.max(pas, Math.ceil(yMin / pas) * pas); y < yMax; y += pas) {
      ctx.moveTo(0, y);
      ctx.lineTo(LARGEUR, y);
    }
    if (fond === "quadrille") {
      for (let x = pas; x < LARGEUR; x += pas) {
        ctx.moveTo(x, yMin);
        ctx.lineTo(x, yMax);
      }
    }
    ctx.stroke();
  }
  ctx.restore();
}

/** Hauteur réellement utilisée (pour ne pas exporter une longue page vide). */
export function hauteurUtile(d: DonneesBrouillon) {
  let bas = 0;
  for (const el of d.elements) if (el.type !== "trait" || el.outil === "stylo") bas = Math.max(bas, boite(el).y1);
  const arrondi = Math.ceil((bas + 40) / PAS_EXTENSION) * PAS_EXTENSION;
  return Math.min(d.hauteur, Math.max(HAUTEUR_INITIALE, arrondi));
}

/** Image PNG du brouillon : à télécharger, ou à joindre à la réponse pour l'enseignant. */
export function brouillonEnPng(d: DonneesBrouillon, largeurPx = 1600): Promise<Blob> {
  const hauteur = hauteurUtile(d);
  // Les navigateurs mobiles refusent les canvas trop grands (~16 millions de pixels).
  const k = Math.min(largeurPx / LARGEUR, Math.sqrt(16e6 / (LARGEUR * hauteur)));
  const l = Math.round(LARGEUR * k);
  const h = Math.round(hauteur * k);
  const creer = () => {
    const c = document.createElement("canvas");
    c.width = l;
    c.height = h;
    return c;
  };
  const calque = creer();
  const final = creer();
  const c = calque.getContext("2d");
  const f = final.getContext("2d");
  if (!c || !f) return Promise.reject(new Error("Canvas indisponible"));
  c.setTransform(k, 0, 0, k, 0, 0);
  dessinerElements(c, d.elements, undefined, undefined, true);
  f.setTransform(k, 0, 0, k, 0, 0);
  dessinerPage(f, d.fond, hauteur, { x0: 0, y0: 0, x1: LARGEUR, y1: hauteur }, 1.5 / k);
  f.setTransform(1, 0, 0, 1, 0, 0);
  f.drawImage(calque, 0, 0);
  return new Promise((resolve, reject) =>
    final.toBlob((b) => (b ? resolve(b) : reject(new Error("Export impossible"))), "image/png"),
  );
}
