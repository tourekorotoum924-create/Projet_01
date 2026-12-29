CHAPITRE = {
    "title": "Chapitre 6 : Équations diophantiennes ax + by = c",
    "description": "Existence et résolution des équations ax + by = c en nombres entiers.",
    "lessons": [
        {
            "title": "6.1 Leçon : existence et solutions de ax + by = c",
            "duration": 20,
            "video_url": None,
            "content": """
PROBLÈME
Résoudre dans ℤ² l'équation (E) : ax + by = c, où a, b, c sont des entiers, a et b non nuls.

THÉORÈME D'EXISTENCE
(E) admet des solutions si et seulement si PGCD(a, b) divise c.
Preuve : si d = PGCD(a, b) divise c, Bézout donne au + bv = d ; en multipliant par c/d on obtient une solution. Réciproquement, si (x, y) est solution, d divise ax + by = c.
Exemple : 6x + 4y = 5 n'a pas de solution car PGCD(6, 4) = 2 ne divise pas 5.

SOLUTIONS GÉNÉRALES (cas PGCD(a, b) = 1)
Si (x₀, y₀) est une solution particulière de ax + by = c avec a et b premiers entre eux, les solutions sont les couples
(x, y) = (x₀ + bk, y₀ − ak), k ∈ ℤ.
Démonstration : si (x, y) est solution, a(x − x₀) = b(y₀ − y). Par Gauss, a divise y₀ − y : y₀ − y = ak, puis x − x₀ = bk. Réciproquement ces couples sont solutions.

MÉTHODE
1. Vérifier que PGCD(a, b) divise c ; sinon, pas de solution.
2. Si PGCD(a, b) = d > 1, diviser toute l'équation par d.
3. Trouver une solution particulière (à vue, ou par Bézout).
4. Écrire les solutions générales.
""",
        },
        {
            "title": "6.2 Leçon : un exemple complet et un problème",
            "duration": 20,
            "video_url": None,
            "content": """
EXEMPLE COMPLET : résoudre 252x + 198y = 36
• PGCD(252, 198) = 18, et 18 divise 36 : il y a des solutions.
• On divise par 18 : 14x + 11y = 2, avec PGCD(14, 11) = 1.
• 14 × 4 + 11 × (−5) = 56 − 55 = 1, donc 14 × 8 + 11 × (−10) = 2 : (x₀, y₀) = (8, −10).
• Solutions : (x, y) = (8 + 11k, −10 − 14k), k ∈ ℤ.
Vérification : 14(8 + 11k) + 11(−10 − 14k) = 112 + 154k − 110 − 154k = 2 ✓.

PROBLÈME : les timbres
On dispose de timbres de 3 F et de 7 F. De combien de façons peut-on affranchir exactement 40 F ?
On résout 3x + 7y = 40 avec x, y ∈ ℕ. (11, 1) est une solution particulière (33 + 7 = 40) et PGCD(3, 7) = 1, donc les solutions sont (11 + 7k, 1 − 3k), k ∈ ℤ.
Conditions : x ≥ 0 donne k ≥ −1 ; y ≥ 0 donne k ≤ 0. Donc k = −1 ou k = 0.
Il y a deux possibilités : (4, 4) (4 timbres de 3 F et 4 de 7 F) ou (11, 1).

ERREURS FRÉQUENTES
• Oublier de vérifier que PGCD(a, b) divise c.
• Oublier de simplifier par le PGCD avant d'écrire les solutions générales.
• Ne pas tenir compte des contraintes de signe (x ≥ 0, y ≥ 0) dans un problème concret.
""",
        },
        {
            "title": "6.3 Exemples résolus pas à pas",
            "duration": 15,
            "video_url": None,
            "content": """
EXEMPLE 1 : résoudre 5x + 3y = 11
Étape 1. PGCD(5, 3) = 1 divise 11 : il y a des solutions.
Étape 2. Solution particulière : 5 × 1 + 3 × 2 = 11, donc (x₀, y₀) = (1, 2).
Étape 3. Solutions générales : (x, y) = (1 + 3k, 2 − 5k), k ∈ ℤ.
Vérification : 5(1 + 3k) + 3(2 − 5k) = 5 + 15k + 6 − 15k = 11 ✓.

EXEMPLE 2 : résoudre 8x + 12y = 20
Étape 1. PGCD(8, 12) = 4 divise 20.
Étape 2. On divise par 4 : 2x + 3y = 5.
Étape 3. Solution particulière : (1, 1).
Étape 4. Solutions : (x, y) = (1 + 3k, 1 − 2k), k ∈ ℤ.
Vérification : 2(1 + 3k) + 3(1 − 2k) = 5 ✓.

EXEMPLE 3 : résoudre 9x + 6y = 4
Étape 1. PGCD(9, 6) = 3.
Étape 2. 3 ne divise pas 4.
Conclusion : l'équation n'a aucune solution entière.
""",
        },
        {
            "title": "6.4 Exercices corrigés (avec indices)",
            "duration": 25,
            "video_url": None,
            "content": """
Essayez chaque exercice avant de lire la solution.

EXERCICE 1 · Niveau facile
Énoncé : résoudre dans ℤ² l'équation 7x + 4y = 1.
Indice 1 : cherchez une solution à vue avec de petits entiers.
Indice 2 : essayez x = −1.
—— SOLUTION ——
7 × (−1) + 4 × 2 = −7 + 8 = 1 : (x₀, y₀) = (−1, 2). PGCD(7, 4) = 1.
Les solutions sont (x, y) = (−1 + 4k, 2 − 7k), k ∈ ℤ.

EXERCICE 2 · Niveau moyen
Énoncé : résoudre en entiers naturels l'équation 13x + 8y = 100.
Indice 1 : 13 × 4 = 52 et 100 − 52 = 48.
Indice 2 : une fois la solution générale écrite, imposez x ≥ 0 et y ≥ 0.
—— SOLUTION ——
13 × 4 + 8 × 6 = 52 + 48 = 100 : (4, 6) est solution particulière, et PGCD(13, 8) = 1.
Solutions : (4 + 8k, 6 − 13k), k ∈ ℤ.
x ≥ 0 donne k ≥ 0 ; y ≥ 0 donne 13k ≤ 6, donc k ≤ 0. Donc k = 0.
Le seul couple d'entiers naturels est (4, 6).

EXERCICE 3 · Niveau avancé
Énoncé : résoudre dans ℤ² l'équation 17x − 5y = 3.
Indice 1 : écrivez l'équation 17x − 5y = 3 sous la forme 17x + 5(−y) = 3.
Indice 2 : cherchez x tel que 17x − 3 soit multiple de 5.
—— SOLUTION ——
17 × 4 − 5 × 13 = 68 − 65 = 3 : (x₀, y₀) = (4, 13). PGCD(17, 5) = 1.
17(x − 4) = 5(y − 13) ; par Gauss, 5 divise x − 4 : x = 4 + 5k, puis y = 13 + 17k.
Solutions : (4 + 5k, 13 + 17k), k ∈ ℤ.
Vérification : 17(4 + 5k) − 5(13 + 17k) = 68 + 85k − 65 − 85k = 3 ✓.
""",
        },
        {
            "title": "6.5 Défis : Bronze, Argent, Or",
            "duration": 20,
            "video_url": None,
            "content": """
DÉFI BRONZE
On dispose de pièces de 5 F et de 2 F. De combien de façons peut-on payer exactement 23 F ?
—— SOLUTION ——
On résout 5x + 2y = 23 avec x, y ∈ ℕ. Alors 23 − 5x doit être pair et positif : x est impair et x ≤ 4, donc x ∈ {1, 3}.
x = 1 donne y = 9 ; x = 3 donne y = 4. Deux façons : (1, 9) et (3, 4).

DÉFI ARGENT
Montrer que 6x + 9y = 100 n'a pas de solution entière, alors que 6x + 9y = 105 en a.
—— SOLUTION ——
PGCD(6, 9) = 3. 100 = 3 × 33 + 1 n'est pas divisible par 3 : pas de solution. 105 = 3 × 35 est divisible par 3 : il y a des solutions (par exemple x = 1, y = 11 : 6 + 99 = 105).

DÉFI OR
Quel est le plus grand montant que l'on ne peut pas payer exactement avec des pièces de 3 F et de 5 F ?
—— SOLUTION ——
7 ne peut pas être payé : 3x + 5y = 7 n'a pas de solution en entiers naturels (y = 0 donne x = 7/3, y = 1 donne x = 2/3).
Tout montant n ≥ 8 peut être payé : 8 = 3 + 5, 9 = 3 × 3, 10 = 5 × 2, puis on ajoute des pièces de 3 F pour obtenir les montants suivants.
Réponse : 7.
""",
        },
    ],
    "quiz": {
        "title": "Quiz : chapitre 6",
        "description": "Équations diophantiennes. Seuil de réussite : 70 %.",
        "passing_score": 70,
        "max_attempts": 3,
        "time_limit": None,
        "questions": [
            {
                "question": "L'équation 6x + 4y = 5 a-t-elle des solutions entières ?",
                "options": [
                    "Non, car PGCD(6, 4) = 2 ne divise pas 5",
                    "Oui, une infinité",
                    "Oui, une seule",
                    "Oui, car 6 et 4 sont pairs",
                ],
                "answer": "Non, car PGCD(6, 4) = 2 ne divise pas 5",
                "explanation": "Une équation ax + by = c a des solutions si et seulement si PGCD(a, b) divise c.",
            },
            {
                "question": "Quelle est la solution générale de 7x + 3y = 5 ?",
                "options": [
                    "(5 + 3k, −10 − 7k), k ∈ ℤ",
                    "(5 + 7k, −10 − 3k), k ∈ ℤ",
                    "(5 − 3k, −10 − 7k), k ∈ ℤ",
                    "(3 + 5k, 7 − 10k), k ∈ ℤ",
                ],
                "answer": "(5 + 3k, −10 − 7k), k ∈ ℤ",
                "explanation": "(5, −10) est solution (35 − 30 = 5) et les solutions sont (x₀ + 3k, y₀ − 7k).",
            },
            {
                "question": "Pour 252x + 198y = 36, après simplification par le PGCD on obtient :",
                "options": ["14x + 11y = 2", "126x + 99y = 18", "252x + 198y = 2", "14x + 11y = 36"],
                "answer": "14x + 11y = 2",
                "explanation": "PGCD(252, 198) = 18 ; on divise 252, 198 et 36 par 18.",
            },
            {
                "question": "De combien de façons peut-on affranchir exactement 40 F avec des timbres de 3 F et de 7 F ?",
                "options": ["2", "1", "3", "4"],
                "answer": "2",
                "explanation": "Les solutions positives sont (4, 4) et (11, 1).",
            },
            # Réponses numériques : l'élève tape la valeur, impossible de la deviner parmi des choix
            {
                "kind": "number",
                "question": "Dans l'équation 5x + 3y = 1, on prend x = 2. Que vaut y ?",
                "answer": "-3",
                "explanation": "5 × 2 + 3y = 1 donne 3y = −9, donc y = −3 : (2, −3) est une solution particulière.",
            },
            {
                "kind": "number",
                "question": "Combien de couples (x, y) d'entiers naturels vérifient 3x + 5y = 47 ?",
                "answer": "3",
                "explanation": "Solution particulière (4, 7) ; solution générale x = 4 + 5k, y = 7 − 3k. Avec x ≥ 0 et y ≥ 0 : k = 0, 1 ou 2, soit (4, 7), (9, 4) et (14, 1).",
            },
            {
                "kind": "number",
                "question": "Quel est le plus petit entier c > 0 pour lequel 9x + 15y = c a des solutions entières ?",
                "answer": "3",
                "explanation": "L'équation a des solutions si et seulement si PGCD(9, 15) = 3 divise c. Le plus petit c strictement positif est 3 (par exemple 9 × 2 + 15 × (−1) = 3).",
            },
            # Banque élargie : 8 questions tirées au hasard à chaque tentative
            {
                "kind": "number",
                "question": "Combien de couples (x, y) d'entiers naturels vérifient 2x + 5y = 30 ?",
                "answer": "4",
                "explanation": "x doit être multiple de 5 : (0, 6), (5, 4), (10, 2) et (15, 0), soit 4 couples.",
            },
            {
                "kind": "number",
                "question": "Les solutions de 3x + 4y = 1 sont x = −1 + 4k et y = 1 − 3k (k ∈ ℤ). Pour k = 1, que vaut y ?",
                "answer": "-2",
                "explanation": "Pour k = 1 : x = 3 et y = −2. Vérification : 3 × 3 + 4 × (−2) = 1.",
            },
            {
                "question": "L'équation 10x + 15y = 7 a-t-elle des solutions entières ?",
                "options": ['Non, car PGCD(10, 15) = 5 ne divise pas 7', 'Oui, une seule', 'Oui, une infinité', 'Seulement si x = y'],
                "answer": "Non, car PGCD(10, 15) = 5 ne divise pas 7",
                "explanation": "10x + 15y est toujours un multiple de 5, et 7 n'en est pas un.",
            },
            {
                "kind": "number",
                "question": "Quel est le plus petit entier c > 0 pour lequel 12x + 18y = c a des solutions entières ?",
                "answer": "6",
                "explanation": "Il faut et il suffit que PGCD(12, 18) = 6 divise c : le plus petit c strictement positif est 6.",
            },
            {
                "kind": "number",
                "question": "On cherche une solution de 4x + 7y = 1 avec 0 ≤ x ≤ 6. Que vaut x ?",
                "answer": "2",
                "explanation": "4x ≡ 1 [7] : 4 × 2 = 8 ≡ 1 [7], donc x = 2 et y = (1 − 8) ÷ 7 = −1.",
            },
        ],
    },
}
