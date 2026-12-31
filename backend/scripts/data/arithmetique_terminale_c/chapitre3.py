CHAPITRE = {
    "title": "Chapitre 3 : Théorèmes de Bézout et de Gauss",
    "description": "Entiers premiers entre eux, identité de Bézout, théorème de Gauss et corollaires.",
    "lessons": [
        {
            "title": "3.1 Leçon : nombres premiers entre eux et théorème de Bézout",
            "duration": 20,
            "video_url": None,
            "content": r"""
DÉFINITION
Deux entiers $a$ et $b$ sont premiers entre eux si $\operatorname{PGCD}(a,b)=1$, c'est-à-dire si leur seul diviseur commun positif est 1.
Exemples : 8 et 15 sont premiers entre eux ; 12 et 18 ne le sont pas (PGCD $=6$).

THÉORÈME DE BÉZOUT
Deux entiers $a$ et $b$ sont premiers entre eux si et seulement s'il existe deux entiers $u$ et $v$ tels que $au+bv=1$.
Plus généralement, si $d=\operatorname{PGCD}(a,b)$, il existe $u,v\in\mathbb Z$ tels que $au+bv=d$ (identité de Bézout).

Démonstration du sens « ⇐ » : si $au+bv=1$ et si $d$ est un diviseur commun de $a$ et $b$, alors $d$ divise $au+bv=1$, donc $d=1$ ou $d=-1$ : $\operatorname{PGCD}(a,b)=1$.

TROUVER u ET v : on remonte l'algorithme d'Euclide.
Exemple : $\operatorname{PGCD}(252,198)=18$, avec
$54=252-198$
$36=198-3\times54$
$18=54-36$
Donc $18=54-(198-3\times54)=4\times54-198=4\times(252-198)-198=4\times252-5\times198$.
Vérification : $1\,008-990=18$. Ici $u=4$ et $v=-5$.

ATTENTION
Le théorème de Bézout caractérise les entiers premiers entre eux avec « $=1$ » seulement. Si $au+bv=2$, on ne peut rien conclure de plus que « le PGCD divise 2 ».
""",
        },
        {
            "title": "3.2 Leçon : théorème de Gauss et corollaires",
            "duration": 20,
            "video_url": None,
            "content": r"""
THÉORÈME DE GAUSS
Soient $a$, $b$, $c$ trois entiers non nuls. Si $a$ divise $bc$ et si $a$ et $b$ sont premiers entre eux, alors $a$ divise $c$.

Démonstration : $\operatorname{PGCD}(a,b)=1$, donc il existe $u$, $v$ avec $au+bv=1$. En multipliant par $c$ : $acu+bcv=c$. Or $a$ divise $acu$, et $a$ divise $bc$ donc $bcv$ : $a$ divise leur somme $c$.

COROLLAIRES
1. Si $a$ et $b$ sont premiers entre eux et divisent tous deux $c$, alors $ab$ divise $c$.
   ($c=ak$ ; $b$ divise $ak$ avec $\operatorname{PGCD}(a,b)=1$, donc $b$ divise $k$, et $c=ab\times k'$.)
2. Si un entier est premier avec chacun des facteurs d'un produit, il est premier avec ce produit.
3. Si $\operatorname{PGCD}(a,b)=1$ alors $\operatorname{PGCD}(a,b^n)=1$ pour tout $n\in\mathbb N$.

EXEMPLE
Résoudre dans $\mathbb Z^2$ : $7x=3y$.
7 divise $3y$ et $\operatorname{PGCD}(7,3)=1$ : d'après Gauss, 7 divise $y$. Donc $y=7k$ et $7x=21k$, soit $x=3k$.
Réciproquement les couples $(3k,7k)$, $k\in\mathbb Z$, sont solutions.
""",
        },
        {
            "title": "3.3 Exemples résolus pas à pas",
            "duration": 15,
            "video_url": None,
            "content": r"""
EXEMPLE 1 : identité de Bézout pour 35 et 12
Étape 1. $35=12\times2+11$.
Étape 2. $12=11\times1+1$. Le dernier reste non nul est 1 : 35 et 12 sont premiers entre eux.
Étape 3. On remonte : $1=12-11=12-(35-2\times12)=3\times12-35$.
Solution : $35\times(-1)+12\times3=-35+36=1$ ✓.

EXEMPLE 2 : résoudre $5x=8y$ dans $\mathbb Z^2$
Étape 1. 5 divise $8y$ et $\operatorname{PGCD}(5,8)=1$.
Étape 2. D'après Gauss, 5 divise $y$ : $y=5k$.
Étape 3. Alors $5x=40k$, donc $x=8k$.
Solution : les couples $(8k,5k)$, $k\in\mathbb Z$.

EXEMPLE 3 : montrer que $n$ et $2n+1$ sont premiers entre eux
Étape 1. On cherche une combinaison linéaire égale à 1.
Étape 2. $1\times(2n+1)-2\times n=1$.
Étape 3. D'après Bézout, $\operatorname{PGCD}(n,2n+1)=1$.
""",
        },
        {
            "title": "3.4 Exercices corrigés (avec indices)",
            "duration": 25,
            "video_url": None,
            "content": r"""
Essaie chaque exercice avant de lire la solution.

EXERCICE 1 · Niveau facile
Énoncé : trouver deux entiers $u$ et $v$ tels que $17u+5v=1$.
Indice 1 : applique l'algorithme d'Euclide à 17 et 5.
Indice 2 : $17=5\times3+2$ puis $5=2\times2+1$.
—— SOLUTION ——
$1=5-2\times2=5-2\times(17-3\times5)=7\times5-2\times17$.
Donc $u=-2$ et $v=7$ : $17\times(-2)+5\times7=-34+35=1$ ✓.

EXERCICE 2 · Niveau moyen
Énoncé : résoudre dans $\mathbb Z^2$ l'équation $12x=35y$.
Indice 1 : calcule $\operatorname{PGCD}(12,35)$.
Indice 2 : applique le théorème de Gauss à $12\mid35y$.
—— SOLUTION ——
$\operatorname{PGCD}(12,35)=1$ et 12 divise $35y$ : 12 divise $y$, soit $y=12k$. Alors $12x=420k$ et $x=35k$.
Les solutions sont les couples $(35k,12k)$, $k\in\mathbb Z$.

EXERCICE 3 · Niveau avancé
Énoncé : soient $a$ et $b$ deux entiers premiers entre eux. Montrer que $\operatorname{PGCD}(a+b,a-b)$ vaut 1 ou 2.
Indice 1 : soit $d$ un diviseur commun de $a+b$ et $a-b$ ; que divise $d$ ?
Indice 2 : $d$ divise la somme et la différence.
—— SOLUTION ——
$d$ divise $(a+b)+(a-b)=2a$ et $(a+b)-(a-b)=2b$, donc $d$ divise $\operatorname{PGCD}(2a,2b)=2\times\operatorname{PGCD}(a,b)=2$.
Le PGCD est donc un diviseur positif de 2 : il vaut 1 ou 2.
""",
        },
        {
            "title": "3.5 Défis : Bronze, Argent, Or",
            "duration": 20,
            "video_url": None,
            "content": r"""
DÉFI BRONZE
Montrer que, pour tout entier $n$, les entiers $3n+2$ et $5n+3$ sont premiers entre eux.
—— SOLUTION ——
$5(3n+2)-3(5n+3)=15n+10-15n-9=1$. D'après Bézout, $\operatorname{PGCD}(3n+2,5n+3)=1$.

DÉFI ARGENT
Résoudre dans $\mathbb Z^2$ l'équation $9x=14y$.
—— SOLUTION ——
$\operatorname{PGCD}(9,14)=1$ et 9 divise $14y$ : 9 divise $y$, soit $y=9k$. Alors $9x=126k$ et $x=14k$.
Les solutions sont les couples $(14k,9k)$, $k\in\mathbb Z$.

DÉFI OR
Soient $a$ et $b$ deux entiers premiers entre eux. Montrer que $a+b$ et $ab$ sont premiers entre eux.
—— SOLUTION ——
D'après le lemme d'Euclide, $\operatorname{PGCD}(a+b,a)=\operatorname{PGCD}(b,a)=1$, et de même $\operatorname{PGCD}(a+b,b)=\operatorname{PGCD}(a,b)=1$.
Donc $a+b$ est premier avec $a$ et avec $b$, donc avec leur produit $ab$ (corollaire 2 du théorème de Gauss).
""",
        },
    ],
    "quiz": {
        "title": "Quiz : chapitre 3",
        "description": "Bézout et Gauss. Seuil de réussite : 70 %.",
        "passing_score": 70,
        "max_attempts": 3,
        "time_limit": None,
        "questions": [
            {
                "question": "Quelle égalité prouve que 7 et 3 sont premiers entre eux ?",
                "options": [
                    "7 × 1 + 3 × (−2) = 1",
                    "7 × 2 + 3 × 1 = 17",
                    "7 × 3 − 3 × 7 = 0",
                    "7 × 1 + 3 × 1 = 10",
                ],
                "answer": "7 × 1 + 3 × (−2) = 1",
                "explanation": "7 − 6 = 1 : c'est une identité de Bézout avec second membre 1.",
            },
            {
                "question": "Si a divise bc et PGCD(a, b) = 1, alors :",
                "options": ["a divise c", "a divise b", "a = c", "b divise c"],
                "answer": "a divise c",
                "explanation": "C'est le théorème de Gauss.",
            },
            {
                "question": "Une identité de Bézout pour 252 et 198 est :",
                "options": [
                    "252 × 4 − 198 × 5 = 18",
                    "252 × 5 − 198 × 4 = 18",
                    "252 × 3 − 198 × 4 = 18",
                    "252 × 4 + 198 × 5 = 18",
                ],
                "answer": "252 × 4 − 198 × 5 = 18",
                "explanation": "1 008 − 990 = 18.",
            },
            {
                "question": "Si 3 divise n et 5 divise n, alors (3 et 5 étant premiers entre eux) :",
                "options": ["15 divise n", "8 divise n", "n est premier", "n = 15"],
                "answer": "15 divise n",
                "explanation": "Si a et b sont premiers entre eux et divisent c, alors ab divise c.",
            },
            # Réponses numériques : l'élève tape la valeur, impossible de la deviner parmi des choix
            {
                "kind": "number",
                "question": "Trouve l'entier u tel que 17u − 50 = 1.",
                "answer": "3",
                "explanation": "17u = 51, donc u = 3. On obtient l'identité de Bézout 17 × 3 + 5 × (−10) = 1 : 17 et 5 sont premiers entre eux.",
            },
            {
                "kind": "number",
                "question": "On cherche des entiers u et v tels que 11u + 7v = 1, avec 0 < u < 7. Que vaut u ?",
                "answer": "2",
                "explanation": "11u + 7v = 1 impose 11u ≡ 1 [7], soit 4u ≡ 1 [7]. Pour u = 2 : 4 × 2 = 8 ≡ 1 [7]. Alors v = (1 − 22) ÷ 7 = −3 : 11 × 2 + 7 × (−3) = 1.",
            },
            {
                "kind": "number",
                "question": "n est un entier strictement positif tel que 9 divise 4n. Quelle est la plus petite valeur possible de n ?",
                "answer": "9",
                "explanation": "9 divise 4n et PGCD(9, 4) = 1 : d'après le théorème de Gauss, 9 divise n. La plus petite valeur strictement positive est n = 9.",
            },
            # Banque élargie : 8 questions tirées au hasard à chaque tentative
            {
                "kind": "number",
                "question": "Trouve l'entier v tel que 7 × 3 + 10v = 1.",
                "answer": "-2",
                "explanation": "21 + 10v = 1 donne 10v = −20, donc v = −2 : 7 et 10 sont premiers entre eux.",
            },
            {
                "question": "Les entiers 35 et 18 sont :",
                "options": ['premiers entre eux', 'tous deux pairs', "multiples l'un de l'autre", 'de PGCD égal à 7'],
                "answer": "premiers entre eux",
                "explanation": "35 = 5 × 7 et 18 = 2 × 3² n'ont aucun facteur premier commun : PGCD(35, 18) = 1.",
            },
            {
                "kind": "number",
                "question": "Quel est le plus petit entier n > 0 divisible à la fois par 6 et par 35 ?",
                "answer": "210",
                "explanation": "6 et 35 sont premiers entre eux : n doit être un multiple de 6 × 35 = 210.",
            },
            {
                "kind": "number",
                "question": "Trouve l'entier u, avec 0 < u < 13, tel que 5u ≡ 1 [13].",
                "answer": "8",
                "explanation": "5 × 8 = 40 = 3 × 13 + 1 : d'où l'identité de Bézout 5 × 8 + 13 × (−3) = 1.",
            },
            {
                "kind": "number",
                "question": "a et b sont premiers entre eux, 1 < a < b et a × b = 72. Combien de couples (a, b) conviennent ?",
                "answer": "1",
                "explanation": "72 = 2³ × 3² : les deux facteurs premiers doivent être séparés, d'où a = 8 et b = 9. Un seul couple.",
            },
        ],
    },
}
