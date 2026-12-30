"""Algèbre : chapitres 5 à 7 (matrices, statistiques, probabilités)."""

from scripts.data.common import chapter, lesson, quiz
from scripts.data.common import question as q

C5 = chapter(
    "Chapitre 5 : Matrices et systèmes linéaires",
    "Calcul matriciel, déterminant, inverse d'une matrice 2×2 et résolution de systèmes.",
    [
        lesson("5.1 Leçon : calcul matriciel", 25, r"""
MATRICES CARRÉES D'ORDRE 2
$A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$. La somme se fait terme à terme ; le produit se fait « ligne par colonne » :
$\begin{pmatrix}a&b\\c&d\end{pmatrix}\begin{pmatrix}a'&b'\\c'&d'\end{pmatrix}=\begin{pmatrix}aa'+bc'&ab'+bd'\\ca'+dc'&cb'+dd'\end{pmatrix}$.
Attention : en général $AB\neq BA$. La matrice identité $I=\begin{pmatrix}1&0\\0&1\end{pmatrix}$ vérifie $AI=IA=A$.

DÉTERMINANT ET INVERSE
$\det A=ad-bc$. La matrice $A$ est inversible si et seulement si $\det A\neq0$, et alors
$A^{-1}=\dfrac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.
On a $\det(AB)=\det A\det B$.

SYSTÈMES LINÉAIRES
Le système $\begin{cases}ax+by=e\\cx+dy=f\end{cases}$ s'écrit $AX=B$. Si $\det A\neq0$, il a une unique solution $X=A^{-1}B$, donnée par les formules de Cramer :
$x=\dfrac{ed-bf}{\det A}$ et $y=\dfrac{af-ec}{\det A}$.
Si $\det A=0$, le système n'a soit aucune solution, soit une infinité.

PUISSANCES
$A^n=A\times\dots\times A$. On conjecture une formule pour $A^n$ puis on la démontre par récurrence.
"""),
        lesson("5.2 Exemples résolus pas à pas", 20, r"""
EXEMPLE 1 : produit non commutatif
$A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$ et $B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ : $AB=\begin{pmatrix}2&1\\4&3\end{pmatrix}$ et $BA=\begin{pmatrix}3&4\\1&2\end{pmatrix}$ : $AB\neq BA$.

EXEMPLE 2 : inverse
$\det A=4-6=-2$ et $A^{-1}=-\dfrac12\begin{pmatrix}4&-2\\-3&1\end{pmatrix}=\begin{pmatrix}-2&1\\\frac32&-\frac12\end{pmatrix}$.

EXEMPLE 3 : système $\begin{cases}2x+y=5\\x+3y=5\end{cases}$
$\det=6-1=5$ ; $x=\dfrac{5\cdot3-1\cdot5}{5}=2$ et $y=\dfrac{2\cdot5-5\cdot1}{5}=1$. Vérification : $4+1=5$ et $2+3=5$ ✓.
"""),
        lesson("5.3 Exercices corrigés et défis", 35, r"""
EXERCICE 1 · Niveau facile
Inverser $A=\begin{pmatrix}2&1\\1&1\end{pmatrix}$.
Indice 1 : calculez d'abord $\det A$.
—— SOLUTION ——
$\det A=1$ et $A^{-1}=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$.

EXERCICE 2 · Niveau moyen
Résoudre $\begin{cases}x+2y=4\\3x+y=7\end{cases}$.
Indice 1 : $\det=1-6=-5$.
—— SOLUTION ——
$x=\dfrac{4\cdot1-2\cdot7}{-5}=2$ et $y=\dfrac{1\cdot7-4\cdot3}{-5}=1$. Vérification : $2+2=4$ et $6+1=7$ ✓.

EXERCICE 3 · Niveau difficile
Montrer par récurrence que $\begin{pmatrix}1&1\\0&1\end{pmatrix}^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}$.
Indice 1 : à l'hérédité, multipliez par $\begin{pmatrix}1&1\\0&1\end{pmatrix}$.
—— SOLUTION ——
$n=1$ : vrai. Si vrai au rang $n$ : $\begin{pmatrix}1&n\\0&1\end{pmatrix}\begin{pmatrix}1&1\\0&1\end{pmatrix}=\begin{pmatrix}1&n+1\\0&1\end{pmatrix}$.

DÉFI BRONZE
La matrice $\begin{pmatrix}1&2\\2&4\end{pmatrix}$ est-elle inversible ?
Indice 1 : déterminant.
—— SOLUTION ——
$\det=4-4=0$ : non.

DÉFI ARGENT
$M=\begin{pmatrix}1&1\\1&0\end{pmatrix}$. Calculer $M^5$ et reconnaître les nombres.
Indice 1 : calculez $M^2$, $M^3$, ... de proche en proche.
—— SOLUTION ——
$M^n=\begin{pmatrix}F_{n+1}&F_n\\F_n&F_{n-1}\end{pmatrix}$ avec la suite de Fibonacci $1,1,2,3,5,8,\dots$ : $M^5=\begin{pmatrix}8&5\\5&3\end{pmatrix}$.
"""),
    ],
    quiz(
        "Quiz du chapitre 5 : matrices",
        "Déterminant, inverse et systèmes.",
        [
            q("Quel est le déterminant de $\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$ ?", ["-2", "2", "10", "-10"], "-2", "ad − bc = 4 − 6 = −2."),
            q("Une matrice carrée est inversible si et seulement si :", ["son déterminant est non nul", "son déterminant vaut 1", "elle est symétrique", "tous ses termes sont positifs"], "son déterminant est non nul", "Condition d'inversibilité."),
            q("En général, pour deux matrices $A$ et $B$ :", ["AB ≠ BA", "AB = BA toujours", "AB = 0", "A + B = AB"], "AB ≠ BA", "Le produit matriciel n'est pas commutatif."),
            q("Le système $\\begin{cases}2x+y=5\\\\x+3y=5\\end{cases}$ a pour solution :", ["(2, 1)", "(1, 2)", "(5, 0)", "(0, 5)"], "(2, 1)", "Formules de Cramer, avec det = 5."),
            # Banque élargie : 8 questions tirées au hasard à chaque tentative
            {"kind": "number", "question": "Quel est le déterminant de $\\begin{pmatrix}3&-1\\\\2&5\\end{pmatrix}$ ?", "answer": "17", "explanation": "ad − bc = 15 − (−2) = 17."},
            {"kind": "number", "question": "Pour quelle valeur de $m$ la matrice $\\begin{pmatrix}m&2\\\\3&6\\end{pmatrix}$ n'est-elle pas inversible ?", "answer": "1", "explanation": "det = 6m − 6 = 0 pour m = 1."},
            {"kind": "number", "question": "$A=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}$. Quel est le coefficient en haut à droite de $A^3$ ?", "answer": "6", "explanation": "Par récurrence, Aⁿ = (1 2n ; 0 1) : pour n = 3, le coefficient vaut 6."},
            {"kind": "number", "question": "$A=\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}$. Quel est le coefficient en bas à droite de $A^{-1}$ ?", "answer": "2", "explanation": "det A = 1, donc A⁻¹ = (1 −1 ; −1 2) : le coefficient en bas à droite vaut 2."},
            {"kind": "number", "question": "Résous $\\begin{cases}x+y=7\\\\x-y=1\\end{cases}$. Que vaut $x$ ?", "answer": "4", "explanation": "En additionnant : 2x = 8, donc x = 4 (et y = 3)."},
            {"kind": "number", "question": "Si $\\det A=3$, que vaut $\\det(A^2)$ ?", "answer": "9", "explanation": "det(AB) = det A × det B, donc det(A²) = 3² = 9."},
            q("Si $\\det A=0$, le système $AX=B$ :", ["n'a pas de solution unique", "a toujours une solution unique", "n'a jamais de solution", "a exactement deux solutions"], "n'a pas de solution unique", "A n'est pas inversible : selon B, il n'y a aucune solution ou une infinité."),
            {"kind": "number", "question": "Pour $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$, quel est le coefficient en bas à droite de $A^2$ ?", "answer": "22", "explanation": "Ligne 2 de A par colonne 2 de A : 3 × 2 + 4 × 4 = 22."},
        ],
    ),
)

C6 = chapter(
    "Chapitre 6 : Statistiques descriptives et ajustement affine",
    "Moyenne, médiane, variance, écart-type et droite de régression.",
    [
        lesson("6.1 Leçon : résumer une série statistique", 25, r"""
SÉRIE À UNE VARIABLE $x_1,\dots,x_N$
• Moyenne : $\bar x=\dfrac1N\sum x_i$ (avec des effectifs $n_i$ : $\bar x=\dfrac{\sum n_ix_i}{\sum n_i}$).
• Médiane : valeur qui partage la série ordonnée en deux moitiés de même effectif. Quartiles $Q_1$ et $Q_3$ : 25 % et 75 % de la série.
• Variance : $V=\dfrac1N\sum(x_i-\bar x)^2=\dfrac1N\sum x_i^2-\bar x^2$ ; écart-type : $\sigma=\sqrt V$.
Transformation affine $y=ax+b$ : $\bar y=a\bar x+b$, $V(y)=a^2V(x)$ et $\sigma_y=|a|\sigma_x$.

SÉRIE À DEUX VARIABLES $(x_i,y_i)$
• Covariance : $\operatorname{cov}(x,y)=\dfrac1N\sum(x_i-\bar x)(y_i-\bar y)=\dfrac1N\sum x_iy_i-\bar x\bar y$.
• Droite de régression de $y$ en $x$ (moindres carrés) : $y=ax+b$ avec $a=\dfrac{\operatorname{cov}(x,y)}{V(x)}$ et $b=\bar y-a\bar x$ ; elle passe par le point moyen $(\bar x,\bar y)$.
• Coefficient de corrélation : $r=\dfrac{\operatorname{cov}(x,y)}{\sigma_x\sigma_y}\in[-1,1]$ ; plus $|r|$ est proche de 1, meilleur est l'ajustement affine.
"""),
        lesson("6.2 Exemples résolus pas à pas", 20, r"""
EXEMPLE 1 : série $2,4,4,6,9$
Moyenne $\frac{25}{5}=5$ ; médiane 4 ; $V=\frac{9+1+1+1+16}{5}=5{,}6$ ; $\sigma\approx2{,}37$.
Avec l'autre formule : $\frac{4+16+16+36+81}5-25=30{,}6-25=5{,}6$ ✓.

EXEMPLE 2 : régression sur $(1,2),(2,3),(3,5),(4,6)$
$\bar x=2{,}5$ et $\bar y=4$. $\sum(x-\bar x)(y-\bar y)=3+0{,}5+0{,}5+3=7$ et $\sum(x-\bar x)^2=5$ : $a=1{,}4$ et $b=4-1{,}4\times2{,}5=0{,}5$. Droite : $y=1{,}4x+0{,}5$. Prévision pour $x=5$ : $7{,}5$.
"""),
        lesson("6.3 Exercices corrigés et défis", 35, r"""
EXERCICE 1 · Niveau facile
Moyenne et variance de $12,15,18,15,20$.
Indice 1 : calculez la moyenne, puis les écarts au carré.
—— SOLUTION ——
Moyenne $=\frac{80}5=16$ ; $V=\frac{16+1+4+1+16}5=7{,}6$.

EXERCICE 2 · Niveau moyen
Une classe a la note 10 (coefficient 2) et la note 14 (coefficient 3). Moyenne pondérée ?
Indice 1 : $\frac{\sum\text{coef}\times\text{note}}{\sum\text{coef}}$.
—— SOLUTION ——
$\frac{20+42}{5}=12{,}4$.

EXERCICE 3 · Niveau difficile
Une série a pour moyenne 8 et pour écart-type 3. On pose $y=2x+3$. Moyenne et écart-type de $y$ ?
Indice 1 : règles pour une transformation affine.
—— SOLUTION ——
$\bar y=19$ et $\sigma_y=6$.

DÉFI BRONZE
Quelle est la médiane de $3,9,4,7,5$ ?
Indice 1 : rangez dans l'ordre.
—— SOLUTION ——
Série ordonnée $3,4,5,7,9$ : médiane 5.

DÉFI ARGENT
Pour la série du chapitre (EXEMPLE 2), que signifie un coefficient de corrélation $r\approx0{,}99$ ? Calculez $r$.
Indice 1 : $V(y)=\frac{4+1+1+4}{4}=2{,}5$ et $V(x)=1{,}25$, $\operatorname{cov}=\frac74=1{,}75$.
—— SOLUTION ——
$r=\dfrac{1{,}75}{\sqrt{1{,}25}\sqrt{2{,}5}}=\dfrac{1{,}75}{1{,}7678}\approx0{,}99$ : les points sont presque alignés, l'ajustement affine est excellent.
"""),
    ],
    quiz(
        "Quiz du chapitre 6 : statistiques",
        "Moyenne, variance, régression.",
        [
            q("Quelle est la moyenne de $12,15,18,15,20$ ?", ["16", "15", "17", "18"], "16", "80/5 = 16."),
            q("Si $y=2x+3$, comment s'exprime l'écart-type ?", ["σ_y = 2σ_x", "σ_y = 2σ_x + 3", "σ_y = σ_x", "σ_y = 4σ_x"], "σ_y = 2σ_x", "La constante ne change pas la dispersion ; le facteur multiplie."),
            q("La droite de régression passe par :", ["le point moyen", "l'origine", "le point (1, 1)", "le point le plus haut"], "le point moyen", "b = ȳ − a x̄ équivaut à ȳ = a x̄ + b."),
            q("Un coefficient de corrélation proche de $-1$ indique :", ["une forte relation affine décroissante", "aucune relation", "une relation croissante", "une erreur de calcul"], "une forte relation affine décroissante", "|r| proche de 1 : points presque alignés ; signe − : pente négative."),
            # Banque élargie : 8 questions tirées au hasard à chaque tentative
            {"kind": "number", "question": "Quelle est la médiane de la série $3,8,5,10,7$ ?", "answer": "7", "explanation": "Série rangée : 3, 5, 7, 8, 10. La valeur du milieu est 7."},
            {"kind": "number", "question": "Quelle est la variance de la série $2,4,6$ ?", "answer": "8/3", "explanation": "Moyenne 4 ; V = (4 + 0 + 4)/3 = 8/3 ≈ 2,667."},
            {"kind": "number", "question": "Quel est l'écart-type de la série $1,3,5,7$ ?", "answer": "sqrt(5)", "explanation": "Moyenne 4 ; V = (9 + 1 + 1 + 9)/4 = 5, donc σ = √5 ≈ 2,236."},
            {"kind": "number", "question": "Une série a pour moyenne 12. On ajoute 5 à chaque valeur. Quelle est la nouvelle moyenne ?", "answer": "17", "explanation": "La moyenne de x + 5 vaut x̄ + 5 = 17."},
            {"kind": "number", "question": "On a $\\text{cov}(x,y)=6$ et $V(x)=3$. Quelle est la pente $a$ de la droite de régression de $y$ en $x$ ?", "answer": "2", "explanation": "a = cov(x, y)/V(x) = 6/3 = 2."},
            {"kind": "number", "question": "Le point moyen est $G(4\\,;\\,10)$ et la droite de régression de $y$ en $x$ a pour pente 2. Quelle est son ordonnée à l'origine ?", "answer": "2", "explanation": "La droite passe par G : b = ȳ − a x̄ = 10 − 2 × 4 = 2."},
            {"kind": "number", "question": "On a $\\sigma_x=2$, $\\sigma_y=5$ et $\\text{cov}(x,y)=8$. Que vaut le coefficient de corrélation $r$ ?", "answer": "0,8", "explanation": "r = cov(x, y)/(σₓ σᵧ) = 8/10 = 0,8."},
            q("Un ajustement affine est jugé pertinent lorsque :", ["|r| est proche de 1", "r est proche de 0", "la moyenne est grande", "la variance est nulle"], "|r| est proche de 1", "Plus |r| est proche de 1, plus le nuage est proche d'une droite."),
        ],
    ),
)

C7 = chapter(
    "Chapitre 7 : Variables aléatoires et loi binomiale",
    "Loi, espérance, variance, probabilités conditionnelles et schéma de Bernoulli.",
    [
        lesson("7.1 Leçon : variables aléatoires discrètes", 25, r"""
LOI D'UNE VARIABLE ALÉATOIRE
$X$ prend les valeurs $x_1,\dots,x_n$ avec les probabilités $p_i=P(X=x_i)$ ; on a $\sum p_i=1$.
• Espérance : $E(X)=\sum p_ix_i$. Linéarité : $E(aX+b)=aE(X)+b$.
• Variance : $V(X)=E(X^2)-E(X)^2$ ; $V(aX+b)=a^2V(X)$ ; écart-type $\sigma=\sqrt{V}$.

PROBABILITÉS CONDITIONNELLES
$P_A(B)=\dfrac{P(A\cap B)}{P(A)}$ ; formule des probabilités totales sur un système complet ; arbre pondéré (on multiplie le long d'une branche, on additionne les branches).

SCHÉMA DE BERNOULLI ET LOI BINOMIALE
On répète $n$ fois, de façon indépendante, une épreuve à deux issues (succès avec la probabilité $p$). Le nombre $X$ de succès suit la loi binomiale $\mathcal B(n,p)$ :
$P(X=k)=\binom nkp^k(1-p)^{n-k}$, $E(X)=np$, $V(X)=np(1-p)$.
"""),
        lesson("7.2 Exemples résolus pas à pas", 20, r"""
EXEMPLE 1 : un jeu
On mise 2 € et on lance un dé : si le 6 sort on reçoit 6 €. Gain $G=6-2=4$ avec la probabilité $\frac16$, et $-2$ sinon : $E(G)=4\cdot\frac16-2\cdot\frac56=\frac{4-10}6=-1$. Le jeu est défavorable : on perd 1 € en moyenne.

EXEMPLE 2 : tirage sans remise
Une urne contient 3 boules rouges et 2 bleues ; on tire deux boules. $P(\text{deux rouges})=\frac35\times\frac24=\frac3{10}$.

EXEMPLE 3 : loi binomiale
$X\sim\mathcal B(10;0{,}3)$ : $E(X)=3$ et $V(X)=10\times0{,}3\times0{,}7=2{,}1$.
"""),
        lesson("7.3 Exercices corrigés et défis", 35, r"""
EXERCICE 1 · Niveau facile
On lance une pièce équilibrée 4 fois. Probabilité d'obtenir exactement 2 piles ?
Indice 1 : loi binomiale $\mathcal B(4;\frac12)$.
—— SOLUTION ——
$\binom42\left(\frac12\right)^4=\frac6{16}=\frac38$.

EXERCICE 2 · Niveau moyen
$X$ prend les valeurs $-1,0,2$ avec les probabilités $0{,}2;\ 0{,}5;\ 0{,}3$. Calculer $E(X)$ et $V(X)$.
Indice 1 : calculez aussi $E(X^2)$.
—— SOLUTION ——
$E(X)=-0{,}2+0+0{,}6=0{,}4$ ; $E(X^2)=0{,}2+0+1{,}2=1{,}4$ ; $V(X)=1{,}4-0{,}16=1{,}24$.

EXERCICE 3 · Niveau difficile
Avec la variable précédente, calculer $E(3X+1)$ et $V(3X+1)$.
Indice 1 : règles pour $aX+b$.
—— SOLUTION ——
$E=3\times0{,}4+1=2{,}2$ et $V=9\times1{,}24=11{,}16$.

DÉFI BRONZE
Quel est le nombre moyen de succès pour $\mathcal B(20;0{,}5)$ ?
Indice 1 : $np$.
—— SOLUTION ——
10.

DÉFI ARGENT
On tire 5 fois avec remise dans une urne où la probabilité de succès est $0{,}2$. Probabilité d'au moins un succès ?
Indice 1 : événement contraire.
—— SOLUTION ——
$1-0{,}8^5=1-0{,}32768=0{,}67232$.
"""),
    ],
    quiz(
        "Quiz du chapitre 7 : variables aléatoires",
        "Espérance, variance, loi binomiale.",
        [
            q("Que vaut $E(X)$ pour $X\\sim\\mathcal B(20;0{,}5)$ ?", ["10", "5", "20", "0,5"], "10", "np = 10."),
            q("Que vaut $V(X)$ pour $X\\sim\\mathcal B(10;0{,}3)$ ?", ["2,1", "3", "0,21", "7"], "2,1", "np(1 − p) = 10×0,3×0,7 = 2,1."),
            q("$E(aX+b)=$ ?", ["aE(X) + b", "aE(X)", "a²E(X) + b", "E(X) + b"], "aE(X) + b", "L'espérance est linéaire."),
            q("Quelle est la moyenne de $12,15,18,15,20$ ?", ["16", "15", "17", "18"], "16", "80/5 = 16."),
            q("Une matrice carrée de déterminant nul est :", ["non inversible", "inversible", "égale à l'identité", "symétrique"], "non inversible", "Il faut un déterminant non nul."),
            # Banque élargie : 8 questions tirées au hasard à chaque tentative
            {"kind": "number", "question": "$X$ prend les valeurs 0, 1, 2 avec les probabilités 0,2 ; 0,5 ; 0,3. Que vaut $E(X)$ ?", "answer": "1,1", "explanation": "E(X) = 0 × 0,2 + 1 × 0,5 + 2 × 0,3 = 1,1."},
            {"kind": "number", "question": "$X$ prend les valeurs 0, 1, 2 avec les probabilités 0,2 ; 0,5 ; 0,3. Que vaut $V(X)$ ?", "answer": "0,49", "explanation": "E(X²) = 0,5 + 4 × 0,3 = 1,7 et V(X) = 1,7 − 1,1² = 0,49."},
            {"kind": "number", "question": "$X\\sim\\mathcal B(4;0{,}5)$. Que vaut $P(X=2)$ ?", "answer": "3/8", "explanation": "P(X = 2) = C(4, 2) × 0,5⁴ = 6/16 = 3/8 = 0,375."},
            {"kind": "number", "question": "$X\\sim\\mathcal B(3;0{,}2)$. Que vaut $P(X=0)$ ?", "answer": "0,512", "explanation": "P(X = 0) = 0,8³ = 0,512."},
            {"kind": "number", "question": "Si $E(X)=4$, que vaut $E(3X-2)$ ?", "answer": "10", "explanation": "E(aX + b) = aE(X) + b = 12 − 2 = 10."},
            {"kind": "number", "question": "Si $V(X)=2$, que vaut $V(3X+1)$ ?", "answer": "18", "explanation": "V(aX + b) = a²V(X) = 9 × 2 = 18 : la constante ne change pas la dispersion."},
            {"kind": "number", "question": "On lance 4 fois un dé équilibré. Quelle est la probabilité d'obtenir au moins un 6 ? (valeur exacte ou arrondi à 0,001)", "answer": "671/1296", "explanation": "Événement contraire : 1 − (5/6)⁴ = 1 − 625/1296 = 671/1296 ≈ 0,518."},
        ],
    ),
)

EXTRA = [C5, C6, C7]
