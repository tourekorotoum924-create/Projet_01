/** Largeur logique de la page : tous les dessins sont enregistrés dans ce repère,
 *  ils restent donc à la même place quelle que soit la taille de l'écran. */
export const LARGEUR = 1000;
export const HAUTEUR_INITIALE = 750;
/** Quantité ajoutée par « Ajouter de la place » (et par l'extension automatique). */
export const PAS_EXTENSION = 375;
export const HAUTEUR_MAX = 7500;
export const HISTORIQUE_MAX = 100;
export const ZOOM_MAX = 5;
/** Au-delà, un trait est découpé en plusieurs morceaux (fluidité sur petits téléphones). */
export const MAX_POINTS_TRAIT = 1200;
/** Temps d'immobilité en fin de trait avant de le transformer en ligne droite (ms). */
export const DELAI_LIGNE_DROITE = 550;
/** Rayon de la gomme « trait entier », en pixels écran. */
export const RAYON_GOMME = 18;

export const cleStockage = (id: string) => `sira:brouillon:${id}`;

export type Outil = "stylo" | "gomme" | "texte";
export type ModeGomme = "trait" | "fine";
export type Fond = "blanc" | "quadrille" | "ligne";
export type PositionBarre = "haut" | "gauche" | "droite";
export type Point = [x: number, y: number, pression: number];

export type Trait = {
  type: "trait";
  outil: "stylo" | "gomme";
  couleur: string;
  epaisseur: number;
  points: Point[];
};
export type Texte = {
  type: "texte";
  x: number;
  y: number;
  contenu: string;
  couleur: string;
  taille: number;
};
/** Écriture mathématique tapée au clavier (3/4, 2√3…). On n'enregistre que l'écriture
 *  de l'élève : la mise en forme est recalculée à l'affichage. */
export type Formule = {
  type: "formule";
  x: number;
  y: number;
  source: string;
  couleur: string;
  taille: number;
  /** Taille affichée, en unités de la page (pour la gomme et le défilement) */
  largeur: number;
  hauteur: number;
};
export type ElementBrouillon = Trait | Texte | Formule;
export type DonneesBrouillon = {
  version: 2;
  fond: Fond;
  hauteur: number;
  elements: ElementBrouillon[];
};

export const COULEURS = [
  { nom: "Noir", valeur: "#1f2937" },
  { nom: "Bleu", valeur: "#2563eb" },
  { nom: "Rouge", valeur: "#dc2626" },
  { nom: "Vert", valeur: "#16a34a" },
];
export const EPAISSEURS = [
  { nom: "Fin", valeur: 2 },
  { nom: "Moyen", valeur: 4 },
  { nom: "Épais", valeur: 8 },
];
export const pasFond = (fond: Fond) => (fond === "ligne" ? 37.5 : 25);
export const tailleTexte = (epaisseur: number) => 14 + epaisseur * 3;

/** Lit un brouillon enregistré (y compris l'ancien format version 1). */
export function normaliser(brut: unknown): DonneesBrouillon | null {
  if (!brut || typeof brut !== "object") return null;
  const d = brut as Partial<DonneesBrouillon>;
  if (!Array.isArray(d.elements)) return null;
  const fond: Fond = d.fond === "blanc" || d.fond === "ligne" ? d.fond : "quadrille";
  const hauteur =
    typeof d.hauteur === "number" && d.hauteur > HAUTEUR_INITIALE
      ? Math.min(d.hauteur, HAUTEUR_MAX)
      : HAUTEUR_INITIALE;
  return { version: 2, fond, hauteur, elements: d.elements as ElementBrouillon[] };
}
