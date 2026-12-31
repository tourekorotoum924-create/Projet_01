CHAPITRE = {
    "title": "Chapitre 4 : Nombres premiers",
    "description": "Nombres premiers, crible d'Ératosthène, infinité des nombres premiers et décomposition en facteurs premiers.",
    "lessons": [
        {
            "title": "4.1 Leçon : nombres premiers, crible et infinité",
            "duration": 20,
            "video_url": None,
            "content": r"""
DÉFINITION
Un entier naturel $p$ est premier s'il admet exactement deux diviseurs positifs : 1 et lui-même (donc $p\ge2$).
Les premiers nombres premiers : 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31…
2 est le seul nombre premier pair. 0 et 1 ne sont pas premiers.

PROPRIÉTÉS
1. Tout entier $n\ge2$ admet au moins un diviseur premier.
2. Si $n$ n'est pas premier, il admet un diviseur premier $p$ tel que $p\le\sqrt n$. Pour savoir si $n$ est premier, il suffit donc de tester la divisibilité par les nombres premiers inférieurs ou égaux à $\sqrt n$.
   Exemple : 97 est-il premier ? $\sqrt{97}\approx9{,}8$. On teste 2, 3, 5, 7 : aucun ne divise 97 ($97=7\times13+6$). Donc 97 est premier.
3. Si $p$ est premier et ne divise pas $a$, alors $p$ et $a$ sont premiers entre eux.
4. (Lemme d'Euclide) Si $p$ est premier et divise $ab$, alors $p$ divise $a$ ou $p$ divise $b$.

CRIBLE D'ÉRATOSTHÈNE
Pour obtenir les nombres premiers jusqu'à $N$ : on écrit les entiers de 2 à $N$, on garde 2 et on barre ses multiples, on garde le premier nombre non barré (3) et on barre ses multiples, et ainsi de suite jusqu'à $\sqrt N$. Les nombres restants sont premiers.

THÉORÈME : il existe une infinité de nombres premiers.
Démonstration (Euclide) : supposons qu'il n'y en ait qu'un nombre fini, $p_1,\dots,p_n$. Posons $N=p_1p_2\cdots p_n+1$. $N$ admet un diviseur premier $p_i$ ; alors $p_i$ divise $N-p_1\cdots p_n=1$, ce qui est absurde.
""",
        },
        {
            "title": "4.2 Leçon : décomposition en facteurs premiers",
            "duration": 20,
            "video_url": None,
            "content": r"""
THÉORÈME FONDAMENTAL DE L'ARITHMÉTIQUE
Tout entier naturel $n\ge2$ s'écrit, de façon unique à l'ordre des facteurs près, comme produit de nombres premiers :
$n=p_1^{\alpha_1}\times p_2^{\alpha_2}\times\dots\times p_k^{\alpha_k}$ ($p_1<p_2<\dots<p_k$ premiers, $\alpha_i\ge1$).
Exemple : $360=2^3\times3^2\times5$.

CONSÉQUENCES
• Diviseurs : les diviseurs positifs de $n$ sont les entiers de la forme $p_1^{\beta_1}\cdots p_k^{\beta_k}$ avec $0\le\beta_i\le\alpha_i$. Leur nombre est $(\alpha_1+1)(\alpha_2+1)\cdots(\alpha_k+1)$.
  360 admet $(3+1)(2+1)(1+1)=24$ diviseurs.
• PGCD : produit des facteurs premiers communs, avec le plus petit exposant.
• PPCM : produit de tous les facteurs premiers, avec le plus grand exposant.
  Exemple : $360=2^3\times3^2\times5$ et $84=2^2\times3\times7$.
  $\operatorname{PGCD}(360,84)=2^2\times3=12$ ; $\operatorname{PPCM}(360,84)=2^3\times3^2\times5\times7=2\,520$.
• Un entier est un carré parfait si et seulement si tous les exposants de sa décomposition sont pairs.
""",
        },
        {
            "title": "4.3 Exemples résolus pas à pas",
            "duration": 15,
            "video_url": None,
            "content": r"""
EXEMPLE 1 : décomposer 1 260 et compter ses diviseurs
Étape 1. $1\,260=2\times630$.
Étape 2. $630=2\times315$, donc $1\,260=2^2\times315$.
Étape 3. $315=3\times105=3^2\times35=3^2\times5\times7$.
Décomposition : $1\,260=2^2\times3^2\times5\times7$.
Nombre de diviseurs : $(2+1)(2+1)(1+1)(1+1)=36$.

EXEMPLE 2 : par quel plus petit entier multiplier 1 260 pour obtenir un carré parfait ?
Étape 1. Un carré a tous ses exposants pairs. Dans $2^2\times3^2\times5^1\times7^1$, il faut rendre pairs les exposants de 5 et de 7.
Étape 2. On multiplie par $5\times7=35$.
Étape 3. $1\,260\times35=44\,100=2^2\times3^2\times5^2\times7^2=210^2$.
Solution finale : 35.

EXEMPLE 3 : trouver les premiers $p$ tels que $p$, $p+2$ et $p+4$ soient tous premiers
Étape 1. Modulo 3, les restes de $p$, $p+2$, $p+4$ sont ceux de $p$, $p+2$, $p+1$ : ce sont les trois restes 0, 1 et 2 dans un certain ordre.
Étape 2. Donc l'un de ces trois nombres est divisible par 3. Étant premier, il vaut 3.
Étape 3. $p=3$ convient (3, 5, 7). Les cas $p+2=3$ ou $p+4=3$ donneraient $p=1$ ou $p=-1$, qui ne sont pas premiers.
Solution finale : $p=3$, avec le triplet $(3,5,7)$.
""",
        },
        {
            "title": "4.4 Exercices corrigés (avec indices)",
            "duration": 25,
            "video_url": None,
            "content": r"""
Essaie chaque exercice avant de lire la solution.

EXERCICE 1 · Niveau facile
Énoncé : 131 est-il un nombre premier ?
Indice 1 : calcule $\sqrt{131}$.
Indice 2 : teste les nombres premiers inférieurs ou égaux à 11.
—— SOLUTION ——
$\sqrt{131}\approx11{,}4$. On teste 2, 3, 5, 7, 11.
131 est impair ; la somme de ses chiffres est 5 (non divisible par 3) ; il ne finit ni par 0 ni par 5 ; $131=7\times18+5$ ; $131=11\times11+10$.
Aucun ne divise 131 : 131 est premier.

EXERCICE 2 · Niveau moyen
Énoncé : décomposer 5 400 en facteurs premiers et donner son nombre de diviseurs positifs.
Indice 1 : $5\,400=54\times100$.
Indice 2 : $54=2\times3^3$ et $100=2^2\times5^2$.
—— SOLUTION ——
$5\,400=2\times3^3\times2^2\times5^2=2^3\times3^3\times5^2$.
Nombre de diviseurs : $(3+1)(3+1)(2+1)=48$.

EXERCICE 3 · Niveau avancé
Énoncé : trouver tous les entiers naturels $n$ tels que $n^2-1$ soit un nombre premier.
Indice 1 : factorise $n^2-1$.
Indice 2 : un nombre premier n'a pour diviseurs positifs que 1 et lui-même.
—— SOLUTION ——
$n^2-1=(n-1)(n+1)$. Pour $n\ge2$, ce produit est premier si et seulement si le plus petit facteur $n-1$ vaut 1, donc $n=2$, et alors $n^2-1=3$ est premier.
Pour $n=0$ ou $n=1$, $n^2-1$ vaut $-1$ ou 0 : non premier.
Solution : $n=2$.
""",
        },
        {
            "title": "4.5 Défis : Bronze, Argent, Or",
            "duration": 20,
            "video_url": None,
            "content": r"""
DÉFI BRONZE
Décomposer 2 024 en facteurs premiers.
—— SOLUTION ——
$2\,024=2\times1\,012=2^2\times506=2^3\times253=2^3\times11\times23$.

DÉFI ARGENT
Montrer que tout nombre premier $p>3$ s'écrit $6k+1$ ou $6k-1$.
—— SOLUTION ——
Le reste de $p$ dans la division par 6 est 0, 1, 2, 3, 4 ou 5. Si le reste est 0, 2 ou 4, $p$ est pair ; si c'est 3, $p$ est divisible par 3. Comme $p$ est premier et $p>3$, ces cas sont impossibles : le reste est 1 ou 5, soit $p=6k+1$ ou $p=6k+5=6(k+1)-1$.

DÉFI OR
Déterminer les entiers naturels $n$ tels que $n^4+4$ soit premier.
—— SOLUTION ——
$n^4+4=(n^2+2)^2-(2n)^2=(n^2+2n+2)(n^2-2n+2)$.
Pour $n\ge2$, le second facteur $(n-1)^2+1$ vaut au moins 2, et le premier est plus grand : $n^4+4$ est un produit de deux entiers supérieurs ou égaux à 2, donc non premier.
Pour $n=0$, 4 n'est pas premier. Pour $n=1$, 5 est premier.
Solution : $n=1$.
""",
        },
    ],
    "quiz": {
        "title": "Quiz : chapitre 4",
        "description": "Nombres premiers et décomposition. Seuil de réussite : 70 %.",
        "passing_score": 70,
        "max_attempts": 3,
        "time_limit": None,
        "questions": [
            {
                "question": "Lequel de ces nombres est premier ?",
                "options": ["91", "87", "97", "93"],
                "answer": "97",
                "explanation": "91 = 7 × 13, 87 = 3 × 29 et 93 = 3 × 31. Aucun nombre premier ≤ 9 ne divise 97.",
            },
            {
                "question": "La décomposition de 360 en facteurs premiers est :",
                "options": ["2³ × 3² × 5", "2² × 3² × 10", "2³ × 3 × 15", "2⁴ × 3 × 5"],
                "answer": "2³ × 3² × 5",
                "explanation": "8 × 9 × 5 = 360. Les autres écritures ne sont pas des décompositions en facteurs premiers, ou valent 240.",
            },
            {
                "question": "Combien 360 a-t-il de diviseurs positifs ?",
                "options": ["12", "24", "18", "30"],
                "answer": "24",
                "explanation": "(3 + 1)(2 + 1)(1 + 1) = 24.",
            },
            {
                "question": "Pour savoir si 211 est premier, il suffit de tester les nombres premiers inférieurs ou égaux à :",
                "options": ["14", "105", "30", "211"],
                "answer": "14",
                "explanation": "√211 ≈ 14,5 : on teste 2, 3, 5, 7, 11 et 13.",
            },
            # Réponses numériques : l'élève tape la valeur, impossible de la deviner parmi des choix
            {
                "kind": "number",
                "question": "Combien 1 008 a-t-il de diviseurs positifs ?",
                "answer": "30",
                "explanation": "1 008 = 2⁴ × 3² × 7. Le nombre de diviseurs est (4 + 1)(2 + 1)(1 + 1) = 5 × 3 × 2 = 30.",
            },
            {
                "kind": "number",
                "question": "Quel est le plus grand facteur premier de 2 431 ?",
                "answer": "17",
                "explanation": "2 431 = 11 × 221 = 11 × 13 × 17 : le plus grand facteur premier est 17.",
            },
            {
                "kind": "number",
                "question": "Combien y a-t-il de nombres premiers inférieurs à 50 ?",
                "answer": "15",
                "explanation": "Le crible d'Ératosthène donne 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47 : 15 nombres premiers.",
            },
            # Banque élargie : 8 questions tirées au hasard à chaque tentative
            {
                "kind": "number",
                "question": "Combien 2²⁰ a-t-il de diviseurs positifs ?",
                "answer": "21",
                "explanation": "Les diviseurs de 2²⁰ sont 2⁰, 2¹, …, 2²⁰ : il y en a 20 + 1 = 21.",
            },
            {
                "kind": "number",
                "question": "Quelle est la somme des facteurs premiers distincts de 2 310 ?",
                "answer": "28",
                "explanation": "2 310 = 2 × 3 × 5 × 7 × 11, et 2 + 3 + 5 + 7 + 11 = 28.",
            },
            {
                "kind": "number",
                "question": "Quel est le plus petit nombre premier supérieur à 100 ?",
                "answer": "101",
                "explanation": "101 n'est divisible ni par 2, 3, 5 ni par 7, et 11² = 121 > 101 : 101 est premier.",
            },
            {
                "kind": "number",
                "question": "Combien de nombres premiers sont pairs ?",
                "answer": "1",
                "explanation": "Seul 2 est premier et pair : tout autre nombre pair est divisible par 2.",
            },
            {
                "kind": "number",
                "question": "Quel est l'exposant de 2 dans la décomposition de 10! en facteurs premiers ?",
                "answer": "8",
                "explanation": "Multiples de 2 jusqu'à 10 : 5 ; de 4 : 2 ; de 8 : 1. Total 5 + 2 + 1 = 8, donc 2⁸ divise exactement 10!.",
            },
        ],
    },
}
