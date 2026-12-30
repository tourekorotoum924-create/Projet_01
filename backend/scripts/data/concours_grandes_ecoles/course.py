"""Cours « Préparation aux concours des grandes écoles scientifiques » : méthodes et problèmes."""

from scripts.data.common import chapter, lesson, quiz, validate_modules
from scripts.data.common import question as q
from scripts.data.concours_grandes_ecoles.extra import EXTRA

C1 = chapter(
    "Chapitre 1 : Inégalités et optimisation",
    "Inégalité arithmético-géométrique, Cauchy-Schwarz, inégalité triangulaire, techniques d'encadrement.",
    [
        lesson("1.1 Leçon : les grandes inégalités", 25, r"""
INÉGALITÉ ARITHMÉTICO-GÉOMÉTRIQUE (AM-GM)
Pour $a,b\ge0$ : $\dfrac{a+b}2\ge\sqrt{ab}$, avec égalité si et seulement si $a=b$. Plus généralement, pour $n$ réels positifs, la moyenne arithmétique est supérieure ou égale à la moyenne géométrique.
Conséquences : pour $x>0$, $x+\frac1x\ge2$ ; si $a+b=S$, alors $ab\le\frac{S^2}4$ ; si $ab=P$, alors $a+b\ge2\sqrt P$.

INÉGALITÉ DE CAUCHY-SCHWARZ
$(a_1b_1+\dots+a_nb_n)^2\le(a_1^2+\dots+a_n^2)(b_1^2+\dots+b_n^2)$, avec égalité si les vecteurs sont proportionnels.

INÉGALITÉ TRIANGULAIRE
$|a+b|\le|a|+|b|$ et $\big||a|-|b|\big|\le|a-b|$.

MÉTHODES
1. Faire apparaître un carré : $a^2+b^2\ge2ab$ car $(a-b)^2\ge0$.
2. Optimiser sous contrainte : choisir les facteurs pour que leur somme soit constante, puis AM-GM ; vérifier le cas d'égalité pour affirmer que le maximum est atteint.
3. Étudier une fonction (dérivée) lorsque l'astuce ne vient pas.
"""),
        lesson("1.2 Exemples résolus pas à pas", 20, r"""
EXEMPLE 1 : $x+\frac1x\ge2$ pour $x>0$
AM-GM : $\frac{x+1/x}2\ge\sqrt{x\cdot\frac1x}=1$. Égalité pour $x=1$.

EXEMPLE 2 : $(a+b+c)\left(\frac1a+\frac1b+\frac1c\right)\ge9$ pour $a,b,c>0$
Cauchy-Schwarz avec les vecteurs $(\sqrt a,\sqrt b,\sqrt c)$ et $\left(\frac1{\sqrt a},\frac1{\sqrt b},\frac1{\sqrt c}\right)$ : le produit scalaire vaut 3, donc le produit des sommes de carrés est au moins $3^2=9$.

EXEMPLE 3 : $a+b=1$ implique $ab\le\frac14$
$ab\le\left(\frac{a+b}2\right)^2=\frac14$, avec égalité pour $a=b=\frac12$.
"""),
        lesson("1.3 Exercices corrigés et défis", 40, r"""
EXERCICE 1 · Niveau facile
Minimum de $x+\dfrac4x$ pour $x>0$.
Indice 1 : AM-GM sur $x$ et $\frac4x$.
—— SOLUTION ——
$x+\frac4x\ge2\sqrt4=4$, avec égalité si $x=\frac4x$, soit $x=2$. Le minimum est 4.

EXERCICE 2 · Niveau moyen
Montrer que $a^2+b^2+c^2\ge ab+bc+ca$ pour tous réels.
Indice 1 : considérez $(a-b)^2+(b-c)^2+(c-a)^2\ge0$.
—— SOLUTION ——
$(a-b)^2+(b-c)^2+(c-a)^2=2(a^2+b^2+c^2)-2(ab+bc+ca)\ge0$.

EXERCICE 3 · Niveau difficile
Maximum de $xy$ pour $x,y>0$ avec $2x+3y=12$.
Indice 1 : appliquez AM-GM à $2x$ et $3y$, dont la somme est constante.
—— SOLUTION ——
$2x\cdot3y\le\left(\frac{12}2\right)^2=36$, donc $xy\le6$. Égalité pour $2x=3y=6$, soit $x=3$ et $y=2$ : le maximum 6 est atteint.

DÉFI BRONZE
Montrer que $a+b\ge2$ si $a,b>0$ et $ab=1$.
Indice 1 : AM-GM.
—— SOLUTION ——
$a+b\ge2\sqrt{ab}=2$.

DÉFI ARGENT
Montrer que pour $x,y>0$ : $(x+y)\left(\dfrac1x+\dfrac1y\right)\ge4$.
Indice 1 : développez, puis utilisez $\frac xy+\frac yx\ge2$.
—— SOLUTION ——
$(x+y)\left(\frac1x+\frac1y\right)=2+\frac xy+\frac yx\ge2+2=4$.
"""),
    ],
    quiz(
        "Quiz du chapitre 1 : inégalités",
        "AM-GM, Cauchy-Schwarz, optimisation.",
        [
            q("Pour $x>0$, que peut-on dire de $x+\\frac1x$ ?", ["Il est supérieur ou égal à 2", "Il est inférieur ou égal à 2", "Il vaut toujours 2", "Il est négatif"], "Il est supérieur ou égal à 2", "AM-GM : égalité pour x = 1."),
            q("Quel est le minimum de $x+\\frac9x$ pour $x>0$ ?", ["6", "3", "9", "18"], "6", "2√9 = 6, atteint en x = 3."),
            q("L'inégalité $|a+b|\\le|a|+|b|$ s'appelle :", ["l'inégalité triangulaire", "l'inégalité de Bernoulli", "l'inégalité de Jensen", "le théorème de Rolle"], "l'inégalité triangulaire", "Elle exprime qu'un côté est plus court que la somme des deux autres."),
            q("Si $a+b=10$ avec $a,b\\ge0$, quel est le maximum de $ab$ ?", ["25", "10", "50", "100"], "25", "ab ≤ (10/2)² = 25, pour a = b = 5."),
            # Banque élargie : 8 questions tirées au hasard à chaque tentative
            {"kind": "number", "question": "Quel est le minimum de $x^2+\\dfrac{16}{x^2}$ pour $x\\ne0$ ?", "answer": "8", "explanation": "Inégalité arithmético-géométrique : x² + 16/x² ≥ 2√16 = 8, avec égalité pour x² = 4."},
            {"kind": "number", "question": "$a,b>0$ et $ab=9$. Quel est le minimum de $a+b$ ?", "answer": "6", "explanation": "a + b ≥ 2√(ab) = 6, avec égalité pour a = b = 3."},
            {"kind": "number", "question": "$x,y\\ge0$ et $x+y=1$. Quel est le minimum de $x^2+y^2$ ?", "answer": "1/2", "explanation": "x² + y² ≥ (x + y)²/2 = 1/2, avec égalité pour x = y = 1/2."},
            {"kind": "number", "question": "Quel est le maximum de $\\sin x\\cos x$ pour $x$ réel ?", "answer": "1/2", "explanation": "sin x cos x = (1/2) sin 2x ≤ 1/2, atteint pour x = π/4."},
            {"kind": "number", "question": "Quel est le minimum de $x+\\dfrac{1}{x-1}$ pour $x>1$ ?", "answer": "3", "explanation": "x + 1/(x − 1) = (x − 1) + 1/(x − 1) + 1 ≥ 2 + 1 = 3, avec égalité pour x = 2."},
            {"kind": "number", "question": "$a,b,c>0$ et $a+b+c=3$. Quel est le maximum de $abc$ ?", "answer": "1", "explanation": "Arithmético-géométrique : abc ≤ ((a + b + c)/3)³ = 1, avec égalité pour a = b = c = 1."},
            {"kind": "number", "question": "Quel est le minimum de $2^x+2^{-x}$ pour $x$ réel ?", "answer": "2", "explanation": "Avec t = 2ˣ > 0 : t + 1/t ≥ 2, avec égalité pour x = 0."},
            q("L'inégalité de Cauchy-Schwarz affirme que :", ["(Σ aᵢbᵢ)² ≤ (Σ aᵢ²)(Σ bᵢ²)", "Σ aᵢbᵢ ≥ (Σ aᵢ)(Σ bᵢ)", "|a + b| ≥ |a| + |b|", "(Σ aᵢ)² ≤ Σ aᵢ²"], "(Σ aᵢbᵢ)² ≤ (Σ aᵢ²)(Σ bᵢ²)", "C'est |u·v| ≤ ‖u‖ ‖v‖ écrit en coordonnées."),
        ],
    ),
)

C2 = chapter(
    "Chapitre 2 : Sommes, récurrences et suites",
    "Sommes télescopiques, sommes classiques, suites récurrentes linéaires d'ordre 2.",
    [
        lesson("2.1 Leçon : calculer des sommes et résoudre des récurrences", 25, r"""
SOMMES CLASSIQUES
$\sum_{k=1}^nk=\frac{n(n+1)}2$, $\ \sum_{k=1}^nk^2=\frac{n(n+1)(2n+1)}6$, $\ \sum_{k=1}^nk^3=\left(\frac{n(n+1)}2\right)^2$.

SOMMES TÉLESCOPIQUES
Si $a_k=b_{k+1}-b_k$, alors $\sum_{k=1}^na_k=b_{n+1}-b_1$. Exemples : $\frac1{k(k+1)}=\frac1k-\frac1{k+1}$ et $k\cdot k!=(k+1)!-k!$.

SUITES RÉCURRENTES LINÉAIRES D'ORDRE 2
Pour $u_{n+2}=pu_{n+1}+qu_n$, on forme l'équation caractéristique $r^2=pr+q$.
• Deux racines réelles distinctes $r_1,r_2$ : $u_n=A\,r_1^n+B\,r_2^n$.
• Racine double $r$ : $u_n=(A+Bn)\,r^n$.
Les constantes $A,B$ se déterminent avec $u_0$ et $u_1$.
(Pour $u_{n+2}=u_{n+1}+u_n$, on retrouve la suite de Fibonacci et le nombre d'or.)

CONSEIL
Après avoir trouvé une formule, vérifiez-la sur les premiers termes : c'est le meilleur filet de sécurité en concours.
"""),
        lesson("2.2 Exemples résolus pas à pas", 20, r"""
EXEMPLE 1 : $\sum_{k=1}^n\frac1{k(k+1)}$
$\sum_{k=1}^n\left(\frac1k-\frac1{k+1}\right)=1-\frac1{n+1}=\frac n{n+1}$.

EXEMPLE 2 : $\sum_{k=1}^{10}k^2=\frac{10\cdot11\cdot21}{6}=385$.

EXEMPLE 3 : $u_0=0$, $u_1=1$, $u_{n+2}=5u_{n+1}-6u_n$
Équation caractéristique $r^2=5r-6$ : $r=2$ ou $r=3$. $u_n=A2^n+B3^n$ avec $A+B=0$ et $2A+3B=1$ : $B=1$, $A=-1$. Donc $u_n=3^n-2^n$. Vérification : $u_2=5\cdot1-0=5=9-4$ ✓.
"""),
        lesson("2.3 Exercices corrigés et défis", 40, r"""
EXERCICE 1 · Niveau facile
Calculer $\sum_{k=1}^{20}k^3$.
Indice 1 : $\left(\frac{n(n+1)}2\right)^2$ avec $n=20$.
—— SOLUTION ——
$\left(\frac{20\cdot21}{2}\right)^2=210^2=44100$.

EXERCICE 2 · Niveau moyen
Calculer $\sum_{k=1}^{99}\dfrac1{\sqrt k+\sqrt{k+1}}$.
Indice 1 : multipliez par la quantité conjuguée : $\frac1{\sqrt k+\sqrt{k+1}}=\sqrt{k+1}-\sqrt k$.
—— SOLUTION ——
Somme télescopique : $\sqrt{100}-\sqrt1=9$.

EXERCICE 3 · Niveau difficile
$u_0=2$, $u_1=5$ et $u_{n+2}=4u_{n+1}-3u_n$. Exprimer $u_n$.
Indice 1 : $r^2=4r-3$ a pour racines 1 et 3.
Indice 2 : $u_n=A+B3^n$ avec $A+B=2$ et $A+3B=5$.
—— SOLUTION ——
$B=\frac32$, $A=\frac12$ : $u_n=\dfrac{1+3^{n+1}}{2}$. Vérification : $u_2=4\cdot5-3\cdot2=14$ et $\frac{1+27}{2}=14$ ✓.

DÉFI BRONZE
Calculer $\sum_{k=1}^{n}\left(\frac1k-\frac1{k+1}\right)$ pour $n=9$.
Indice 1 : télescopage.
—— SOLUTION ——
$1-\frac1{10}=\frac9{10}$.

DÉFI ARGENT
Montrer que $\sum_{k=1}^nk\cdot k!=(n+1)!-1$.
Indice 1 : $k\cdot k!=(k+1)!-k!$.
—— SOLUTION ——
La somme télescope en $(n+1)!-1!$. Pour $n=4$ : $1+4+18+96=119=120-1$ ✓.
"""),
    ],
    quiz(
        "Quiz du chapitre 2 : sommes et récurrences",
        "Sommes classiques et équation caractéristique.",
        [
            q("Que vaut $\\sum_{k=1}^5k^2$ ?", ["55", "15", "225", "30"], "55", "1 + 4 + 9 + 16 + 25 = 55."),
            q("Quelle est l'équation caractéristique de $u_{n+2}=u_{n+1}+u_n$ ?", ["r² = r + 1", "r² = r − 1", "r² = 2r", "r = 1"], "r² = r + 1", "On remplace u_{n+k} par r^k."),
            q("Que vaut $\\sum_{k=1}^{9}\\left(\\frac1k-\\frac1{k+1}\\right)$ ?", ["9/10", "1", "1/10", "10/9"], "9/10", "Télescopage : 1 − 1/10."),
            q("Que vaut $\\sum_{k=1}^nk$ ?", ["n(n+1)/2", "n²", "n(n−1)/2", "(n+1)²/2"], "n(n+1)/2", "Somme classique."),
            # Banque élargie : 8 questions tirées au hasard à chaque tentative
            {"kind": "number", "question": "Que vaut $\\sum_{k=1}^{10}k^3$ ?", "answer": "3025", "explanation": "Σ k³ = (n(n + 1)/2)² = 55² = 3 025."},
            {"kind": "number", "question": "Que vaut $\\sum_{k=0}^{6}\\binom6k$ ?", "answer": "64", "explanation": "Binôme de Newton avec a = b = 1 : (1 + 1)⁶ = 64."},
            {"kind": "number", "question": "Que vaut $\\sum_{k=1}^{20}(2k-1)$ ?", "answer": "400", "explanation": "La somme des n premiers nombres impairs vaut n² = 400."},
            {"kind": "number", "question": "$u_0=0$, $u_1=1$ et $u_{n+2}=5u_{n+1}-6u_n$. Que vaut $u_5$ ?", "answer": "211", "explanation": "Équation caractéristique r² = 5r − 6, racines 2 et 3 : uₙ = 3ⁿ − 2ⁿ, donc u₅ = 243 − 32 = 211."},
            {"kind": "number", "question": "Quelle est la limite de $\\sum_{k=1}^{n}\\dfrac{1}{k(k+1)}$ quand $n\\to+\\infty$ ?", "answer": "1", "explanation": "Télescopage : 1/(k(k + 1)) = 1/k − 1/(k + 1), donc la somme vaut 1 − 1/(n + 1)."},
            {"kind": "number", "question": "Quelle est la limite de $\\sum_{k=1}^{n}\\dfrac{1}{k(k+2)}$ quand $n\\to+\\infty$ ?", "answer": "3/4", "explanation": "1/(k(k + 2)) = (1/2)(1/k − 1/(k + 2)) : il reste (1/2)(1 + 1/2) = 3/4 à la limite."},
            {"kind": "number", "question": "Que vaut $\\sum_{k=0}^{10}2^k$ ?", "answer": "2047", "explanation": "Somme géométrique : (2¹¹ − 1)/(2 − 1) = 2 047."},
            q("Le terme général de la suite définie par $u_{n+2}=4u_{n+1}-4u_n$ est de la forme :", ["(A + Bn)·2ⁿ", "A·2ⁿ + B·(−2)ⁿ", "A·4ⁿ", "A + Bn"], "(A + Bn)·2ⁿ", "r² − 4r + 4 = (r − 2)² : la racine double 2 donne (A + Bn)2ⁿ."),
        ],
    ),
)

C3 = chapter(
    "Chapitre 3 : Dénombrement et probabilités",
    "Arrangements, combinaisons, binôme de Newton, probabilité conditionnelle, loi binomiale.",
    [
        lesson("3.1 Leçon : dénombrer et calculer des probabilités", 25, r"""
PRINCIPES
• Principe multiplicatif : $n_1$ choix puis $n_2$ choix donnent $n_1n_2$ possibilités.
• Permutations de $n$ objets distincts : $n!$.
• Combinaisons : $\binom nk=\dfrac{n!}{k!(n-k)!}$ choix non ordonnés de $k$ éléments parmi $n$ ; $\binom nk=\binom n{n-k}$.
• Mots de longueur $k$ sur $n$ lettres : $n^k$.

BINÔME DE NEWTON
$(a+b)^n=\sum_{k=0}^n\binom nka^kb^{n-k}$. En particulier $\sum_k\binom nk=2^n$.

PROBABILITÉS
En situation d'équiprobabilité, $P(A)=\frac{\text{cas favorables}}{\text{cas possibles}}$.
Probabilité conditionnelle : $P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}$ ; formule des probabilités totales ; formule de Bayes $P(A\mid B)=\dfrac{P(B\mid A)P(A)}{P(B)}$.
Événements indépendants : $P(A\cap B)=P(A)P(B)$.
Loi binomiale $\mathcal B(n,p)$ : $P(X=k)=\binom nkp^k(1-p)^{n-k}$.

ASTUCE
« Au moins un » se traite par l'événement contraire : $P(\text{au moins un})=1-P(\text{aucun})$.
"""),
        lesson("3.2 Exemples résolus pas à pas", 20, r"""
EXEMPLE 1 : choisir 3 personnes parmi 8 : $\binom83=56$.

EXEMPLE 2 : coefficient de $x^2$ dans $(1+x)^6$ : $\binom62=15$.

EXEMPLE 3 : somme de 7 avec deux dés
Couples favorables : $(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)$ : 6 sur 36, soit $\frac16$.

EXEMPLE 4 : loi binomiale
On lance 3 fois une pièce équilibrée : $P(X=2)=\binom32\left(\frac12\right)^3=\frac38$.
"""),
        lesson("3.3 Exercices corrigés et défis", 40, r"""
EXERCICE 1 · Niveau facile
Combien de comités de 2 hommes et 3 femmes parmi 5 hommes et 6 femmes ?
Indice 1 : choisissez les hommes, puis les femmes, et multipliez.
—— SOLUTION ——
$\binom52\binom63=10\times20=200$.

EXERCICE 2 · Niveau moyen
Probabilité d'obtenir au moins un six en lançant trois dés équilibrés.
Indice 1 : passez par l'événement contraire.
—— SOLUTION ——
$1-\left(\frac56\right)^3=1-\frac{125}{216}=\frac{91}{216}$.

EXERCICE 3 · Niveau difficile
Calculer $\sum_{k=0}^{10}\binom{10}k$.
Indice 1 : binôme avec $a=b=1$.
—— SOLUTION ——
$2^{10}=1024$.

DÉFI BRONZE
Combien de mots binaires de longueur 5 existe-t-il ?
Indice 1 : 2 choix par position.
—— SOLUTION ——
$2^5=32$.

DÉFI ARGENT
Une maladie touche 1 % de la population. Un test est positif pour 99 % des malades et, à tort, pour 5 % des personnes saines. Une personne a un test positif : quelle est la probabilité qu'elle soit malade ?
Indice 1 : formule de Bayes, avec $P(+)=0{,}01\times0{,}99+0{,}99\times0{,}05$.
—— SOLUTION ——
$P(+)=0{,}0099+0{,}0495=0{,}0594$ donc $P(M\mid+)=\frac{0{,}0099}{0{,}0594}=\frac16\approx16{,}7\ \%$ : un test positif ne signifie pas forcément être malade quand la maladie est rare.
"""),
    ],
    quiz(
        "Quiz du chapitre 3 : dénombrement et probabilités",
        "Combinaisons, binôme et probabilités.",
        [
            q("Que vaut $\\binom62$ ?", ["15", "12", "30", "36"], "15", "6!/(2!·4!) = 15."),
            q("Combien de permutations de 5 objets distincts ?", ["120", "25", "60", "5"], "120", "5! = 120."),
            q("Probabilité d'obtenir au moins une fois face en 3 lancers d'une pièce équilibrée :", ["7/8", "1/8", "3/8", "1/2"], "7/8", "1 − (1/2)³ = 7/8."),
            q("Pour $X\\sim\\mathcal B(3,\\frac12)$, que vaut $P(X=2)$ ?", ["3/8", "1/8", "1/4", "1/2"], "3/8", "C(3,2)·(1/2)³ = 3/8."),
            # Banque élargie : 8 questions tirées au hasard à chaque tentative
            {"kind": "number", "question": "Combien d'anagrammes distinctes a le mot CONCOURS ?", "answer": "10080", "explanation": "8 lettres dont C et O répétées deux fois : 8!/(2! × 2!) = 10 080."},
            {"kind": "number", "question": "Combien de parties a un ensemble à 10 éléments ?", "answer": "1024", "explanation": "Chaque élément est dedans ou non : 2¹⁰ = 1 024."},
            {"kind": "number", "question": "On lance deux dés équilibrés. Quelle est la probabilité que la somme vaille 7 ?", "answer": "1/6", "explanation": "6 issues favorables, (1, 6) à (6, 1), sur 36 : 1/6."},
            {"kind": "number", "question": "Combien de mains de 5 cartes peut-on former avec un jeu de 32 cartes ?", "answer": "201376", "explanation": "C(32, 5) = 201 376."},
            {"kind": "number", "question": "$A$ et $B$ sont indépendants, $P(A)=0{,}3$ et $P(B)=0{,}5$. Que vaut $P(A\\cup B)$ ?", "answer": "0,65", "explanation": "P(A ∪ B) = 0,3 + 0,5 − 0,3 × 0,5 = 0,65."},
            {"kind": "number", "question": "On choisit au hasard l'une de deux urnes. L'urne 1 contient 3 boules rouges sur 5, l'urne 2 une rouge sur 5. On tire une boule : quelle est la probabilité qu'elle soit rouge ?", "answer": "2/5", "explanation": "Probabilités totales : (1/2)(3/5) + (1/2)(1/5) = 2/5."},
            {"kind": "number", "question": "Même expérience : la boule tirée est rouge. Quelle est la probabilité qu'elle vienne de l'urne 1 ?", "answer": "3/4", "explanation": "Formule de Bayes : (1/2 × 3/5)/(2/5) = (3/10)/(4/10) = 3/4."},
            {"kind": "number", "question": "Combien de chemins vont de $(0,0)$ à $(4,3)$ par pas d'une unité vers la droite ou vers le haut ?", "answer": "35", "explanation": "On choisit la place des 3 pas vers le haut parmi 7 : C(7, 3) = 35."},
        ],
    ),
)

C4 = chapter(
    "Chapitre 4 : Méthodes de résolution et problèmes de synthèse",
    "Tiroirs, parité, factorisation, équations fonctionnelles : les raisonnements typiques des concours.",
    [
        lesson("4.1 Leçon : boîte à outils du concours", 25, r"""
PRINCIPE DES TIROIRS
Si on range $n+1$ objets dans $n$ tiroirs, l'un des tiroirs contient au moins deux objets.

PARITÉ ET INVARIANTS
Pour montrer qu'une situation est impossible, cherchez une quantité qui ne change jamais (un invariant) : parité, reste dans une division, coloration.

FACTORISATION EN ARITHMÉTIQUE
Une équation en entiers se résout souvent en factorisant : $x^2-y^2=(x-y)(x+y)$. On énumère alors les diviseurs du second membre, en pensant aux signes.

ÉQUATIONS FONCTIONNELLES
On remplace $x$ par une expression bien choisie (par exemple $1-x$) pour obtenir un système en $f(x)$ et $f(1-x)$, que l'on résout.

DIVISIBILITÉ
Le produit de $k$ entiers consécutifs est divisible par $k!$ ; en particulier $n(n+1)(n+2)$ est divisible par 6.

MÉTHODE GÉNÉRALE
1. Tester de petits cas. 2. Conjecturer. 3. Démontrer (récurrence, factorisation, encadrement). 4. Vérifier l'énoncé : cas limites, conditions oubliées.
"""),
        lesson("4.2 Exemples résolus pas à pas", 20, r"""
EXEMPLE 1 : tiroirs
Parmi 13 personnes, deux au moins sont nées le même mois (12 mois, 13 personnes).

EXEMPLE 2 : l'échiquier mutilé
On retire deux coins opposés d'un échiquier $8\times8$ : peut-on le paver avec des dominos ? Non. Les deux coins opposés ont la même couleur, il reste 30 cases d'une couleur et 32 de l'autre. Or chaque domino couvre une case de chaque couleur.

EXEMPLE 3 : équation fonctionnelle $f(x)+2f(1-x)=x$
En remplaçant $x$ par $1-x$ : $f(1-x)+2f(x)=1-x$. Avec $A=f(x)$ et $B=f(1-x)$ : $A+2B=x$ et $2A+B=1-x$. Alors $3B=3x-1$ donc $B=x-\frac13$ et $A=x-2B=\frac23-x$. Donc $f(x)=\frac23-x$. Vérification : $\frac23-x+2\left(x-\frac13\right)=x$ ✓.
"""),
        lesson("4.3 Exercices corrigés et défis", 40, r"""
EXERCICE 1 · Niveau facile
Montrer que parmi 5 entiers quelconques, deux ont une différence divisible par 4.
Indice 1 : il y a 4 restes possibles dans la division par 4.
—— SOLUTION ——
5 entiers, 4 restes : deux entiers ont le même reste, donc leur différence est divisible par 4.

EXERCICE 2 · Niveau moyen
Montrer que $n(n+1)(n+2)$ est divisible par 6.
Indice 1 : parmi trois entiers consécutifs, un est multiple de 3 et un au moins est pair.
—— SOLUTION ——
Le produit est divisible par 2 et par 3, qui sont premiers entre eux : il est divisible par 6.

EXERCICE 3 · Niveau difficile
Trouver les couples d'entiers $(x,y)$ tels que $x^2-y^2=15$.
Indice 1 : $(x-y)(x+y)=15$.
Indice 2 : $x-y$ et $x+y$ ont la même parité ; listez les diviseurs de 15 avec leurs signes.
—— SOLUTION ——
Les couples $(x-y,x+y)$ possibles sont $(1,15),(3,5),(5,3),(15,1)$ et leurs opposés. On obtient $x=\frac{s+d}2$ et $y=\frac{s-d}2$ : $(\pm8,\pm7)$ et $(\pm4,\pm1)$, soit 8 solutions.

DÉFI BRONZE
Dans un tiroir de 11 chaussettes de 10 couleurs, que peut-on affirmer ?
Indice 1 : principe des tiroirs.
—— SOLUTION ——
Deux chaussettes au moins ont la même couleur.

DÉFI ARGENT
Trouver toutes les fonctions $f:\mathbb R\to\mathbb R$ telles que $2f(x)+f(1-x)=x^2$.
Indice 1 : échangez $x$ et $1-x$, puis résolvez le système.
—— SOLUTION ——
$2A+B=x^2$ et $2B+A=(1-x)^2$. Alors $3A=2x^2-(1-x)^2=x^2+2x-1$, donc $f(x)=\dfrac{x^2+2x-1}{3}$. Vérification : $2f(x)+f(1-x)=\frac{2x^2+4x-2+(1-x)^2+2(1-x)-1}{3}=\frac{3x^2}{3}=x^2$ ✓.
"""),
    ],
    quiz(
        "Quiz du chapitre 4 : méthodes et problèmes",
        "Synthèse : inégalités, sommes, dénombrement, raisonnements.",
        [
            q("Quel est le minimum de $x+\\frac4x$ pour $x>0$ ?", ["4", "2", "8", "0"], "4", "AM-GM : 2√4 = 4, atteint en x = 2."),
            q("Que vaut $\\sum_{k=1}^{99}\\left(\\sqrt{k+1}-\\sqrt k\\right)$ ?", ["9", "10", "99", "1"], "9", "Télescopage : √100 − √1 = 9."),
            q("Combien de couples d'entiers $(x,y)$ vérifient $x^2-y^2=15$ ?", ["8", "4", "2", "16"], "8", "(±8, ±7) et (±4, ±1)."),
            q("Combien de comités de 3 personnes parmi 8 ?", ["56", "24", "336", "512"], "56", "C(8,3) = 56."),
            q("Dans un échiquier 8×8 privé de deux coins opposés, pourquoi ne peut-on pas le paver en dominos ?", ["Il y a 30 cases d'une couleur et 32 de l'autre", "Le nombre de cases est impair", "Les dominos sont trop longs", "Il manque une ligne entière"], "Il y a 30 cases d'une couleur et 32 de l'autre", "Un domino couvre une case de chaque couleur : invariant de coloration."),
            q("Quelle est la solution de $f(x)+2f(1-x)=x$ ?", ["f(x) = 2/3 − x", "f(x) = x/3", "f(x) = 1 − x", "f(x) = x − 1/3"], "f(x) = 2/3 − x", "Résolution du système en f(x) et f(1 − x)."),
            # Banque élargie : 8 questions tirées au hasard à chaque tentative
            {"kind": "number", "question": "Combien 360 a-t-il de diviseurs positifs ?", "answer": "24", "explanation": "360 = 2³ × 3² × 5 : (3 + 1)(2 + 1)(1 + 1) = 24 diviseurs."},
            {"kind": "number", "question": "$f$ vérifie $f(x+y)=f(x)+f(y)$ pour tous réels $x,y$, et $f(1)=3$. Que vaut $f(5)$ ?", "answer": "15", "explanation": "Par récurrence, f(n) = n f(1) pour tout entier naturel n : f(5) = 15."},
            {"kind": "number", "question": "Pour quel entier $n$ a-t-on $1+2+\\dots+n=210$ ?", "answer": "20", "explanation": "n(n + 1)/2 = 210 donne n² + n − 420 = 0, soit n = 20."},
            {"kind": "number", "question": "Quel est le dernier chiffre de $3^{2026}$ ?", "answer": "9", "explanation": "Les derniers chiffres des puissances de 3 sont 3, 9, 7, 1 (période 4). 2 026 = 4 × 506 + 2, donc le dernier chiffre est 9."},
            {"kind": "number", "question": "Combien de personnes faut-il au minimum pour être sûr que deux d'entre elles sont nées le même mois ?", "answer": "13", "explanation": "Principe des tiroirs : avec 12 mois, 12 personnes peuvent avoir des mois tous différents, 13 non."},
            q("Pour démontrer que $\\sqrt2$ est irrationnel, on raisonne classiquement :", ["par l'absurde", "par récurrence", "par contre-exemple", "par le calcul d'une limite"], "par l'absurde", "On suppose √2 = p/q irréductible ; p² = 2q² force p puis q à être pairs : contradiction."),
        ],
    ),
)

MODULES = [C1, C2, C3, C4, *EXTRA]
TOTAL_MINUTES = sum(x["duration"] for m in MODULES for x in m["lessons"])
HOURS = round(TOTAL_MINUTES / 60)

COURSE = {
    "title": "Préparation aux concours des grandes écoles scientifiques",
    "category": "Mathématiques",
    "price": 0,
    "description": f"""Niveau : avancé, de la Terminale C à l'entrée en classes préparatoires
Durée estimée : environ {HOURS} heures, avec les exercices

Objectifs pédagogiques
• Maîtriser les inégalités classiques (AM-GM, Cauchy-Schwarz) et l'optimisation.
• Calculer des sommes (télescopage, formules classiques) et résoudre des suites récurrentes d'ordre 2.
• Dénombrer, calculer des probabilités conditionnelles et utiliser la loi binomiale.
• Acquérir les raisonnements typiques des concours : tiroirs, parité, invariants, équations fonctionnelles.
• Calculer des puissances de matrices (Cayley-Hamilton) et résoudre des systèmes de suites.
• Utiliser les accroissements finis et étudier les suites itératives.

Prérequis : cours d'algèbre et d'analyse de Terminale C.

Chaque chapitre contient une leçon, des exemples résolus, des exercices avec indices et solutions masquées, des défis (Bronze, Argent) et un quiz. L'examen final est chronométré (25 minutes, 2 tentatives, seuil de réussite 70 %).""",
}


def validate() -> list[str]:
    return validate_modules(MODULES)
