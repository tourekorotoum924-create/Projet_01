CHAPITRE = {
    "title": "Chapitre 1 : Divisibilité et division euclidienne",
    "description": "Diviseurs, multiples, propriétés de la divisibilité dans ℤ et division euclidienne.",
    "lessons": [
        {
            "title": "1.1 Leçon : divisibilité dans ℤ",
            "duration": 20,
            "video_url": None,
            "content": r"""
DÉFINITION
Soient $a$ et $b$ deux entiers relatifs, avec $a\neq0$. On dit que $a$ divise $b$ (on note $a\mid b$) s'il existe un entier relatif $k$ tel que $b=a\times k$. On dit aussi que $a$ est un diviseur de $b$, ou que $b$ est un multiple de $a$.

Exemples
• $6\mid42$ car $42=6\times7$.
• $-5\mid35$ car $35=(-5)\times(-7)$.
• 0 est multiple de tout entier ($0=a\times0$) ; 1 et $-1$ divisent tous les entiers.

PROPRIÉTÉS (a, b, c entiers relatifs non nuls quand ils sont diviseurs)
1. Réflexivité : $a\mid a$.
2. Transitivité : si $a\mid b$ et $b\mid c$, alors $a\mid c$.
3. Si $a\mid b$ et $b\mid a$, alors $a=b$ ou $a=-b$.
4. Combinaisons linéaires : si $a\mid b$ et $a\mid c$, alors $a\mid(bu+cv)$ pour tous entiers $u$ et $v$. En particulier $a\mid(b+c)$ et $a\mid(b-c)$.
5. Si $a\mid b$ et $b\neq0$, alors $|a|\le|b|$. Un entier non nul n'a donc qu'un nombre fini de diviseurs.

DÉMONSTRATION DE LA PROPRIÉTÉ 4
Si $b=ak$ et $c=ak'$, alors $bu+cv=a(ku+k'v)$, et $ku+k'v$ est un entier : $a$ divise $bu+cv$.

À RETENIR
Pour montrer qu'un entier divise un autre, on exhibe le quotient $k$. Pour chercher les diviseurs d'un entier non nul, on utilise la propriété 5 : ils sont bornés par sa valeur absolue.
""",
        },
        {
            "title": "1.2 Leçon : division euclidienne",
            "duration": 20,
            "video_url": None,
            "content": r"""
THÉORÈME (division euclidienne dans ℤ)
Soient $a\in\mathbb Z$ et $b\in\mathbb N^*$. Il existe un unique couple $(q,r)$ d'entiers tel que :
$a=b\times q+r$ avec $0\le r<b$.
$a$ est le dividende, $b$ le diviseur, $q$ le quotient et $r$ le reste.

Exemples
• $100=7\times14+2$ ($q=14$, $r=2$).
• $-23=5\times(-5)+2$ ($q=-5$, $r=2$) : le reste est toujours positif ou nul, même pour un dividende négatif.

Remarque fondamentale : $b$ divise $a$ si et seulement si $r=0$.

POURQUOI L'UNICITÉ ?
Si $a=bq+r=bq'+r'$ avec $0\le r,r'<b$, alors $b(q-q')=r'-r$, et $|r'-r|<b$. Le seul multiple de $b$ strictement compris entre $-b$ et $b$ est 0 : donc $r=r'$ et $q=q'$.

APPLICATIONS
• Parité : tout entier s'écrit $2k$ ou $2k+1$.
• Raisonnement « par les restes » : tout entier $n$ s'écrit $bk+r$ avec $r\in\{0,1,\dots,b-1\}$, et on étudie chaque cas.
  Exemple : un carré est toujours de la forme $3k$ ou $3k+1$.
  – $n=3k$ : $n^2=9k^2=3(3k^2)$.
  – $n=3k+1$ : $n^2=9k^2+6k+1=3(3k^2+2k)+1$.
  – $n=3k+2$ : $n^2=9k^2+12k+4=3(3k^2+4k+1)+1$.
""",
        },
        {
            "title": "1.3 Exemples résolus pas à pas",
            "duration": 15,
            "video_url": None,
            "content": r"""
EXEMPLE 1 : trouver les entiers $n$ tels que $(n+3)$ divise $(2n+11)$
Étape 1. On fait apparaître $n+3$ : $2n+11=2(n+3)+5$.
Étape 2. $n+3$ divise $2n+11$ et $n+3$ divise $2(n+3)$ ; il divise donc leur différence : $n+3\mid5$.
Étape 3. Les diviseurs de 5 sont $-5$, $-1$, 1 et 5 : $n+3\in\{-5,-1,1,5\}$.
Étape 4. On en déduit $n\in\{-8,-4,-2,2\}$.
Vérification ($n=2$) : $n+3=5$ et $2n+11=15$ ; $5\mid15$ ✓.
Solution finale : $n\in\{-8,-4,-2,2\}$.

EXEMPLE 2 : montrer que $n(n+1)(n+2)$ est divisible par 3 pour tout entier $n$
Étape 1. On écrit $n$ par les restes de la division par 3 : $n=3k$, $n=3k+1$ ou $n=3k+2$.
Étape 2. Si $n=3k$ : le facteur $n$ est un multiple de 3.
Étape 3. Si $n=3k+1$ : $n+2=3k+3=3(k+1)$ est un multiple de 3.
Étape 4. Si $n=3k+2$ : $n+1=3k+3=3(k+1)$ est un multiple de 3.
Dans tous les cas, l'un des facteurs est multiple de 3, donc le produit l'est.

EXEMPLE 3 : retrouver le dividende
Dans une division euclidienne, le diviseur est 17, le quotient 12 et le reste est le plus grand possible. Quel est le dividende ?
Étape 1. Le reste vérifie $0\le r<17$ ; le plus grand possible est $r=16$.
Étape 2. $a=17\times12+16=204+16=220$.
Solution finale : le dividende est 220.
""",
        },
        {
            "title": "1.4 Exercices corrigés (avec indices)",
            "duration": 25,
            "video_url": None,
            "content": r"""
Essaie chaque exercice avant de lire la solution : les indices sont donnés par paliers.

EXERCICE 1 · Niveau facile
Énoncé : déterminer le quotient et le reste de la division euclidienne de 1 234 par 56.
Indice 1 : cherche le plus grand multiple de 56 inférieur ou égal à 1 234.
Indice 2 : $56\times20=1\,120$, et il reste 114.
—— SOLUTION ——
$56\times22=1\,232\le1\,234<56\times23=1\,288$. Donc $1\,234=56\times22+2$ : quotient 22, reste 2.

EXERCICE 2 · Niveau moyen
Énoncé : quels sont les restes possibles de $n^2$ dans la division par 4 ? En déduire qu'un entier de la forme $4m+3$ n'est jamais un carré.
Indice 1 : distingue $n$ pair et $n$ impair.
Indice 2 : écris $n=2k$ puis $n=2k+1$ et développe $n^2$.
—— SOLUTION ——
Si $n=2k$, $n^2=4k^2$ : reste 0. Si $n=2k+1$, $n^2=4k^2+4k+1=4(k^2+k)+1$ : reste 1.
Les restes possibles sont donc 0 et 1. Un entier $4m+3$ a pour reste 3 : ce n'est jamais un carré.

EXERCICE 3 · Niveau avancé
Énoncé : trouver tous les entiers $n$ tels que $(n-1)$ divise $(n^2+3)$.
Indice 1 : factorise $n^2-1$.
Indice 2 : $n^2+3=(n-1)(n+1)+4$.
—— SOLUTION ——
$n-1$ divise $(n-1)(n+1)$ et $n^2+3$ ; il divise donc leur différence 4. Les diviseurs de 4 sont $\pm1$, $\pm2$, $\pm4$.
$n-1\in\{-4,-2,-1,1,2,4\}$, soit $n\in\{-3,-1,0,2,3,5\}$.
Vérification ($n=-3$) : $n-1=-4$ et $n^2+3=12$ ; $-4\mid12$ ✓.
""",
        },
        {
            "title": "1.5 Défis : Bronze, Argent, Or",
            "duration": 20,
            "video_url": None,
            "content": r"""
DÉFI BRONZE
Trouver le plus petit entier naturel $n$ qui laisse pour reste 1 dans la division par 2, 2 dans la division par 3 et 3 dans la division par 4.
—— SOLUTION ——
Dans chaque cas, $n+1$ est un multiple du diviseur : $n+1$ est multiple de 2, de 3 et de 4, donc de 12. Le plus petit $n+1$ est 12 : $n=11$.
Vérification : $11=2\times5+1=3\times3+2=4\times2+3$ ✓.

DÉFI ARGENT
Trouver tous les entiers naturels $n$ tels que $n+2$ divise $n^2+5$.
—— SOLUTION ——
$n^2+5=(n+2)(n-2)+9$, donc $n+2$ divise 9. Comme $n\ge0$, $n+2\ge2$ et $n+2\in\{3,9\}$.
D'où $n=1$ ou $n=7$. Vérification : $3\mid6$ et $9\mid54$ ✓.

DÉFI OR
Montrer que $n^2+1$ n'est jamais divisible par 3.
—— SOLUTION ——
D'après le cours, $n^2$ est de la forme $3k$ ou $3k+1$. Alors $n^2+1$ est de la forme $3k+1$ ou $3k+2$ : le reste dans la division par 3 n'est jamais 0.
""",
        },
    ],
    "quiz": {
        "title": "Quiz : chapitre 1",
        "description": "Divisibilité et division euclidienne. Seuil de réussite : 70 %.",
        "passing_score": 70,
        "max_attempts": 3,
        "time_limit": None,
        "questions": [
            {
                "question": "Quel est le reste de la division euclidienne de −23 par 5 ?",
                "options": ["−3", "2", "3", "−2"],
                "answer": "2",
                "explanation": "−23 = 5 × (−5) + 2 et 0 ≤ 2 < 5.",
            },
            {
                "question": "Quels sont les entiers relatifs n tels que (n − 2) divise 7 ?",
                "options": ["n ∈ {1, 3}", "n ∈ {−5, 1, 3, 9}", "n ∈ {3, 9}", "n ∈ {−7, −1, 1, 7}"],
                "answer": "n ∈ {−5, 1, 3, 9}",
                "explanation": "n − 2 ∈ {−7, −1, 1, 7}, donc n ∈ {−5, 1, 3, 9}.",
            },
            {
                "question": "Si a divise b et a divise c, laquelle de ces affirmations est toujours vraie ?",
                "options": ["a divise 3b − 2c", "b divise c", "a divise b + c + 1", "a = b ou a = c"],
                "answer": "a divise 3b − 2c",
                "explanation": "Toute combinaison linéaire de b et c est divisible par a.",
            },
            {
                "question": "Un carré parfait s'écrit toujours sous la forme :",
                "options": ["3k ou 3k + 1", "3k ou 3k + 2", "3k + 1 ou 3k + 2", "3k + 2 uniquement"],
                "answer": "3k ou 3k + 1",
                "explanation": "On étudie les trois cas n = 3k, 3k + 1, 3k + 2.",
            },
            # Réponses numériques : l'élève tape la valeur, impossible de la deviner parmi des choix
            {
                "kind": "number",
                "question": "Quel est le quotient de la division euclidienne de −47 par 6 ?",
                "answer": "-8",
                "explanation": "−47 = 6 × (−8) + 1 avec 0 ≤ 1 < 6 : le quotient est −8 et le reste 1 (le reste doit être positif, d'où −8 et non −7).",
            },
            {
                "kind": "number",
                "question": "Quel est le reste de la division euclidienne de 2 027 par 13 ?",
                "answer": "12",
                "explanation": "13 × 155 = 2 015 et 2 027 − 2 015 = 12, avec 0 ≤ 12 < 13 : le reste est 12.",
            },
            {
                "kind": "number",
                "question": "Combien d'entiers naturels n vérifient : (n + 3) divise 21 ?",
                "answer": "3",
                "explanation": "Les diviseurs positifs de 21 sont 1, 3, 7 et 21. Comme n ≥ 0, n + 3 ≥ 3, donc n + 3 vaut 3, 7 ou 21 : n = 0, 4 ou 18, soit 3 entiers.",
            },
            # Banque élargie : 8 questions tirées au hasard à chaque tentative
            {
                "kind": "number",
                "question": "Quel est le reste de la division euclidienne de 100 par 7 ?",
                "answer": "2",
                "explanation": "100 = 7 × 14 + 2 avec 0 ≤ 2 < 7.",
            },
            {
                "kind": "number",
                "question": "Quel est le quotient de la division euclidienne de 2 026 par 17 ?",
                "answer": "119",
                "explanation": "17 × 119 = 2 023 et 2 026 = 17 × 119 + 3, avec 0 ≤ 3 < 17.",
            },
            {
                "kind": "number",
                "question": "Combien 84 a-t-il de diviseurs positifs ?",
                "answer": "12",
                "explanation": "Les diviseurs de 84 sont 1, 2, 3, 4, 6, 7, 12, 14, 21, 28, 42, 84 : il y en a 12.",
            },
            {
                "kind": "number",
                "question": "Quel est le reste de la division euclidienne de −100 par 9 ?",
                "answer": "8",
                "explanation": "−100 = 9 × (−12) + 8 avec 0 ≤ 8 < 9 : le reste est 8 (et non −1, car un reste est positif).",
            },
            {
                "question": "Si a divise b et b divise a (a et b entiers naturels non nuls), alors :",
                "options": ['a = b', 'a = −b', 'a divise 1', 'b = 0'],
                "answer": "a = b",
                "explanation": "b = ka et a = k'b donnent kk' = 1 ; comme a et b sont positifs, k = k' = 1, donc a = b.",
            },
        ],
    },
}
