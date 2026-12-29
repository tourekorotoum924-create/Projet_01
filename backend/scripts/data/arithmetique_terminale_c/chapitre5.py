CHAPITRE = {
    "title": "Chapitre 5 : Congruences",
    "description": "Congruences modulo n, calculs de restes, critères de divisibilité et petit théorème de Fermat.",
    "lessons": [
        {
            "title": "5.1 Leçon : congruences modulo n",
            "duration": 20,
            "video_url": None,
            "content": """
DÉFINITION
Soit n ∈ ℕ*. Deux entiers a et b sont congrus modulo n, noté a ≡ b [n], si n divise a − b, c'est-à-dire si a et b ont le même reste dans la division euclidienne par n.
Exemples : 2 023 ≡ 3 [10] ; 17 ≡ −4 [7] car 17 − (−4) = 21 = 7 × 3.

PROPRIÉTÉS
La congruence modulo n est réflexive, symétrique et transitive.
Si a ≡ b [n] et c ≡ d [n], alors :
• a + c ≡ b + d [n]
• a − c ≡ b − d [n]
• a × c ≡ b × d [n]
• aᵏ ≡ bᵏ [n] pour tout k ∈ ℕ

Attention : on ne peut pas toujours « simplifier ». Par exemple 2 × 3 ≡ 2 × 6 [6] (les deux valent 0 modulo 6), mais 3 ≢ 6 [6].

MÉTHODE : le reste d'une puissance
Quel est le reste de 7²⁰²⁴ dans la division par 10 ?
7¹ ≡ 7, 7² = 49 ≡ 9, 7³ ≡ 9 × 7 = 63 ≡ 3, 7⁴ ≡ 3 × 7 = 21 ≡ 1 [10].
Comme 2 024 = 4 × 506, 7²⁰²⁴ = (7⁴)⁵⁰⁶ ≡ 1⁵⁰⁶ = 1 [10]. Le reste est 1.
""",
        },
        {
            "title": "5.2 Leçon : applications des congruences",
            "duration": 20,
            "video_url": None,
            "content": """
1. CRITÈRES DE DIVISIBILITÉ (10 ≡ 1 [3] et [9] ; 10 ≡ −1 [11] ; 100 ≡ 0 [4])
• Un entier est divisible par 3 (respectivement 9) si et seulement si la somme de ses chiffres l'est.
• Il est divisible par 11 si et seulement si la somme alternée de ses chiffres l'est (chiffres de droite à gauche : + − + − …).
• Il est divisible par 4 si et seulement si le nombre formé par ses deux derniers chiffres l'est.
Exemple : 7 128 : 7 + 1 + 2 + 8 = 18, divisible par 9. Donc 7 128 est divisible par 9 (7 128 = 9 × 792).

2. RÉSOUDRE UNE ÉQUATION ax ≡ b [n]
Si PGCD(a, n) = 1, a est inversible modulo n (Bézout : au + nv = 1 donne au ≡ 1 [n]) ; on multiplie par u : x ≡ ub [n].
Exemple : 5x ≡ 3 [7]. Comme 5 × 3 = 15 ≡ 1 [7], 3 est l'inverse de 5 modulo 7. Donc x ≡ 3 × 3 = 9 ≡ 2 [7].
Vérification : 5 × 2 = 10 ≡ 3 [7] ✓.

3. PETIT THÉORÈME DE FERMAT
Si p est un nombre premier et si p ne divise pas a, alors a^(p−1) ≡ 1 [p].
Exemple : 2¹⁰ = 1 024 = 93 × 11 + 1, donc 2¹⁰ ≡ 1 [11].
Conséquence : pour p premier et a quelconque, aᵖ ≡ a [p].
""",
        },
        {
            "title": "5.3 Exemples résolus pas à pas",
            "duration": 15,
            "video_url": None,
            "content": """
EXEMPLE 1 : reste de 2²⁰²⁴ dans la division par 7
Étape 1. 2³ = 8 ≡ 1 [7].
Étape 2. 2 024 = 3 × 674 + 2.
Étape 3. 2²⁰²⁴ = (2³)⁶⁷⁴ × 2² ≡ 1 × 4 = 4 [7].
Solution finale : le reste est 4.

EXEMPLE 2 : montrer que 7 divise 3²ⁿ⁺¹ + 2ⁿ⁺² pour tout n ∈ ℕ
Étape 1. 3²ⁿ⁺¹ = 3 × 9ⁿ et 9 ≡ 2 [7], donc 3²ⁿ⁺¹ ≡ 3 × 2ⁿ [7].
Étape 2. 2ⁿ⁺² = 4 × 2ⁿ.
Étape 3. La somme est congrue à (3 + 4) × 2ⁿ = 7 × 2ⁿ ≡ 0 [7].
Conclusion : 7 divise 3²ⁿ⁺¹ + 2ⁿ⁺².

EXEMPLE 3 : résoudre 3x ≡ 5 [8]
Étape 1. PGCD(3, 8) = 1 : 3 est inversible modulo 8.
Étape 2. 3 × 3 = 9 ≡ 1 [8] : l'inverse de 3 est 3.
Étape 3. x ≡ 3 × 5 = 15 ≡ 7 [8].
Vérification : 3 × 7 = 21 = 16 + 5 ≡ 5 [8] ✓.
""",
        },
        {
            "title": "5.4 Exercices corrigés (avec indices)",
            "duration": 25,
            "video_url": None,
            "content": """
Essayez chaque exercice avant de lire la solution.

EXERCICE 1 · Niveau facile
Énoncé : quel est le reste de la division de 1 234 567 par 9 ?
Indice 1 : un entier est congru modulo 9 à la somme de ses chiffres.
Indice 2 : calculez 1 + 2 + 3 + 4 + 5 + 6 + 7.
—— SOLUTION ——
1 + 2 + 3 + 4 + 5 + 6 + 7 = 28 et 28 = 3 × 9 + 1. Le reste est 1.

EXERCICE 2 · Niveau moyen
Énoncé : quel est le reste de la division de 13²⁰²⁵ par 5 ?
Indice 1 : 13 ≡ 3 [5].
Indice 2 : calculez les premières puissances de 3 modulo 5 pour repérer un cycle.
—— SOLUTION ——
3¹ ≡ 3, 3² = 9 ≡ 4, 3³ ≡ 12 ≡ 2, 3⁴ ≡ 6 ≡ 1 [5] : le cycle a pour longueur 4.
2 025 = 4 × 506 + 1, donc 13²⁰²⁵ ≡ 3¹ = 3 [5]. Le reste est 3.

EXERCICE 3 · Niveau avancé
Énoncé : montrer que, pour tout entier n, n⁵ − n est divisible par 5.
Indice 1 : factorisez n⁵ − n = n(n − 1)(n + 1)(n² + 1).
Indice 2 : étudiez n modulo 5.
—— SOLUTION ——
Si n ≡ 0, 1 ou 4 [5], l'un des facteurs n, n − 1, n + 1 est divisible par 5.
Si n ≡ 2 [5], n² + 1 ≡ 5 ≡ 0 [5]. Si n ≡ 3 [5], n² + 1 ≡ 10 ≡ 0 [5].
Dans tous les cas, 5 divise n⁵ − n. (C'est le petit théorème de Fermat : n⁵ ≡ n [5].)
""",
        },
        {
            "title": "5.5 Défis : Bronze, Argent, Or",
            "duration": 20,
            "video_url": None,
            "content": """
DÉFI BRONZE
Quel est le dernier chiffre de 3²⁰²⁶ ?
—— SOLUTION ——
Le dernier chiffre est le reste modulo 10. 3¹ ≡ 3, 3² ≡ 9, 3³ ≡ 7, 3⁴ ≡ 1 [10]. 2 026 = 4 × 506 + 2, donc 3²⁰²⁶ ≡ 3² = 9 [10]. Le dernier chiffre est 9.

DÉFI ARGENT
Résoudre dans ℤ le système x ≡ 2 [3] et x ≡ 3 [5].
—— SOLUTION ——
x ≡ 3 [5] donne x = 3 + 5k. Alors 3 + 5k ≡ 2 [3], soit 5k ≡ −1 ≡ 2 [3], soit 2k ≡ 2 [3], donc k ≡ 1 [3] (2 est inversible modulo 3). Donc k = 1 + 3m et x = 8 + 15m.
Les solutions sont les entiers x ≡ 8 [15].
Vérification : 8 = 3 × 2 + 2 et 8 = 5 × 1 + 3 ✓.

DÉFI OR
Montrer que, pour tout n ∈ ℕ, 7 divise 2³ⁿ⁺² + 3.
—— SOLUTION ——
2³ⁿ⁺² = 4 × 8ⁿ et 8 ≡ 1 [7], donc 2³ⁿ⁺² ≡ 4 × 1 = 4 [7]. Alors 2³ⁿ⁺² + 3 ≡ 4 + 3 = 7 ≡ 0 [7].
""",
        },
    ],
    "quiz": {
        "title": "Quiz : chapitre 5",
        "description": "Congruences. Seuil de réussite : 70 %.",
        "passing_score": 70,
        "max_attempts": 3,
        "time_limit": None,
        "questions": [
            {
                "question": "Quel est le reste de la division de 7²⁰²⁴ par 10 ?",
                "options": ["1", "7", "9", "3"],
                "answer": "1",
                "explanation": "7⁴ ≡ 1 [10] et 2 024 = 4 × 506.",
            },
            {
                "question": "Si a ≡ b [n], laquelle de ces affirmations est toujours vraie ?",
                "options": ["a² ≡ b² [n]", "a ≡ b + 1 [n]", "a = b", "n divise a + b"],
                "answer": "a² ≡ b² [n]",
                "explanation": "On peut multiplier deux congruences membre à membre.",
            },
            {
                "question": "La solution de 5x ≡ 3 [7] est :",
                "options": ["x ≡ 2 [7]", "x ≡ 3 [7]", "x ≡ 4 [7]", "x ≡ 1 [7]"],
                "answer": "x ≡ 2 [7]",
                "explanation": "L'inverse de 5 modulo 7 est 3 : x ≡ 3 × 3 = 9 ≡ 2 [7].",
            },
            {
                "question": "Un entier est divisible par 9 si et seulement si :",
                "options": [
                    "la somme de ses chiffres est divisible par 9",
                    "son dernier chiffre est 9",
                    "la somme de ses chiffres est divisible par 3",
                    "il est divisible par 3",
                ],
                "answer": "la somme de ses chiffres est divisible par 9",
                "explanation": "10 ≡ 1 [9], donc un entier est congru à la somme de ses chiffres modulo 9.",
            },
            {
                "question": "Quel est le reste de 2¹⁰ dans la division par 11 ?",
                "options": ["1", "2", "10", "0"],
                "answer": "1",
                "explanation": "Petit théorème de Fermat : 11 est premier et ne divise pas 2, donc 2¹⁰ ≡ 1 [11].",
            },
            # Réponses numériques : l'élève tape la valeur, impossible de la deviner parmi des choix
            {
                "kind": "number",
                "question": "Quel est le reste de 3¹⁰⁰ dans la division par 7 ?",
                "answer": "4",
                "explanation": "Les puissances de 3 modulo 7 sont 3, 2, 6, 4, 5, 1 : elles se répètent tous les 6 rangs. 100 = 6 × 16 + 4, donc 3¹⁰⁰ ≡ 3⁴ ≡ 4 [7].",
            },
            {
                "kind": "number",
                "question": "Trouve l'entier x, entre 0 et 10, tel que 4x ≡ 3 [11].",
                "answer": "9",
                "explanation": "4 × 3 = 12 ≡ 1 [11] : l'inverse de 4 modulo 11 est 3. Donc x ≡ 3 × 3 = 9 [11]. Vérification : 4 × 9 = 36 = 3 × 11 + 3.",
            },
            {
                "kind": "number",
                "question": "Quel est le reste de 1 234 567 dans la division par 9 ?",
                "answer": "1",
                "explanation": "Un entier est congru à la somme de ses chiffres modulo 9 : 1 + 2 + 3 + 4 + 5 + 6 + 7 = 28 et 28 = 9 × 3 + 1. Le reste est 1.",
            },
            # Banque élargie : 8 questions tirées au hasard à chaque tentative
            {
                "kind": "number",
                "question": "Quel est le reste de 2²⁰²⁶ dans la division par 5 ?",
                "answer": "4",
                "explanation": "Les puissances de 2 modulo 5 sont 2, 4, 3, 1 (période 4). 2 026 = 4 × 506 + 2, donc 2²⁰²⁶ ≡ 2² = 4 [5].",
            },
            {
                "kind": "number",
                "question": "Quel est le dernier chiffre de 7¹⁰⁰ ?",
                "answer": "1",
                "explanation": "Les puissances de 7 modulo 10 sont 7, 9, 3, 1 (période 4). 100 est un multiple de 4, donc 7¹⁰⁰ ≡ 1 [10].",
            },
            {
                "kind": "number",
                "question": "Trouve l'entier x, entre 0 et 6, tel que 3x ≡ 5 [7].",
                "answer": "4",
                "explanation": "3 × 4 = 12 = 7 + 5 : x = 4.",
            },
            {
                "kind": "number",
                "question": "Quel est le reste de 10¹⁰⁰ dans la division par 3 ?",
                "answer": "1",
                "explanation": "10 ≡ 1 [3], donc 10¹⁰⁰ ≡ 1¹⁰⁰ = 1 [3].",
            },
        ],
    },
}
