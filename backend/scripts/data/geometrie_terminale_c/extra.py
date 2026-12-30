"""Géométrie : chapitres 5 et 6 (droites et cercles, coniques)."""

from scripts.data.common import chapter, lesson, quiz
from scripts.data.common import question as q

C5 = chapter(
    "Chapitre 5 : Droites et cercles du plan",
    "Équations de droites, distances, équations de cercles, tangentes et positions relatives.",
    [
        lesson("5.1 Leçon : droites et cercles en géométrie analytique", 25, r"""
DROITE
Une droite a une équation $ax+by+c=0$ avec $(a,b)\neq(0,0)$ ; $\vec n(a,b)$ est un vecteur normal et $\vec u(-b,a)$ un vecteur directeur.
Distance du point $M_0(x_0,y_0)$ à la droite : $d=\dfrac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}$.
Deux droites sont parallèles si leurs vecteurs normaux sont colinéaires, perpendiculaires si le produit scalaire de leurs vecteurs normaux est nul.

CERCLE
Le cercle de centre $\Omega(a,b)$ et de rayon $R$ : $(x-a)^2+(y-b)^2=R^2$.
Forme développée : $x^2+y^2+2dx+2ey+f=0$ ; centre $(-d,-e)$ et $R^2=d^2+e^2-f$ (si positif).

POSITION D'UNE DROITE ET D'UN CERCLE
On compare la distance $h$ du centre à la droite et le rayon $R$ : $h<R$ sécante (2 points), $h=R$ tangente (1 point), $h>R$ extérieure.
Tangente en un point $A$ du cercle : droite passant par $A$ et orthogonale à $\overrightarrow{\Omega A}$.
"""),
        lesson("5.2 Exemples résolus pas à pas", 20, r"""
EXEMPLE 1 : distance du point $(1,2)$ à la droite $3x+4y-5=0$
$d=\dfrac{|3+8-5|}{5}=\dfrac65$.

EXEMPLE 2 : réduire $x^2+y^2-4x+6y-12=0$
$(x-2)^2+(y+3)^2=12+4+9=25$ : cercle de centre $(2,-3)$ et de rayon 5.

EXEMPLE 3 : droite $y=x$ et cercle $(x-1)^2+y^2=1$
La droite a pour équation $x-y=0$ ; la distance du centre $(1,0)$ vaut $\frac1{\sqrt2}\approx0{,}71<1$ : la droite est sécante.
"""),
        lesson("5.3 Exercices corrigés et défis", 35, r"""
EXERCICE 1 · Niveau facile
Tangente au cercle $x^2+y^2=25$ au point $A(3,4)$.
Indice 1 : $\overrightarrow{OA}=(3,4)$ est un vecteur normal de la tangente.
—— SOLUTION ——
$3x+4y+c=0$ avec $9+16+c=0$ : la tangente est $3x+4y=25$.

EXERCICE 2 · Niveau moyen
Intersection du cercle $x^2+y^2=25$ et de la droite $x+y=7$.
Indice 1 : remplacez $y=7-x$.
—— SOLUTION ——
$2x^2-14x+24=0$, soit $x^2-7x+12=0$ : $x=3$ ou $x=4$. Points $(3,4)$ et $(4,3)$.

EXERCICE 3 · Niveau difficile
Distance entre les droites parallèles $3x+4y+1=0$ et $3x+4y-9=0$.
Indice 1 : prenez un point de la seconde droite, par exemple $(3,0)$.
—— SOLUTION ——
$d=\dfrac{|9+0+1|}5=2$.

DÉFI BRONZE
Cercle de centre $(1,-1)$ tangent à la droite $x+y-4=0$.
Indice 1 : le rayon est la distance du centre à la droite.
—— SOLUTION ——
$R=\dfrac{|1-1-4|}{\sqrt2}=2\sqrt2$ : $(x-1)^2+(y+1)^2=8$.

DÉFI ARGENT
Cercle passant par $A(0,0)$, $B(4,0)$ et $C(0,2)$.
Indice 1 : le centre est sur les médiatrices : $x=2$ et $y=1$.
—— SOLUTION ——
Centre $(2,1)$ et $R^2=4+1=5$ : $(x-2)^2+(y-1)^2=5$. Vérification : $A$ donne $4+1=5$, $B$ donne $(4-2)^2+(0-1)^2=5$ et $C$ donne $(0-2)^2+(2-1)^2=5$ ✓.
"""),
    ],
    quiz(
        "Quiz du chapitre 5 : droites et cercles",
        "Distances, tangentes, équations.",
        [
            q("Quelle est la distance de $(1,2)$ à $3x+4y-5=0$ ?", ["6/5", "5", "1", "6"], "6/5", "|3 + 8 − 5| / 5 = 6/5."),
            q("Quel est le centre du cercle $(x-2)^2+(y+3)^2=25$ ?", ["(2, −3)", "(−2, 3)", "(2, 3)", "(25, 0)"], "(2, −3)", "On lit les coordonnées en changeant le signe dans les parenthèses."),
            q("Une droite est tangente à un cercle si la distance du centre à la droite est :", ["égale au rayon", "nulle", "supérieure au rayon", "inférieure au rayon"], "égale au rayon", "Un seul point commun."),
            q("Un vecteur normal de $2x-y+3=0$ est :", ["(2, −1)", "(1, 2)", "(−2, −1)", "(3, 0)"], "(2, −1)", "Les coefficients de x et y."),
            # Banque élargie : 8 questions tirées au hasard à chaque tentative
            {"kind": "number", "question": "Quelle est la distance de l'origine à la droite $3x-4y+10=0$ ?", "answer": "2", "explanation": "d = |10|/√(9 + 16) = 10/5 = 2."},
            {"kind": "number", "question": "Quel est le rayon du cercle $x^2+y^2-6x+2y+1=0$ ?", "answer": "3", "explanation": "(x − 3)² + (y + 1)² = 9 + 1 − 1 = 9 : rayon 3."},
            {"kind": "number", "question": "Quelle est la pente de la droite passant par $(1,2)$ et $(3,8)$ ?", "answer": "3", "explanation": "(8 − 2)/(3 − 1) = 3."},
            {"kind": "number", "question": "Pour quelle valeur de $m$ les droites $2x+my=1$ et $x-3y=0$ sont-elles perpendiculaires ?", "answer": "2/3", "explanation": "Vecteurs normaux (2, m) et (1, −3) orthogonaux : 2 − 3m = 0, donc m = 2/3."},
            {"kind": "number", "question": "Un cercle de centre $(1,1)$ est tangent à la droite $x=4$. Quel est son rayon ?", "answer": "3", "explanation": "Le rayon est la distance du centre à la droite : |4 − 1| = 3."},
            {"kind": "number", "question": "Combien de points d'intersection ont la droite $y=x$ et le cercle $x^2+y^2=2$ ?", "answer": "2", "explanation": "2x² = 2 donne x = 1 ou x = −1 : les points (1, 1) et (−1, −1)."},
            {"kind": "number", "question": "La tangente au cercle $x^2+y^2=25$ au point $(3,4)$ a pour équation $3x+4y=c$. Que vaut $c$ ?", "answer": "25", "explanation": "Le rayon (3, 4) est normal à la tangente, qui passe par (3, 4) : c = 9 + 16 = 25."},
            q("Un vecteur directeur de la droite $y=2x+1$ est :", ["(1, 2)", "(2, 1)", "(2, −1)", "(1, −2)"], "(1, 2)", "Quand x augmente de 1, y augmente de la pente 2."),
        ],
    ),
)

C6 = chapter(
    "Chapitre 6 : Coniques",
    "Parabole, ellipse, hyperbole : équations réduites, foyers, directrices et excentricité.",
    [
        lesson("6.1 Leçon : les trois coniques", 30, r"""
DÉFINITION FOYER-DIRECTRICE
Soit $F$ un point (foyer), $D$ une droite (directrice) et $e>0$ (excentricité). L'ensemble des points $M$ tels que $MF=e\cdot d(M,D)$ est une conique : parabole si $e=1$, ellipse si $e<1$, hyperbole si $e>1$.

PARABOLE $y^2=2px$ ($p>0$)
Foyer $F\left(\frac p2,0\right)$, directrice $x=-\frac p2$, sommet $O$, axe $(Ox)$.

ELLIPSE $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ ($a>b>0$)
$c^2=a^2-b^2$ ; foyers $(\pm c,0)$ ; excentricité $e=\frac ca<1$. Pour tout point $M$ : $MF_1+MF_2=2a$.

HYPERBOLE $\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=1$
$c^2=a^2+b^2$ ; foyers $(\pm c,0)$ ; excentricité $e=\frac ca>1$ ; asymptotes $y=\pm\frac bax$. Pour tout point $M$ : $|MF_1-MF_2|=2a$.
"""),
        lesson("6.2 Exemples résolus pas à pas", 20, r"""
EXEMPLE 1 : parabole $y^2=8x$
$2p=8$ donc $p=4$ : foyer $(2,0)$ et directrice $x=-2$.

EXEMPLE 2 : ellipse $\dfrac{x^2}{25}+\dfrac{y^2}9=1$
$a=5$, $b=3$, $c=\sqrt{25-9}=4$ : foyers $(\pm4,0)$ et $e=\frac45$.

EXEMPLE 3 : hyperbole $\dfrac{x^2}9-\dfrac{y^2}{16}=1$
$c=\sqrt{9+16}=5$ : foyers $(\pm5,0)$, $e=\frac53$, asymptotes $y=\pm\frac43x$.

EXEMPLE 4 : reconnaître $4x^2+9y^2=36$
En divisant par 36 : $\frac{x^2}9+\frac{y^2}4=1$ : ellipse avec $a=3$, $b=2$ et $c=\sqrt5$.
"""),
        lesson("6.3 Exercices corrigés et défis", 35, r"""
EXERCICE 1 · Niveau facile
Équation de la parabole de foyer $(3,0)$ et de directrice $x=-3$.
Indice 1 : $\frac p2=3$.
—— SOLUTION ——
$p=6$ : $y^2=12x$.

EXERCICE 2 · Niveau moyen
Ellipse de foyers $(\pm3,0)$ et de demi-grand axe $a=5$ : équation ?
Indice 1 : $b^2=a^2-c^2$.
—— SOLUTION ——
$b^2=25-9=16$ : $\dfrac{x^2}{25}+\dfrac{y^2}{16}=1$.

EXERCICE 3 · Niveau difficile
Asymptotes et excentricité de $x^2-y^2=1$.
Indice 1 : ici $a=b=1$.
—— SOLUTION ——
Asymptotes $y=\pm x$ ; $c=\sqrt2$ donc $e=\sqrt2$.

DÉFI BRONZE
Point de la parabole $y^2=8x$ d'abscisse 8 : distance au foyer.
Indice 1 : distance au foyer = distance à la directrice.
—— SOLUTION ——
$y=\pm8$ ; $MF=x+2=10$.

DÉFI ARGENT
Vérifier la propriété bifocale de l'ellipse $\frac{x^2}{25}+\frac{y^2}9=1$ au point $M(0,3)$.
Indice 1 : foyers $(\pm4,0)$.
—— SOLUTION ——
$MF_1=MF_2=\sqrt{16+9}=5$ et la somme vaut $10=2a$ ✓.
"""),
    ],
    quiz(
        "Quiz du chapitre 6 : coniques",
        "Parabole, ellipse, hyperbole.",
        [
            q("Quelle est la directrice de la parabole $y^2=8x$ ?", ["x = −2", "x = 2", "y = −2", "x = −4"], "x = −2", "p = 4, directrice x = −p/2 = −2."),
            q("Quelle est l'excentricité de $\\frac{x^2}{25}+\\frac{y^2}9=1$ ?", ["4/5", "5/4", "3/5", "1"], "4/5", "c = 4 et e = c/a = 4/5."),
            q("Quelles sont les asymptotes de $\\frac{x^2}9-\\frac{y^2}{16}=1$ ?", ["y = ±(4/3)x", "y = ±(3/4)x", "y = ±x", "y = ±(16/9)x"], "y = ±(4/3)x", "y = ±(b/a)x avec a = 3 et b = 4."),
            q("Une conique d'excentricité $e=1$ est :", ["une parabole", "une ellipse", "une hyperbole", "un cercle"], "une parabole", "e = 1 : parabole ; e < 1 : ellipse ; e > 1 : hyperbole."),
            q("Le barycentre de $(A,1),(B,1)$ est :", ["le milieu de [AB]", "A", "B", "il n'existe pas"], "le milieu de [AB]", "Poids égaux."),
            # Banque élargie : 8 questions tirées au hasard à chaque tentative
            {"kind": "number", "question": "Quelle est l'abscisse du foyer de la parabole $y^2=12x$ ?", "answer": "3", "explanation": "y² = 2px avec p = 6 : foyer (p/2 ; 0) = (3 ; 0)."},
            {"kind": "number", "question": "Pour l'ellipse $\\frac{x^2}{25}+\\frac{y^2}{9}=1$, que vaut la demi-distance focale $c$ ?", "answer": "4", "explanation": "c² = a² − b² = 25 − 9 = 16, donc c = 4."},
            {"kind": "number", "question": "Quelle est la longueur du grand axe de l'ellipse $\\frac{x^2}{16}+\\frac{y^2}{4}=1$ ?", "answer": "8", "explanation": "a = 4, donc le grand axe mesure 2a = 8."},
            {"kind": "number", "question": "Quelle est l'excentricité de l'hyperbole $\\frac{x^2}{9}-\\frac{y^2}{16}=1$ ?", "answer": "5/3", "explanation": "c² = a² + b² = 25, donc c = 5 et e = c/a = 5/3 ≈ 1,667."},
            {"kind": "number", "question": "Quelle est l'ordonnée du foyer de la parabole $x^2=8y$ ?", "answer": "2", "explanation": "x² = 4py avec p = 2 : foyer (0 ; 2)."},
            q("Une conique d'excentricité $e<1$ est :", ["une ellipse", "une hyperbole", "une parabole", "une droite"], "une ellipse", "e < 1 : ellipse ; e = 1 : parabole ; e > 1 : hyperbole."),
            {"kind": "number", "question": "Le point $(x,2)$ avec $x>0$ est sur l'ellipse $\\frac{x^2}{4}+\\frac{y^2}{8}=1$. Que vaut $x$ ?", "answer": "sqrt(2)", "explanation": "x²/4 = 1 − 4/8 = 1/2, donc x² = 2 et x = √2 ≈ 1,414."},
        ],
    ),
)

EXTRA = [C5, C6]
