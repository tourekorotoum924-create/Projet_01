/**
 * Tutoriels pas à pas, par cours. Données pures : pas de composant ici, pour que la page de leçon puisse lire
 * les intitulés sans charger le code des tutoriels.
 * Un exercice y renvoie par une ligne « Tutoriel : <chemin> » (éventuellement « <chemin>?ex=<exercice> ») ;
 * la page est servie sous /tutoriels/<chemin>.
 * Deux sortes :
 *  - les steppers interactifs (arithmétique, transformations du plan complexe) ;
 *  - les exercices guidés d'un chapitre (« Exercices guidés »), un par chapitre des quatre cours de Terminale C :
 *    les exercices et défis du cours découpés en étapes vérifiées (features/tutorials/Guided).
 * Liste à garder alignée avec backend/scripts/data/tutorial_links.py (KNOWN_TUTORIALS).
 */
export type Course = "Algèbre" | "Analyse" | "Arithmétique" | "Géométrie"

export const COURSES: Course[] = ["Algèbre", "Analyse", "Arithmétique", "Géométrie"]

export interface TutorialInfo {
  path: string
  title: string
  course: Course
  /** regroupement dans la liste : thème du stepper, ou « Exercices guidés » */
  chapter: string
  description: string
}

export const TUTORIAL_LIST: TutorialInfo[] = [
  {
    path: "complexes/transformations",
    title: "Transformations du plan complexe",
    course: "Géométrie",
    chapter: "Nombres complexes et transformations",
    description: "Translation, homothétie, rotation, similitude, symétries : déplace M et observe son image.",
  },
  {
    path: "complexes/image",
    title: "Image d'un point par une transformation",
    course: "Géométrie",
    chapter: "Nombres complexes et transformations",
    description: "Calculer z′ pas à pas : e^(iθ), z − ω, puis z′.",
  },
  {
    path: "complexes/nature",
    title: "Reconnaître une transformation z′ = az + b",
    course: "Géométrie",
    chapter: "Nombres complexes et transformations",
    description: "Point fixe, nature, rapport et angle, avec vérification à chaque étape.",
  },
  {
    path: "pgcd/bezout",
    title: "Algorithme d'Euclide et identité de Bézout",
    course: "Arithmétique",
    chapter: "PGCD et Bézout",
    description: "Divisions successives, puis u et v tels que au + bv = pgcd : tableau, remontée ou matrices.",
  },
  {
    path: "congruence/classmodulo",
    title: "Classe modulo n",
    course: "Arithmétique",
    chapter: "Congruences",
    description: "Trouver le reste d'un entier, même négatif, par trois méthodes.",
  },
  {
    path: "congruence/proof",
    title: "Montrer que a ≡ b (mod n)",
    course: "Arithmétique",
    chapter: "Congruences",
    description: "Par la différence ou par les restes, avec la rédaction de la preuve.",
  },
  {
    path: "congruence/periodicite",
    title: "Puissances modulo n : périodicité et exponentiation rapide",
    course: "Arithmétique",
    chapter: "Congruences",
    description: "Calculer aᵖ mod n en repérant le cycle des restes, ou avec l'écriture binaire de p.",
  },
  {
    path: "congruence/fermatmethods",
    title: "Petit théorème de Fermat",
    course: "Arithmétique",
    chapter: "Congruences",
    description: "Réduire l'exposant quand n est premier ; corollaire aᵖ ≡ a (mod p).",
  },
  {
    path: "congruence/modular-equation",
    title: "Équation a·x ≡ b (mod n)",
    course: "Arithmétique",
    chapter: "Congruences",
    description: "Résoudre par essais, par l'inverse ou par une équation diophantienne.",
  },
  {
    path: "congruence/eqmodulaire",
    title: "Équation a·x ≡ b (mod n) par Euclide étendu",
    course: "Arithmétique",
    chapter: "Congruences",
    description: "Condition d'existence, réduction par le pgcd, toutes les solutions modulo n.",
  },
  {
    path: "congruence/inversemodulon",
    title: "Inverse modulo n",
    course: "Arithmétique",
    chapter: "Congruences",
    description: "Trouver u tel que a·u ≡ 1 (mod n), par Bézout ou par essais.",
  },
  {
    path: "algebre/second-degre",
    title: "Polynômes et équations du second degré",
    course: "Algèbre",
    chapter: "Exercices guidés",
    description: "Discriminant, racines, somme et produit, factorisation, changement de variable.",
  },
  {
    path: "algebre/complexes-algebrique",
    title: "Nombres complexes : forme algébrique",
    course: "Algèbre",
    chapter: "Exercices guidés",
    description: "Calculs avec i, quotient par le conjugué, équations en z et z̄, racines carrées.",
  },
  {
    path: "algebre/complexes-exponentielle",
    title: "Nombres complexes : forme trigonométrique et exponentielle",
    course: "Algèbre",
    chapter: "Exercices guidés",
    description: "Module et argument, puissances avec la formule de Moivre, racines n-ièmes, linéarisation.",
  },
  {
    path: "algebre/suites",
    title: "Suites numériques et récurrence",
    course: "Algèbre",
    chapter: "Exercices guidés",
    description: "Suites arithmétiques et géométriques, sommes, raisonnement par récurrence, suite auxiliaire.",
  },
  {
    path: "algebre/matrices",
    title: "Matrices et systèmes linéaires",
    course: "Algèbre",
    chapter: "Exercices guidés",
    description: "Déterminant, inverse d’une matrice 2×2, systèmes de Cramer, puissances.",
  },
  {
    path: "algebre/statistiques",
    title: "Statistiques descriptives et ajustement affine",
    course: "Algèbre",
    chapter: "Exercices guidés",
    description: "Moyenne, variance, médiane, changement affine, coefficient de corrélation.",
  },
  {
    path: "algebre/variables-aleatoires",
    title: "Variables aléatoires et loi binomiale",
    course: "Algèbre",
    chapter: "Exercices guidés",
    description: "Espérance, variance, transformation affine, loi binomiale, « au moins un ».",
  },
  {
    path: "algebre/matrices-3x3",
    title: "Matrices carrées d'ordre 3",
    course: "Algèbre",
    chapter: "Exercices guidés",
    description: "Déterminant (Sarrus), systèmes 3×3, puissances, inverse d’une matrice diagonale.",
  },
  {
    path: "algebre/lois-continues",
    title: "Lois de probabilité continues",
    course: "Algèbre",
    chapter: "Exercices guidés",
    description: "Loi uniforme, loi exponentielle, densité, absence de mémoire, médiane.",
  },
  {
    path: "analyse/limites",
    title: "Limites et continuité",
    course: "Analyse",
    chapter: "Exercices guidés",
    description: "Formes indéterminées (conjugué, factorisation), gendarmes, asymptotes, théorème des valeurs intermédiaires.",
  },
  {
    path: "analyse/derivation",
    title: "Dérivation et applications",
    course: "Analyse",
    chapter: "Exercices guidés",
    description: "Dérivées de quotients et de composées, tangente, variations, optimisation.",
  },
  {
    path: "analyse/ln-exp",
    title: "Logarithme et exponentielle",
    course: "Analyse",
    chapter: "Exercices guidés",
    description: "Équations et inéquations, dérivées de ln u, croissances comparées, inégalités.",
  },
  {
    path: "analyse/integration",
    title: "Intégration",
    course: "Analyse",
    chapter: "Exercices guidés",
    description: "Primitives usuelles, intégration par parties, valeur moyenne, aire entre deux courbes.",
  },
  {
    path: "analyse/equations-differentielles",
    title: "Équations différentielles",
    course: "Analyse",
    chapter: "Exercices guidés",
    description: "y' = ay + b, condition initiale, y'' + ω²y = 0, loi de refroidissement.",
  },
  {
    path: "analyse/etude-fonctions",
    title: "Étude de fonctions et convexité",
    course: "Analyse",
    chapter: "Exercices guidés",
    description: "Convexité par la dérivée seconde, asymptote oblique, position par rapport à une tangente, variations.",
  },
  {
    path: "geometrie/produit-scalaire",
    title: "Produit scalaire dans le plan",
    course: "Géométrie",
    chapter: "Exercices guidés",
    description: "Angle de deux vecteurs, normes, théorème d’Al-Kashi, lignes de niveau.",
  },
  {
    path: "geometrie/espace",
    title: "Géométrie dans l'espace",
    course: "Géométrie",
    chapter: "Exercices guidés",
    description: "Équation de plan, distance d’un point à un plan, intersection droite-plan, orthogonalité, angles.",
  },
  {
    path: "geometrie/barycentres",
    title: "Barycentres",
    course: "Géométrie",
    chapter: "Exercices guidés",
    description: "Coordonnées du barycentre, réduction de sommes vectorielles, lignes de niveau, associativité.",
  },
  {
    path: "geometrie/droites-cercles",
    title: "Droites et cercles du plan",
    course: "Géométrie",
    chapter: "Exercices guidés",
    description: "Tangente à un cercle, intersection droite-cercle, distances, cercle passant par trois points.",
  },
  {
    path: "geometrie/coniques",
    title: "Coniques",
    course: "Géométrie",
    chapter: "Exercices guidés",
    description: "Parabole (foyer, directrice), ellipse et hyperbole : équations, asymptotes, excentricité.",
  },
  {
    path: "geometrie/similitudes-indirectes",
    title: "Similitudes planes indirectes",
    course: "Géométrie",
    chapter: "Exercices guidés",
    description: "Images par z′ = a z̄ + b, rapport, point fixe, composée de deux symétries.",
  },
  {
    path: "arithmetique/division-euclidienne",
    title: "Divisibilité et division euclidienne",
    course: "Arithmétique",
    chapter: "Exercices guidés",
    description: "Quotient et reste, restes des carrés, diviseurs d’une combinaison, problèmes de restes.",
  },
  {
    path: "arithmetique/pgcd-ppcm",
    title: "PGCD et PPCM : problèmes",
    course: "Arithmétique",
    chapter: "Exercices guidés",
    description: "Couples de PGCD donné, relation PGCD × PPCM, problèmes de calendrier, PGCD de n et n + 2.",
  },
  {
    path: "arithmetique/gauss",
    title: "Théorème de Gauss et premiers entre eux",
    course: "Arithmétique",
    chapter: "Exercices guidés",
    description: "Équations ax = by, PGCD de combinaisons, produit premier avec une somme.",
  },
  {
    path: "arithmetique/nombres-premiers",
    title: "Nombres premiers et décomposition",
    course: "Arithmétique",
    chapter: "Exercices guidés",
    description: "Test de primalité jusqu’à √n, décomposition, nombre de diviseurs, factorisations astucieuses.",
  },
  {
    path: "arithmetique/diophantiennes",
    title: "Équations diophantiennes : problèmes de monnaie",
    course: "Arithmétique",
    chapter: "Exercices guidés",
    description: "Solutions en entiers naturels de ax + by = c, montants impossibles.",
  },
  {
    path: "arithmetique/numeration",
    title: "Numération et changements de base",
    course: "Arithmétique",
    chapter: "Exercices guidés",
    description: "Passer de la base 10 à une base b et retour, trouver une base, écriture de 2ⁿ − 1.",
  },
]

/** Chapitres d'exercices guidés (pages servies par Guided/GuidedPage). */
export const GUIDED_PATHS: string[] = TUTORIAL_LIST.filter((t) => t.chapter === "Exercices guidés").map((t) => t.path)

export const TUTORIALS: Record<string, string> = Object.fromEntries(TUTORIAL_LIST.map((t) => [t.path, t.title]))
