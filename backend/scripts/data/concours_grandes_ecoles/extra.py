"""Concours : chapitres 5 et 6 (matrices et suites, analyse approfondie)."""

from scripts.data.common import chapter, lesson, quiz
from scripts.data.common import question as q

C5 = chapter(
    "Chapitre 5 : Matrices, puissances et suites couplées",
    "Théorème de Cayley-Hamilton en ordre 2, calcul de puissances, systèmes de suites.",
    [
        lesson("5.1 Leçon : méthodes matricielles", 25, r"""
THÉORÈME DE CAYLEY-HAMILTON (ordre 2)
Pour $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ : $A^2-(a+d)A+(ad-bc)I=0$, c'est-à-dire $A^2-\operatorname{tr}(A)\,A+\det(A)\,I=0$.
Conséquences : si $\det A\neq0$, $A^{-1}=\dfrac1{\det A}\big(\operatorname{tr}(A)\,I-A\big)$ ; les puissances de $A$ s'expriment avec $I$ et $A$.

PUISSANCES : TROIS TECHNIQUES
1. Écrire $A=\lambda I+N$ avec $N^2=0$ : $A^n=\lambda^nI+n\lambda^{n-1}N$.
2. Trouver les valeurs propres $\lambda$ (racines de $\lambda^2-\operatorname{tr}(A)\lambda+\det A=0$) : si elles sont distinctes, $A^n=\lambda_1^nP_1+\lambda_2^nP_2$ où $P_1,P_2$ sont à déterminer avec $n=0$ et $n=1$.
3. Conjecturer puis prouver par récurrence.

SYSTÈMES DE SUITES
$\begin{cases}u_{n+1}=au_n+bv_n\\v_{n+1}=cu_n+dv_n\end{cases}$ s'écrit $X_{n+1}=AX_n$, donc $X_n=A^nX_0$. Souvent, des combinaisons comme $u_n+v_n$ et $u_n-v_n$ découplent le système.
"""),
        lesson("5.2 Exemples résolus pas à pas", 20, r"""
EXEMPLE 1 : Cayley-Hamilton pour $A=\begin{pmatrix}1&1\\1&0\end{pmatrix}$
$\operatorname{tr}A=1$ et $\det A=-1$ : $A^2=A+I$. On vérifie : $A^2=\begin{pmatrix}2&1\\1&1\end{pmatrix}=\begin{pmatrix}1&1\\1&0\end{pmatrix}+\begin{pmatrix}1&0\\0&1\end{pmatrix}$ ✓.

EXEMPLE 2 : $A=\begin{pmatrix}3&1\\0&2\end{pmatrix}$
Valeurs propres 3 et 2. La formule $A^n=\begin{pmatrix}3^n&3^n-2^n\\0&2^n\end{pmatrix}$ est exacte pour $n=1$ ; pour $n=2$ : $A^2=\begin{pmatrix}9&5\\0&4\end{pmatrix}$ et $3^2-2^2=5$ ✓.
"""),
        lesson("5.3 Exercices corrigés et défis", 40, r"""
EXERCICE 1 · Niveau facile
Calculer $A^3$ pour $A=\begin{pmatrix}2&1\\0&2\end{pmatrix}$.
Indice 1 : $A=2I+N$ avec $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ et $N^2=0$.
—— SOLUTION ——
$A^n=\begin{pmatrix}2^n&n2^{n-1}\\0&2^n\end{pmatrix}$ ; pour $n=3$ : $\begin{pmatrix}8&12\\0&8\end{pmatrix}$.

EXERCICE 2 · Niveau moyen
Montrer que $\det(A^n)=(\det A)^n$ et calculer $\det\left(\begin{pmatrix}1&1\\1&0\end{pmatrix}^{10}\right)$.
Indice 1 : $\det(AB)=\det A\det B$.
—— SOLUTION ——
$\det=(-1)^{10}=1$.

EXERCICE 3 · Niveau difficile
$u_0=1$, $v_0=0$, $u_{n+1}=2u_n+v_n$, $v_{n+1}=u_n+2v_n$. Exprimer $u_n$ et $v_n$.
Indice 1 : étudiez $s_n=u_n+v_n$ et $d_n=u_n-v_n$.
—— SOLUTION ——
$s_{n+1}=3s_n$ donc $s_n=3^n$ ; $d_{n+1}=d_n$ donc $d_n=1$. D'où $u_n=\dfrac{3^n+1}2$ et $v_n=\dfrac{3^n-1}2$. Vérification : $u_1=2$ et $v_1=1$ ✓.

DÉFI BRONZE
Pour $A=\begin{pmatrix}2&1\\1&1\end{pmatrix}$, calculer $\operatorname{tr}A$ et $\det A$.
Indice 1 : trace = somme de la diagonale.
—— SOLUTION ——
$\operatorname{tr}A=3$ et $\det A=1$.

DÉFI ARGENT
Avec ces valeurs, déduire $A^{-1}$ de Cayley-Hamilton.
Indice 1 : $A^2-3A+I=0$.
—— SOLUTION ——
$A(3I-A)=I$ donc $A^{-1}=3I-A=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$.
"""),
    ],
    quiz(
        "Quiz du chapitre 5 : matrices et suites couplées",
        "Cayley-Hamilton et puissances.",
        [
            q("Que vaut $\\det(A^{10})$ si $\\det A=-1$ ?", ["1", "-1", "10", "-10"], "1", "(−1)^10 = 1."),
            q("Cayley-Hamilton en ordre 2 s'écrit :", ["A² − tr(A)·A + det(A)·I = 0", "A² + A + I = 0", "A² = det(A)·A", "A² − I = 0"], "A² − tr(A)·A + det(A)·I = 0", "Le polynôme caractéristique annule la matrice."),
            q("Si $N^2=0$ et $A=2I+N$, alors $A^n=$ ?", ["2ⁿ·I + n·2ⁿ⁻¹·N", "2ⁿ·I + N", "2ⁿ·I", "n·2·N"], "2ⁿ·I + n·2ⁿ⁻¹·N", "Binôme de Newton, tous les termes en N² et au-delà sont nuls."),
            q("Pour $u_{n+1}=2u_n+v_n$ et $v_{n+1}=u_n+2v_n$, la somme $u_n+v_n$ est multipliée par :", ["3", "2", "1", "4"], "3", "s_{n+1} = 3u_n + 3v_n."),
            # Banque élargie : 8 questions tirées au hasard à chaque tentative
            {"kind": "number", "question": "$A=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$. Quel est le coefficient en haut à droite de $A^{10}$ ?", "answer": "10", "explanation": "Par récurrence, Aⁿ = (1 n ; 0 1)."},
            {"kind": "number", "question": "$A=\\begin{pmatrix}2&0\\\\0&3\\end{pmatrix}$. Quelle est la trace de $A^2$ ?", "answer": "13", "explanation": "A² = diag(4, 9) : trace 4 + 9 = 13."},
            {"kind": "number", "question": "Quelle est la plus grande valeur propre de $\\begin{pmatrix}1&2\\\\2&1\\end{pmatrix}$ ?", "answer": "3", "explanation": "Polynôme caractéristique (1 − λ)² − 4 = 0 : λ = 3 ou λ = −1."},
            {"kind": "number", "question": "$A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$. D'après Cayley-Hamilton, $A^2=aA+bI$. Que vaut $b$ ?", "answer": "-3", "explanation": "A² − tr(A)A + det(A)I = 0 avec tr A = 4 et det A = 3 : A² = 4A − 3I."},
            {"kind": "number", "question": "$u_0=1$, $v_0=0$, $u_{n+1}=2u_n+v_n$ et $v_{n+1}=u_n+2v_n$. Que vaut $u_3$ ?", "answer": "14", "explanation": "(u, v) : (1, 0) → (2, 1) → (5, 4) → (14, 13)."},
            {"kind": "number", "question": "Même suite couplée : que vaut $u_{10}-v_{10}$ ?", "answer": "1", "explanation": "u_{n+1} − v_{n+1} = uₙ − vₙ : la différence reste égale à u₀ − v₀ = 1."},
            {"kind": "number", "question": "$A$ est une matrice $2\\times2$ telle que $A^2=A$, avec $A\\ne I$. Que vaut $\\det A$ ?", "answer": "0", "explanation": "det(A)² = det(A), donc det A vaut 0 ou 1 ; s'il valait 1, A serait inversible et A = I. Donc det A = 0."},
            q("Si $P^{-1}AP=D$ avec $D$ diagonale, alors $A^n$ vaut :", ["P Dⁿ P⁻¹", "P⁻¹ Dⁿ P", "Dⁿ", "Pⁿ Dⁿ"], "P Dⁿ P⁻¹", "A = PDP⁻¹, et les P⁻¹P intermédiaires se simplifient dans Aⁿ."),
        ],
    ),
)

C6 = chapter(
    "Chapitre 6 : Analyse pour les concours : accroissements finis et suites itératives",
    "Théorème des accroissements finis, inégalités, suites définies par $u_{n+1}=f(u_n)$.",
    [
        lesson("6.1 Leçon : accroissements finis et suites itératives", 30, r"""
THÉORÈME DES ACCROISSEMENTS FINIS (TAF)
Si $f$ est continue sur $[a,b]$ et dérivable sur $]a,b[$, il existe $c\in]a,b[$ tel que $f(b)-f(a)=f'(c)(b-a)$.
INÉGALITÉ DES ACCROISSEMENTS FINIS : si $|f'|\le M$ sur l'intervalle, alors $|f(b)-f(a)|\le M|b-a|$.
Applications : $|\sin a-\sin b|\le|a-b|$ ; pour $0<a<b$ : $\dfrac{b-a}b<\ln\dfrac ba<\dfrac{b-a}a$.

SUITES $u_{n+1}=f(u_n)$
1. Chercher un intervalle stable $I$ ($f(I)\subset I$) contenant $u_0$.
2. Si $f$ est croissante : $(u_n)$ est monotone ; le sens se lit en comparant $u_0$ et $u_1$.
3. Une suite monotone et bornée converge vers un point fixe $\ell=f(\ell)$ (si $f$ est continue).
4. Si $|f'|\le k<1$ sur $I$ : $|u_{n+1}-\ell|\le k|u_n-\ell|$, d'où $|u_n-\ell|\le k^n|u_0-\ell|$ : convergence rapide, estimation de l'erreur.
"""),
        lesson("6.2 Exemples résolus pas à pas", 20, r"""
EXEMPLE 1 : $u_0=0$ et $u_{n+1}=\sqrt{2+u_n}$
$f(x)=\sqrt{2+x}$ est croissante et envoie $[0,2]$ dans $[0,2]$. $u_1=\sqrt2>u_0$ : la suite est croissante, majorée par 2, donc convergente. Le point fixe vérifie $\ell^2=2+\ell$, soit $\ell=2$ (l'autre racine est $-1$).

EXEMPLE 2 : méthode de Newton pour $\sqrt2$
$u_0=1$ et $u_{n+1}=\dfrac12\left(u_n+\dfrac2{u_n}\right)$ : $u_1=1{,}5$, $u_2=\frac{17}{12}\approx1{,}41667$, $u_3=\frac{577}{408}\approx1{,}414216$. La suite converge très vite vers $\sqrt2\approx1{,}414214$.
"""),
        lesson("6.3 Exercices corrigés et défis", 40, r"""
EXERCICE 1 · Niveau facile
Montrer que $|\sin a-\sin b|\le|a-b|$.
Indice 1 : $|\cos|\le1$ ; inégalité des accroissements finis.
—— SOLUTION ——
La dérivée de $\sin$ est $\cos$, bornée par 1 en valeur absolue.

EXERCICE 2 · Niveau moyen
Montrer que pour $x>0$ : $\ln(1+x)\le x$.
Indice 1 : TAF pour $\ln$ entre 1 et $1+x$, ou étudiez $g(x)=x-\ln(1+x)$.
—— SOLUTION ——
$g'(x)=1-\frac1{1+x}=\frac x{1+x}\ge0$ et $g(0)=0$ : $g\ge0$.

EXERCICE 3 · Niveau difficile
Pour $u_{n+1}=\dfrac12\left(u_n+\dfrac2{u_n}\right)$ et $u_0=1$, montrer que $u_n\ge\sqrt2$ pour $n\ge1$.
Indice 1 : AM-GM : $\frac12\left(u+\frac2u\right)\ge\sqrt{u\cdot\frac2u}=\sqrt2$.
—— SOLUTION ——
Pour tout $u>0$, l'inégalité arithmético-géométrique donne $u_{n+1}\ge\sqrt2$, donc $u_n\ge\sqrt2$ à partir de $n=1$.

DÉFI BRONZE
Quel est le point fixe positif de $f(x)=\sqrt{2+x}$ ?
Indice 1 : $\ell^2=\ell+2$.
—— SOLUTION ——
$\ell=2$.

DÉFI ARGENT
Pour $0<a<b$, montrer que $\dfrac{b-a}b<\ln\dfrac ba$.
Indice 1 : TAF pour $\ln$ sur $[a,b]$ : $\ln b-\ln a=\frac1c(b-a)$ avec $c<b$.
—— SOLUTION ——
Comme $0<c<b$, $\frac1c>\frac1b$, donc $\ln\frac ba=\frac{b-a}c>\frac{b-a}b$.
"""),
    ],
    quiz(
        "Examen final de préparation aux concours",
        "Synthèse : inégalités, sommes, dénombrement, raisonnements, matrices et suites.",
        [
            q("Quel est le minimum de $x+\\frac4x$ pour $x>0$ ?", ["4", "2", "8", "0"], "4", "AM-GM : 2√4 = 4, atteint en x = 2."),
            q("Que vaut $\\sum_{k=1}^{99}\\left(\\sqrt{k+1}-\\sqrt k\\right)$ ?", ["9", "10", "99", "1"], "9", "Télescopage : √100 − √1 = 9."),
            q("Combien de couples d'entiers $(x,y)$ vérifient $x^2-y^2=15$ ?", ["8", "4", "2", "16"], "8", "(±8, ±7) et (±4, ±1)."),
            q("Combien de comités de 3 personnes parmi 8 ?", ["56", "24", "336", "512"], "56", "C(8,3) = 56."),
            q("Quelle est la limite de $u_{n+1}=\\sqrt{2+u_n}$ avec $u_0=0$ ?", ["2", "√2", "1", "+∞"], "2", "Suite croissante majorée : point fixe ℓ² = ℓ + 2."),
            q("Que dit l'inégalité des accroissements finis si $|f'|\\le M$ ?", ["|f(b) − f(a)| ≤ M|b − a|", "f est croissante", "f est bornée par M", "f(b) = f(a)"], "|f(b) − f(a)| ≤ M|b − a|", "On borne la variation de f par M fois l'écart des abscisses."),
            # Banque élargie : 8 questions tirées au hasard à chaque tentative
            {"kind": "number", "question": "$u_0=1$ et $u_{n+1}=1+\\dfrac{1}{u_n}$. Quelle est la limite de $(u_n)$ ? (valeur exacte, ou arrondi à 0,001)", "answer": "(1+sqrt(5))/2", "explanation": "La limite ℓ > 0 vérifie ℓ = 1 + 1/ℓ, soit ℓ² − ℓ − 1 = 0 : ℓ = (1 + √5)/2 ≈ 1,618, le nombre d'or."},
            {"kind": "number", "question": "$u_0=1$ et $u_{n+1}=\\dfrac12\\left(u_n+\\dfrac{2}{u_n}\\right)$. Quelle est la limite de $(u_n)$ ?", "answer": "sqrt(2)", "explanation": "La limite vérifie ℓ = (ℓ + 2/ℓ)/2, soit ℓ² = 2 : c'est la méthode de Héron, ℓ = √2 ≈ 1,414."},
            {"kind": "number", "question": "Quel est le plus petit $k$ tel que $|\\sin a-\\sin b|\\le k|a-b|$ pour tous réels $a,b$ ?", "answer": "1", "explanation": "|cos| ≤ 1 donne k = 1 par les accroissements finis, et k ne peut pas être plus petit car (sin h)/h tend vers 1."},
            {"kind": "number", "question": "$u_0=0$ et $u_{n+1}=\\sqrt{u_n+6}$. Quelle est la limite de $(u_n)$ ?", "answer": "3", "explanation": "ℓ = √(ℓ + 6) donne ℓ² − ℓ − 6 = 0, soit ℓ = 3 (la racine −2 est exclue car ℓ ≥ 0)."},
            {"kind": "number", "question": "Quelle est la limite de $\\left(1+\\frac1n\\right)^n$ quand $n\\to+\\infty$ ? (valeur exacte, ou arrondi à 0,001)", "answer": "e", "explanation": "(1 + 1/n)ⁿ = e^{n ln(1 + 1/n)} et n ln(1 + 1/n) tend vers 1 : la limite est e ≈ 2,718."},
            q("$f$ est dérivable sur un intervalle $I$ stable par $f$, avec $|f'|\\le k<1$ sur $I$. Pour $u_0\\in I$, la suite $u_{n+1}=f(u_n)$ :", ["converge vers l'unique point fixe de f dans I", "diverge toujours", "est forcément constante", "converge toujours vers 0"], "converge vers l'unique point fixe de f dans I", "Les accroissements finis donnent |uₙ − ℓ| ≤ kⁿ |u₀ − ℓ|, qui tend vers 0."),
        ],
        time_limit=25,
        max_attempts=2,
    ),
)

EXTRA = [C5, C6]
