"""Cours « Analyse : Terminale C » : limites, dérivation, logarithme/exponentielle, intégration."""

from scripts.data.analyse_terminale_c.extra import EXTRA
from scripts.data.analyse_terminale_c.tutorials import GUIDED_CHAPTERS
from scripts.data.common import chapter, lesson, quiz, validate_modules
from scripts.data.common import question as q
from scripts.data.tutorial_links import apply_tutorials, problems, with_guided

C1 = chapter(
    "Chapitre 1 : Limites et continuité",
    "Limites en l'infini et en un point, formes indéterminées, asymptotes, théorème des valeurs intermédiaires.",
    [
        lesson(
            "1.1 Leçon : limites et continuité",
            25,
            r"""
LIMITES USUELLES
$\lim_{x\to+\infty}\frac1x=0$, $\lim_{x\to0^+}\frac1x=+\infty$, $\lim_{x\to0^-}\frac1x=-\infty$.
En $\pm\infty$, un polynôme se comporte comme son terme de plus haut degré ; une fraction rationnelle comme le quotient des termes dominants.

FORMES INDÉTERMINÉES
$\infty-\infty$, $\frac00$, $\frac\infty\infty$, $0\times\infty$ : on lève l'indétermination en factorisant le terme dominant, en simplifiant, ou en multipliant par la quantité conjuguée.

THÉORÈME DES GENDARMES
Si $g(x)\le f(x)\le h(x)$ et si $g$ et $h$ ont la même limite $\ell$, alors $f$ a pour limite $\ell$.

ASYMPTOTES
• $\lim_{x\to\pm\infty}f(x)=\ell$ : asymptote horizontale $y=\ell$.
• $\lim_{x\to a}f(x)=\pm\infty$ : asymptote verticale $x=a$.

CONTINUITÉ
$f$ est continue en $a$ si $\lim_{x\to a}f(x)=f(a)$. Les polynômes, fractions rationnelles (sur leur domaine), racines, sinus et cosinus sont continus.

THÉORÈME DES VALEURS INTERMÉDIAIRES (TVI)
Si $f$ est continue sur $[a,b]$, tout réel $k$ compris entre $f(a)$ et $f(b)$ a au moins un antécédent dans $[a,b]$. Si de plus $f$ est strictement monotone, cet antécédent est unique. En particulier, si $f(a)f(b)<0$, l'équation $f(x)=0$ a une solution.
""",
        ),
        lesson(
            "1.2 Exemples résolus pas à pas",
            20,
            r"""
EXEMPLE 1 : $\lim_{x\to+\infty}\dfrac{3x^2-x+1}{2x^2+5}$
On factorise $x^2$ : $\dfrac{x^2(3-\frac1x+\frac1{x^2})}{x^2(2+\frac5{x^2})}\to\dfrac32$.

EXEMPLE 2 : $\lim_{x\to2}\dfrac{x^2-4}{x-2}$ (forme $\frac00$)
$\dfrac{x^2-4}{x-2}=x+2$ pour $x\neq2$, donc la limite est 4.

EXEMPLE 3 : TVI
Montrons que $x^3+x-1=0$ a une unique solution dans $[0,1]$. La fonction $f(x)=x^3+x-1$ est continue, strictement croissante (somme de fonctions croissantes), avec $f(0)=-1<0$ et $f(1)=1>0$. Le TVI donne une unique solution.
""",
        ),
        lesson(
            "1.3 Exercices corrigés et défis",
            35,
            r"""
EXERCICE 1 · Niveau facile
Calculer $\lim_{x\to+\infty}\left(\sqrt{x+1}-\sqrt x\right)$.
Indice 1 : multipliez et divisez par la quantité conjuguée $\sqrt{x+1}+\sqrt x$.
—— SOLUTION ——
$\sqrt{x+1}-\sqrt x=\dfrac{1}{\sqrt{x+1}+\sqrt x}\to0$.

EXERCICE 2 · Niveau moyen
Calculer $\lim_{x\to1}\dfrac{x^3-1}{x-1}$.
Indice 1 : $x^3-1=(x-1)(x^2+x+1)$.
—— SOLUTION ——
La limite de $x^2+x+1$ en 1 vaut 3.

EXERCICE 3 · Niveau difficile
Calculer $\lim_{x\to+\infty}\dfrac{2x+\sin x}{x}$.
Indice 1 : $-1\le\sin x\le1$.
Indice 2 : encadrez par $\frac{2x-1}{x}$ et $\frac{2x+1}{x}$.
—— SOLUTION ——
Les deux bornes tendent vers 2 : par les gendarmes, la limite vaut 2.

DÉFI BRONZE
Donner les asymptotes de $f(x)=\dfrac{2x+1}{x-3}$.
Indice 1 : la limite en $\pm\infty$ et le zéro du dénominateur.
—— SOLUTION ——
Asymptote horizontale $y=2$ et asymptote verticale $x=3$.

DÉFI ARGENT
Montrer que $x^3-3x+1=0$ a trois solutions dans $[-2,2]$.
Indice 1 : calculez $f(-2),f(0),f(1),f(2)$ pour $f(x)=x^3-3x+1$.
—— SOLUTION ——
$f(-2)=-1$, $f(0)=1$, $f(1)=-1$, $f(2)=3$. Les changements de signe donnent une solution dans chacun des intervalles $]-2,0[$, $]0,1[$ et $]1,2[$. Un polynôme de degré 3 a au plus 3 racines : ce sont toutes les solutions.
""",
        ),
    ],
    quiz(
        "Quiz du chapitre 1 : limites et continuité",
        "Limites usuelles et TVI.",
        [
            q(
                "Quelle est la limite de $\\frac{2x+1}{x-3}$ en $+\\infty$ ?",
                ["2", "0", "+∞", "-3"],
                "2",
                "Quotient des termes dominants : 2x/x = 2.",
            ),
            q(
                "Quelle est la limite de $\\frac1x$ quand $x\\to0^+$ ?",
                ["+∞", "0", "-∞", "1"],
                "+∞",
                "Quand x est petit et positif, 1/x est grand et positif.",
            ),
            q(
                "Que vaut $\\lim_{x\\to2}\\frac{x^2-4}{x-2}$ ?",
                ["4", "0", "2", "n'existe pas"],
                "4",
                "Après simplification, x + 2 → 4.",
            ),
            q(
                "Si $f$ est continue sur $[a,b]$ avec $f(a)f(b)<0$, que peut-on affirmer ?",
                [
                    "f s'annule au moins une fois sur ]a, b[",
                    "f est monotone",
                    "f s'annule exactement une fois",
                    "f est positive",
                ],
                "f s'annule au moins une fois sur ]a, b[",
                "C'est le TVI ; l'unicité demande en plus la stricte monotonie.",
            ),
            # Banque élargie : 8 questions tirées au hasard à chaque tentative
            {"kind": "number", "question": "Que vaut $\\lim\\limits_{x\\to+\\infty}\\dfrac{3x^2-x}{x^2+1}$ ?", "answer": "3", "explanation": "On factorise par x² : (3 − 1/x)/(1 + 1/x²) tend vers 3."},
            {"kind": "number", "question": "Que vaut $\\lim\\limits_{x\\to0}\\dfrac{\\sin(3x)}{x}$ ?", "answer": "3", "explanation": "sin(3x)/x = 3 × sin(3x)/(3x), et sin u/u tend vers 1 quand u tend vers 0."},
            {"kind": "number", "question": "Que vaut $\\lim\\limits_{x\\to0}\\dfrac{\\sqrt{1+x}-1}{x}$ ?", "answer": "1/2", "explanation": "On multiplie par la quantité conjuguée : 1/(√(1 + x) + 1) tend vers 1/2."},
            {"kind": "number", "question": "Que vaut $\\lim\\limits_{x\\to+\\infty}\\left(\\sqrt{x^2+x}-x\\right)$ ?", "answer": "1/2", "explanation": "Quantité conjuguée : x/(√(x² + x) + x) = 1/(√(1 + 1/x) + 1), qui tend vers 1/2."},
            {"kind": "number", "question": "Que vaut $\\lim\\limits_{x\\to+\\infty}\\dfrac{5-2x}{x+4}$ ?", "answer": "-2", "explanation": "Quotient des termes de plus haut degré : −2x/x = −2."},
            q("$f$ est continue et strictement croissante sur $[a,b]$, avec $f(a)<0<f(b)$. L'équation $f(x)=0$ :", ["a une unique solution dans ]a, b[", "n'a aucune solution dans ]a, b[", "a au moins deux solutions dans ]a, b[", "a pour solution x = 0"], "a une unique solution dans ]a, b[", "Théorème des valeurs intermédiaires pour l'existence, stricte monotonie pour l'unicité."),
            {"kind": "number", "question": "On pose $f(x)=\\dfrac{x^2-9}{x-3}$ pour $x\\ne3$ et $f(3)=a$. Pour quelle valeur de $a$ la fonction $f$ est-elle continue en 3 ?", "answer": "6", "explanation": "Pour x ≠ 3, f(x) = x + 3, qui tend vers 6 : il faut a = 6."},
            {"kind": "number", "question": "Que vaut $\\lim\\limits_{x\\to0}\\dfrac{1-\\cos x}{x^2}$ ?", "answer": "1/2", "explanation": "1 − cos x = 2 sin²(x/2), donc le quotient vaut (1/2) × (sin(x/2)/(x/2))², qui tend vers 1/2."},
        ],
    ),
)

C2 = chapter(
    "Chapitre 2 : Dérivation et applications",
    "Dérivées usuelles, opérations, tangente, variations, extrema et optimisation.",
    [
        lesson(
            "2.1 Leçon : dérivation",
            25,
            r"""
NOMBRE DÉRIVÉ
$f'(a)=\lim_{h\to0}\dfrac{f(a+h)-f(a)}{h}$ quand cette limite existe. L'équation de la tangente en $a$ est $y=f(a)+f'(a)(x-a)$.

DÉRIVÉES USUELLES
$(x^n)'=nx^{n-1}$, $(\sqrt x)'=\dfrac1{2\sqrt x}$, $\left(\dfrac1x\right)'=-\dfrac1{x^2}$, $(\sin x)'=\cos x$, $(\cos x)'=-\sin x$.

OPÉRATIONS
$(u+v)'=u'+v'$, $(uv)'=u'v+uv'$, $\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$, $(g\circ u)'=u'\times g'(u)$.

VARIATIONS ET EXTREMA
$f'\ge0$ sur un intervalle : $f$ est croissante ; $f'\le0$ : décroissante. Si $f'$ s'annule en changeant de signe en $a$, $f$ a un extremum local en $a$ (un maximum si on passe de + à −).

MÉTHODE D'OPTIMISATION
1. Exprimer la grandeur à optimiser en fonction d'une seule variable. 2. Déterminer l'intervalle de cette variable. 3. Dériver, étudier le signe, conclure.
""",
        ),
        lesson(
            "2.2 Exemples résolus pas à pas",
            20,
            r"""
EXEMPLE 1 : variations de $f(x)=x^3-3x+1$
$f'(x)=3x^2-3=3(x-1)(x+1)$. Donc $f$ croît sur $]-\infty,-1]$, décroît sur $[-1,1]$, croît sur $[1,+\infty[$. Maximum local $f(-1)=3$ et minimum local $f(1)=-1$.

EXEMPLE 2 : tangente à $f(x)=x^2$ en $a=1$
$f(1)=1$, $f'(1)=2$ : $y=1+2(x-1)=2x-1$.

EXEMPLE 3 : optimisation
Parmi les rectangles de périmètre 20, lequel a l'aire maximale ? Si un côté vaut $x\in]0,10[$, l'autre vaut $10-x$ et $A(x)=x(10-x)$. $A'(x)=10-2x$ s'annule en 5 : c'est un carré de côté 5, d'aire 25.
""",
        ),
        lesson(
            "2.3 Exercices corrigés et défis",
            35,
            r"""
EXERCICE 1 · Niveau facile
Dériver $f(x)=\dfrac{2x+1}{x-3}$.
Indice 1 : formule du quotient avec $u=2x+1$ et $v=x-3$.
—— SOLUTION ——
$f'(x)=\dfrac{2(x-3)-(2x+1)}{(x-3)^2}=\dfrac{-7}{(x-3)^2}$.

EXERCICE 2 · Niveau moyen
Dériver $f(x)=\sqrt{x^2+1}$.
Indice 1 : composée $\sqrt u$ avec $u=x^2+1$ : $(\sqrt u)'=\frac{u'}{2\sqrt u}$.
—— SOLUTION ——
$f'(x)=\dfrac{2x}{2\sqrt{x^2+1}}=\dfrac{x}{\sqrt{x^2+1}}$.

EXERCICE 3 · Niveau difficile
Équation de la tangente à $f(x)=\dfrac1x$ en $a=2$.
Indice 1 : $f'(x)=-\frac1{x^2}$.
—— SOLUTION ——
$f(2)=\frac12$ et $f'(2)=-\frac14$ : $y=\frac12-\frac14(x-2)=-\frac x4+1$.

DÉFI BRONZE
Étudier le signe de $f'(x)$ pour $f(x)=x^2-4x+3$ et en déduire le minimum de $f$.
Indice 1 : $f'(x)=2x-4$.
—— SOLUTION ——
$f'$ s'annule en 2 et change de signe de − à + : minimum $f(2)=-1$.

DÉFI ARGENT
On découpe quatre carrés de côté $x$ aux coins d'une feuille carrée de 12 cm et on plie pour faire une boîte sans couvercle. Quel $x$ maximise le volume ?
Indice 1 : $V(x)=x(12-2x)^2$ pour $0<x<6$.
Indice 2 : $V'(x)=(12-2x)(12-6x)$.
—— SOLUTION ——
$V'$ s'annule en $x=2$ (et $x=6$, hors de l'intervalle ouvert). V passe de croissante à décroissante en 2 : volume maximal $V(2)=2\times8^2=128\ \text{cm}^3$.
""",
        ),
    ],
    quiz(
        "Quiz du chapitre 2 : dérivation",
        "Dérivées, tangentes, variations.",
        [
            q(
                "Quelle est la dérivée de $x^3$ ?",
                ["3x²", "x²", "3x", "x⁴/4"],
                "3x²",
                "(x^n)' = n x^{n−1}.",
            ),
            q(
                "Quelle est la dérivée de $\\frac1x$ ?",
                ["-1/x²", "1/x²", "ln x", "-1/x"],
                "-1/x²",
                "Formule usuelle.",
            ),
            q(
                "Si $f'$ s'annule en $a$ en passant de positive à négative, $f$ a en $a$ :",
                [
                    "un maximum local",
                    "un minimum local",
                    "un point d'inflexion obligatoire",
                    "une asymptote",
                ],
                "un maximum local",
                "f croît puis décroît.",
            ),
            q(
                "Quelle est la dérivée de $\\sin x$ ?",
                ["cos x", "-cos x", "-sin x", "tan x"],
                "cos x",
                "Formule usuelle.",
            ),
            # Banque élargie : 8 questions tirées au hasard à chaque tentative
            {"kind": "number", "question": "$f(x)=x^3-3x$. Que vaut $f'(2)$ ?", "answer": "9", "explanation": "f′(x) = 3x² − 3, donc f′(2) = 12 − 3 = 9."},
            {"kind": "number", "question": "$f(x)=(2x+1)^4$. Que vaut $f'(0)$ ?", "answer": "8", "explanation": "f′(x) = 4 × 2 × (2x + 1)³, donc f′(0) = 8."},
            {"kind": "number", "question": "$f(x)=\\dfrac{x}{x+1}$. Que vaut $f'(1)$ ?", "answer": "1/4", "explanation": "f′(x) = ((x + 1) − x)/(x + 1)² = 1/(x + 1)², donc f′(1) = 1/4."},
            {"kind": "number", "question": "$f(x)=\\sqrt x$. Que vaut $f'(4)$ ?", "answer": "1/4", "explanation": "f′(x) = 1/(2√x), donc f′(4) = 1/4."},
            {"kind": "number", "question": "En quelle valeur de $x$ la fonction $x^2-6x+1$ atteint-elle son minimum ?", "answer": "3", "explanation": "f′(x) = 2x − 6 s'annule en x = 3 en passant du négatif au positif."},
            {"kind": "number", "question": "Quel est le coefficient directeur de la tangente à la courbe de $x^2$ au point d'abscisse 3 ?", "answer": "6", "explanation": "Le coefficient directeur est f′(3) = 2 × 3 = 6."},
            {"kind": "number", "question": "La tangente à la courbe de $x^2$ au point d'abscisse 1 a pour équation $y=ax+b$. Que vaut $b$ ?", "answer": "-1", "explanation": "y = f′(1)(x − 1) + f(1) = 2(x − 1) + 1 = 2x − 1."},
            q("Si $f'(x)>0$ pour tout $x$ d'un intervalle $I$, alors $f$ est :", ["strictement croissante sur I", "strictement décroissante sur I", "constante sur I", "positive sur I"], "strictement croissante sur I", "Le signe de la dérivée donne le sens de variation (et non le signe de f)."),
        ],
    ),
)

C3 = chapter(
    "Chapitre 3 : Logarithme et exponentielle",
    "Propriétés algébriques, dérivées, limites de référence, équations et inéquations.",
    [
        lesson(
            "3.1 Leçon : ln et exp",
            25,
            r"""
LOGARITHME NÉPÉRIEN (défini sur $]0,+\infty[$)
$\ln(ab)=\ln a+\ln b$, $\ln\frac ab=\ln a-\ln b$, $\ln(a^n)=n\ln a$, $\ln1=0$, $\ln e=1$.
$(\ln x)'=\frac1x$ : $\ln$ est strictement croissante.

EXPONENTIELLE (définie sur $\mathbb R$, strictement positive)
$e^{a+b}=e^ae^b$, $e^{-a}=\frac1{e^a}$, $(e^x)'=e^x$, $(e^{u})'=u'e^{u}$.
Les fonctions $\ln$ et $\exp$ sont réciproques : $e^{\ln x}=x$ pour $x>0$ et $\ln(e^x)=x$.

LIMITES DE RÉFÉRENCE
$\lim_{x\to+\infty}\frac{\ln x}{x}=0$, $\lim_{x\to0^+}x\ln x=0$, $\lim_{x\to+\infty}\frac{e^x}{x}=+\infty$, $\lim_{x\to-\infty}xe^x=0$.
« L'exponentielle l'emporte sur toute puissance, et toute puissance l'emporte sur le logarithme ».

ÉQUATIONS
$e^a=e^b\iff a=b$ ; $\ln a=\ln b\iff a=b$ (avec $a,b>0$). Pour résoudre, on pense d'abord au domaine de définition.
""",
        ),
        lesson(
            "3.2 Exemples résolus pas à pas",
            20,
            r"""
EXEMPLE 1 : $e^{2x}-3e^x+2=0$
On pose $X=e^x>0$ : $X^2-3X+2=0$, donc $X=1$ ou $X=2$, soit $x=0$ ou $x=\ln2$.

EXEMPLE 2 : $\ln(x-1)+\ln(x+1)=\ln3$
Domaine : $x>1$. L'équation devient $\ln(x^2-1)=\ln3$, donc $x^2=4$. Comme $x>1$, $x=2$.

EXEMPLE 3 : extremum de $f(x)=xe^{-x}$
$f'(x)=e^{-x}-xe^{-x}=(1-x)e^{-x}$. Le signe est celui de $1-x$ : maximum en $x=1$, valeur $\frac1e$.
""",
        ),
        lesson(
            "3.3 Exercices corrigés et défis",
            35,
            r"""
EXERCICE 1 · Niveau facile
Résoudre $e^x>5$.
Indice 1 : composez par $\ln$, strictement croissante.
—— SOLUTION ——
$x>\ln5$.

EXERCICE 2 · Niveau moyen
Dériver $f(x)=\ln(x^2+1)$.
Indice 1 : $(\ln u)'=\frac{u'}{u}$.
—— SOLUTION ——
$f'(x)=\dfrac{2x}{x^2+1}$.

EXERCICE 3 · Niveau difficile
Calculer $\lim_{x\to+\infty}xe^{-x}$.
Indice 1 : $xe^{-x}=\dfrac{x}{e^x}$.
—— SOLUTION ——
Comme $\frac{e^x}{x}\to+\infty$, son inverse tend vers 0.

DÉFI BRONZE
Résoudre $\ln(2x-1)\le0$.
Indice 1 : domaine $x>\frac12$ ; $\ln y\le0\iff0<y\le1$.
—— SOLUTION ——
$0<2x-1\le1$, soit $\frac12<x\le1$.

DÉFI ARGENT
Montrer que $\ln x\le x-1$ pour tout $x>0$.
Indice 1 : étudiez $g(x)=x-1-\ln x$.
—— SOLUTION ——
$g'(x)=1-\frac1x$ s'annule en 1 en passant de − à + : $g$ a un minimum $g(1)=0$, donc $g\ge0$.
""",
        ),
    ],
    quiz(
        "Quiz du chapitre 3 : logarithme et exponentielle",
        "Propriétés, dérivées, limites.",
        [
            q(
                "Que vaut $\\ln(ab)$ pour $a,b>0$ ?",
                ["ln a + ln b", "ln a × ln b", "ln a − ln b", "a ln b"],
                "ln a + ln b",
                "Propriété fondamentale du logarithme.",
            ),
            q(
                "Que vaut $e^{\\ln5}$ ?",
                ["5", "e⁵", "ln 5", "1"],
                "5",
                "exp et ln sont réciproques sur ]0, +∞[.",
            ),
            q(
                "Quelle est la dérivée de $e^{2x}$ ?",
                ["2e^{2x}", "e^{2x}", "2xe^{2x}", "e^{2}"],
                "2e^{2x}",
                "(e^u)' = u' e^u avec u = 2x.",
            ),
            q(
                "Que vaut $\\lim_{x\\to+\\infty}\\frac{\\ln x}{x}$ ?",
                ["0", "1", "+∞", "-∞"],
                "0",
                "Croissances comparées : x l'emporte sur ln x.",
            ),
            # Banque élargie : 8 questions tirées au hasard à chaque tentative
            {"kind": "number", "question": "Résous $\\ln x=2\\ln3$. Que vaut $x$ ?", "answer": "9", "explanation": "2 ln 3 = ln 9 et ln est strictement croissante (donc injective) : x = 9."},
            {"kind": "number", "question": "Résous $e^{2x}=e^6$. Que vaut $x$ ?", "answer": "3", "explanation": "exp est injective : 2x = 6, donc x = 3."},
            {"kind": "number", "question": "Que vaut $\\ln(e^3)+\\ln 1$ ?", "answer": "3", "explanation": "ln(e³) = 3 et ln 1 = 0."},
            {"kind": "number", "question": "Que vaut $\\lim\\limits_{x\\to+\\infty}x\\,e^{-x}$ ?", "answer": "0", "explanation": "Croissances comparées : x/eˣ tend vers 0, l'exponentielle l'emporte."},
            {"kind": "number", "question": "$f(x)=\\ln(x^2+1)$. Que vaut $f'(1)$ ?", "answer": "1", "explanation": "f′(x) = 2x/(x² + 1), donc f′(1) = 2/2 = 1."},
            {"kind": "number", "question": "$f(x)=x\\,e^x$. Que vaut $f'(0)$ ?", "answer": "1", "explanation": "f′(x) = eˣ + x eˣ = (1 + x)eˣ, donc f′(0) = 1."},
            {"kind": "number", "question": "Que vaut $\\lim\\limits_{x\\to0}\\dfrac{e^x-1}{x}$ ?", "answer": "1", "explanation": "C'est le nombre dérivé de exp en 0, soit e⁰ = 1."},
            q("Pour $x>0$, on a $\\ln x<0$ si et seulement si :", ["0 < x < 1", "x > 1", "x > e", "x < e"], "0 < x < 1", "ln 1 = 0 et ln est strictement croissante."),
        ],
    ),
)

C4 = chapter(
    "Chapitre 4 : Intégration",
    "Primitives, intégrale, aires, intégration par parties et valeur moyenne.",
    [
        lesson(
            "4.1 Leçon : primitives et intégrales",
            25,
            r"""
PRIMITIVES USUELLES (à une constante près)
$x^n\to\frac{x^{n+1}}{n+1}$ ($n\neq-1$), $\frac1x\to\ln x$ ($x>0$), $e^x\to e^x$, $\cos x\to\sin x$, $\sin x\to-\cos x$.

INTÉGRALE
Si $F$ est une primitive de $f$ continue, $\int_a^bf(x)\,dx=F(b)-F(a)=\big[F(x)\big]_a^b$.
Propriétés : linéarité, relation de Chasles $\int_a^c=\int_a^b+\int_b^c$, et $\int_a^af=0$.
Si $f\ge0$ sur $[a,b]$, l'intégrale est l'aire sous la courbe (en unités d'aire).

AIRE ENTRE DEUX COURBES
Si $f\ge g$ sur $[a,b]$, l'aire comprise entre elles vaut $\int_a^b(f-g)$.

INTÉGRATION PAR PARTIES
$\int_a^bu'v=\big[uv\big]_a^b-\int_a^buv'$.

VALEUR MOYENNE de $f$ sur $[a,b]$ : $\dfrac1{b-a}\int_a^bf(x)\,dx$.
""",
        ),
        lesson(
            "4.2 Exemples résolus pas à pas",
            20,
            r"""
EXEMPLE 1 : $\int_0^1(x^2+1)\,dx=\left[\frac{x^3}3+x\right]_0^1=\frac43$.

EXEMPLE 2 : aire entre $y=x$ et $y=x^2$ sur $[0,1]$
Sur $[0,1]$, $x\ge x^2$ : aire $=\int_0^1(x-x^2)\,dx=\frac12-\frac13=\frac16$.

EXEMPLE 3 : $\int_0^1xe^x\,dx$ par parties
On prend $u'=e^x$ et $v=x$ : $\big[xe^x\big]_0^1-\int_0^1e^x\,dx=e-(e-1)=1$.
""",
        ),
        lesson(
            "4.3 Exercices corrigés et défis",
            35,
            r"""
EXERCICE 1 · Niveau facile
Calculer $\int_0^2(3x^2-2x)\,dx$.
Indice 1 : une primitive est $x^3-x^2$.
—— SOLUTION ——
$(8-4)-0=4$.

EXERCICE 2 · Niveau moyen
Calculer $\int_0^\pi\sin x\,dx$.
Indice 1 : une primitive de $\sin$ est $-\cos$.
—— SOLUTION ——
$[-\cos x]_0^\pi=1+1=2$.

EXERCICE 3 · Niveau difficile
Calculer $\int_1^e\ln x\,dx$.
Indice 1 : intégration par parties avec $u'=1$ et $v=\ln x$.
Indice 2 : une primitive de $\ln$ est $x\ln x-x$.
—— SOLUTION ——
$[x\ln x-x]_1^e=(e-e)-(0-1)=1$.

DÉFI BRONZE
Valeur moyenne de $x^2$ sur $[0,3]$.
Indice 1 : $\frac13\int_0^3x^2dx$.
—— SOLUTION ——
$\frac13\times9=3$.

DÉFI ARGENT
Aire du domaine limité par $y=2x$ et $y=x^2$.
Indice 1 : les courbes se coupent en $x=0$ et $x=2$ ; $2x\ge x^2$ entre les deux.
—— SOLUTION ——
$\int_0^2(2x-x^2)dx=4-\frac83=\frac43$.
""",
        ),
    ],
    quiz(
        "Quiz du chapitre 4 : intégration",
        "Intégrales, aires et révision de la dérivation.",
        [
            q("Quelle est une primitive de $2x$ ?", ["x²", "2", "x", "2x²"], "x²", "(x²)' = 2x."),
            q("Que vaut $\\int_0^13x^2\\,dx$ ?", ["1", "3", "0", "1/3"], "1", "[x³]₀¹ = 1."),
            q(
                "Que vaut $\\int_0^\\pi\\cos x\\,dx$ ?",
                ["0", "1", "2", "-2"],
                "0",
                "[sin x]₀^π = 0.",
            ),
            q(
                "Quelle est une primitive de $\\frac1x$ sur $]0,+\\infty[$ ?",
                ["ln x", "1/x²", "x ln x", "−1/x"],
                "ln x",
                "(ln x)' = 1/x.",
            ),
            q(
                "Que vaut $\\int_a^af(x)\\,dx$ ?",
                ["0", "f(a)", "a", "1"],
                "0",
                "Intervalle de longueur nulle.",
            ),
            # Banque élargie : 8 questions tirées au hasard à chaque tentative
            {"kind": "number", "question": "Que vaut $\\int_1^e\\frac1x\\,dx$ ?", "answer": "1", "explanation": "[ln x] de 1 à e = ln e − ln 1 = 1."},
            {"kind": "number", "question": "Que vaut $\\int_0^2(2x+1)\\,dx$ ?", "answer": "6", "explanation": "[x² + x] de 0 à 2 = 4 + 2 = 6."},
            {"kind": "number", "question": "Que vaut $\\int_0^{\\pi/2}\\sin x\\,dx$ ?", "answer": "1", "explanation": "[−cos x] de 0 à π/2 = 0 − (−1) = 1."},
            {"kind": "number", "question": "Que vaut $\\int_0^1e^x\\,dx$ ? (valeur exacte avec e, ou arrondi à 0,001)", "answer": "e-1", "explanation": "[eˣ] de 0 à 1 = e − 1 ≈ 1,718."},
            {"kind": "number", "question": "Quelle est la valeur moyenne de $x^2$ sur $[0\\,;3]$ ?", "answer": "3", "explanation": "μ = (1/3) ∫₀³ x² dx = (1/3) × 9 = 3."},
            {"kind": "number", "question": "Quelle est l'aire du domaine compris entre les courbes de $x$ et de $x^2$ pour $0\\le x\\le1$ ?", "answer": "1/6", "explanation": "Sur [0 ; 1], x ≥ x² : aire = ∫₀¹ (x − x²) dx = 1/2 − 1/3 = 1/6."},
            {"kind": "number", "question": "À l'aide d'une intégration par parties, calcule $\\int_0^1x\\,e^x\\,dx$.", "answer": "1", "explanation": "∫ x eˣ dx = x eˣ − eˣ : de 0 à 1, cela donne (e − e) − (0 − 1) = 1."},
        ],
    ),
)

MODULES = [C1, C2, C3, C4, *EXTRA]
# Boutons « Revoir la méthode pas à pas » vers les exercices guidés de chaque chapitre (tutorials.py)
TUTORIALS = with_guided(MODULES, {}, GUIDED_CHAPTERS)
apply_tutorials(MODULES, TUTORIALS)
TOTAL_MINUTES = sum(x["duration"] for m in MODULES for x in m["lessons"])
HOURS = round(TOTAL_MINUTES / 60)

COURSE = {
    "title": "Analyse : Terminale C",
    "category": "Mathématiques",
    "price": 0,
    "description": f"""Niveau : classe de Terminale C
Durée estimée : environ {HOURS} heures, avec les exercices

Objectifs pédagogiques
• Calculer des limites, lever des indéterminations et utiliser le théorème des valeurs intermédiaires.
• Dériver, étudier les variations d'une fonction et résoudre des problèmes d'optimisation.
• Maîtriser le logarithme népérien et l'exponentielle.
• Calculer des intégrales, des aires et des valeurs moyennes.
• Résoudre des équations différentielles y' = ay + b et y'' + ω²y = 0.
• Étudier une fonction complètement : convexité, points d'inflexion, asymptotes obliques.

Prérequis : calcul algébrique, fonctions usuelles, équations et inéquations.

Chaque chapitre contient une leçon, des exemples résolus, des exercices avec indices et solutions masquées, des défis (Bronze, Argent) et un quiz auto-corrigé. Le dernier quiz est chronométré (seuil de réussite : 70 %).""",
}


def validate() -> list[str]:
    return validate_modules(MODULES) + problems(
        [x for m in MODULES for x in m["lessons"]], TUTORIALS
    )
