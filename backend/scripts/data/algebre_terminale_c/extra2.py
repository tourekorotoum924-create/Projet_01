"""Algèbre : chapitres 8 et 9 (matrices 3×3, lois de probabilité continues)."""

from scripts.data.common import chapter, lesson, quiz
from scripts.data.common import question as q

C8 = chapter(
    "Chapitre 8 : Matrices carrées d'ordre 3",
    "Produit, déterminant (règle de Sarrus), inverse par la comatrice, systèmes 3×3 et puissances.",
    [
        lesson("8.1 Leçon : matrices 3×3 en détail", 30, r"""
MATRICES D'ORDRE 3
$A=\begin{pmatrix}a&b&c\\d&e&f\\g&h&i\end{pmatrix}$. La somme se fait terme à terme ; le produit $AB$ se fait « ligne par colonne » : le terme (ligne $i$, colonne $j$) vaut $\sum_k a_{ik}b_{kj}$. Le produit n'est pas commutatif. L'identité $I_3$ a des 1 sur la diagonale. La transposée ${}^tA$ échange lignes et colonnes.

DÉTERMINANT : RÈGLE DE SARRUS
$\det A=aei+bfg+cdh-ceg-bdi-afh$.
(On additionne les trois produits « diagonaux descendants » et on retranche les trois « montants ». La règle de Sarrus ne vaut que pour l'ordre 3.)
Développement selon une ligne : $\det A=a\begin{vmatrix}e&f\\h&i\end{vmatrix}-b\begin{vmatrix}d&f\\g&i\end{vmatrix}+c\begin{vmatrix}d&e\\g&h\end{vmatrix}$.
Propriétés : $\det(AB)=\det A\det B$ ; $\det(\lambda A)=\lambda^3\det A$ ; échanger deux lignes change le signe ; une matrice triangulaire a pour déterminant le produit de ses termes diagonaux.

INVERSIBILITÉ ET INVERSE
$A$ est inversible si et seulement si $\det A\neq0$. Alors $A^{-1}=\dfrac1{\det A}\,{}^t\operatorname{Com}(A)$, où la comatrice $\operatorname{Com}(A)$ contient les cofacteurs $C_{ij}=(-1)^{i+j}\times$ (déterminant 2×2 obtenu en supprimant la ligne $i$ et la colonne $j$).

SYSTÈMES 3×3
Méthode du pivot de Gauss : on élimine une inconnue puis une autre, jusqu'à un système triangulaire. Si $\det A\neq0$, la solution est unique : $X=A^{-1}B$.

PUISSANCES
Si $A=I+N$ avec $N^3=0$, alors $A^n=I+nN+\dfrac{n(n-1)}2N^2$ (formule du binôme, car $I$ commute avec $N$).
"""),
        lesson("8.2 Exemples résolus pas à pas", 25, r"""
EXEMPLE 1 : déterminant de $A=\begin{pmatrix}1&2&3\\0&1&4\\5&6&0\end{pmatrix}$
Sarrus : $aei=0$, $bfg=2\cdot4\cdot5=40$, $cdh=0$ ; $ceg=3\cdot1\cdot5=15$, $bdi=0$, $afh=1\cdot4\cdot6=24$.
$\det A=0+40+0-15-0-24=1$ : $A$ est inversible, et comme $\det A=1$, son inverse est $A^{-1}=\begin{pmatrix}-24&18&5\\20&-15&-4\\-5&4&1\end{pmatrix}$ (à vérifier par le produit $AA^{-1}=I$).

EXEMPLE 2 : système par substitution et pivot
$\begin{cases}x+y+z=6\\2x-y+z=3\\x+2y-z=2\end{cases}$
De la première : $z=6-x-y$. La deuxième devient $x-2y=-3$ et la troisième $2x+3y=8$. Alors $x=2y-3$ donne $7y=14$, soit $y=2$, $x=1$, $z=3$.
Vérification : $1+2+3=6$ ; $2-2+3=3$ ; $1+4-3=2$ ✓. (Le déterminant du système vaut 7, donc la solution est unique.)

EXEMPLE 3 : déterminant d'une matrice triangulaire
$\begin{vmatrix}2&1&0\\0&3&1\\0&0&4\end{vmatrix}=2\times3\times4=24$.
"""),
        lesson("8.3 Exercices corrigés et défis", 40, r"""
EXERCICE 1 · Niveau facile
Calculer le déterminant de $\begin{pmatrix}1&2&3\\4&5&6\\7&8&9\end{pmatrix}$. Est-elle inversible ?
Indice 1 : appliquez Sarrus.
Indice 2 : $45+84+96=225$ et $105+48+72=225$.
—— SOLUTION ——
$\det=225-225=0$ : la matrice n'est pas inversible (les lignes sont en progression arithmétique : $L_3-L_2=L_2-L_1$).

EXERCICE 2 · Niveau moyen
Résoudre $\begin{cases}x+y=3\\y+z=5\\x+z=4\end{cases}$.
Indice 1 : additionnez les trois équations.
—— SOLUTION ——
$2(x+y+z)=12$ donc $x+y+z=6$ ; alors $z=3$, $x=1$, $y=2$. Vérification : $1+2=3$, $2+3=5$, $1+3=4$ ✓.

EXERCICE 3 · Niveau difficile
Montrer que $A=\begin{pmatrix}1&1&0\\0&1&1\\0&0&1\end{pmatrix}$ vérifie $A^n=\begin{pmatrix}1&n&\frac{n(n-1)}2\\0&1&n\\0&0&1\end{pmatrix}$.
Indice 1 : $A=I+N$ avec $N=\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix}$ et $N^2=\begin{pmatrix}0&0&1\\0&0&0\\0&0&0\end{pmatrix}$, $N^3=0$.
—— SOLUTION ——
Par le binôme : $A^n=I+nN+\frac{n(n-1)}2N^2$, ce qui donne la matrice annoncée. Pour $n=3$ : $\begin{pmatrix}1&3&3\\0&1&3\\0&0&1\end{pmatrix}$.

DÉFI BRONZE
$A$ est une matrice 3×3 de déterminant 1. Que vaut $\det(2A)$ ?
Indice 1 : $\det(\lambda A)=\lambda^3\det A$.
—— SOLUTION ——
$8$.

DÉFI ARGENT
Calculer l'inverse de $D=\begin{pmatrix}2&0&0\\0&3&0\\0&0&4\end{pmatrix}$ et son déterminant.
Indice 1 : matrice diagonale.
—— SOLUTION ——
$\det D=24$ et $D^{-1}=\begin{pmatrix}\frac12&0&0\\0&\frac13&0\\0&0&\frac14\end{pmatrix}$.
"""),
    ],
    quiz(
        "Quiz du chapitre 8 : matrices 3×3",
        "Sarrus, inversibilité, systèmes.",
        [
            q("Que vaut le déterminant de la matrice identité $I_3$ ?", ["1", "0", "3", "-1"], "1", "Le produit des termes diagonaux (matrice triangulaire) vaut 1."),
            q("Que vaut $\\det(2A)$ si $A$ est d'ordre 3 et $\\det A=1$ ?", ["8", "2", "6", "1"], "8", "det(λA) = λ³ det A pour une matrice 3×3."),
            q("Une matrice 3×3 de déterminant nul est :", ["non inversible", "inversible", "égale à l'identité", "diagonale"], "non inversible", "Il faut un déterminant non nul."),
            q("Le système $\\begin{cases}x+y=3\\\\y+z=5\\\\x+z=4\\end{cases}$ a pour solution :", ["(1, 2, 3)", "(2, 1, 3)", "(3, 2, 1)", "(1, 3, 2)"], "(1, 2, 3)", "1+2 = 3 ; 2+3 = 5 ; 1+3 = 4."),
            # Banque élargie : 8 questions tirées au hasard à chaque tentative
            {"kind": "number", "question": "Quel est le déterminant de $\\begin{pmatrix}2&0&0\\\\0&3&0\\\\0&0&4\\end{pmatrix}$ ?", "answer": "24", "explanation": "Matrice diagonale : le déterminant est le produit des coefficients diagonaux, 2 × 3 × 4 = 24."},
            {"kind": "number", "question": "Quel est le déterminant de $\\begin{pmatrix}1&2&3\\\\0&1&4\\\\5&6&0\\end{pmatrix}$ ?", "answer": "1", "explanation": "Développement selon la 1re ligne : 1 × (0 − 24) − 2 × (0 − 20) + 3 × (0 − 5) = −24 + 40 − 15 = 1."},
            {"kind": "number", "question": "Quel est le déterminant de $\\begin{pmatrix}1&5&7\\\\0&2&9\\\\0&0&-3\\end{pmatrix}$ ?", "answer": "-6", "explanation": "Matrice triangulaire : produit des coefficients diagonaux, 1 × 2 × (−3) = −6."},
            {"kind": "number", "question": "Une matrice 3×3 a deux lignes égales. Que vaut son déterminant ?", "answer": "0", "explanation": "Deux lignes égales rendent les lignes liées : le déterminant est nul."},
            {"kind": "number", "question": "$A$ est d'ordre 3 et $\\det A=5$. Que vaut $\\det(A^{-1})$ ?", "answer": "1/5", "explanation": "A × A⁻¹ = I donne det A × det(A⁻¹) = 1, donc det(A⁻¹) = 1/5."},
            {"kind": "number", "question": "$A$ et $B$ sont d'ordre 3, avec $\\det A=2$ et $\\det B=3$. Que vaut $\\det(AB)$ ?", "answer": "6", "explanation": "det(AB) = det A × det B = 6."},
            {"kind": "number", "question": "Résous $\\begin{cases}x+y+z=6\\\\2x-y+z=3\\\\x+2y-z=2\\end{cases}$. Que vaut $z$ ?", "answer": "3", "explanation": "La solution est (1, 2, 3) : vérification 1 + 2 + 3 = 6, 2 − 2 + 3 = 3 et 1 + 4 − 3 = 2."},
            q("Échanger deux lignes d'une matrice carrée :", ["change le signe du déterminant", "ne change pas le déterminant", "double le déterminant", "annule le déterminant"], "change le signe du déterminant", "Le déterminant est alterné : une permutation de deux lignes le multiplie par −1."),
        ],
    ),
)

C9 = chapter(
    "Chapitre 9 : Lois de probabilité continues",
    "Densité, loi uniforme, loi exponentielle (absence de mémoire) et loi normale.",
    [
        lesson("9.1 Leçon : variables aléatoires continues", 30, r"""
DENSITÉ DE PROBABILITÉ
Une fonction $f$ continue (par morceaux) sur un intervalle $I$ est une densité si $f\ge0$ sur $I$ et $\int_If(x)\,dx=1$. Pour une variable $X$ de densité $f$ :
$P(a\le X\le b)=\int_a^bf(x)\,dx$ ; en particulier $P(X=a)=0$.
Espérance : $E(X)=\int xf(x)\,dx$. Fonction de répartition : $F(t)=P(X\le t)$.

LOI UNIFORME SUR $[a,b]$
Densité $f(x)=\dfrac1{b-a}$ sur $[a,b]$. $P(c\le X\le d)=\dfrac{d-c}{b-a}$ ; $E(X)=\dfrac{a+b}2$ ; $V(X)=\dfrac{(b-a)^2}{12}$.

LOI EXPONENTIELLE DE PARAMÈTRE $\lambda>0$
Densité $f(x)=\lambda e^{-\lambda x}$ sur $[0,+\infty[$. $P(X\le t)=1-e^{-\lambda t}$ ; $P(X>t)=e^{-\lambda t}$ ; $E(X)=\dfrac1\lambda$ ; $V(X)=\dfrac1{\lambda^2}$.
Absence de mémoire : $P_{X>s}(X>s+t)=P(X>t)$ — la loi exponentielle modélise la durée de vie d'un matériel qui ne vieillit pas.

LOI NORMALE $\mathcal N(\mu,\sigma^2)$
Courbe « en cloche » symétrique autour de $\mu$. Si $X\sim\mathcal N(\mu,\sigma^2)$, alors $Z=\dfrac{X-\mu}\sigma\sim\mathcal N(0,1)$.
Valeurs à retenir : $P(\mu-\sigma\le X\le\mu+\sigma)\approx0{,}683$ ; $P(\mu-2\sigma\le X\le\mu+2\sigma)\approx0{,}954$ ; $P(\mu-3\sigma\le X\le\mu+3\sigma)\approx0{,}997$ ; $P(|Z|\le1{,}96)\approx0{,}95$.
"""),
        lesson("9.2 Exemples résolus pas à pas", 25, r"""
EXEMPLE 1 : loi uniforme sur $[0,10]$
$P(2\le X\le5)=\frac3{10}$ ; $E(X)=5$ ; $V(X)=\frac{100}{12}=\frac{25}3$.

EXEMPLE 2 : durée de vie d'une ampoule, loi exponentielle de paramètre $\lambda=0{,}001$ (en heures)
$P(X>1000)=e^{-1}\approx0{,}368$ ; durée de vie moyenne $E(X)=\frac1{0{,}001}=1000$ heures.

EXEMPLE 3 : loi normale
Un quotient intellectuel suit $\mathcal N(100,15^2)$ : $P(85\le X\le115)\approx0{,}683$ et $P(70\le X\le130)\approx0{,}954$.

EXEMPLE 4 : une fonction est-elle une densité ?
$f(x)=\frac x2$ sur $[0,2]$ : $f\ge0$ et $\int_0^2\frac x2\,dx=\left[\frac{x^2}4\right]_0^2=1$ : c'est une densité.
"""),
        lesson("9.3 Exercices corrigés et défis", 40, r"""
EXERCICE 1 · Niveau facile
$X$ suit la loi uniforme sur $[1,5]$. Calculer $P(X>4)$ et $E(X)$.
Indice 1 : longueur favorable sur longueur totale.
—— SOLUTION ——
$P(X>4)=\frac{1}{4}$ et $E(X)=3$.

EXERCICE 2 · Niveau moyen
$X$ suit la loi exponentielle de paramètre 2. Calculer $P(X\le1)$ et $E(X)$.
Indice 1 : $P(X\le t)=1-e^{-\lambda t}$.
—— SOLUTION ——
$P(X\le1)=1-e^{-2}\approx0{,}8647$ et $E(X)=\frac12$.

EXERCICE 3 · Niveau difficile
Démontrer l'absence de mémoire de la loi exponentielle.
Indice 1 : $P_{X>s}(X>s+t)=\dfrac{P(X>s+t)}{P(X>s)}$.
—— SOLUTION ——
$\dfrac{e^{-\lambda(s+t)}}{e^{-\lambda s}}=e^{-\lambda t}=P(X>t)$.

DÉFI BRONZE
Pour quelle valeur de $k$ la fonction $f(x)=kx$ est-elle une densité sur $[0,2]$ ? Calculer alors $P(X\le1)$.
Indice 1 : $\int_0^2kx\,dx=2k$.
—— SOLUTION ——
$2k=1$ donc $k=\frac12$ ; $P(X\le1)=\int_0^1\frac x2dx=\frac14$.

DÉFI ARGENT
Calculer la médiane $m$ de la loi exponentielle de paramètre $\lambda$ (c'est-à-dire $P(X\le m)=\frac12$) et $E(X)$ pour la densité $\frac x2$ sur $[0,2]$.
Indice 1 : $1-e^{-\lambda m}=\frac12$.
—— SOLUTION ——
$e^{-\lambda m}=\frac12$ donc $m=\dfrac{\ln2}{\lambda}$ (inférieure à la moyenne $\frac1\lambda$). Pour la densité $\frac x2$ : $E(X)=\int_0^2x\cdot\frac x2dx=\frac12\cdot\frac83=\frac43$.
"""),
    ],
    quiz(
        "Examen final du cours d'algèbre",
        "Matrices, statistiques, probabilités discrètes et continues.",
        [
            q("Que vaut $P(X>t)$ pour la loi exponentielle de paramètre $\\lambda$ ?", ["e^{−λt}", "1 − e^{−λt}", "λe^{−λt}", "e^{λt}"], "e^{−λt}", "C'est la fonction de survie."),
            q("Quelle est l'espérance de la loi uniforme sur $[2,8]$ ?", ["5", "6", "4", "3"], "5", "(a + b)/2 = 5."),
            q("Pour une variable $X$ de densité $f$, que vaut $P(X=a)$ ?", ["0", "f(a)", "1", "dépend de a"], "0", "Une intégrale sur un intervalle de longueur nulle."),
            q("Pour $X\\sim\\mathcal N(\\mu,\\sigma^2)$, quelle valeur approche $P(\\mu-2\\sigma\\le X\\le\\mu+2\\sigma)$ ?", ["0,954", "0,683", "0,997", "0,5"], "0,954", "Règle 68 – 95 – 99,7."),
            q("Que vaut $\\det(2A)$ si $A$ est 3×3 et $\\det A=1$ ?", ["8", "2", "6", "1"], "8", "det(λA) = λ³ det A."),
            q("Que vaut $E(X)$ pour $X\\sim\\mathcal B(20;0{,}5)$ ?", ["10", "5", "20", "0,5"], "10", "np = 10."),
            # Banque élargie : 8 questions tirées au hasard à chaque tentative
            {"kind": "number", "question": "$X$ suit la loi uniforme sur $[0\\,;10]$. Que vaut $P(2\\le X\\le5)$ ?", "answer": "0,3", "explanation": "P = (5 − 2)/(10 − 0) = 3/10 = 0,3."},
            {"kind": "number", "question": "$X$ suit la loi exponentielle de paramètre $\\lambda=0{,}5$. Quelle est son espérance ?", "answer": "2", "explanation": "E(X) = 1/λ = 1/0,5 = 2."},
            {"kind": "number", "question": "$X$ suit la loi exponentielle de paramètre $\\lambda=\\ln2$. Que vaut $P(X>1)$ ?", "answer": "1/2", "explanation": "P(X > 1) = e^{−ln 2} = 1/2."},
            {"kind": "number", "question": "$f(x)=kx$ sur $[0\\,;2]$ (et 0 ailleurs) est une densité. Que vaut $k$ ?", "answer": "1/2", "explanation": "∫₀² kx dx = 2k doit valoir 1, donc k = 1/2."},
            {"kind": "number", "question": "$X$ suit la loi uniforme sur $[2\\,;8]$. Que vaut $V(X)$ ?", "answer": "3", "explanation": "V(X) = (b − a)²/12 = 36/12 = 3."},
            q("On dit que la loi exponentielle est « sans mémoire » car, pour $s,t\\ge0$ :", ["P(X > s + t | X > s) = P(X > t)", "P(X > s + t) = P(X > s) + P(X > t)", "P(X > t) = 1 − t", "E(X) = 0"], "P(X > s + t | X > s) = P(X > t)", "e^{−λ(s+t)}/e^{−λs} = e^{−λt} : avoir déjà « duré » s ne change pas la loi de la durée restante."),
        ],
        time_limit=20,
        max_attempts=2,
    ),
)

EXTRA2 = [C8, C9]
