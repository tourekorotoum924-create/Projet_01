CHAPITRE = {
    "title": "Chapitre 7 : Numération et changements de base",
    "description": "Écriture d'un entier dans une base, conversions et opérations en base b.",
    "lessons": [
        {
            "title": "7.1 Leçon : écriture d'un entier dans une base",
            "duration": 20,
            "video_url": None,
            "content": r"""
THÉORÈME
Soit $b\ge2$ un entier (la base). Tout entier naturel $n$ non nul s'écrit de façon unique $n=a_pb^p+\dots+a_1b+a_0$, avec $0\le a_i\le b-1$ et $a_p\neq0$. On note $n=(a_p\dots a_1a_0)_b$.
Pour $b=2$ (binaire), les chiffres sont 0 et 1. Pour $b=16$, on utilise 0 à 9 puis A, B, C, D, E, F ($A=10$, …, $F=15$).

DE LA BASE b VERS LA BASE 10 : on développe.
Exemple : $(2013)_5=2\times125+0\times25+1\times5+3=258$.

DE LA BASE 10 VERS LA BASE b : divisions euclidiennes successives par $b$ ; les restes, lus du dernier au premier, donnent les chiffres.
Exemple : 45 en base 2.
$45=2\times22+1$
$22=2\times11+0$
$11=2\times5+1$
$5=2\times2+1$
$2=2\times1+0$
$1=2\times0+1$
Les restes, lus de bas en haut : $45=(101101)_2$.
Vérification : $32+8+4+1=45$.

NOMBRE DE CHIFFRES
$n$ s'écrit avec $p+1$ chiffres en base $b$ si et seulement si $b^p\le n<b^{p+1}$.
""",
        },
        {
            "title": "7.2 Leçon : opérations et applications",
            "duration": 20,
            "video_url": None,
            "content": r"""
OPÉRATIONS DANS UNE BASE
On pose les opérations comme en base 10, en tenant compte des retenues en base $b$.
Exemple en base 2 : $(1011)_2+(110)_2$.
En base 10 : $11+6=17=(10001)_2$.
Colonne par colonne, de droite à gauche :
• $1+0=1$
• $1+1=10$ : on écrit 0, retenue 1
• $0+1+1$ (retenue) $=10$ : on écrit 0, retenue 1
• $1+0+1$ (retenue) $=10$ : on écrit 0, retenue 1
• il reste la retenue : 1
Résultat : $(10001)_2$.

CRITÈRES EN BASE b
• $n$ se termine par 0 en base $b$ si et seulement si $b$ divise $n$.
• En base 2, $n$ est pair si et seulement si son dernier chiffre est 0.
• En base 7, $(a_2a_1a_0)_7=49a_2+7a_1+a_0\equiv a_0\ [7]$ : le dernier chiffre est le reste de la division par 7.

REGROUPEMENT : binaire et hexadécimal
Comme $16=2^4$, on passe du binaire à l'hexadécimal en groupant les chiffres par quatre.
$(11010110)_2=(1101\ 0110)_2=(\mathrm{D6})_{16}$, car $1101=13=\mathrm D$ et $0110=6$.
Vérification : $13\times16+6=214=128+64+16+4+2$.

PROBLÈME TYPE : trouver la base
Déterminer la base $b$ telle que $(14)_b\times3=(50)_b$.
$(14)_b=b+4$ et $(50)_b=5b$. L'équation $3(b+4)=5b$ donne $b=6$.
Vérification : $(14)_6=10$, $3\times10=30=(50)_6$ ($5\times6$).
""",
        },
        {
            "title": "7.3 Exemples résolus pas à pas",
            "duration": 15,
            "video_url": None,
            "content": r"""
EXEMPLE 1 : écrire 200 en base 3
Étape 1. $200=3\times66+2$.
Étape 2. $66=3\times22+0$.
Étape 3. $22=3\times7+1$.
Étape 4. $7=3\times2+1$.
Étape 5. $2=3\times0+2$.
Étape 6. On lit les restes de bas en haut : 2, 1, 1, 0, 2.
Solution : $200=(21102)_3$.
Vérification : $2\times81+27+9+0+2=200$ ✓.

EXEMPLE 2 : convertir $(\mathrm{A3F})_{16}$ en base 10
Étape 1. $\mathrm A=10$ et $\mathrm F=15$.
Étape 2. $(\mathrm{A3F})_{16}=10\times16^2+3\times16+15$.
Étape 3. $=2\,560+48+15=2\,623$.

EXEMPLE 3 : du binaire à l'hexadécimal
Étape 1. $(11010110)_2$ : on groupe par quatre en partant de la droite : 1101 et 0110.
Étape 2. $1101=13=\mathrm D$ et $0110=6$.
Solution : $(11010110)_2=(\mathrm{D6})_{16}=214$.
""",
        },
        {
            "title": "7.4 Exercices corrigés (avec indices)",
            "duration": 25,
            "video_url": None,
            "content": r"""
Essaie chaque exercice avant de lire la solution.

EXERCICE 1 · Niveau facile
Énoncé : écrire $(1101)_2$ en base 10.
Indice 1 : les poids des chiffres sont 8, 4, 2, 1.
Indice 2 : additionne les poids des chiffres égaux à 1.
—— SOLUTION ——
$(1101)_2=1\times8+1\times4+0\times2+1\times1=13$.

EXERCICE 2 · Niveau moyen
Énoncé : écrire 1 000 en base 5.
Indice 1 : divise successivement par 5.
Indice 2 : $1\,000=5\times200+0$, puis divise 200.
—— SOLUTION ——
$1\,000=5\times200+0$ ; $200=5\times40+0$ ; $40=5\times8+0$ ; $8=5\times1+3$ ; $1=5\times0+1$.
$1\,000=(13000)_5$. Vérification : $625+3\times125=1\,000$.

EXERCICE 3 · Niveau avancé
Énoncé : déterminer la base $b$ telle que $(35)_b+(24)_b=(62)_b$.
Indice 1 : exprime chaque nombre en fonction de $b$.
Indice 2 : les chiffres utilisés doivent être strictement inférieurs à $b$.
—— SOLUTION ——
$(35)_b=3b+5$, $(24)_b=2b+4$, $(62)_b=6b+2$. L'équation $5b+9=6b+2$ donne $b=7$.
Le chiffre le plus grand est $6<7$ : la base 7 convient.
Vérification : $(35)_7=26$, $(24)_7=18$, $26+18=44=(62)_7$ ✓.
""",
        },
        {
            "title": "7.5 Défis : Bronze, Argent, Or",
            "duration": 20,
            "video_url": None,
            "content": r"""
DÉFI BRONZE
Combien de chiffres compte $2^{10}$ écrit en base 2 ?
—— SOLUTION ——
$2^{10}=(10000000000)_2$ : un 1 suivi de dix 0, soit 11 chiffres.

DÉFI ARGENT
Quelle est l'écriture en base 2 de $2^n-1$ ?
—— SOLUTION ——
$2^n-1=2^{n-1}+2^{n-2}+\dots+2+1$. Son écriture en base 2 est composée de $n$ chiffres égaux à 1. Exemple : $7=(111)_2$ et $15=(1111)_2$.

DÉFI OR
Déterminer les entiers dont l'écriture décimale est $\overline{ab}$ avec $a\neq0$, et dont l'écriture en base 7 est $(ba)_7$.
—— SOLUTION ——
$10a+b=7b+a$, soit $9a=6b$, soit $3a=2b$. Les chiffres $b$ doivent être inférieurs à 7 pour la base 7 : $b\in\{0,\dots,6\}$. Les couples vérifiant $3a=2b$ avec $a\ge1$ sont $(a,b)=(2,3)$ et $(4,6)$.
Les entiers sont 23 ($=(32)_7$) et 46 ($=(64)_7$).
""",
        },
    ],
    "quiz": {
        "title": "Quiz : chapitre 7",
        "description": "Numération et changements de base. Seuil de réussite : 70 %.",
        "passing_score": 70,
        "max_attempts": 3,
        "time_limit": None,
        "questions": [
            {
                "question": "Quelle est l'écriture de 45 en base 2 ?",
                "options": ["101101", "101011", "110101", "100111"],
                "answer": "101101",
                "explanation": "32 + 8 + 4 + 1 = 45.",
            },
            {
                "question": "Que vaut (2013)₅ en base 10 ?",
                "options": ["258", "253", "2013", "263"],
                "answer": "258",
                "explanation": "2 × 125 + 0 × 25 + 1 × 5 + 3 = 258.",
            },
            {
                "question": "(1011)₂ + (110)₂ vaut, en base 2 :",
                "options": ["10001", "10011", "11001", "1111"],
                "answer": "10001",
                "explanation": "11 + 6 = 17 = 16 + 1.",
            },
            {
                "question": "Un entier écrit en base 7 est divisible par 7 si et seulement si :",
                "options": [
                    "son dernier chiffre est 0",
                    "la somme de ses chiffres est divisible par 7",
                    "son dernier chiffre est 7",
                    "il a un nombre pair de chiffres",
                ],
                "answer": "son dernier chiffre est 0",
                "explanation": "Le dernier chiffre est le reste de la division par 7.",
            },
            # Réponses numériques : l'élève tape la valeur, impossible de la deviner parmi des choix
            {
                "kind": "number",
                "question": "Que vaut (1101101)₂ en base 10 ?",
                "answer": "109",
                "explanation": "64 + 32 + 8 + 4 + 1 = 109.",
            },
            {
                "kind": "number",
                "question": "Que vaut (2A)₁₆ en base 10 ? (En base 16, A vaut 10.)",
                "answer": "42",
                "explanation": "2 × 16 + 10 = 42.",
            },
            {
                "kind": "number",
                "question": "Combien de chiffres a l'écriture de 1 000 en base 2 ?",
                "answer": "10",
                "explanation": "2⁹ = 512 ≤ 1 000 < 1 024 = 2¹⁰ : l'écriture binaire a 10 chiffres (1 000 = (1111101000)₂).",
            },
            # Banque élargie : 8 questions tirées au hasard à chaque tentative
            {
                "kind": "number",
                "question": "Que vaut (777)₈ en base 10 ?",
                "answer": "511",
                "explanation": "7 × 64 + 7 × 8 + 7 = 511 (c'est 8³ − 1).",
            },
            {
                "kind": "number",
                "question": "Combien de chiffres a l'écriture de 100 en base 3 ?",
                "answer": "5",
                "explanation": "3⁴ = 81 ≤ 100 < 243 = 3⁵ : 5 chiffres. En effet 100 = (10201)₃.",
            },
            {
                "kind": "number",
                "question": "Que vaut (FF)₁₆ en base 10 ? (En base 16, F vaut 15.)",
                "answer": "255",
                "explanation": "15 × 16 + 15 = 255 (c'est 16² − 1).",
            },
            {
                "kind": "number",
                "question": "Combien de chiffres 1 compte l'écriture de 2 026 en base 2 ?",
                "answer": "8",
                "explanation": "2 026 = (11111101010)₂ : on y compte huit chiffres 1.",
            },
            {
                "kind": "number",
                "question": "Que vaut (123)₄ en base 10 ?",
                "answer": "27",
                "explanation": "1 × 16 + 2 × 4 + 3 = 27.",
            },
        ],
    },
}
