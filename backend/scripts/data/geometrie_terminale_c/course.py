"""Cours « Géométrie : Terminale C » : produit scalaire, transformations, espace, barycentres."""

from scripts.data.common import chapter, lesson, quiz, validate_modules
from scripts.data.common import question as q
from scripts.data.geometrie_terminale_c.extra import EXTRA
from scripts.data.geometrie_terminale_c.extra2 import EXTRA2
from scripts.data.geometrie_terminale_c.tutorials import GUIDED_CHAPTERS, LINKS
from scripts.data.tutorial_links import apply_tutorials, problems, with_guided

C1 = chapter(
    "Chapitre 1 : Produit scalaire dans le plan",
    "Définitions, orthogonalité, théorème d'Al-Kashi et lignes de niveau.",
    [
        lesson("1.1 Leçon : produit scalaire", 25, r"""
DÉFINITIONS ÉQUIVALENTES
Pour $\vec u(x,y)$ et $\vec v(x',y')$ dans un repère orthonormé :
$\vec u\cdot\vec v=xx'+yy'=\|\vec u\|\,\|\vec v\|\cos\theta$, où $\theta$ est l'angle entre les deux vecteurs.
En particulier $\vec u\cdot\vec u=\|\vec u\|^2$ et $\|\vec u\|=\sqrt{x^2+y^2}$.

PROPRIÉTÉS
Symétrie, bilinéarité, et $\|\vec u+\vec v\|^2=\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2$.
Orthogonalité : $\vec u\perp\vec v\iff\vec u\cdot\vec v=0$.

THÉORÈME D'AL-KASHI
Dans un triangle ABC avec $a=BC,\ b=CA,\ c=AB$ : $a^2=b^2+c^2-2bc\cos\hat A$.
(Pour un angle droit, on retrouve le théorème de Pythagore.)

LIGNES DE NIVEAU
• $\{M:\ \overrightarrow{MA}\cdot\overrightarrow{MB}=0\}$ est le cercle de diamètre $[AB]$.
• $\{M:\ MA=MB\}$ est la médiatrice de $[AB]$.
• $\{M:\ \overrightarrow{AM}\cdot\vec u=k\}$ est une droite perpendiculaire à $\vec u$.
"""),
        lesson("1.2 Exemples résolus pas à pas", 20, r"""
EXEMPLE 1 : orthogonalité
$\vec u(2,3)$ et $\vec v(-3,2)$ : $\vec u\cdot\vec v=-6+6=0$, donc ils sont orthogonaux.

EXEMPLE 2 : Al-Kashi
Triangle avec $b=5$, $c=8$ et $\hat A=60^\circ$ : $a^2=25+64-2\cdot5\cdot8\cdot\frac12=49$, donc $a=7$.

EXEMPLE 3 : le cercle de diamètre [AB]
Avec $A(0,0)$ et $B(4,0)$ et $M(x,y)$ : $\overrightarrow{MA}\cdot\overrightarrow{MB}=(-x)(4-x)+(-y)(-y)=x^2-4x+y^2=0$, soit $(x-2)^2+y^2=4$ : cercle de centre $(2,0)$ et de rayon 2.
"""),
        lesson("1.3 Exercices corrigés et défis", 35, r"""
EXERCICE 1 · Niveau facile
Angle entre $\vec u(1,1)$ et $\vec v(1,0)$.
Indice 1 : $\cos\theta=\dfrac{\vec u\cdot\vec v}{\|\vec u\|\|\vec v\|}$.
—— SOLUTION ——
$\cos\theta=\frac{1}{\sqrt2}$ : $\theta=45^\circ$.

EXERCICE 2 · Niveau moyen
$\|\vec u\|=3$, $\|\vec v\|=4$ et $\vec u\cdot\vec v=6$. Calculer $\|\vec u+\vec v\|$.
Indice 1 : développez $\|\vec u+\vec v\|^2$.
—— SOLUTION ——
$9+12+16=37$, donc $\|\vec u+\vec v\|=\sqrt{37}$.

EXERCICE 3 · Niveau difficile
Triangle de côtés $a=6$, $b=7$, $c=8$. Calculer $\cos\hat C$ (angle opposé à $c$).
Indice 1 : $c^2=a^2+b^2-2ab\cos\hat C$.
—— SOLUTION ——
$\cos\hat C=\dfrac{36+49-64}{2\cdot6\cdot7}=\dfrac{21}{84}=\dfrac14$.

DÉFI BRONZE
Quel est l'ensemble des points $M$ tels que $MA=MB$ ?
Indice 1 : $MA^2-MB^2=0$, développez avec le milieu $I$.
—— SOLUTION ——
La médiatrice de $[AB]$.

DÉFI ARGENT
Montrer que dans un parallélogramme, $AC^2+BD^2=2(AB^2+AD^2)$.
Indice 1 : $\overrightarrow{AC}=\overrightarrow{AB}+\overrightarrow{AD}$ et $\overrightarrow{BD}=\overrightarrow{AD}-\overrightarrow{AB}$.
—— SOLUTION ——
$AC^2+BD^2=(AB^2+2\,\overrightarrow{AB}\cdot\overrightarrow{AD}+AD^2)+(AD^2-2\,\overrightarrow{AB}\cdot\overrightarrow{AD}+AB^2)=2(AB^2+AD^2)$.
"""),
    ],
    quiz(
        "Quiz du chapitre 1 : produit scalaire",
        "Calculs de produit scalaire et applications.",
        [
            q("Que vaut $\\vec u\\cdot\\vec v$ pour $\\vec u(1,2)$ et $\\vec v(3,-1)$ ?", ["1", "5", "-1", "0"], "1", "1×3 + 2×(−1) = 1."),
            q("Deux vecteurs sont orthogonaux si :", ["leur produit scalaire est nul", "leurs normes sont égales", "leur produit scalaire vaut 1", "ils sont colinéaires"], "leur produit scalaire est nul", "Définition de l'orthogonalité."),
            q("Que vaut $\\|(3,4)\\|$ ?", ["5", "7", "25", "1"], "5", "√(9 + 16) = 5."),
            q("Dans un triangle, $a^2=$ ?", ["b² + c² − 2bc cos A", "b² + c² + 2bc cos A", "b² − c²", "(b + c)²"], "b² + c² − 2bc cos A", "Théorème d'Al-Kashi."),
        ],
    ),
)

C2 = chapter(
    "Chapitre 2 : Transformations du plan et nombres complexes",
    "Translations, homothéties, rotations et similitudes écrites avec les complexes.",
    [
        lesson("2.1 Leçon : écriture complexe des transformations", 25, r"""
Dans le plan complexe, le point $M$ d'affixe $z$ est transformé en $M'$ d'affixe $z'$.

• Translation de vecteur d'affixe $b$ : $z'=z+b$.
• Homothétie de centre $\Omega$ (affixe $\omega$) et de rapport $k\in\mathbb R^*$ : $z'-\omega=k(z-\omega)$.
• Rotation de centre $\Omega$ et d'angle $\theta$ : $z'-\omega=e^{i\theta}(z-\omega)$.
• Similitude directe : $z'=az+b$ avec $a\neq0$ ; rapport $|a|$, angle $\arg a$.

POINT FIXE
Si $a\neq1$, $z'=az+b$ a un unique point fixe $\omega=\dfrac b{1-a}$ ; on écrit alors $z'-\omega=a(z-\omega)$ : c'est une rotation (si $|a|=1$), une homothétie (si $a$ est réel) ou une similitude de centre $\omega$.
Si $a=1$ : translation.

COMPOSITION
La composée de deux transformations s'obtient en composant leurs écritures ; les angles de rotations de même centre s'additionnent et les rapports d'homothéties de même centre se multiplient.
"""),
        lesson("2.2 Exemples résolus pas à pas", 20, r"""
EXEMPLE 1 : homothétie de centre $O$ et de rapport 3
Le point $A(1+2i)$ a pour image $3+6i$.

EXEMPLE 2 : rotation de centre $O$ et d'angle $\frac\pi2$
L'image de $z=2+i$ est $i(2+i)=-1+2i$.

EXEMPLE 3 : nature de $z'=(1+i)z+2$
Ici $a=1+i=\sqrt2e^{i\pi/4}$ : similitude de rapport $\sqrt2$ et d'angle $\frac\pi4$. Point fixe : $\omega=\frac{2}{1-(1+i)}=\frac2{-i}=2i$. Vérification : $(1+i)(2i)+2=2i-2+2=2i$ ✓.
"""),
        lesson("2.3 Exercices corrigés et défis", 35, r"""
EXERCICE 1 · Niveau facile
Donner l'image de 1 par la rotation de centre $O$ et d'angle $\frac{2\pi}3$.
Indice 1 : $z'=e^{2i\pi/3}z$.
—— SOLUTION ——
$z'=e^{2i\pi/3}=-\frac12+i\frac{\sqrt3}2$.

EXERCICE 2 · Niveau moyen
Rotation de centre $\Omega(1)$ et d'angle $\frac\pi2$ : image du point d'affixe 3.
Indice 1 : $z'-1=i(z-1)$.
—— SOLUTION ——
$z'=1+i(3-1)=1+2i$.

EXERCICE 3 · Niveau difficile
Homothétie de centre $\Omega(1+i)$ et de rapport $-2$ : image de $A(2+2i)$.
Indice 1 : $z'-\omega=-2(z-\omega)$.
—— SOLUTION ——
$z'-(1+i)=-2(1+i)$, donc $z'=-1-i$.

DÉFI BRONZE
Quelle est la nature de $z'=2z$ ?
Indice 1 : $a$ est réel et le point fixe est 0.
—— SOLUTION ——
Homothétie de centre $O$ et de rapport 2.

DÉFI ARGENT
Déterminer la nature et les éléments de $z'=iz+1+i$.
Indice 1 : cherchez le point fixe $z=iz+1+i$.
—— SOLUTION ——
$z(1-i)=1+i$ donc $z=\frac{1+i}{1-i}=i$. Comme $|i|=1$ et $\arg i=\frac\pi2$, c'est la rotation de centre le point d'affixe $i$ et d'angle $\frac\pi2$. Vérification : $i\cdot i+1+i=i$ ✓.
"""),
    ],
    quiz(
        "Quiz du chapitre 2 : transformations",
        "Écriture complexe des transformations.",
        [
            q("Que représente $z'=z+b$ ?", ["une translation de vecteur b", "une rotation de centre O", "une homothétie de rapport b", "une symétrie"], "une translation de vecteur b", "On ajoute le même vecteur à tous les points."),
            q("Que représente $z'=2z$ ?", ["une homothétie de centre O et de rapport 2", "une rotation d'angle 2", "une translation", "une symétrie axiale"], "une homothétie de centre O et de rapport 2", "Chaque distance à O est doublée."),
            q("La composée de deux rotations de même centre, d'angles $\\frac\\pi3$ et $\\frac\\pi6$, est :", ["une rotation d'angle π/2", "une translation", "une rotation d'angle π/18", "une homothétie"], "une rotation d'angle π/2", "Les angles s'additionnent."),
            q("Une rotation conserve :", ["les distances", "les abscisses", "les directions", "les aires uniquement"], "les distances", "C'est une isométrie."),
        ],
    ),
)

C3 = chapter(
    "Chapitre 3 : Géométrie dans l'espace",
    "Repère de l'espace, produit scalaire, plans, distances et sphères.",
    [
        lesson("3.1 Leçon : droites, plans et produit scalaire dans l'espace", 25, r"""
PRODUIT SCALAIRE (repère orthonormé)
$\vec u(x,y,z)\cdot\vec v(x',y',z')=xx'+yy'+zz'$ et $\|\vec u\|=\sqrt{x^2+y^2+z^2}$. L'orthogonalité s'exprime comme dans le plan.

PLAN
Un plan de vecteur normal $\vec n(a,b,c)$ a une équation $ax+by+cz+d=0$. Réciproquement $(a,b,c)$ est un vecteur normal du plan d'équation $ax+by+cz+d=0$.
Distance du point $M_0(x_0,y_0,z_0)$ au plan : $\dfrac{|ax_0+by_0+cz_0+d|}{\sqrt{a^2+b^2+c^2}}$.

DROITE
Une droite passant par $A$ de vecteur directeur $\vec u$ a pour représentation paramétrique $M=A+t\vec u$, $t\in\mathbb R$.

SPHÈRE de centre $\Omega(a,b,c)$ et de rayon $R$ : $(x-a)^2+(y-b)^2+(z-c)^2=R^2$.

POSITIONS RELATIVES
Une droite coupe un plan en un point si $\vec u\cdot\vec n\neq0$ ; elle est parallèle au plan (ou contenue) si $\vec u\cdot\vec n=0$.
"""),
        lesson("3.2 Exemples résolus pas à pas", 20, r"""
EXEMPLE 1 : plan passant par $A(1,0,0)$, $B(0,1,0)$, $C(0,0,1)$
L'équation $x+y+z=1$ est vérifiée par les trois points ; un vecteur normal est $(1,1,1)$.

EXEMPLE 2 : distance de $O$ au plan $x+y+z-3=0$
$\dfrac{|-3|}{\sqrt3}=\sqrt3$.

EXEMPLE 3 : sphère
La sphère de centre $(1,2,3)$ et de rayon 2 : $(x-1)^2+(y-2)^2+(z-3)^2=4$.
"""),
        lesson("3.3 Exercices corrigés et défis", 35, r"""
EXERCICE 1 · Niveau facile
Équation du plan passant par $A(1,2,3)$ de vecteur normal $\vec n(2,-1,1)$.
Indice 1 : l'équation est $2x-y+z+d=0$.
—— SOLUTION ——
$2-2+3+d=0$ donne $d=-3$ : $2x-y+z-3=0$.

EXERCICE 2 · Niveau moyen
Distance du point $A(1,1,1)$ au plan $x+2y+2z-9=0$.
Indice 1 : $\sqrt{1+4+4}=3$.
—— SOLUTION ——
$\dfrac{|1+2+2-9|}{3}=\dfrac43$.

EXERCICE 3 · Niveau difficile
Intersection du plan $x+y+z=3$ et de la droite $(1+t,\ 2-t,\ t)$.
Indice 1 : remplacez les coordonnées dans l'équation du plan.
—— SOLUTION ——
$1+t+2-t+t=3$ donne $t=0$ : le point $(1,2,0)$.

DÉFI BRONZE
Les vecteurs $(1,2,3)$ et $(2,-1,0)$ sont-ils orthogonaux ?
Indice 1 : calculez le produit scalaire.
—— SOLUTION ——
$2-2+0=0$ : oui.

DÉFI ARGENT
Dans un cube $ABCDEFGH$ d'arête 1, calculer l'angle entre la diagonale $[AG]$ et l'arête $[AB]$.
Indice 1 : dans le repère $(A;\overrightarrow{AB},\overrightarrow{AD},\overrightarrow{AE})$, $\overrightarrow{AG}=(1,1,1)$ et $\overrightarrow{AB}=(1,0,0)$.
—— SOLUTION ——
$\cos\theta=\dfrac{1}{\sqrt3\times1}=\dfrac1{\sqrt3}$, soit $\theta\approx54{,}7^\circ$.
"""),
    ],
    quiz(
        "Quiz du chapitre 3 : géométrie dans l'espace",
        "Plans, vecteurs normaux et distances.",
        [
            q("Que vaut $\\|(1,2,2)\\|$ ?", ["3", "5", "9", "√5"], "3", "√(1 + 4 + 4) = 3."),
            q("Quel est un vecteur normal du plan $3x-y+2z=5$ ?", ["(3, -1, 2)", "(3, 1, 2)", "(5, 0, 0)", "(1, 1, 1)"], "(3, -1, 2)", "Les coefficients de x, y, z."),
            q("Quelle est la distance de $O$ au plan $x+y+z-3=0$ ?", ["√3", "3", "1", "3√3"], "√3", "|−3|/√3 = √3."),
            q("L'équation $(x-1)^2+(y-2)^2+(z-3)^2=4$ décrit :", ["la sphère de centre (1, 2, 3) et de rayon 2", "la sphère de centre (1, 2, 3) et de rayon 4", "un plan", "un cylindre"], "la sphère de centre (1, 2, 3) et de rayon 2", "R² = 4 donc R = 2."),
        ],
    ),
)

C4 = chapter(
    "Chapitre 4 : Barycentres",
    "Barycentre de points pondérés, associativité et réduction de la somme vectorielle.",
    [
        lesson("4.1 Leçon : barycentres", 25, r"""
DÉFINITION
Si $a+b\neq0$, le barycentre de $\{(A,a),(B,b)\}$ est l'unique point $G$ tel que $a\,\overrightarrow{GA}+b\,\overrightarrow{GB}=\vec0$.
On a $\overrightarrow{AG}=\dfrac b{a+b}\overrightarrow{AB}$ et, en coordonnées, $G=\dfrac{aA+bB}{a+b}$.
Avec des poids égaux, G est le milieu. Pour trois points de poids égaux, G est le centre de gravité du triangle : $G=\dfrac{A+B+C}3$.

RÉDUCTION VECTORIELLE
Pour tout point $M$ : $a\,\overrightarrow{MA}+b\,\overrightarrow{MB}=(a+b)\,\overrightarrow{MG}$.

ASSOCIATIVITÉ
On peut remplacer un sous-groupe de points pondérés par leur barycentre (affecté de la somme des poids).

LIGNES DE NIVEAU
• $\|a\overrightarrow{MA}+b\overrightarrow{MB}\|=k$ : cercle de centre $G$ et de rayon $\frac{k}{|a+b|}$.
• $MA^2+MB^2=k$ : avec $I$ le milieu de $[AB]$, $MA^2+MB^2=2MI^2+\frac{AB^2}2$.
"""),
        lesson("4.2 Exemples résolus pas à pas", 20, r"""
EXEMPLE 1 : barycentre de $(A,1),(B,3)$
$\overrightarrow{AG}=\frac34\overrightarrow{AB}$. Avec $A(0,0)$ et $B(4,0)$ : $G=\frac{1\cdot0+3\cdot4}{4}=3$, donc $G(3,0)$.

EXEMPLE 2 : réduction
$\overrightarrow{MA}+2\overrightarrow{MB}=3\overrightarrow{MG}$ où $G$ est le barycentre de $(A,1),(B,2)$.

EXEMPLE 3 : centre de gravité
Pour $A(0,0)$, $B(6,0)$, $C(0,3)$ : $G=(2,1)$.
"""),
        lesson("4.3 Exercices corrigés et défis", 35, r"""
EXERCICE 1 · Niveau facile
Coordonnées du barycentre de $(A,2),(B,1)$ avec $A(1,2)$ et $B(5,6)$.
Indice 1 : divisez par la somme des poids, 3.
—— SOLUTION ——
$G=\left(\frac{2+5}{3},\frac{4+6}{3}\right)=\left(\frac73,\frac{10}3\right)$.

EXERCICE 2 · Niveau moyen
Quel est l'ensemble des points $M$ tels que $\|\overrightarrow{MA}+2\overrightarrow{MB}\|=3$ ?
Indice 1 : réduisez avec $G$ barycentre de $(A,1),(B,2)$.
—— SOLUTION ——
$3MG=3$ donc $MG=1$ : cercle de centre $G$ et de rayon 1.

EXERCICE 3 · Niveau difficile
$A(-1,0)$ et $B(1,0)$. Trouver l'ensemble des points $M$ tels que $MA^2+MB^2=6$.
Indice 1 : $MA^2+MB^2=2MI^2+\frac{AB^2}2$ avec $I$ milieu de $[AB]$.
—— SOLUTION ——
$AB^2=4$ : $2MI^2+2=6$, donc $MI^2=2$ : cercle de centre $O$ et de rayon $\sqrt2$.

DÉFI BRONZE
Si $G$ est le barycentre de $(A,2),(B,3)$, exprimer $\overrightarrow{AG}$ en fonction de $\overrightarrow{AB}$.
Indice 1 : $\overrightarrow{AG}=\frac{b}{a+b}\overrightarrow{AB}$.
—— SOLUTION ——
$\overrightarrow{AG}=\frac35\overrightarrow{AB}$.

DÉFI ARGENT
Montrer que les médianes d'un triangle sont concourantes en $G$ (centre de gravité).
Indice 1 : le milieu $A'$ de $[BC]$ est le barycentre de $(B,1),(C,1)$ ; utilisez l'associativité.
—— SOLUTION ——
$G$, barycentre de $(A,1),(B,1),(C,1)$, est aussi le barycentre de $(A,1),(A',2)$, donc il est sur $(AA')$. De même sur $(BB')$ et $(CC')$ : les trois médianes passent par $G$.
"""),
    ],
    quiz(
        "Quiz du chapitre 4 : barycentres",
        "Barycentres et révision du produit scalaire.",
        [
            q("Quel est le barycentre de $(A,1),(B,1)$ ?", ["le milieu de [AB]", "le point A", "le point B", "il n'existe pas"], "le milieu de [AB]", "Poids égaux : milieu."),
            q("Le barycentre de $(A,2),(B,3)$ vérifie :", ["AG = (3/5) AB", "AG = (2/5) AB", "AG = (1/2) AB", "AG = (3/2) AB"], "AG = (3/5) AB", "AG = b/(a+b) AB."),
            q("Si $a+b=0$, le barycentre de $(A,a),(B,b)$ :", ["n'existe pas", "est le milieu", "est A", "est B"], "n'existe pas", "Il faut une somme de poids non nulle."),
            q("Pour $I$ milieu de $[AB]$, $\\overrightarrow{MA}+\\overrightarrow{MB}=$ ?", ["2 MI", "MI", "0", "AB"], "2 MI", "Réduction avec a + b = 2."),
            q("L'ensemble des points $M$ tels que $\\overrightarrow{MA}\\cdot\\overrightarrow{MB}=0$ est :", ["le cercle de diamètre [AB]", "la médiatrice de [AB]", "la droite (AB)", "le segment [AB]"], "le cercle de diamètre [AB]", "Angle droit en M."),
        ],
    ),
)

MODULES = [C1, C2, C3, C4, *EXTRA, *EXTRA2]
# Boutons « Revoir la méthode pas à pas » : steppers choisis à la main, sinon exercices guidés (tutorials.py)
TUTORIALS = with_guided(MODULES, LINKS, GUIDED_CHAPTERS)
apply_tutorials(MODULES, TUTORIALS)
TOTAL_MINUTES = sum(x["duration"] for m in MODULES for x in m["lessons"])
HOURS = round(TOTAL_MINUTES / 60)

COURSE = {
    "title": "Géométrie : Terminale C",
    "category": "Mathématiques",
    "price": 0,
    "description": f"""Niveau : classe de Terminale C
Durée estimée : environ {HOURS} heures, avec les exercices

Objectifs pédagogiques
• Utiliser le produit scalaire pour calculer des angles, des longueurs et déterminer des lieux de points.
• Écrire et reconnaître translations, homothéties, rotations et similitudes avec les nombres complexes.
• Raisonner dans l'espace : plans, vecteurs normaux, distances, sphères.
• Manipuler les barycentres et réduire des sommes vectorielles.
• Écrire les équations de droites et de cercles, calculer des distances et des tangentes.
• Reconnaître et étudier la parabole, l'ellipse et l'hyperbole.
• Écrire et étudier les similitudes planes directes et indirectes.

Prérequis : vecteurs du plan, trigonométrie, nombres complexes (forme exponentielle).

Chaque chapitre contient une leçon, des exemples résolus, des exercices avec indices et solutions masquées, des défis (Bronze, Argent) et un quiz auto-corrigé. Le dernier quiz est chronométré (seuil de réussite : 70 %).""",
}


def validate() -> list[str]:
    return validate_modules(MODULES) + problems([x for m in MODULES for x in m["lessons"]], TUTORIALS)
