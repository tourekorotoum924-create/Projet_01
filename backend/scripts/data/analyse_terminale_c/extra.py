"""Analyse : chapitres 5 et 6 (équations différentielles, étude de fonctions et convexité)."""

from scripts.data.common import chapter, lesson, quiz
from scripts.data.common import question as q

C5 = chapter(
    "Chapitre 5 : Équations différentielles",
    "Équations y' = ay + b et y'' + ω²y = 0, avec conditions initiales.",
    [
        lesson("5.1 Leçon : équations différentielles linéaires", 25, r"""
ÉQUATION $y'=ay$ ($a$ réel)
Les solutions sont $y(x)=Ce^{ax}$, $C$ constante réelle. Avec une condition $y(x_0)=y_0$, la solution est unique.

ÉQUATION $y'=ay+b$ ($a\neq0$)
Une solution constante est $y=-\dfrac ba$. Les solutions sont $y(x)=Ce^{ax}-\dfrac ba$.

ÉQUATION $y''+\omega^2y=0$ ($\omega>0$)
Les solutions sont $y(x)=A\cos(\omega x)+B\sin(\omega x)$. Les conditions $y(0)$ et $y'(0)$ déterminent $A$ et $B$ : $A=y(0)$ et $B=\dfrac{y'(0)}{\omega}$.

MÉTHODE
1. Reconnaître le type d'équation. 2. Écrire la solution générale. 3. Utiliser la condition initiale pour déterminer les constantes. 4. Vérifier en dérivant.
"""),
        lesson("5.2 Exemples résolus pas à pas", 20, r"""
EXEMPLE 1 : $y'=2y$ et $y(0)=3$
$y=Ce^{2x}$ et $C=3$ : $y=3e^{2x}$.

EXEMPLE 2 : $y'=-y+4$ et $y(0)=1$
Solution constante $y=4$ ; $y=Ce^{-x}+4$ ; $1=C+4$ donc $C=-3$ : $y=4-3e^{-x}$ (la limite en $+\infty$ est 4).

EXEMPLE 3 : $y''+4y=0$, $y(0)=1$, $y'(0)=2$
$\omega=2$ : $A=1$ et $B=\frac22=1$. $y=\cos2x+\sin2x$.
"""),
        lesson("5.3 Exercices corrigés et défis", 35, r"""
EXERCICE 1 · Niveau facile
Résoudre $y'-3y=0$ avec $y(1)=e^3$.
Indice 1 : $y=Ce^{3x}$.
—— SOLUTION ——
$Ce^3=e^3$ donc $C=1$ : $y=e^{3x}$.

EXERCICE 2 · Niveau moyen
Résoudre $y'+2y=6$ avec $y(0)=0$.
Indice 1 : mettez sous la forme $y'=-2y+6$.
—— SOLUTION ——
Solution constante $y=3$ ; $y=Ce^{-2x}+3$ ; $C=-3$ : $y=3-3e^{-2x}$.

EXERCICE 3 · Niveau difficile
Résoudre $y''+9y=0$ avec $y(0)=0$ et $y'(0)=3$.
Indice 1 : $\omega=3$.
—— SOLUTION ——
$A=0$ et $B=\frac33=1$ : $y=\sin3x$.

DÉFI BRONZE
Vérifier que $y=e^{-x}\cdot5$ est solution de $y'+y=0$.
Indice 1 : dérivez.
—— SOLUTION ——
$y'=-5e^{-x}=-y$ donc $y'+y=0$ ✓.

DÉFI ARGENT
Un objet à 90 °C est placé dans une pièce à 20 °C. Sa température suit $T'=-k(T-20)$. Après 10 minutes, $T=50$. Trouver $k$.
Indice 1 : $T-20$ vérifie $y'=-ky$.
—— SOLUTION ——
$T(t)=20+70e^{-kt}$. $50=20+70e^{-10k}$ donne $e^{-10k}=\frac37$, donc $k=\frac{\ln(7/3)}{10}\approx0{,}0847$.
"""),
    ],
    quiz(
        "Quiz du chapitre 5 : équations différentielles",
        "Solutions générales et conditions initiales.",
        [
            q("Quelles sont les solutions de $y'=3y$ ?", ["Ce^{3x}", "Ce^{x/3}", "3Cx", "C + 3x"], "Ce^{3x}", "y' = ay a pour solutions Ce^{ax}."),
            q("Quelle est la limite en $+\\infty$ de $4-3e^{-x}$ ?", ["4", "0", "-3", "+∞"], "4", "e^{−x} tend vers 0."),
            q("Quelles sont les solutions de $y''+\\omega^2y=0$ ?", ["A cos(ωx) + B sin(ωx)", "Ce^{ωx}", "A e^{ωx} + B e^{−ωx}", "Aωx + B"], "A cos(ωx) + B sin(ωx)", "Équation de l'oscillateur harmonique."),
            q("La solution de $y'=y$ avec $y(0)=1$ est :", ["e^x", "x + 1", "1/x", "cos x"], "e^x", "C = 1."),
            # Banque élargie : 8 questions tirées au hasard à chaque tentative
            {"kind": "number", "question": "$y$ est solution de $y'=-y$ avec $y(0)=5$. Que vaut $y(\\ln5)$ ?", "answer": "1", "explanation": "y(x) = 5e^{−x}, donc y(ln 5) = 5 × 1/5 = 1."},
            {"kind": "number", "question": "Quelle est la solution constante de $y'=2y+6$ ?", "answer": "-3", "explanation": "Une constante k vérifie 0 = 2k + 6, donc k = −3."},
            {"kind": "number", "question": "$y$ est solution de $y'+3y=0$ avec $y(0)=2$. Que vaut $y'(0)$ ?", "answer": "-6", "explanation": "y′ = −3y, donc y′(0) = −3 × 2 = −6."},
            {"kind": "number", "question": "Les solutions de $y''+9y=0$ sont $A\\cos(\\omega x)+B\\sin(\\omega x)$ avec $\\omega>0$. Que vaut $\\omega$ ?", "answer": "3", "explanation": "ω² = 9, donc ω = 3."},
            {"kind": "number", "question": "$y$ est solution de $y''+4y=0$ avec $y(0)=1$ et $y'(0)=0$. Que vaut $y(\\pi/2)$ ?", "answer": "-1", "explanation": "y(x) = cos(2x), donc y(π/2) = cos π = −1."},
            {"kind": "number", "question": "Les solutions de $y'=ay$ sont les fonctions $Ce^{-2x}$. Que vaut $a$ ?", "answer": "-2", "explanation": "La dérivée de Ce^{−2x} vaut −2 × Ce^{−2x} : a = −2."},
            q("Les solutions de $y'=ay+b$ (avec $a\\ne0$) sont les fonctions :", ["Ce^{ax} − b/a", "Ce^{ax} + b/a", "Ce^{bx} − a/b", "ax + b"], "Ce^{ax} − b/a", "Solution générale de y′ = ay, plus la solution constante −b/a."),
            {"kind": "number", "question": "$y$ est solution de $y'=0{,}5\\,y$ avec $y(0)=4$. Que vaut $y(2\\ln2)$ ?", "answer": "8", "explanation": "y(x) = 4e^{0,5x}, donc y(2 ln 2) = 4e^{ln 2} = 8."},
        ],
    ),
)

C6 = chapter(
    "Chapitre 6 : Étude de fonctions et convexité",
    "Dérivée seconde, convexité, points d'inflexion, asymptotes obliques et étude complète.",
    [
        lesson("6.1 Leçon : convexité et plan d'étude", 25, r"""
CONVEXITÉ
Si $f''\ge0$ sur un intervalle, $f$ est convexe : sa courbe est au-dessus de ses tangentes. Si $f''\le0$, $f$ est concave : la courbe est sous ses tangentes.
Un point d'inflexion est un point où $f''$ s'annule en changeant de signe : la courbe traverse sa tangente.

ASYMPTOTE OBLIQUE
Si $\lim_{x\to\pm\infty}\big(f(x)-(ax+b)\big)=0$, la droite $y=ax+b$ est asymptote oblique.

PLAN D'ÉTUDE COMPLÈTE
1. Domaine de définition, parité ou périodicité éventuelles. 2. Limites aux bornes (asymptotes). 3. Dérivée, signe, tableau de variations. 4. Dérivée seconde, convexité, inflexions. 5. Tangentes remarquables et tracé.

CONSÉQUENCES DE LA CONVEXITÉ
Une fonction convexe est au-dessus de sa tangente en tout point. Exemple : $e^x\ge1+x$ (tangente en 0). Une fonction concave est sous sa tangente : $\ln x\le x-1$.
"""),
        lesson("6.2 Exemples résolus pas à pas", 20, r"""
EXEMPLE 1 : $f(x)=x^3-3x$
$f''(x)=6x$ : concave pour $x<0$, convexe pour $x>0$ ; point d'inflexion en $x=0$.

EXEMPLE 2 : asymptote oblique de $f(x)=x+\dfrac1x$
$f(x)-x=\frac1x\to0$ en $\pm\infty$ : la droite $y=x$ est asymptote oblique.

EXEMPLE 3 : $f(x)=xe^{-x}$
$f'(x)=(1-x)e^{-x}$ et $f''(x)=(x-2)e^{-x}$ : $f$ est concave sur $]-\infty,2]$, convexe ensuite ; point d'inflexion en $x=2$.
"""),
        lesson("6.3 Exercices corrigés et défis", 35, r"""
EXERCICE 1 · Niveau facile
Montrer que $\ln$ est concave sur $]0,+\infty[$.
Indice 1 : calculez la dérivée seconde.
—— SOLUTION ——
$(\ln x)''=-\frac1{x^2}<0$.

EXERCICE 2 · Niveau moyen
Donner l'asymptote oblique de $f(x)=\dfrac{x^2+1}{x}$.
Indice 1 : divisez.
—— SOLUTION ——
$f(x)=x+\frac1x$, asymptote $y=x$.

EXERCICE 3 · Niveau difficile
Montrer que $e^x\ge1+x$ pour tout réel $x$.
Indice 1 : $e^x$ est convexe ; tangente en 0 ?
—— SOLUTION ——
$(e^x)''=e^x>0$ : $e^x$ est convexe, donc au-dessus de sa tangente en 0, qui est $y=1+x$.

DÉFI BRONZE
Étudier les variations de $f(x)=x^2e^{-x}$.
Indice 1 : $f'(x)=x(2-x)e^{-x}$.
—— SOLUTION ——
$f$ décroît sur $]-\infty,0]$, croît sur $[0,2]$, décroît sur $[2,+\infty[$ ; $f(0)=0$ et $f(2)=\frac4{e^2}$ ; $\lim_{+\infty}f=0$.

DÉFI ARGENT
En utilisant la concavité de $\ln$, montrer que $\dfrac{a+b}2\ge\sqrt{ab}$ pour $a,b>0$.
Indice 1 : concavité : $\ln\frac{a+b}2\ge\frac{\ln a+\ln b}2$.
—— SOLUTION ——
$\ln\frac{a+b}2\ge\frac12\ln(ab)=\ln\sqrt{ab}$ et $\ln$ est croissante : $\frac{a+b}2\ge\sqrt{ab}$.
"""),
    ],
    quiz(
        "Examen final du cours d'analyse",
        "Équations différentielles, convexité et révisions.",
        [
            q("Si $f''\\ge0$ sur un intervalle, $f$ y est :", ["convexe", "concave", "décroissante", "constante"], "convexe", "Dérivée seconde positive : courbe au-dessus de ses tangentes."),
            q("La droite $y=x$ est asymptote oblique à :", ["x + 1/x", "x² + 1", "e^x", "ln x"], "x + 1/x", "f(x) − x = 1/x tend vers 0."),
            q("Quelle est la solution de $y'=y$ avec $y(0)=1$ ?", ["e^x", "x + 1", "cos x", "1/x"], "e^x", "C = 1."),
            q("Quelle inégalité est vraie pour tout réel $x$ ?", ["e^x ≥ 1 + x", "e^x ≤ 1 + x", "e^x ≥ 2x", "e^x ≤ x²"], "e^x ≥ 1 + x", "Convexité de l'exponentielle."),
            q("Que vaut $\\int_0^1 3x^2\\,dx$ ?", ["1", "3", "0", "1/3"], "1", "[x³]₀¹ = 1."),
            # Banque élargie : 8 questions tirées au hasard à chaque tentative
            {"kind": "number", "question": "$f(x)=x^3-3x^2$. Quelle est l'abscisse du point d'inflexion de sa courbe ?", "answer": "1", "explanation": "f″(x) = 6x − 6 s'annule en changeant de signe en x = 1."},
            {"kind": "number", "question": "La droite $y=2x+b$ est asymptote en $+\\infty$ à la courbe de $f(x)=\\dfrac{2x^2+3x+1}{x}$. Que vaut $b$ ?", "answer": "3", "explanation": "f(x) = 2x + 3 + 1/x et 1/x tend vers 0 : b = 3."},
            {"kind": "number", "question": "Combien de solutions réelles a l'équation $x^3-3x+1=0$ ?", "answer": "3", "explanation": "f(x) = x³ − 3x + 1 a un maximum f(−1) = 3 > 0 et un minimum f(1) = −1 < 0 : la courbe coupe trois fois l'axe."},
            {"kind": "number", "question": "Quel est le maximum de $x\\,e^{-x}$ sur $[0\\,;+\\infty[$ ? (valeur exacte, ou arrondi à 0,001)", "answer": "1/e", "explanation": "f′(x) = (1 − x)e^{−x} s'annule en x = 1 : maximum f(1) = 1/e ≈ 0,368."},
            q("La courbe d'une fonction convexe est :", ["au-dessus de ses tangentes", "au-dessous de ses tangentes", "toujours croissante", "une droite"], "au-dessus de ses tangentes", "C'est une caractérisation de la convexité (par exemple eˣ ≥ 1 + x)."),
            {"kind": "number", "question": "Quel est le maximum de $\\ln x-x$ sur $]0\\,;+\\infty[$ ?", "answer": "-1", "explanation": "f′(x) = 1/x − 1 s'annule en x = 1 : maximum f(1) = 0 − 1 = −1."},
            {"kind": "number", "question": "La courbe de $f(x)=\\dfrac{x+1}{x-2}$ a une asymptote verticale d'équation $x=c$. Que vaut $c$ ?", "answer": "2", "explanation": "Le dénominateur s'annule en 2 alors que le numérateur vaut 3 : la limite y est infinie."},
        ],
        time_limit=20,
        max_attempts=2,
    ),
)

EXTRA = [C5, C6]
