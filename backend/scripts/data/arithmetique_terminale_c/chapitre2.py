CHAPITRE = {
    "title": "Chapitre 2 : PGCD, PPCM et algorithme d'Euclide",
    "description": "Plus grand diviseur commun, plus petit multiple commun et algorithme d'Euclide.",
    "lessons": [
        {
            "title": "2.1 Leçon : PGCD et algorithme d'Euclide",
            "duration": 20,
            "video_url": None,
            "content": r"""
DÉFINITION
Soient $a$ et $b$ deux entiers relatifs non tous deux nuls. L'ensemble de leurs diviseurs communs est fini et contient 1 ; son plus grand élément est le PGCD de $a$ et $b$, noté $\operatorname{PGCD}(a,b)$ ou $a\wedge b$.

Propriétés
• $\operatorname{PGCD}(a,b)=\operatorname{PGCD}(|a|,|b|)=\operatorname{PGCD}(b,a)$.
• $\operatorname{PGCD}(a,0)=|a|$ ($a\neq0$).
• Si $d=\operatorname{PGCD}(a,b)$, les diviseurs communs de $a$ et $b$ sont exactement les diviseurs de $d$.
• Pour tout $k\in\mathbb N^*$, $\operatorname{PGCD}(ka,kb)=k\times\operatorname{PGCD}(a,b)$.

LEMME D'EUCLIDE
Si $a=bq+r$, alors $\operatorname{PGCD}(a,b)=\operatorname{PGCD}(b,r)$.
Preuve : tout diviseur commun de $a$ et $b$ divise $r=a-bq$ ; réciproquement tout diviseur commun de $b$ et $r$ divise $a=bq+r$. Les deux couples ont les mêmes diviseurs communs, donc le même plus grand.

ALGORITHME D'EUCLIDE
On effectue des divisions euclidiennes successives ; le PGCD est le dernier reste non nul.
Exemple : $\operatorname{PGCD}(252,198)$
$252=198\times1+54$
$198=54\times3+36$
$54=36\times1+18$
$36=18\times2+0$
Le dernier reste non nul est 18 : $\operatorname{PGCD}(252,198)=18$.
""",
        },
        {
            "title": "2.2 Leçon : PPCM",
            "duration": 15,
            "video_url": None,
            "content": r"""
DÉFINITION
Soient $a$ et $b$ deux entiers non nuls. L'ensemble de leurs multiples communs strictement positifs a un plus petit élément : le PPCM de $a$ et $b$, noté $\operatorname{PPCM}(a,b)$ ou $a\vee b$.

Propriétés
• Les multiples communs de $a$ et $b$ sont exactement les multiples de $\operatorname{PPCM}(a,b)$.
• $\operatorname{PGCD}(a,b)\times\operatorname{PPCM}(a,b)=|a\times b|$.
• $\operatorname{PPCM}(ka,kb)=k\times\operatorname{PPCM}(a,b)$ pour $k\in\mathbb N^*$.

Exemple : $\operatorname{PGCD}(252,198)=18$, donc $\operatorname{PPCM}(252,198)=\dfrac{252\times198}{18}=252\times11=2\,772$.

MÉTHODE : retrouver deux entiers
Déterminer les couples $(a,b)$ d'entiers naturels tels que $\operatorname{PGCD}(a,b)=6$ et $\operatorname{PPCM}(a,b)=180$.
On pose $a=6a'$ et $b=6b'$ avec $\operatorname{PGCD}(a',b')=1$. Comme $a\times b=\operatorname{PGCD}\times\operatorname{PPCM}=1\,080$, on a $36a'b'=1\,080$, donc $a'b'=30$.
Les couples $(a',b')$ premiers entre eux de produit 30 sont $(1,30)$, $(2,15)$, $(3,10)$, $(5,6)$ et leurs symétriques.
Les couples $(a,b)$ sont donc $(6,180)$, $(12,90)$, $(18,60)$, $(30,36)$ et leurs symétriques.
""",
        },
        {
            "title": "2.3 Exemples résolus pas à pas",
            "duration": 15,
            "video_url": None,
            "content": r"""
EXEMPLE 1 : PGCD et PPCM de 1 071 et 462
Étape 1. $1\,071=462\times2+147$.
Étape 2. $462=147\times3+21$.
Étape 3. $147=21\times7+0$.
Le dernier reste non nul est 21 : $\operatorname{PGCD}(1\,071,462)=21$.
Étape 4. $\operatorname{PPCM}=\dfrac{1\,071\times462}{21}=1\,071\times22=23\,562$.

EXEMPLE 2 : $\operatorname{PGCD}(n,n+1)$ pour tout entier $n$
Étape 1. Soit $d$ un diviseur commun de $n$ et $n+1$.
Étape 2. $d$ divise $(n+1)-n=1$.
Étape 3. Donc $d=1$ ou $d=-1$ : $\operatorname{PGCD}(n,n+1)=1$. Deux entiers consécutifs sont toujours premiers entre eux.

EXEMPLE 3 : un problème de carrelage
On veut recouvrir un sol rectangulaire de 252 cm sur 198 cm avec des carreaux carrés identiques, sans découpe. Quel est le plus grand côté possible, et combien faut-il de carreaux ?
Étape 1. Le côté $c$ divise 252 et 198 : $c$ est un diviseur commun. Le plus grand est $\operatorname{PGCD}(252,198)=18$ cm.
Étape 2. Nombre de carreaux : $\dfrac{252}{18}\times\dfrac{198}{18}=14\times11=154$.
Solution finale : carreaux de 18 cm, au nombre de 154.
""",
        },
        {
            "title": "2.4 Exercices corrigés (avec indices)",
            "duration": 25,
            "video_url": None,
            "content": r"""
Essaie chaque exercice avant de lire la solution.

EXERCICE 1 · Niveau facile
Énoncé : calculer $\operatorname{PGCD}(84,126)$ et $\operatorname{PPCM}(84,126)$.
Indice 1 : divise 126 par 84.
Indice 2 : $\operatorname{PGCD}\times\operatorname{PPCM}=84\times126$.
—— SOLUTION ——
$126=84\times1+42$ et $84=42\times2+0$ : $\operatorname{PGCD}(84,126)=42$.
$\operatorname{PPCM}=\dfrac{84\times126}{42}=84\times3=252$.

EXERCICE 2 · Niveau moyen
Énoncé : déterminer les couples $(a,b)$ d'entiers naturels, $a\le b$, tels que $a+b=150$ et $\operatorname{PGCD}(a,b)=15$.
Indice 1 : pose $a=15a'$ et $b=15b'$.
Indice 2 : $a'+b'=10$ avec $\operatorname{PGCD}(a',b')=1$.
—— SOLUTION ——
$a'+b'=10$, $a'\le b'$, $\operatorname{PGCD}(a',b')=1$. Les couples possibles : $(1,9)$ et $(3,7)$. Les couples $(2,8)$, $(4,6)$ et $(5,5)$ sont à rejeter (PGCD égal à 2, 2 et 5).
Donc $(a,b)=(15,135)$ ou $(45,105)$.
Vérification : $15+135=150$ et $\operatorname{PGCD}(15,135)=15$ ✓ ; $45+105=150$ et $\operatorname{PGCD}(45,105)=15$ ✓.

EXERCICE 3 · Niveau avancé
Énoncé : déterminer les couples $(a,b)$ d'entiers naturels non nuls, $a\le b$, tels que $\operatorname{PPCM}(a,b)-\operatorname{PGCD}(a,b)=21$.
Indice 1 : pose $d=\operatorname{PGCD}(a,b)$, $a=da'$, $b=db'$ avec $\operatorname{PGCD}(a',b')=1$.
Indice 2 : $\operatorname{PPCM}(a,b)=d\times a'\times b'$, donc $d(a'b'-1)=21$.
—— SOLUTION ——
$d$ divise 21 : $d\in\{1,3,7,21\}$.
• $d=1$ : $a'b'=22$ → $(1,22)$ et $(2,11)$ → $(a,b)=(1,22)$, $(2,11)$.
• $d=3$ : $a'b'=8$ → $(1,8)$ convient, $(2,4)$ non → $(3,24)$.
• $d=7$ : $a'b'=4$ → $(1,4)$ convient, $(2,2)$ non → $(7,28)$.
• $d=21$ : $a'b'=2$ → $(1,2)$ → $(21,42)$.
Les couples sont $(1,22)$, $(2,11)$, $(3,24)$, $(7,28)$ et $(21,42)$.
""",
        },
        {
            "title": "2.5 Défis : Bronze, Argent, Or",
            "duration": 20,
            "video_url": None,
            "content": r"""
DÉFI BRONZE
Deux feux clignotent, l'un toutes les 12 secondes, l'autre toutes les 18 secondes. Ils s'allument ensemble à 20 h 00. À quelle heure s'allument-ils de nouveau ensemble pour la première fois ?
—— SOLUTION ——
Les instants communs sont les multiples communs de 12 et 18 : le premier est $\operatorname{PPCM}(12,18)=36$ secondes. Ils se rallument ensemble à 20 h 00 min 36 s.

DÉFI ARGENT
Déterminer $\operatorname{PGCD}(n,n+2)$ en fonction de la parité de $n$.
—— SOLUTION ——
Un diviseur commun $d$ de $n$ et $n+2$ divise 2, donc $d\in\{1,2\}$.
Si $n$ est pair, 2 divise $n$ et $n+2$ : PGCD $=2$. Si $n$ est impair, 2 ne les divise pas : PGCD $=1$.

DÉFI OR
Montrer que, pour tout $n\in\mathbb N$, la fraction $\dfrac{21n+4}{14n+3}$ est irréductible.
—— SOLUTION ——
$3(14n+3)-2(21n+4)=42n+9-42n-8=1$. Tout diviseur commun de $21n+4$ et $14n+3$ divise 1 : le PGCD vaut 1 et la fraction est irréductible.
""",
        },
    ],
    "quiz": {
        "title": "Quiz : chapitre 2",
        "description": "PGCD, PPCM et algorithme d'Euclide. Seuil de réussite : 70 %.",
        "passing_score": 70,
        "max_attempts": 3,
        "time_limit": None,
        "questions": [
            {
                "question": "Quel est le PGCD de 252 et 198 ?",
                "options": ["6", "18", "36", "9"],
                "answer": "18",
                "explanation": "L'algorithme d'Euclide donne 252 = 198 × 1 + 54, 198 = 54 × 3 + 36, 54 = 36 × 1 + 18, 36 = 18 × 2.",
            },
            {
                "question": "Le lemme d'Euclide affirme que si a = bq + r alors :",
                "options": [
                    "PGCD(a, b) = PGCD(b, r)",
                    "PGCD(a, b) = PGCD(q, r)",
                    "PGCD(a, b) = r",
                    "PGCD(a, b) = PGCD(a, r) + b",
                ],
                "answer": "PGCD(a, b) = PGCD(b, r)",
                "explanation": "Les couples (a, b) et (b, r) ont les mêmes diviseurs communs.",
            },
            {
                "question": "Si PGCD(a, b) = 6 et a × b = 1 080, alors PPCM(a, b) vaut :",
                "options": ["6", "180", "1 080", "6 480"],
                "answer": "180",
                "explanation": "PPCM = (a × b) ÷ PGCD = 1 080 ÷ 6 = 180.",
            },
            {
                "question": "Les multiples communs de 12 et de 18 sont exactement les multiples de :",
                "options": ["6", "36", "216", "72"],
                "answer": "36",
                "explanation": "PPCM(12, 18) = 36.",
            },
            # Réponses numériques : l'élève tape la valeur, impossible de la deviner parmi des choix
            {
                "kind": "number",
                "question": "Calcule PGCD(1 078, 322).",
                "answer": "14",
                "explanation": "1 078 = 322 × 3 + 112 ; 322 = 112 × 2 + 98 ; 112 = 98 × 1 + 14 ; "
                "98 = 14 × 7 + 0. Le dernier reste non nul est 14.",
            },
            {
                "kind": "number",
                "question": "Calcule PPCM(84, 120).",
                "answer": "840",
                "explanation": "PGCD(84, 120) = 12, donc PPCM = (84 × 120) ÷ 12 = 10 080 ÷ 12 = 840.",
            },
            {
                "kind": "number",
                "question": "PGCD(a, b) = 12 et PPCM(a, b) = 360. Combien vaut a × b ?",
                "answer": "4320",
                "explanation": "Pour des entiers naturels, PGCD(a, b) × PPCM(a, b) = a × b, donc a × b = 12 × 360 = 4 320.",
            },
            {
                "kind": "number",
                "question": "Combien 72 et 108 ont-ils de diviseurs positifs communs ?",
                "answer": "9",
                "explanation": "Les diviseurs communs de 72 et 108 sont les diviseurs de PGCD(72, 108) = 36 : "
                "1, 2, 3, 4, 6, 9, 12, 18, 36, soit 9 diviseurs.",
            },
            # Banque élargie : 8 questions tirées au hasard à chaque tentative
            {
                "kind": "number",
                "question": "Calcule PGCD(2 024, 2 026).",
                "answer": "2",
                "explanation": "PGCD(2 024, 2 026) = PGCD(2 024, 2) = 2 : deux nombres pairs consécutifs ont pour PGCD 2.",
            },
            {
                "kind": "number",
                "question": "Calcule PPCM(15, 35).",
                "answer": "105",
                "explanation": "PGCD(15, 35) = 5, donc PPCM = (15 × 35) ÷ 5 = 105.",
            },
            {
                "kind": "number",
                "question": "Que vaut PGCD(n, n + 1) pour tout entier naturel n non nul ?",
                "answer": "1",
                "explanation": "Un diviseur commun de n et de n + 1 divise leur différence 1 : deux entiers consécutifs sont premiers entre eux.",
            },
            {
                "kind": "number",
                "question": "Calcule PGCD(3 528, 3 780).",
                "answer": "252",
                "explanation": "3 780 = 3 528 × 1 + 252 et 3 528 = 252 × 14 + 0 : le dernier reste non nul est 252.",
            },
        ],
    },
}
