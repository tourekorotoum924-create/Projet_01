CHAPITRE = {
    "title": "Chapitre 8 : Évaluation finale",
    "description": "Fiche de méthodes, étude de cas et examen final du cours.",
    "lessons": [
        {
            "title": "8.1 Fiche de méthodes",
            "duration": 20,
            "video_url": None,
            "content": r"""
Cette fiche résume les méthodes à maîtriser pour l'examen final.

1. MONTRER UNE DIVISIBILITÉ
• Factoriser ($n^3-n=n(n-1)(n+1)$ est un produit de trois entiers consécutifs : divisible par 2 et par 3, donc par 6 d'après Gauss).
• Raisonner par les restes ($n=3k$, $3k+1$, $3k+2$) ou par congruences.

2. CALCULER UN PGCD ; MONTRER QUE DEUX ENTIERS SONT PREMIERS ENTRE EUX
• Algorithme d'Euclide.
• Pour deux expressions : chercher une combinaison linéaire égale à 1 (Bézout).
  Exemple : $2n+3$ et $n+1$ sont premiers entre eux car $(2n+3)-2(n+1)=1$.

3. RÉSOUDRE UNE ÉQUATION EN ENTIERS
• Équation $ax+by=c$ : $\operatorname{PGCD}(a,b)$ divise-t-il $c$ ? solution particulière, puis solutions générales.
• Produit égal à une constante : factoriser.
  Exemple : $xy-2x-3y=1$ équivaut à $(x-3)(y-2)=7$. Les facteurs sont des diviseurs de 7 : $(x-3,\ y-2)\in\{(1,7),(7,1),(-1,-7),(-7,-1)\}$, d'où $(x,y)\in\{(4,9),(10,3),(2,-5),(-4,1)\}$.

4. LES RESTES DE PUISSANCES
• Chercher le cycle des puissances modulo $n$, ou utiliser le petit théorème de Fermat.
  Exemple : $3^{100}$ modulo 7. $3^6\equiv1\ [7]$ et $100=6\times16+4$, donc $3^{100}\equiv3^4=81\equiv4\ [7]$.

5. SYSTÈMES DE CONGRUENCES
• Écrire $x=r+nk$ pour la première congruence, la reporter dans la seconde.

6. NUMÉRATION
• Base $b$ vers base 10 : développer. Base 10 vers base $b$ : divisions successives.

ERREURS À ÉVITER
• Conclure « PGCD $=1$ » à partir d'une égalité $au+bv=2$.
• Oublier que le reste d'une division euclidienne est positif ou nul.
• Simplifier une congruence par un facteur non inversible modulo $n$.
""",
        },
        {
            "title": "8.2 Étude de cas : la clé de contrôle d'un code ISBN-10",
            "duration": 30,
            "video_url": None,
            "content": r"""
CONTEXTE
Un code ISBN-10 identifie un livre. Il comporte 9 chiffres $d_1d_2\dots d_9$ suivis d'une clé de contrôle $c$, qui peut valoir de 0 à 10 (10 s'écrit X). La clé est choisie pour que
$10d_1+9d_2+8d_3+7d_4+6d_5+5d_6+4d_7+3d_8+2d_9+c\equiv0\ [11]$.

EXEMPLE : 0-306-40615-?
Chiffres : 0, 3, 0, 6, 4, 0, 6, 1, 5.
Somme pondérée : $10\times0+9\times3+8\times0+7\times6+6\times4+5\times0+4\times6+3\times1+2\times5=0+27+0+42+24+0+24+3+10=130$.
$130=11\times11+9$, donc $130\equiv9\ [11]$. On veut $9+c\equiv0\ [11]$, soit $c\equiv-9\equiv2\ [11]$.
La clé est 2 : le code complet est 0-306-40615-2.

POURQUOI 11 ?
11 est un nombre premier. Cela permet de démontrer deux propriétés de détection d'erreurs.

1. Une erreur sur un seul chiffre est toujours détectée.
Si le chiffre de poids $w$ ($1\le w\le10$) est remplacé par un autre chiffre, la somme pondérée change de $w\times\delta$, où $\delta$ est la différence entre les deux chiffres, avec $1\le|\delta|\le10$. Or 11 est premier et ne divise ni $w$ ni $\delta$ : d'après le lemme d'Euclide, 11 ne divise pas $w\delta$. La somme n'est plus divisible par 11.

2. L'échange de deux chiffres voisins est toujours détecté.
Si les chiffres de poids $w+1$ et $w$ sont échangés ($a$ et $b$), la somme change de $(w+1)b+wa-(w+1)a-wb=b-a$. Cette différence est non nulle et strictement comprise entre $-11$ et 11 : elle n'est pas divisible par 11.

MINI-PROJET
1. Calculer à la main la clé de 0-201-03801-? (réponse à vérifier à la fin).
2. Écrire un programme qui calcule la clé d'un code à 9 chiffres. En Python :
   def cle(chiffres):
       s = sum((10 - i) * d for i, d in enumerate(chiffres))
       return (-s) % 11
3. Tester ton programme sur 0-306-40615.
Réponse de la question 1 : la somme pondérée vaut 74, $74\equiv8\ [11]$, donc $c\equiv-8\equiv3\ [11]$ : la clé est 3.
""",
        },
        {
            "title": "8.3 Consignes de l'examen final",
            "duration": 10,
            "video_url": None,
            "content": """
L'EXAMEN FINAL
L'examen final est un quiz chronométré de 8 questions qui couvrent tout le cours.

CONDITIONS DE RÉUSSITE
• Score minimum : 70 %.
• Durée : 20 minutes. Le chronomètre démarre dès que tu cliques sur « Commencer le quiz » et continue si tu quittes la page.
• Nombre de tentatives : 2.
• Pour obtenir l'attestation, toutes les leçons du cours doivent être terminées et tous les quiz réussis, examen final compris.

CONSEILS
• Relis la fiche de méthodes (leçon 8.1).
• Entraîne-toi avec les défis Or de chaque chapitre.
• Ne passe pas l'examen au dernier moment : une remise après l'heure limite est refusée.
• Garde du papier : les calculs se font à la main.
""",
        },
    ],
    "quiz": {
        "title": "Examen final",
        "description": "Huit questions sur tout le cours. 20 minutes, 2 tentatives, seuil de réussite 70 %.",
        "passing_score": 70,
        "max_attempts": 2,
        "time_limit": 20,
        "questions": [
            {
                "question": "Quel est le reste de la division de 2¹⁰⁰ par 7 ?",
                "options": ["2", "1", "4", "3"],
                "answer": "2",
                "explanation": "2³ ≡ 1 [7] et 100 = 3 × 33 + 1, donc 2¹⁰⁰ ≡ 2.",
            },
            {
                "question": "Quel est le PGCD de 1 071 et 462 ?",
                "options": ["21", "7", "42", "147"],
                "answer": "21",
                "explanation": "1 071 = 462 × 2 + 147, 462 = 147 × 3 + 21, 147 = 21 × 7.",
            },
            {
                "question": "Quelles sont les solutions de 12x + 18y = 30 (k ∈ ℤ) ?",
                "options": [
                    "(1 + 3k, 1 − 2k)",
                    "(1 + 2k, 1 − 3k)",
                    "(5 + 3k, −5 − 2k)",
                    "Aucune solution",
                ],
                "answer": "(1 + 3k, 1 − 2k)",
                "explanation": "On divise par 6 : 2x + 3y = 5, de solution particulière (1, 1).",
            },
            {
                "question": "Combien 2 024 = 2³ × 11 × 23 a-t-il de diviseurs positifs ?",
                "options": ["16", "8", "12", "24"],
                "answer": "16",
                "explanation": "(3 + 1)(1 + 1)(1 + 1) = 16.",
            },
            {
                "question": "Dans quelle base b a-t-on (35)_b + (24)_b = (62)_b ?",
                "options": ["7", "6", "8", "9"],
                "answer": "7",
                "explanation": "5b + 9 = 6b + 2 donne b = 7.",
            },
            {
                "question": "Si p est premier et divise ab, alors :",
                "options": ["p divise a ou p divise b", "p divise a et p divise b", "p = a ou p = b", "p divise a + b"],
                "answer": "p divise a ou p divise b",
                "explanation": "C'est le lemme d'Euclide.",
            },
            {
                "question": "Quel est le dernier chiffre de 3²⁰²⁶ ?",
                "options": ["9", "3", "7", "1"],
                "answer": "9",
                "explanation": "3⁴ ≡ 1 [10] et 2 026 = 4 × 506 + 2, donc 3²⁰²⁶ ≡ 9.",
            },
            {
                "question": "Un entier n vérifie n ≡ 2 [3] et n ≡ 3 [5]. Alors :",
                "options": ["n ≡ 8 [15]", "n ≡ 5 [15]", "n ≡ 6 [15]", "n ≡ 11 [15]"],
                "answer": "n ≡ 8 [15]",
                "explanation": "8 = 3 × 2 + 2 = 5 × 1 + 3, et les solutions sont les entiers congrus à 8 modulo 15.",
            },
            # Réponses numériques : l'élève tape la valeur, impossible de la deviner parmi des choix
            {
                "kind": "number",
                "question": "Quel est le reste de 5²⁰²⁶ dans la division par 13 ?",
                "answer": "12",
                "explanation": "5² = 25 ≡ −1 [13], donc 5⁴ ≡ 1 [13]. 2 026 = 4 × 506 + 2, d'où 5²⁰²⁶ ≡ 5² ≡ 12 [13].",
            },
            {
                "kind": "number",
                "question": "Calcule PPCM(126, 210).",
                "answer": "630",
                "explanation": "PGCD(126, 210) = 42, donc PPCM = (126 × 210) ÷ 42 = 630.",
            },
            {
                "kind": "number",
                "question": "Quel est le plus petit entier n > 0 tel que n ≡ 1 [4] et n ≡ 2 [5] ?",
                "answer": "17",
                "explanation": "Les entiers ≡ 2 [5] sont 2, 7, 12, 17… ; le premier qui vérifie aussi n ≡ 1 [4] est 17 (17 = 4 × 4 + 1).",
            },
            # Banque élargie : 8 questions tirées au hasard à chaque tentative
            {
                "kind": "number",
                "question": "Quel est le reste de 13²⁰²⁶ dans la division par 12 ?",
                "answer": "1",
                "explanation": "13 ≡ 1 [12], donc 13²⁰²⁶ ≡ 1 [12].",
            },
        ],
    },
}
