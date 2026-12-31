"""
Textes de leçons corrigés après la création des cours (tutoiement, formules en LaTeX…), ligne par ligne :
{titre du cours: {titre de la leçon: [(ligne d'origine, ligne corrigée), …]}}.
Appliqué aux cours déjà en base par scripts/update_lesson_text.py. Fichier produit automatiquement
en comparant les données des cours avant et après correction : ne pas le modifier à la main.
"""

LESSON_UPDATES: dict[str, dict[str, list[tuple[str, str]]]] = {
    "Algèbre : Terminale C": {
        "1.3 Exercices corrigés et défis": [
            (
                "Indice 1 : cherchez deux nombres de somme 7 et de produit 12.",
                "Indice 1 : cherche deux nombres de somme 7 et de produit 12.",
            ),
            ("Indice 1 : posez $X=x^2$.", "Indice 1 : pose $X=x^2$."),
        ],
        "2.3 Exercices corrigés et défis": [
            (
                "Indice 1 : multipliez par le conjugué $1-2i$.",
                "Indice 1 : multiplie par le conjugué $1-2i$.",
            ),
            ("Indice 1 : posez $z=a+ib$.", "Indice 1 : pose $z=a+ib$."),
            (
                "Indice 2 : identifiez parties réelles et imaginaires.",
                "Indice 2 : identifie parties réelles et imaginaires.",
            ),
            (
                "Indice 1 : posez $z=a+ib$ : $a^2-b^2=3$ et $2ab=4$.",
                "Indice 1 : pose $z=a+ib$ : $a^2-b^2=3$ et $2ab=4$.",
            ),
            (
                "Indice 2 : utilisez aussi $|z|^2=|3+4i|=5$, soit $a^2+b^2=5$.",
                "Indice 2 : utilise aussi $|z|^2=|3+4i|=5$, soit $a^2+b^2=5$.",
            ),
        ],
        "3.3 Exercices corrigés et défis": [
            ("Indice 1 : calculez d'abord le module.", "Indice 1 : calcule d'abord le module."),
            (
                "Indice 1 : mettez $\\sqrt3+i$ sous forme exponentielle.",
                "Indice 1 : mets $\\sqrt3+i$ sous forme exponentielle.",
            ),
            (
                "Indice 1 : prenez la partie réelle de $(\\cos\\theta+i\\sin\\theta)^3$ (Moivre).",
                "Indice 1 : prends la partie réelle de $(\\cos\\theta+i\\sin\\theta)^3$ (Moivre).",
            ),
            (
                "Indice 2 : développez, puis remplacez $\\sin^2\\theta$ par $1-\\cos^2\\theta$.",
                "Indice 2 : développe, puis remplace $\\sin^2\\theta$ par $1-\\cos^2\\theta$.",
            ),
        ],
        "4.3 Exercices corrigés et défis": [
            (
                "Indice 1 : point fixe $\\ell=\\frac{\\ell+2}3$ donc $\\ell=1$ ; posez $v_n=u_n-1$.",
                "Indice 1 : point fixe $\\ell=\\frac{\\ell+2}3$ donc $\\ell=1$ ; pose $v_n=u_n-1$.",
            ),
        ],
        "5.3 Exercices corrigés et défis": [
            ("Indice 1 : calculez d'abord $\\det A$.", "Indice 1 : calcule d'abord $\\det A$."),
            (
                "Indice 1 : à l'hérédité, multipliez par $\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$.",
                "Indice 1 : à l'hérédité, multiplie par $\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$.",
            ),
            (
                "Indice 1 : calculez $M^2$, $M^3$, ... de proche en proche.",
                "Indice 1 : calcule $M^2$, $M^3$, ... de proche en proche.",
            ),
        ],
        "6.3 Exercices corrigés et défis": [
            (
                "Indice 1 : calculez la moyenne, puis les écarts au carré.",
                "Indice 1 : calcule la moyenne, puis les écarts au carré.",
            ),
            ("Indice 1 : rangez dans l'ordre.", "Indice 1 : range dans l'ordre."),
            (
                "Pour la série du chapitre (EXEMPLE 2), que signifie un coefficient de corrélation $r\\approx0{,}99$ ? Calculez $r$.",
                "Pour la série du chapitre (EXEMPLE 2), que signifie un coefficient de corrélation $r\\approx0{,}99$ ? Calcule $r$.",
            ),
        ],
        "7.3 Exercices corrigés et défis": [
            ("Indice 1 : calculez aussi $E(X^2)$.", "Indice 1 : calcule aussi $E(X^2)$."),
        ],
        "8.3 Exercices corrigés et défis": [
            ("Indice 1 : appliquez Sarrus.", "Indice 1 : applique Sarrus."),
            (
                "Indice 1 : additionnez les trois équations.",
                "Indice 1 : additionne les trois équations.",
            ),
        ],
    },
    "Analyse : Terminale C": {
        "1.3 Exercices corrigés et défis": [
            (
                "Indice 1 : multipliez et divisez par la quantité conjuguée $\\sqrt{x+1}+\\sqrt x$.",
                "Indice 1 : multiplie et divise par la quantité conjuguée $\\sqrt{x+1}+\\sqrt x$.",
            ),
            (
                "Indice 2 : encadrez par $\\frac{2x-1}{x}$ et $\\frac{2x+1}{x}$.",
                "Indice 2 : encadre par $\\frac{2x-1}{x}$ et $\\frac{2x+1}{x}$.",
            ),
            (
                "Indice 1 : calculez $f(-2),f(0),f(1),f(2)$ pour $f(x)=x^3-3x+1$.",
                "Indice 1 : calcule $f(-2),f(0),f(1),f(2)$ pour $f(x)=x^3-3x+1$.",
            ),
        ],
        "3.3 Exercices corrigés et défis": [
            (
                "Indice 1 : composez par $\\ln$, strictement croissante.",
                "Indice 1 : compose par $\\ln$, strictement croissante.",
            ),
            ("Indice 1 : étudiez $g(x)=x-1-\\ln x$.", "Indice 1 : étudie $g(x)=x-1-\\ln x$."),
        ],
        "5.3 Exercices corrigés et défis": [
            (
                "Indice 1 : mettez sous la forme $y'=-2y+6$.",
                "Indice 1 : mets sous la forme $y'=-2y+6$.",
            ),
            ("Indice 1 : dérivez.", "Indice 1 : dérive."),
        ],
        "6.3 Exercices corrigés et défis": [
            ("Indice 1 : calculez la dérivée seconde.", "Indice 1 : calcule la dérivée seconde."),
            ("Indice 1 : divisez.", "Indice 1 : divise."),
        ],
    },
    "Arithmétique dans ℤ : Terminale C": {
        "1.1 Leçon : divisibilité dans ℤ": [
            (
                "Soient a et b deux entiers relatifs, avec a ≠ 0. On dit que a divise b (on note a | b) s'il existe un entier relatif k tel que b = a × k. On dit aussi que a est un diviseur de b, ou que b est un multiple de a.",
                "Soient $a$ et $b$ deux entiers relatifs, avec $a\\neq0$. On dit que $a$ divise $b$ (on note $a\\mid b$) s'il existe un entier relatif $k$ tel que $b=a\\times k$. On dit aussi que $a$ est un diviseur de $b$, ou que $b$ est un multiple de $a$.",
            ),
            ("• 6 | 42 car 42 = 6 × 7.", "• $6\\mid42$ car $42=6\\times7$."),
            ("• −5 | 35 car 35 = (−5) × (−7).", "• $-5\\mid35$ car $35=(-5)\\times(-7)$."),
            (
                "• 0 est multiple de tout entier (0 = a × 0) ; 1 et −1 divisent tous les entiers.",
                "• 0 est multiple de tout entier ($0=a\\times0$) ; 1 et $-1$ divisent tous les entiers.",
            ),
            ("1. Réflexivité : a | a.", "1. Réflexivité : $a\\mid a$."),
            (
                "2. Transitivité : si a | b et b | c, alors a | c.",
                "2. Transitivité : si $a\\mid b$ et $b\\mid c$, alors $a\\mid c$.",
            ),
            (
                "3. Si a | b et b | a, alors a = b ou a = −b.",
                "3. Si $a\\mid b$ et $b\\mid a$, alors $a=b$ ou $a=-b$.",
            ),
            (
                "4. Combinaisons linéaires : si a | b et a | c, alors a | (bu + cv) pour tous entiers u et v. En particulier a | (b + c) et a | (b − c).",
                "4. Combinaisons linéaires : si $a\\mid b$ et $a\\mid c$, alors $a\\mid(bu+cv)$ pour tous entiers $u$ et $v$. En particulier $a\\mid(b+c)$ et $a\\mid(b-c)$.",
            ),
            (
                "5. Si a | b et b ≠ 0, alors |a| ≤ |b|. Un entier non nul n'a donc qu'un nombre fini de diviseurs.",
                "5. Si $a\\mid b$ et $b\\neq0$, alors $|a|\\le|b|$. Un entier non nul n'a donc qu'un nombre fini de diviseurs.",
            ),
            (
                "Si b = ak et c = ak', alors bu + cv = a(ku + k'v), et ku + k'v est un entier : a divise bu + cv.",
                "Si $b=ak$ et $c=ak'$, alors $bu+cv=a(ku+k'v)$, et $ku+k'v$ est un entier : $a$ divise $bu+cv$.",
            ),
            (
                "Pour montrer qu'un entier divise un autre, on exhibe le quotient k. Pour chercher les diviseurs d'un entier non nul, on utilise la propriété 5 : ils sont bornés par sa valeur absolue.",
                "Pour montrer qu'un entier divise un autre, on exhibe le quotient $k$. Pour chercher les diviseurs d'un entier non nul, on utilise la propriété 5 : ils sont bornés par sa valeur absolue.",
            ),
        ],
        "1.2 Leçon : division euclidienne": [
            (
                "Soient a ∈ ℤ et b ∈ ℕ*. Il existe un unique couple (q, r) d'entiers tel que :",
                "Soient $a\\in\\mathbb Z$ et $b\\in\\mathbb N^*$. Il existe un unique couple $(q,r)$ d'entiers tel que :",
            ),
            ("a = b × q + r avec 0 ≤ r < b.", "$a=b\\times q+r$ avec $0\\le r<b$."),
            (
                "a est le dividende, b le diviseur, q le quotient et r le reste.",
                "$a$ est le dividende, $b$ le diviseur, $q$ le quotient et $r$ le reste.",
            ),
            ("• 100 = 7 × 14 + 2 (q = 14, r = 2).", "• $100=7\\times14+2$ ($q=14$, $r=2$)."),
            (
                "• −23 = 5 × (−5) + 2 (q = −5, r = 2) : le reste est toujours positif ou nul, même pour un dividende négatif.",
                "• $-23=5\\times(-5)+2$ ($q=-5$, $r=2$) : le reste est toujours positif ou nul, même pour un dividende négatif.",
            ),
            (
                "Remarque fondamentale : b divise a si et seulement si r = 0.",
                "Remarque fondamentale : $b$ divise $a$ si et seulement si $r=0$.",
            ),
            (
                "Si a = bq + r = bq' + r' avec 0 ≤ r, r' < b, alors b(q − q') = r' − r, et |r' − r| < b. Le seul multiple de b strictement compris entre −b et b est 0 : donc r = r' et q = q'.",
                "Si $a=bq+r=bq'+r'$ avec $0\\le r,r'<b$, alors $b(q-q')=r'-r$, et $|r'-r|<b$. Le seul multiple de $b$ strictement compris entre $-b$ et $b$ est 0 : donc $r=r'$ et $q=q'$.",
            ),
            (
                "• Parité : tout entier s'écrit 2k ou 2k + 1.",
                "• Parité : tout entier s'écrit $2k$ ou $2k+1$.",
            ),
            (
                "• Raisonnement « par les restes » : tout entier n s'écrit bk + r avec r ∈ {0, 1, …, b − 1}, et on étudie chaque cas.",
                "• Raisonnement « par les restes » : tout entier $n$ s'écrit $bk+r$ avec $r\\in\\{0,1,\\dots,b-1\\}$, et on étudie chaque cas.",
            ),
            (
                "  Exemple : un carré est toujours de la forme 3k ou 3k + 1.",
                "  Exemple : un carré est toujours de la forme $3k$ ou $3k+1$.",
            ),
            ("  – n = 3k : n² = 9k² = 3(3k²).", "  – $n=3k$ : $n^2=9k^2=3(3k^2)$."),
            (
                "  – n = 3k + 1 : n² = 9k² + 6k + 1 = 3(3k² + 2k) + 1.",
                "  – $n=3k+1$ : $n^2=9k^2+6k+1=3(3k^2+2k)+1$.",
            ),
            (
                "  – n = 3k + 2 : n² = 9k² + 12k + 4 = 3(3k² + 4k + 1) + 1.",
                "  – $n=3k+2$ : $n^2=9k^2+12k+4=3(3k^2+4k+1)+1$.",
            ),
        ],
        "1.3 Exemples résolus pas à pas": [
            (
                "EXEMPLE 1 : trouver les entiers n tels que (n + 3) divise (2n + 11)",
                "EXEMPLE 1 : trouver les entiers $n$ tels que $(n+3)$ divise $(2n+11)$",
            ),
            (
                "Étape 1. On fait apparaître n + 3 : 2n + 11 = 2(n + 3) + 5.",
                "Étape 1. On fait apparaître $n+3$ : $2n+11=2(n+3)+5$.",
            ),
            (
                "Étape 2. n + 3 divise 2n + 11 et n + 3 divise 2(n + 3) ; il divise donc leur différence : n + 3 | 5.",
                "Étape 2. $n+3$ divise $2n+11$ et $n+3$ divise $2(n+3)$ ; il divise donc leur différence : $n+3\\mid5$.",
            ),
            (
                "Étape 3. Les diviseurs de 5 sont −5, −1, 1 et 5 : n + 3 ∈ {−5, −1, 1, 5}.",
                "Étape 3. Les diviseurs de 5 sont $-5$, $-1$, 1 et 5 : $n+3\\in\\{-5,-1,1,5\\}$.",
            ),
            (
                "Étape 4. On en déduit n ∈ {−8, −4, −2, 2}.",
                "Étape 4. On en déduit $n\\in\\{-8,-4,-2,2\\}$.",
            ),
            (
                "Vérification (n = 2) : n + 3 = 5 et 2n + 11 = 15 ; 5 | 15 ✓.",
                "Vérification ($n=2$) : $n+3=5$ et $2n+11=15$ ; $5\\mid15$ ✓.",
            ),
            (
                "Solution finale : n ∈ {−8, −4, −2, 2}.",
                "Solution finale : $n\\in\\{-8,-4,-2,2\\}$.",
            ),
            (
                "EXEMPLE 2 : montrer que n(n + 1)(n + 2) est divisible par 3 pour tout entier n",
                "EXEMPLE 2 : montrer que $n(n+1)(n+2)$ est divisible par 3 pour tout entier $n$",
            ),
            (
                "Étape 1. On écrit n par les restes de la division par 3 : n = 3k, n = 3k + 1 ou n = 3k + 2.",
                "Étape 1. On écrit $n$ par les restes de la division par 3 : $n=3k$, $n=3k+1$ ou $n=3k+2$.",
            ),
            (
                "Étape 2. Si n = 3k : le facteur n est un multiple de 3.",
                "Étape 2. Si $n=3k$ : le facteur $n$ est un multiple de 3.",
            ),
            (
                "Étape 3. Si n = 3k + 1 : n + 2 = 3k + 3 = 3(k + 1) est un multiple de 3.",
                "Étape 3. Si $n=3k+1$ : $n+2=3k+3=3(k+1)$ est un multiple de 3.",
            ),
            (
                "Étape 4. Si n = 3k + 2 : n + 1 = 3k + 3 = 3(k + 1) est un multiple de 3.",
                "Étape 4. Si $n=3k+2$ : $n+1=3k+3=3(k+1)$ est un multiple de 3.",
            ),
            (
                "Étape 1. Le reste vérifie 0 ≤ r < 17 ; le plus grand possible est r = 16.",
                "Étape 1. Le reste vérifie $0\\le r<17$ ; le plus grand possible est $r=16$.",
            ),
            (
                "Étape 2. a = 17 × 12 + 16 = 204 + 16 = 220.",
                "Étape 2. $a=17\\times12+16=204+16=220$.",
            ),
        ],
        "1.4 Exercices corrigés (avec indices)": [
            (
                "Essayez chaque exercice avant de lire la solution : les indices sont donnés par paliers.",
                "Essaie chaque exercice avant de lire la solution : les indices sont donnés par paliers.",
            ),
            (
                "Indice 1 : cherchez le plus grand multiple de 56 inférieur ou égal à 1 234.",
                "Indice 1 : cherche le plus grand multiple de 56 inférieur ou égal à 1 234.",
            ),
            (
                "Indice 2 : 56 × 20 = 1 120, et il reste 114.",
                "Indice 2 : $56\\times20=1\\,120$, et il reste 114.",
            ),
            (
                "56 × 22 = 1 232 ≤ 1 234 < 56 × 23 = 1 288. Donc 1 234 = 56 × 22 + 2 : quotient 22, reste 2.",
                "$56\\times22=1\\,232\\le1\\,234<56\\times23=1\\,288$. Donc $1\\,234=56\\times22+2$ : quotient 22, reste 2.",
            ),
            (
                "Énoncé : quels sont les restes possibles de n² dans la division par 4 ? En déduire qu'un entier de la forme 4m + 3 n'est jamais un carré.",
                "Énoncé : quels sont les restes possibles de $n^2$ dans la division par 4 ? En déduire qu'un entier de la forme $4m+3$ n'est jamais un carré.",
            ),
            (
                "Indice 1 : distinguez n pair et n impair.",
                "Indice 1 : distingue $n$ pair et $n$ impair.",
            ),
            (
                "Indice 2 : écrivez n = 2k puis n = 2k + 1 et développez n².",
                "Indice 2 : écris $n=2k$ puis $n=2k+1$ et développe $n^2$.",
            ),
            (
                "Si n = 2k, n² = 4k² : reste 0. Si n = 2k + 1, n² = 4k² + 4k + 1 = 4(k² + k) + 1 : reste 1.",
                "Si $n=2k$, $n^2=4k^2$ : reste 0. Si $n=2k+1$, $n^2=4k^2+4k+1=4(k^2+k)+1$ : reste 1.",
            ),
            (
                "Les restes possibles sont donc 0 et 1. Un entier 4m + 3 a pour reste 3 : ce n'est jamais un carré.",
                "Les restes possibles sont donc 0 et 1. Un entier $4m+3$ a pour reste 3 : ce n'est jamais un carré.",
            ),
            (
                "Énoncé : trouver tous les entiers n tels que (n − 1) divise (n² + 3).",
                "Énoncé : trouver tous les entiers $n$ tels que $(n-1)$ divise $(n^2+3)$.",
            ),
            ("Indice 1 : factorisez n² − 1.", "Indice 1 : factorise $n^2-1$."),
            ("Indice 2 : n² + 3 = (n − 1)(n + 1) + 4.", "Indice 2 : $n^2+3=(n-1)(n+1)+4$."),
            (
                "n − 1 divise (n − 1)(n + 1) et n² + 3 ; il divise donc leur différence 4. Les diviseurs de 4 sont ±1, ±2, ±4.",
                "$n-1$ divise $(n-1)(n+1)$ et $n^2+3$ ; il divise donc leur différence 4. Les diviseurs de 4 sont $\\pm1$, $\\pm2$, $\\pm4$.",
            ),
            (
                "n − 1 ∈ {−4, −2, −1, 1, 2, 4}, soit n ∈ {−3, −1, 0, 2, 3, 5}.",
                "$n-1\\in\\{-4,-2,-1,1,2,4\\}$, soit $n\\in\\{-3,-1,0,2,3,5\\}$.",
            ),
            (
                "Vérification (n = −3) : n − 1 = −4 et n² + 3 = 12 ; −4 | 12 ✓.",
                "Vérification ($n=-3$) : $n-1=-4$ et $n^2+3=12$ ; $-4\\mid12$ ✓.",
            ),
        ],
        "1.5 Défis : Bronze, Argent, Or": [
            (
                "Trouver le plus petit entier naturel n qui laisse pour reste 1 dans la division par 2, 2 dans la division par 3 et 3 dans la division par 4.",
                "Trouver le plus petit entier naturel $n$ qui laisse pour reste 1 dans la division par 2, 2 dans la division par 3 et 3 dans la division par 4.",
            ),
            (
                "Dans chaque cas, n + 1 est un multiple du diviseur : n + 1 est multiple de 2, de 3 et de 4, donc de 12. Le plus petit n + 1 est 12 : n = 11.",
                "Dans chaque cas, $n+1$ est un multiple du diviseur : $n+1$ est multiple de 2, de 3 et de 4, donc de 12. Le plus petit $n+1$ est 12 : $n=11$.",
            ),
            (
                "Vérification : 11 = 2 × 5 + 1 = 3 × 3 + 2 = 4 × 2 + 3 ✓.",
                "Vérification : $11=2\\times5+1=3\\times3+2=4\\times2+3$ ✓.",
            ),
            (
                "Trouver tous les entiers naturels n tels que n + 2 divise n² + 5.",
                "Trouver tous les entiers naturels $n$ tels que $n+2$ divise $n^2+5$.",
            ),
            (
                "n² + 5 = (n + 2)(n − 2) + 9, donc n + 2 divise 9. Comme n ≥ 0, n + 2 ≥ 2 et n + 2 ∈ {3, 9}.",
                "$n^2+5=(n+2)(n-2)+9$, donc $n+2$ divise 9. Comme $n\\ge0$, $n+2\\ge2$ et $n+2\\in\\{3,9\\}$.",
            ),
            (
                "D'où n = 1 ou n = 7. Vérification : 3 | 6 et 9 | 54 ✓.",
                "D'où $n=1$ ou $n=7$. Vérification : $3\\mid6$ et $9\\mid54$ ✓.",
            ),
            (
                "Montrer que n² + 1 n'est jamais divisible par 3.",
                "Montrer que $n^2+1$ n'est jamais divisible par 3.",
            ),
            (
                "D'après le cours, n² est de la forme 3k ou 3k + 1. Alors n² + 1 est de la forme 3k + 1 ou 3k + 2 : le reste dans la division par 3 n'est jamais 0.",
                "D'après le cours, $n^2$ est de la forme $3k$ ou $3k+1$. Alors $n^2+1$ est de la forme $3k+1$ ou $3k+2$ : le reste dans la division par 3 n'est jamais 0.",
            ),
        ],
        "2.1 Leçon : PGCD et algorithme d'Euclide": [
            (
                "Soient a et b deux entiers relatifs non tous deux nuls. L'ensemble de leurs diviseurs communs est fini et contient 1 ; son plus grand élément est le PGCD de a et b, noté PGCD(a, b) ou a ∧ b.",
                "Soient $a$ et $b$ deux entiers relatifs non tous deux nuls. L'ensemble de leurs diviseurs communs est fini et contient 1 ; son plus grand élément est le PGCD de $a$ et $b$, noté $\\operatorname{PGCD}(a,b)$ ou $a\\wedge b$.",
            ),
            (
                "• PGCD(a, b) = PGCD(|a|, |b|) = PGCD(b, a).",
                "• $\\operatorname{PGCD}(a,b)=\\operatorname{PGCD}(|a|,|b|)=\\operatorname{PGCD}(b,a)$.",
            ),
            ("• PGCD(a, 0) = |a| (a ≠ 0).", "• $\\operatorname{PGCD}(a,0)=|a|$ ($a\\neq0$)."),
            (
                "• Si d = PGCD(a, b), les diviseurs communs de a et b sont exactement les diviseurs de d.",
                "• Si $d=\\operatorname{PGCD}(a,b)$, les diviseurs communs de $a$ et $b$ sont exactement les diviseurs de $d$.",
            ),
            (
                "• Pour tout k ∈ ℕ*, PGCD(ka, kb) = k × PGCD(a, b).",
                "• Pour tout $k\\in\\mathbb N^*$, $\\operatorname{PGCD}(ka,kb)=k\\times\\operatorname{PGCD}(a,b)$.",
            ),
            (
                "Si a = bq + r, alors PGCD(a, b) = PGCD(b, r).",
                "Si $a=bq+r$, alors $\\operatorname{PGCD}(a,b)=\\operatorname{PGCD}(b,r)$.",
            ),
            (
                "Preuve : tout diviseur commun de a et b divise r = a − bq ; réciproquement tout diviseur commun de b et r divise a = bq + r. Les deux couples ont les mêmes diviseurs communs, donc le même plus grand.",
                "Preuve : tout diviseur commun de $a$ et $b$ divise $r=a-bq$ ; réciproquement tout diviseur commun de $b$ et $r$ divise $a=bq+r$. Les deux couples ont les mêmes diviseurs communs, donc le même plus grand.",
            ),
            ("Exemple : PGCD(252, 198)", "Exemple : $\\operatorname{PGCD}(252,198)$"),
            ("252 = 198 × 1 + 54", "$252=198\\times1+54$"),
            ("198 = 54 × 3 + 36", "$198=54\\times3+36$"),
            ("54 = 36 × 1 + 18", "$54=36\\times1+18$"),
            ("36 = 18 × 2 + 0", "$36=18\\times2+0$"),
            (
                "Le dernier reste non nul est 18 : PGCD(252, 198) = 18.",
                "Le dernier reste non nul est 18 : $\\operatorname{PGCD}(252,198)=18$.",
            ),
        ],
        "2.2 Leçon : PPCM": [
            (
                "Soient a et b deux entiers non nuls. L'ensemble de leurs multiples communs strictement positifs a un plus petit élément : le PPCM de a et b, noté PPCM(a, b) ou a ∨ b.",
                "Soient $a$ et $b$ deux entiers non nuls. L'ensemble de leurs multiples communs strictement positifs a un plus petit élément : le PPCM de $a$ et $b$, noté $\\operatorname{PPCM}(a,b)$ ou $a\\vee b$.",
            ),
            (
                "• Les multiples communs de a et b sont exactement les multiples de PPCM(a, b).",
                "• Les multiples communs de $a$ et $b$ sont exactement les multiples de $\\operatorname{PPCM}(a,b)$.",
            ),
            (
                "• PGCD(a, b) × PPCM(a, b) = |a × b|.",
                "• $\\operatorname{PGCD}(a,b)\\times\\operatorname{PPCM}(a,b)=|a\\times b|$.",
            ),
            (
                "• PPCM(ka, kb) = k × PPCM(a, b) pour k ∈ ℕ*.",
                "• $\\operatorname{PPCM}(ka,kb)=k\\times\\operatorname{PPCM}(a,b)$ pour $k\\in\\mathbb N^*$.",
            ),
            (
                "Exemple : PGCD(252, 198) = 18, donc PPCM(252, 198) = (252 × 198) ÷ 18 = 252 × 11 = 2 772.",
                "Exemple : $\\operatorname{PGCD}(252,198)=18$, donc $\\operatorname{PPCM}(252,198)=\\dfrac{252\\times198}{18}=252\\times11=2\\,772$.",
            ),
            (
                "Déterminer les couples (a, b) d'entiers naturels tels que PGCD(a, b) = 6 et PPCM(a, b) = 180.",
                "Déterminer les couples $(a,b)$ d'entiers naturels tels que $\\operatorname{PGCD}(a,b)=6$ et $\\operatorname{PPCM}(a,b)=180$.",
            ),
            (
                "On pose a = 6a' et b = 6b' avec PGCD(a', b') = 1. Comme a × b = PGCD × PPCM = 1 080, on a 36a'b' = 1 080, donc a'b' = 30.",
                "On pose $a=6a'$ et $b=6b'$ avec $\\operatorname{PGCD}(a',b')=1$. Comme $a\\times b=\\operatorname{PGCD}\\times\\operatorname{PPCM}=1\\,080$, on a $36a'b'=1\\,080$, donc $a'b'=30$.",
            ),
            (
                "Les couples (a', b') premiers entre eux de produit 30 sont (1, 30), (2, 15), (3, 10), (5, 6) et leurs symétriques.",
                "Les couples $(a',b')$ premiers entre eux de produit 30 sont $(1,30)$, $(2,15)$, $(3,10)$, $(5,6)$ et leurs symétriques.",
            ),
            (
                "Les couples (a, b) sont donc (6, 180), (12, 90), (18, 60), (30, 36) et leurs symétriques.",
                "Les couples $(a,b)$ sont donc $(6,180)$, $(12,90)$, $(18,60)$, $(30,36)$ et leurs symétriques.",
            ),
        ],
        "2.3 Exemples résolus pas à pas": [
            ("Étape 1. 1 071 = 462 × 2 + 147.", "Étape 1. $1\\,071=462\\times2+147$."),
            ("Étape 2. 462 = 147 × 3 + 21.", "Étape 2. $462=147\\times3+21$."),
            ("Étape 3. 147 = 21 × 7 + 0.", "Étape 3. $147=21\\times7+0$."),
            (
                "Le dernier reste non nul est 21 : PGCD(1 071, 462) = 21.",
                "Le dernier reste non nul est 21 : $\\operatorname{PGCD}(1\\,071,462)=21$.",
            ),
            (
                "Étape 4. PPCM = (1 071 × 462) ÷ 21 = 1 071 × 22 = 23 562.",
                "Étape 4. $\\operatorname{PPCM}=\\dfrac{1\\,071\\times462}{21}=1\\,071\\times22=23\\,562$.",
            ),
            (
                "EXEMPLE 2 : PGCD(n, n + 1) pour tout entier n",
                "EXEMPLE 2 : $\\operatorname{PGCD}(n,n+1)$ pour tout entier $n$",
            ),
            (
                "Étape 1. Soit d un diviseur commun de n et n + 1.",
                "Étape 1. Soit $d$ un diviseur commun de $n$ et $n+1$.",
            ),
            ("Étape 2. d divise (n + 1) − n = 1.", "Étape 2. $d$ divise $(n+1)-n=1$."),
            (
                "Étape 3. Donc d = 1 ou d = −1 : PGCD(n, n + 1) = 1. Deux entiers consécutifs sont toujours premiers entre eux.",
                "Étape 3. Donc $d=1$ ou $d=-1$ : $\\operatorname{PGCD}(n,n+1)=1$. Deux entiers consécutifs sont toujours premiers entre eux.",
            ),
            (
                "Étape 1. Le côté c divise 252 et 198 : c est un diviseur commun. Le plus grand est PGCD(252, 198) = 18 cm.",
                "Étape 1. Le côté $c$ divise 252 et 198 : $c$ est un diviseur commun. Le plus grand est $\\operatorname{PGCD}(252,198)=18$ cm.",
            ),
            (
                "Étape 2. Nombre de carreaux : (252 ÷ 18) × (198 ÷ 18) = 14 × 11 = 154.",
                "Étape 2. Nombre de carreaux : $\\dfrac{252}{18}\\times\\dfrac{198}{18}=14\\times11=154$.",
            ),
        ],
        "2.4 Exercices corrigés (avec indices)": [
            (
                "Essayez chaque exercice avant de lire la solution.",
                "Essaie chaque exercice avant de lire la solution.",
            ),
            (
                "Énoncé : calculer PGCD(84, 126) et PPCM(84, 126).",
                "Énoncé : calculer $\\operatorname{PGCD}(84,126)$ et $\\operatorname{PPCM}(84,126)$.",
            ),
            ("Indice 1 : divisez 126 par 84.", "Indice 1 : divise 126 par 84."),
            (
                "Indice 2 : PGCD × PPCM = 84 × 126.",
                "Indice 2 : $\\operatorname{PGCD}\\times\\operatorname{PPCM}=84\\times126$.",
            ),
            (
                "126 = 84 × 1 + 42 et 84 = 42 × 2 + 0 : PGCD(84, 126) = 42.",
                "$126=84\\times1+42$ et $84=42\\times2+0$ : $\\operatorname{PGCD}(84,126)=42$.",
            ),
            (
                "PPCM = (84 × 126) ÷ 42 = 84 × 3 = 252.",
                "$\\operatorname{PPCM}=\\dfrac{84\\times126}{42}=84\\times3=252$.",
            ),
            (
                "Énoncé : déterminer les couples (a, b) d'entiers naturels, a ≤ b, tels que a + b = 150 et PGCD(a, b) = 15.",
                "Énoncé : déterminer les couples $(a,b)$ d'entiers naturels, $a\\le b$, tels que $a+b=150$ et $\\operatorname{PGCD}(a,b)=15$.",
            ),
            ("Indice 1 : posez a = 15a' et b = 15b'.", "Indice 1 : pose $a=15a'$ et $b=15b'$."),
            (
                "Indice 2 : a' + b' = 10 avec PGCD(a', b') = 1.",
                "Indice 2 : $a'+b'=10$ avec $\\operatorname{PGCD}(a',b')=1$.",
            ),
            (
                "a' + b' = 10, a' ≤ b', PGCD(a', b') = 1. Les couples possibles : (1, 9) et (3, 7). Les couples (2, 8), (4, 6) et (5, 5) sont à rejeter (PGCD égal à 2, 2 et 5).",
                "$a'+b'=10$, $a'\\le b'$, $\\operatorname{PGCD}(a',b')=1$. Les couples possibles : $(1,9)$ et $(3,7)$. Les couples $(2,8)$, $(4,6)$ et $(5,5)$ sont à rejeter (PGCD égal à 2, 2 et 5).",
            ),
            ("Donc (a, b) = (15, 135) ou (45, 105).", "Donc $(a,b)=(15,135)$ ou $(45,105)$."),
            (
                "Vérification : 15 + 135 = 150 et PGCD(15, 135) = 15 ✓ ; 45 + 105 = 150 et PGCD(45, 105) = 15 ✓.",
                "Vérification : $15+135=150$ et $\\operatorname{PGCD}(15,135)=15$ ✓ ; $45+105=150$ et $\\operatorname{PGCD}(45,105)=15$ ✓.",
            ),
            (
                "Énoncé : déterminer les couples (a, b) d'entiers naturels non nuls, a ≤ b, tels que PPCM(a, b) − PGCD(a, b) = 21.",
                "Énoncé : déterminer les couples $(a,b)$ d'entiers naturels non nuls, $a\\le b$, tels que $\\operatorname{PPCM}(a,b)-\\operatorname{PGCD}(a,b)=21$.",
            ),
            (
                "Indice 1 : posez d = PGCD(a, b), a = da', b = db' avec PGCD(a', b') = 1.",
                "Indice 1 : pose $d=\\operatorname{PGCD}(a,b)$, $a=da'$, $b=db'$ avec $\\operatorname{PGCD}(a',b')=1$.",
            ),
            (
                "Indice 2 : PPCM(a, b) = d × a' × b', donc d(a'b' − 1) = 21.",
                "Indice 2 : $\\operatorname{PPCM}(a,b)=d\\times a'\\times b'$, donc $d(a'b'-1)=21$.",
            ),
            ("d divise 21 : d ∈ {1, 3, 7, 21}.", "$d$ divise 21 : $d\\in\\{1,3,7,21\\}$."),
            (
                "• d = 1 : a'b' = 22 → (1, 22) et (2, 11) → (a, b) = (1, 22), (2, 11).",
                "• $d=1$ : $a'b'=22$ → $(1,22)$ et $(2,11)$ → $(a,b)=(1,22)$, $(2,11)$.",
            ),
            (
                "• d = 3 : a'b' = 8 → (1, 8) convient, (2, 4) non → (3, 24).",
                "• $d=3$ : $a'b'=8$ → $(1,8)$ convient, $(2,4)$ non → $(3,24)$.",
            ),
            (
                "• d = 7 : a'b' = 4 → (1, 4) convient, (2, 2) non → (7, 28).",
                "• $d=7$ : $a'b'=4$ → $(1,4)$ convient, $(2,2)$ non → $(7,28)$.",
            ),
            (
                "• d = 21 : a'b' = 2 → (1, 2) → (21, 42).",
                "• $d=21$ : $a'b'=2$ → $(1,2)$ → $(21,42)$.",
            ),
            (
                "Les couples sont (1, 22), (2, 11), (3, 24), (7, 28) et (21, 42).",
                "Les couples sont $(1,22)$, $(2,11)$, $(3,24)$, $(7,28)$ et $(21,42)$.",
            ),
        ],
        "2.5 Défis : Bronze, Argent, Or": [
            (
                "Les instants communs sont les multiples communs de 12 et 18 : le premier est PPCM(12, 18) = 36 secondes. Ils se rallument ensemble à 20 h 00 min 36 s.",
                "Les instants communs sont les multiples communs de 12 et 18 : le premier est $\\operatorname{PPCM}(12,18)=36$ secondes. Ils se rallument ensemble à 20 h 00 min 36 s.",
            ),
            (
                "Déterminer PGCD(n, n + 2) en fonction de la parité de n.",
                "Déterminer $\\operatorname{PGCD}(n,n+2)$ en fonction de la parité de $n$.",
            ),
            (
                "Un diviseur commun d de n et n + 2 divise 2, donc d ∈ {1, 2}.",
                "Un diviseur commun $d$ de $n$ et $n+2$ divise 2, donc $d\\in\\{1,2\\}$.",
            ),
            (
                "Si n est pair, 2 divise n et n + 2 : PGCD = 2. Si n est impair, 2 ne les divise pas : PGCD = 1.",
                "Si $n$ est pair, 2 divise $n$ et $n+2$ : PGCD $=2$. Si $n$ est impair, 2 ne les divise pas : PGCD $=1$.",
            ),
            (
                "Montrer que, pour tout n ∈ ℕ, la fraction (21n + 4) / (14n + 3) est irréductible.",
                "Montrer que, pour tout $n\\in\\mathbb N$, la fraction $\\dfrac{21n+4}{14n+3}$ est irréductible.",
            ),
            (
                "3(14n + 3) − 2(21n + 4) = 42n + 9 − 42n − 8 = 1. Tout diviseur commun de 21n + 4 et 14n + 3 divise 1 : le PGCD vaut 1 et la fraction est irréductible.",
                "$3(14n+3)-2(21n+4)=42n+9-42n-8=1$. Tout diviseur commun de $21n+4$ et $14n+3$ divise 1 : le PGCD vaut 1 et la fraction est irréductible.",
            ),
        ],
        "3.1 Leçon : nombres premiers entre eux et théorème de Bézout": [
            (
                "Deux entiers a et b sont premiers entre eux si PGCD(a, b) = 1, c'est-à-dire si leur seul diviseur commun positif est 1.",
                "Deux entiers $a$ et $b$ sont premiers entre eux si $\\operatorname{PGCD}(a,b)=1$, c'est-à-dire si leur seul diviseur commun positif est 1.",
            ),
            (
                "Exemples : 8 et 15 sont premiers entre eux ; 12 et 18 ne le sont pas (PGCD = 6).",
                "Exemples : 8 et 15 sont premiers entre eux ; 12 et 18 ne le sont pas (PGCD $=6$).",
            ),
            (
                "Deux entiers a et b sont premiers entre eux si et seulement s'il existe deux entiers u et v tels que au + bv = 1.",
                "Deux entiers $a$ et $b$ sont premiers entre eux si et seulement s'il existe deux entiers $u$ et $v$ tels que $au+bv=1$.",
            ),
            (
                "Plus généralement, si d = PGCD(a, b), il existe u, v ∈ ℤ tels que au + bv = d (identité de Bézout).",
                "Plus généralement, si $d=\\operatorname{PGCD}(a,b)$, il existe $u,v\\in\\mathbb Z$ tels que $au+bv=d$ (identité de Bézout).",
            ),
            (
                "Démonstration du sens « ⇐ » : si au + bv = 1 et si d est un diviseur commun de a et b, alors d divise au + bv = 1, donc d = 1 ou d = −1 : PGCD(a, b) = 1.",
                "Démonstration du sens « ⇐ » : si $au+bv=1$ et si $d$ est un diviseur commun de $a$ et $b$, alors $d$ divise $au+bv=1$, donc $d=1$ ou $d=-1$ : $\\operatorname{PGCD}(a,b)=1$.",
            ),
            (
                "Exemple : PGCD(252, 198) = 18, avec",
                "Exemple : $\\operatorname{PGCD}(252,198)=18$, avec",
            ),
            ("54 = 252 − 198", "$54=252-198$"),
            ("36 = 198 − 3 × 54", "$36=198-3\\times54$"),
            ("18 = 54 − 36", "$18=54-36$"),
            (
                "Donc 18 = 54 − (198 − 3 × 54) = 4 × 54 − 198 = 4 × (252 − 198) − 198 = 4 × 252 − 5 × 198.",
                "Donc $18=54-(198-3\\times54)=4\\times54-198=4\\times(252-198)-198=4\\times252-5\\times198$.",
            ),
            (
                "Vérification : 1 008 − 990 = 18. Ici u = 4 et v = −5.",
                "Vérification : $1\\,008-990=18$. Ici $u=4$ et $v=-5$.",
            ),
            (
                "Le théorème de Bézout caractérise les entiers premiers entre eux avec « = 1 » seulement. Si au + bv = 2, on ne peut rien conclure de plus que « le PGCD divise 2 ».",
                "Le théorème de Bézout caractérise les entiers premiers entre eux avec « $=1$ » seulement. Si $au+bv=2$, on ne peut rien conclure de plus que « le PGCD divise 2 ».",
            ),
        ],
        "3.2 Leçon : théorème de Gauss et corollaires": [
            (
                "Soient a, b, c trois entiers non nuls. Si a divise bc et si a et b sont premiers entre eux, alors a divise c.",
                "Soient $a$, $b$, $c$ trois entiers non nuls. Si $a$ divise $bc$ et si $a$ et $b$ sont premiers entre eux, alors $a$ divise $c$.",
            ),
            (
                "Démonstration : PGCD(a, b) = 1, donc il existe u, v avec au + bv = 1. En multipliant par c : acu + bcv = c. Or a divise acu, et a divise bc donc bcv : a divise leur somme c.",
                "Démonstration : $\\operatorname{PGCD}(a,b)=1$, donc il existe $u$, $v$ avec $au+bv=1$. En multipliant par $c$ : $acu+bcv=c$. Or $a$ divise $acu$, et $a$ divise $bc$ donc $bcv$ : $a$ divise leur somme $c$.",
            ),
            (
                "1. Si a et b sont premiers entre eux et divisent tous deux c, alors ab divise c.",
                "1. Si $a$ et $b$ sont premiers entre eux et divisent tous deux $c$, alors $ab$ divise $c$.",
            ),
            (
                "   (c = ak ; b divise ak avec PGCD(a, b) = 1, donc b divise k, et c = ab × k'.)",
                "   ($c=ak$ ; $b$ divise $ak$ avec $\\operatorname{PGCD}(a,b)=1$, donc $b$ divise $k$, et $c=ab\\times k'$.)",
            ),
            (
                "3. Si PGCD(a, b) = 1 alors PGCD(a, bⁿ) = 1 pour tout n ∈ ℕ.",
                "3. Si $\\operatorname{PGCD}(a,b)=1$ alors $\\operatorname{PGCD}(a,b^n)=1$ pour tout $n\\in\\mathbb N$.",
            ),
            ("Résoudre dans ℤ² : 7x = 3y.", "Résoudre dans $\\mathbb Z^2$ : $7x=3y$."),
            (
                "7 divise 3y et PGCD(7, 3) = 1 : d'après Gauss, 7 divise y. Donc y = 7k et 7x = 21k, soit x = 3k.",
                "7 divise $3y$ et $\\operatorname{PGCD}(7,3)=1$ : d'après Gauss, 7 divise $y$. Donc $y=7k$ et $7x=21k$, soit $x=3k$.",
            ),
            (
                "Réciproquement les couples (3k, 7k), k ∈ ℤ, sont solutions.",
                "Réciproquement les couples $(3k,7k)$, $k\\in\\mathbb Z$, sont solutions.",
            ),
        ],
        "3.3 Exemples résolus pas à pas": [
            ("Étape 1. 35 = 12 × 2 + 11.", "Étape 1. $35=12\\times2+11$."),
            (
                "Étape 2. 12 = 11 × 1 + 1. Le dernier reste non nul est 1 : 35 et 12 sont premiers entre eux.",
                "Étape 2. $12=11\\times1+1$. Le dernier reste non nul est 1 : 35 et 12 sont premiers entre eux.",
            ),
            (
                "Étape 3. On remonte : 1 = 12 − 11 = 12 − (35 − 2 × 12) = 3 × 12 − 35.",
                "Étape 3. On remonte : $1=12-11=12-(35-2\\times12)=3\\times12-35$.",
            ),
            (
                "Solution : 35 × (−1) + 12 × 3 = −35 + 36 = 1 ✓.",
                "Solution : $35\\times(-1)+12\\times3=-35+36=1$ ✓.",
            ),
            (
                "EXEMPLE 2 : résoudre 5x = 8y dans ℤ²",
                "EXEMPLE 2 : résoudre $5x=8y$ dans $\\mathbb Z^2$",
            ),
            (
                "Étape 1. 5 divise 8y et PGCD(5, 8) = 1.",
                "Étape 1. 5 divise $8y$ et $\\operatorname{PGCD}(5,8)=1$.",
            ),
            (
                "Étape 2. D'après Gauss, 5 divise y : y = 5k.",
                "Étape 2. D'après Gauss, 5 divise $y$ : $y=5k$.",
            ),
            ("Étape 3. Alors 5x = 40k, donc x = 8k.", "Étape 3. Alors $5x=40k$, donc $x=8k$."),
            (
                "Solution : les couples (8k, 5k), k ∈ ℤ.",
                "Solution : les couples $(8k,5k)$, $k\\in\\mathbb Z$.",
            ),
            (
                "EXEMPLE 3 : montrer que n et 2n + 1 sont premiers entre eux",
                "EXEMPLE 3 : montrer que $n$ et $2n+1$ sont premiers entre eux",
            ),
            ("Étape 2. 1 × (2n + 1) − 2 × n = 1.", "Étape 2. $1\\times(2n+1)-2\\times n=1$."),
            (
                "Étape 3. D'après Bézout, PGCD(n, 2n + 1) = 1.",
                "Étape 3. D'après Bézout, $\\operatorname{PGCD}(n,2n+1)=1$.",
            ),
        ],
        "3.4 Exercices corrigés (avec indices)": [
            (
                "Essayez chaque exercice avant de lire la solution.",
                "Essaie chaque exercice avant de lire la solution.",
            ),
            (
                "Énoncé : trouver deux entiers u et v tels que 17u + 5v = 1.",
                "Énoncé : trouver deux entiers $u$ et $v$ tels que $17u+5v=1$.",
            ),
            (
                "Indice 1 : appliquez l'algorithme d'Euclide à 17 et 5.",
                "Indice 1 : applique l'algorithme d'Euclide à 17 et 5.",
            ),
            (
                "Indice 2 : 17 = 5 × 3 + 2 puis 5 = 2 × 2 + 1.",
                "Indice 2 : $17=5\\times3+2$ puis $5=2\\times2+1$.",
            ),
            (
                "1 = 5 − 2 × 2 = 5 − 2 × (17 − 3 × 5) = 7 × 5 − 2 × 17.",
                "$1=5-2\\times2=5-2\\times(17-3\\times5)=7\\times5-2\\times17$.",
            ),
            (
                "Donc u = −2 et v = 7 : 17 × (−2) + 5 × 7 = −34 + 35 = 1 ✓.",
                "Donc $u=-2$ et $v=7$ : $17\\times(-2)+5\\times7=-34+35=1$ ✓.",
            ),
            (
                "Énoncé : résoudre dans ℤ² l'équation 12x = 35y.",
                "Énoncé : résoudre dans $\\mathbb Z^2$ l'équation $12x=35y$.",
            ),
            (
                "Indice 1 : calculez PGCD(12, 35).",
                "Indice 1 : calcule $\\operatorname{PGCD}(12,35)$.",
            ),
            (
                "Indice 2 : appliquez le théorème de Gauss à 12 | 35y.",
                "Indice 2 : applique le théorème de Gauss à $12\\mid35y$.",
            ),
            (
                "PGCD(12, 35) = 1 et 12 divise 35y : 12 divise y, soit y = 12k. Alors 12x = 420k et x = 35k.",
                "$\\operatorname{PGCD}(12,35)=1$ et 12 divise $35y$ : 12 divise $y$, soit $y=12k$. Alors $12x=420k$ et $x=35k$.",
            ),
            (
                "Les solutions sont les couples (35k, 12k), k ∈ ℤ.",
                "Les solutions sont les couples $(35k,12k)$, $k\\in\\mathbb Z$.",
            ),
            (
                "Énoncé : soient a et b deux entiers premiers entre eux. Montrer que PGCD(a + b, a − b) vaut 1 ou 2.",
                "Énoncé : soient $a$ et $b$ deux entiers premiers entre eux. Montrer que $\\operatorname{PGCD}(a+b,a-b)$ vaut 1 ou 2.",
            ),
            (
                "Indice 1 : soit d un diviseur commun de a + b et a − b ; que divise d ?",
                "Indice 1 : soit $d$ un diviseur commun de $a+b$ et $a-b$ ; que divise $d$ ?",
            ),
            (
                "Indice 2 : d divise la somme et la différence.",
                "Indice 2 : $d$ divise la somme et la différence.",
            ),
            (
                "d divise (a + b) + (a − b) = 2a et (a + b) − (a − b) = 2b, donc d divise PGCD(2a, 2b) = 2 × PGCD(a, b) = 2.",
                "$d$ divise $(a+b)+(a-b)=2a$ et $(a+b)-(a-b)=2b$, donc $d$ divise $\\operatorname{PGCD}(2a,2b)=2\\times\\operatorname{PGCD}(a,b)=2$.",
            ),
        ],
        "3.5 Défis : Bronze, Argent, Or": [
            (
                "Montrer que, pour tout entier n, les entiers 3n + 2 et 5n + 3 sont premiers entre eux.",
                "Montrer que, pour tout entier $n$, les entiers $3n+2$ et $5n+3$ sont premiers entre eux.",
            ),
            (
                "5(3n + 2) − 3(5n + 3) = 15n + 10 − 15n − 9 = 1. D'après Bézout, PGCD(3n + 2, 5n + 3) = 1.",
                "$5(3n+2)-3(5n+3)=15n+10-15n-9=1$. D'après Bézout, $\\operatorname{PGCD}(3n+2,5n+3)=1$.",
            ),
            (
                "Résoudre dans ℤ² l'équation 9x = 14y.",
                "Résoudre dans $\\mathbb Z^2$ l'équation $9x=14y$.",
            ),
            (
                "PGCD(9, 14) = 1 et 9 divise 14y : 9 divise y, soit y = 9k. Alors 9x = 126k et x = 14k.",
                "$\\operatorname{PGCD}(9,14)=1$ et 9 divise $14y$ : 9 divise $y$, soit $y=9k$. Alors $9x=126k$ et $x=14k$.",
            ),
            (
                "Les solutions sont les couples (14k, 9k), k ∈ ℤ.",
                "Les solutions sont les couples $(14k,9k)$, $k\\in\\mathbb Z$.",
            ),
            (
                "Soient a et b deux entiers premiers entre eux. Montrer que a + b et ab sont premiers entre eux.",
                "Soient $a$ et $b$ deux entiers premiers entre eux. Montrer que $a+b$ et $ab$ sont premiers entre eux.",
            ),
            (
                "D'après le lemme d'Euclide, PGCD(a + b, a) = PGCD(b, a) = 1, et de même PGCD(a + b, b) = PGCD(a, b) = 1.",
                "D'après le lemme d'Euclide, $\\operatorname{PGCD}(a+b,a)=\\operatorname{PGCD}(b,a)=1$, et de même $\\operatorname{PGCD}(a+b,b)=\\operatorname{PGCD}(a,b)=1$.",
            ),
            (
                "Donc a + b est premier avec a et avec b, donc avec leur produit ab (corollaire 2 du théorème de Gauss).",
                "Donc $a+b$ est premier avec $a$ et avec $b$, donc avec leur produit $ab$ (corollaire 2 du théorème de Gauss).",
            ),
        ],
        "4.1 Leçon : nombres premiers, crible et infinité": [
            (
                "Un entier naturel p est premier s'il admet exactement deux diviseurs positifs : 1 et lui-même (donc p ≥ 2).",
                "Un entier naturel $p$ est premier s'il admet exactement deux diviseurs positifs : 1 et lui-même (donc $p\\ge2$).",
            ),
            (
                "1. Tout entier n ≥ 2 admet au moins un diviseur premier.",
                "1. Tout entier $n\\ge2$ admet au moins un diviseur premier.",
            ),
            (
                "2. Si n n'est pas premier, il admet un diviseur premier p tel que p ≤ √n. Pour savoir si n est premier, il suffit donc de tester la divisibilité par les nombres premiers inférieurs ou égaux à √n.",
                "2. Si $n$ n'est pas premier, il admet un diviseur premier $p$ tel que $p\\le\\sqrt n$. Pour savoir si $n$ est premier, il suffit donc de tester la divisibilité par les nombres premiers inférieurs ou égaux à $\\sqrt n$.",
            ),
            (
                "   Exemple : 97 est-il premier ? √97 ≈ 9,8. On teste 2, 3, 5, 7 : aucun ne divise 97 (97 = 7 × 13 + 6). Donc 97 est premier.",
                "   Exemple : 97 est-il premier ? $\\sqrt{97}\\approx9{,}8$. On teste 2, 3, 5, 7 : aucun ne divise 97 ($97=7\\times13+6$). Donc 97 est premier.",
            ),
            (
                "3. Si p est premier et ne divise pas a, alors p et a sont premiers entre eux.",
                "3. Si $p$ est premier et ne divise pas $a$, alors $p$ et $a$ sont premiers entre eux.",
            ),
            (
                "4. (Lemme d'Euclide) Si p est premier et divise ab, alors p divise a ou p divise b.",
                "4. (Lemme d'Euclide) Si $p$ est premier et divise $ab$, alors $p$ divise $a$ ou $p$ divise $b$.",
            ),
            (
                "Pour obtenir les nombres premiers jusqu'à N : on écrit les entiers de 2 à N, on garde 2 et on barre ses multiples, on garde le premier nombre non barré (3) et on barre ses multiples, et ainsi de suite jusqu'à √N. Les nombres restants sont premiers.",
                "Pour obtenir les nombres premiers jusqu'à $N$ : on écrit les entiers de 2 à $N$, on garde 2 et on barre ses multiples, on garde le premier nombre non barré (3) et on barre ses multiples, et ainsi de suite jusqu'à $\\sqrt N$. Les nombres restants sont premiers.",
            ),
            (
                "Démonstration (Euclide) : supposons qu'il n'y en ait qu'un nombre fini, p₁, …, pₙ. Posons N = p₁p₂…pₙ + 1. N admet un diviseur premier pᵢ ; alors pᵢ divise N − p₁…pₙ = 1, ce qui est absurde.",
                "Démonstration (Euclide) : supposons qu'il n'y en ait qu'un nombre fini, $p_1,\\dots,p_n$. Posons $N=p_1p_2\\cdots p_n+1$. $N$ admet un diviseur premier $p_i$ ; alors $p_i$ divise $N-p_1\\cdots p_n=1$, ce qui est absurde.",
            ),
        ],
        "4.2 Leçon : décomposition en facteurs premiers": [
            (
                "Tout entier naturel n ≥ 2 s'écrit, de façon unique à l'ordre des facteurs près, comme produit de nombres premiers :",
                "Tout entier naturel $n\\ge2$ s'écrit, de façon unique à l'ordre des facteurs près, comme produit de nombres premiers :",
            ),
            (
                "n = p₁^α₁ × p₂^α₂ × … × pₖ^αₖ (p₁ < p₂ < … < pₖ premiers, αᵢ ≥ 1).",
                "$n=p_1^{\\alpha_1}\\times p_2^{\\alpha_2}\\times\\dots\\times p_k^{\\alpha_k}$ ($p_1<p_2<\\dots<p_k$ premiers, $\\alpha_i\\ge1$).",
            ),
            ("Exemple : 360 = 2³ × 3² × 5.", "Exemple : $360=2^3\\times3^2\\times5$."),
            (
                "• Diviseurs : les diviseurs positifs de n sont les entiers de la forme p₁^β₁ … pₖ^βₖ avec 0 ≤ βᵢ ≤ αᵢ. Leur nombre est (α₁ + 1)(α₂ + 1)…(αₖ + 1).",
                "• Diviseurs : les diviseurs positifs de $n$ sont les entiers de la forme $p_1^{\\beta_1}\\cdots p_k^{\\beta_k}$ avec $0\\le\\beta_i\\le\\alpha_i$. Leur nombre est $(\\alpha_1+1)(\\alpha_2+1)\\cdots(\\alpha_k+1)$.",
            ),
            (
                "  360 admet (3 + 1)(2 + 1)(1 + 1) = 24 diviseurs.",
                "  360 admet $(3+1)(2+1)(1+1)=24$ diviseurs.",
            ),
            (
                "  Exemple : 360 = 2³ × 3² × 5 et 84 = 2² × 3 × 7.",
                "  Exemple : $360=2^3\\times3^2\\times5$ et $84=2^2\\times3\\times7$.",
            ),
            (
                "  PGCD(360, 84) = 2² × 3 = 12 ; PPCM(360, 84) = 2³ × 3² × 5 × 7 = 2 520.",
                "  $\\operatorname{PGCD}(360,84)=2^2\\times3=12$ ; $\\operatorname{PPCM}(360,84)=2^3\\times3^2\\times5\\times7=2\\,520$.",
            ),
        ],
        "4.3 Exemples résolus pas à pas": [
            ("Étape 1. 1 260 = 2 × 630.", "Étape 1. $1\\,260=2\\times630$."),
            (
                "Étape 2. 630 = 2 × 315, donc 1 260 = 2² × 315.",
                "Étape 2. $630=2\\times315$, donc $1\\,260=2^2\\times315$.",
            ),
            (
                "Étape 3. 315 = 3 × 105 = 3² × 35 = 3² × 5 × 7.",
                "Étape 3. $315=3\\times105=3^2\\times35=3^2\\times5\\times7$.",
            ),
            (
                "Décomposition : 1 260 = 2² × 3² × 5 × 7.",
                "Décomposition : $1\\,260=2^2\\times3^2\\times5\\times7$.",
            ),
            (
                "Nombre de diviseurs : (2 + 1)(2 + 1)(1 + 1)(1 + 1) = 36.",
                "Nombre de diviseurs : $(2+1)(2+1)(1+1)(1+1)=36$.",
            ),
            (
                "Étape 1. Un carré a tous ses exposants pairs. Dans 2² × 3² × 5¹ × 7¹, il faut rendre pairs les exposants de 5 et de 7.",
                "Étape 1. Un carré a tous ses exposants pairs. Dans $2^2\\times3^2\\times5^1\\times7^1$, il faut rendre pairs les exposants de 5 et de 7.",
            ),
            ("Étape 2. On multiplie par 5 × 7 = 35.", "Étape 2. On multiplie par $5\\times7=35$."),
            (
                "Étape 3. 1 260 × 35 = 44 100 = 2² × 3² × 5² × 7² = 210².",
                "Étape 3. $1\\,260\\times35=44\\,100=2^2\\times3^2\\times5^2\\times7^2=210^2$.",
            ),
            (
                "EXEMPLE 3 : trouver les nombres premiers p tels que p, p + 2 et p + 4 soient tous premiers",
                "EXEMPLE 3 : trouver les premiers $p$ tels que $p$, $p+2$ et $p+4$ soient tous premiers",
            ),
            (
                "Étape 1. Modulo 3, les restes de p, p + 2, p + 4 sont ceux de p, p + 2, p + 1 : ce sont les trois restes 0, 1 et 2 dans un certain ordre.",
                "Étape 1. Modulo 3, les restes de $p$, $p+2$, $p+4$ sont ceux de $p$, $p+2$, $p+1$ : ce sont les trois restes 0, 1 et 2 dans un certain ordre.",
            ),
            (
                "Étape 3. p = 3 convient (3, 5, 7). Les cas p + 2 = 3 ou p + 4 = 3 donneraient p = 1 ou p = −1, qui ne sont pas premiers.",
                "Étape 3. $p=3$ convient (3, 5, 7). Les cas $p+2=3$ ou $p+4=3$ donneraient $p=1$ ou $p=-1$, qui ne sont pas premiers.",
            ),
            (
                "Solution finale : p = 3, avec le triplet (3, 5, 7).",
                "Solution finale : $p=3$, avec le triplet $(3,5,7)$.",
            ),
        ],
        "4.4 Exercices corrigés (avec indices)": [
            (
                "Essayez chaque exercice avant de lire la solution.",
                "Essaie chaque exercice avant de lire la solution.",
            ),
            ("Indice 1 : calculez √131.", "Indice 1 : calcule $\\sqrt{131}$."),
            (
                "Indice 2 : testez les nombres premiers inférieurs ou égaux à 11.",
                "Indice 2 : teste les nombres premiers inférieurs ou égaux à 11.",
            ),
            (
                "√131 ≈ 11,4. On teste 2, 3, 5, 7, 11.",
                "$\\sqrt{131}\\approx11{,}4$. On teste 2, 3, 5, 7, 11.",
            ),
            (
                "131 est impair ; la somme de ses chiffres est 5 (non divisible par 3) ; il ne finit ni par 0 ni par 5 ; 131 = 7 × 18 + 5 ; 131 = 11 × 11 + 10.",
                "131 est impair ; la somme de ses chiffres est 5 (non divisible par 3) ; il ne finit ni par 0 ni par 5 ; $131=7\\times18+5$ ; $131=11\\times11+10$.",
            ),
            ("Indice 1 : 5 400 = 54 × 100.", "Indice 1 : $5\\,400=54\\times100$."),
            (
                "Indice 2 : 54 = 2 × 3³ et 100 = 2² × 5².",
                "Indice 2 : $54=2\\times3^3$ et $100=2^2\\times5^2$.",
            ),
            (
                "5 400 = 2 × 3³ × 2² × 5² = 2³ × 3³ × 5².",
                "$5\\,400=2\\times3^3\\times2^2\\times5^2=2^3\\times3^3\\times5^2$.",
            ),
            (
                "Nombre de diviseurs : (3 + 1)(3 + 1)(2 + 1) = 48.",
                "Nombre de diviseurs : $(3+1)(3+1)(2+1)=48$.",
            ),
            (
                "Énoncé : trouver tous les entiers naturels n tels que n² − 1 soit un nombre premier.",
                "Énoncé : trouver tous les entiers naturels $n$ tels que $n^2-1$ soit un nombre premier.",
            ),
            ("Indice 1 : factorisez n² − 1.", "Indice 1 : factorise $n^2-1$."),
            (
                "n² − 1 = (n − 1)(n + 1). Pour n ≥ 2, ce produit est premier si et seulement si le plus petit facteur n − 1 vaut 1, donc n = 2, et alors n² − 1 = 3 est premier.",
                "$n^2-1=(n-1)(n+1)$. Pour $n\\ge2$, ce produit est premier si et seulement si le plus petit facteur $n-1$ vaut 1, donc $n=2$, et alors $n^2-1=3$ est premier.",
            ),
            (
                "Pour n = 0 ou n = 1, n² − 1 vaut −1 ou 0 : non premier.",
                "Pour $n=0$ ou $n=1$, $n^2-1$ vaut $-1$ ou 0 : non premier.",
            ),
            ("Solution : n = 2.", "Solution : $n=2$."),
        ],
        "4.5 Défis : Bronze, Argent, Or": [
            (
                "2 024 = 2 × 1 012 = 2² × 506 = 2³ × 253 = 2³ × 11 × 23.",
                "$2\\,024=2\\times1\\,012=2^2\\times506=2^3\\times253=2^3\\times11\\times23$.",
            ),
            (
                "Montrer que tout nombre premier p > 3 s'écrit 6k + 1 ou 6k − 1.",
                "Montrer que tout nombre premier $p>3$ s'écrit $6k+1$ ou $6k-1$.",
            ),
            (
                "Le reste de p dans la division par 6 est 0, 1, 2, 3, 4 ou 5. Si le reste est 0, 2 ou 4, p est pair ; si c'est 3, p est divisible par 3. Comme p est premier et p > 3, ces cas sont impossibles : le reste est 1 ou 5, soit p = 6k + 1 ou p = 6k + 5 = 6(k + 1) − 1.",
                "Le reste de $p$ dans la division par 6 est 0, 1, 2, 3, 4 ou 5. Si le reste est 0, 2 ou 4, $p$ est pair ; si c'est 3, $p$ est divisible par 3. Comme $p$ est premier et $p>3$, ces cas sont impossibles : le reste est 1 ou 5, soit $p=6k+1$ ou $p=6k+5=6(k+1)-1$.",
            ),
            (
                "Déterminer les entiers naturels n tels que n⁴ + 4 soit premier.",
                "Déterminer les entiers naturels $n$ tels que $n^4+4$ soit premier.",
            ),
            (
                "n⁴ + 4 = (n² + 2)² − (2n)² = (n² + 2n + 2)(n² − 2n + 2).",
                "$n^4+4=(n^2+2)^2-(2n)^2=(n^2+2n+2)(n^2-2n+2)$.",
            ),
            (
                "Pour n ≥ 2, le second facteur (n − 1)² + 1 vaut au moins 2, et le premier est plus grand : n⁴ + 4 est un produit de deux entiers supérieurs ou égaux à 2, donc non premier.",
                "Pour $n\\ge2$, le second facteur $(n-1)^2+1$ vaut au moins 2, et le premier est plus grand : $n^4+4$ est un produit de deux entiers supérieurs ou égaux à 2, donc non premier.",
            ),
            (
                "Pour n = 0, 4 n'est pas premier. Pour n = 1, 5 est premier.",
                "Pour $n=0$, 4 n'est pas premier. Pour $n=1$, 5 est premier.",
            ),
            ("Solution : n = 1.", "Solution : $n=1$."),
        ],
        "5.1 Leçon : congruences modulo n": [
            (
                "Soit n ∈ ℕ*. Deux entiers a et b sont congrus modulo n, noté a ≡ b [n], si n divise a − b, c'est-à-dire si a et b ont le même reste dans la division euclidienne par n.",
                "Soit $n\\in\\mathbb N^*$. Deux entiers $a$ et $b$ sont congrus modulo $n$, noté $a\\equiv b\\ [n]$, si $n$ divise $a-b$, c'est-à-dire si $a$ et $b$ ont le même reste dans la division euclidienne par $n$.",
            ),
            (
                "Exemples : 2 023 ≡ 3 [10] ; 17 ≡ −4 [7] car 17 − (−4) = 21 = 7 × 3.",
                "Exemples : $2\\,023\\equiv3\\ [10]$ ; $17\\equiv-4\\ [7]$ car $17-(-4)=21=7\\times3$.",
            ),
            (
                "La congruence modulo n est réflexive, symétrique et transitive.",
                "La congruence modulo $n$ est réflexive, symétrique et transitive.",
            ),
            (
                "Si a ≡ b [n] et c ≡ d [n], alors :",
                "Si $a\\equiv b\\ [n]$ et $c\\equiv d\\ [n]$, alors :",
            ),
            ("• a + c ≡ b + d [n]", "• $a+c\\equiv b+d\\ [n]$"),
            ("• a − c ≡ b − d [n]", "• $a-c\\equiv b-d\\ [n]$"),
            ("• a × c ≡ b × d [n]", "• $a\\times c\\equiv b\\times d\\ [n]$"),
            (
                "• aᵏ ≡ bᵏ [n] pour tout k ∈ ℕ",
                "• $a^k\\equiv b^k\\ [n]$ pour tout $k\\in\\mathbb N$",
            ),
            (
                "Attention : on ne peut pas toujours « simplifier ». Par exemple 2 × 3 ≡ 2 × 6 [6] (les deux valent 0 modulo 6), mais 3 ≢ 6 [6].",
                "Attention : on ne peut pas toujours « simplifier ». Par exemple $2\\times3\\equiv2\\times6\\ [6]$ (les deux valent 0 modulo 6), mais $3\\not\\equiv6\\ [6]$.",
            ),
            (
                "Quel est le reste de 7²⁰²⁴ dans la division par 10 ?",
                "Quel est le reste de $7^{2024}$ dans la division par 10 ?",
            ),
            (
                "7¹ ≡ 7, 7² = 49 ≡ 9, 7³ ≡ 9 × 7 = 63 ≡ 3, 7⁴ ≡ 3 × 7 = 21 ≡ 1 [10].",
                "$7^1\\equiv7$, $7^2=49\\equiv9$, $7^3\\equiv9\\times7=63\\equiv3$, $7^4\\equiv3\\times7=21\\equiv1\\ [10]$.",
            ),
            (
                "Comme 2 024 = 4 × 506, 7²⁰²⁴ = (7⁴)⁵⁰⁶ ≡ 1⁵⁰⁶ = 1 [10]. Le reste est 1.",
                "Comme $2\\,024=4\\times506$, $7^{2024}=(7^4)^{506}\\equiv1^{506}=1\\ [10]$. Le reste est 1.",
            ),
        ],
        "5.2 Leçon : applications des congruences": [
            (
                "Exemple : 7 128 : 7 + 1 + 2 + 8 = 18, divisible par 9. Donc 7 128 est divisible par 9 (7 128 = 9 × 792).",
                "Exemple : 7 128 : $7+1+2+8=18$, divisible par 9. Donc 7 128 est divisible par 9 ($7\\,128=9\\times792$).",
            ),
            ("2. RÉSOUDRE UNE ÉQUATION ax ≡ b [n]", "2. RÉSOUDRE UNE ÉQUATION $ax\\equiv b\\ [n]$"),
            (
                "Si PGCD(a, n) = 1, a est inversible modulo n (Bézout : au + nv = 1 donne au ≡ 1 [n]) ; on multiplie par u : x ≡ ub [n].",
                "Si $\\operatorname{PGCD}(a,n)=1$, $a$ est inversible modulo $n$ (Bézout : $au+nv=1$ donne $au\\equiv1\\ [n]$) ; on multiplie par $u$ : $x\\equiv ub\\ [n]$.",
            ),
            (
                "Exemple : 5x ≡ 3 [7]. Comme 5 × 3 = 15 ≡ 1 [7], 3 est l'inverse de 5 modulo 7. Donc x ≡ 3 × 3 = 9 ≡ 2 [7].",
                "Exemple : $5x\\equiv3\\ [7]$. Comme $5\\times3=15\\equiv1\\ [7]$, 3 est l'inverse de 5 modulo 7. Donc $x\\equiv3\\times3=9\\equiv2\\ [7]$.",
            ),
            (
                "Vérification : 5 × 2 = 10 ≡ 3 [7] ✓.",
                "Vérification : $5\\times2=10\\equiv3\\ [7]$ ✓.",
            ),
            (
                "Si p est un nombre premier et si p ne divise pas a, alors a^(p−1) ≡ 1 [p].",
                "Si $p$ est un nombre premier et si $p$ ne divise pas $a$, alors $a^{p-1}\\equiv1\\ [p]$.",
            ),
            (
                "Exemple : 2¹⁰ = 1 024 = 93 × 11 + 1, donc 2¹⁰ ≡ 1 [11].",
                "Exemple : $2^{10}=1\\,024=93\\times11+1$, donc $2^{10}\\equiv1\\ [11]$.",
            ),
            (
                "Conséquence : pour p premier et a quelconque, aᵖ ≡ a [p].",
                "Conséquence : pour $p$ premier et $a$ quelconque, $a^p\\equiv a\\ [p]$.",
            ),
        ],
        "5.3 Exemples résolus pas à pas": [
            (
                "EXEMPLE 1 : reste de 2²⁰²⁴ dans la division par 7",
                "EXEMPLE 1 : reste de $2^{2024}$ dans la division par 7",
            ),
            ("Étape 1. 2³ = 8 ≡ 1 [7].", "Étape 1. $2^3=8\\equiv1\\ [7]$."),
            ("Étape 2. 2 024 = 3 × 674 + 2.", "Étape 2. $2\\,024=3\\times674+2$."),
            (
                "Étape 3. 2²⁰²⁴ = (2³)⁶⁷⁴ × 2² ≡ 1 × 4 = 4 [7].",
                "Étape 3. $2^{2024}=(2^3)^{674}\\times2^2\\equiv1\\times4=4\\ [7]$.",
            ),
            (
                "EXEMPLE 2 : montrer que 7 divise 3²ⁿ⁺¹ + 2ⁿ⁺² pour tout n ∈ ℕ",
                "EXEMPLE 2 : montrer que 7 divise $3^{2n+1}+2^{n+2}$ pour tout $n\\in\\mathbb N$",
            ),
            (
                "Étape 1. 3²ⁿ⁺¹ = 3 × 9ⁿ et 9 ≡ 2 [7], donc 3²ⁿ⁺¹ ≡ 3 × 2ⁿ [7].",
                "Étape 1. $3^{2n+1}=3\\times9^n$ et $9\\equiv2\\ [7]$, donc $3^{2n+1}\\equiv3\\times2^n\\ [7]$.",
            ),
            ("Étape 2. 2ⁿ⁺² = 4 × 2ⁿ.", "Étape 2. $2^{n+2}=4\\times2^n$."),
            (
                "Étape 3. La somme est congrue à (3 + 4) × 2ⁿ = 7 × 2ⁿ ≡ 0 [7].",
                "Étape 3. La somme est congrue à $(3+4)\\times2^n=7\\times2^n\\equiv0\\ [7]$.",
            ),
            ("Conclusion : 7 divise 3²ⁿ⁺¹ + 2ⁿ⁺².", "Conclusion : 7 divise $3^{2n+1}+2^{n+2}$."),
            ("EXEMPLE 3 : résoudre 3x ≡ 5 [8]", "EXEMPLE 3 : résoudre $3x\\equiv5\\ [8]$"),
            (
                "Étape 1. PGCD(3, 8) = 1 : 3 est inversible modulo 8.",
                "Étape 1. $\\operatorname{PGCD}(3,8)=1$ : 3 est inversible modulo 8.",
            ),
            (
                "Étape 2. 3 × 3 = 9 ≡ 1 [8] : l'inverse de 3 est 3.",
                "Étape 2. $3\\times3=9\\equiv1\\ [8]$ : l'inverse de 3 est 3.",
            ),
            ("Étape 3. x ≡ 3 × 5 = 15 ≡ 7 [8].", "Étape 3. $x\\equiv3\\times5=15\\equiv7\\ [8]$."),
            (
                "Vérification : 3 × 7 = 21 = 16 + 5 ≡ 5 [8] ✓.",
                "Vérification : $3\\times7=21=16+5\\equiv5\\ [8]$ ✓.",
            ),
        ],
        "5.4 Exercices corrigés (avec indices)": [
            (
                "Essayez chaque exercice avant de lire la solution.",
                "Essaie chaque exercice avant de lire la solution.",
            ),
            (
                "Indice 2 : calculez 1 + 2 + 3 + 4 + 5 + 6 + 7.",
                "Indice 2 : calcule $1+2+3+4+5+6+7$.",
            ),
            (
                "1 + 2 + 3 + 4 + 5 + 6 + 7 = 28 et 28 = 3 × 9 + 1. Le reste est 1.",
                "$1+2+3+4+5+6+7=28$ et $28=3\\times9+1$. Le reste est 1.",
            ),
            (
                "Énoncé : quel est le reste de la division de 13²⁰²⁵ par 5 ?",
                "Énoncé : quel est le reste de la division de $13^{2025}$ par 5 ?",
            ),
            ("Indice 1 : 13 ≡ 3 [5].", "Indice 1 : $13\\equiv3\\ [5]$."),
            (
                "Indice 2 : calculez les premières puissances de 3 modulo 5 pour repérer un cycle.",
                "Indice 2 : calcule les premières puissances de 3 modulo 5 pour repérer un cycle.",
            ),
            (
                "3¹ ≡ 3, 3² = 9 ≡ 4, 3³ ≡ 12 ≡ 2, 3⁴ ≡ 6 ≡ 1 [5] : le cycle a pour longueur 4.",
                "$3^1\\equiv3$, $3^2=9\\equiv4$, $3^3\\equiv12\\equiv2$, $3^4\\equiv6\\equiv1\\ [5]$ : le cycle a pour longueur 4.",
            ),
            (
                "2 025 = 4 × 506 + 1, donc 13²⁰²⁵ ≡ 3¹ = 3 [5]. Le reste est 3.",
                "$2\\,025=4\\times506+1$, donc $13^{2025}\\equiv3^1=3\\ [5]$. Le reste est 3.",
            ),
            (
                "Énoncé : montrer que, pour tout entier n, n⁵ − n est divisible par 5.",
                "Énoncé : montrer que, pour tout entier $n$, $n^5-n$ est divisible par 5.",
            ),
            (
                "Indice 1 : factorisez n⁵ − n = n(n − 1)(n + 1)(n² + 1).",
                "Indice 1 : factorise $n^5-n=n(n-1)(n+1)(n^2+1)$.",
            ),
            ("Indice 2 : étudiez n modulo 5.", "Indice 2 : étudie $n$ modulo 5."),
            (
                "Si n ≡ 0, 1 ou 4 [5], l'un des facteurs n, n − 1, n + 1 est divisible par 5.",
                "Si $n\\equiv0$, 1 ou $4\\ [5]$, l'un des facteurs $n$, $n-1$, $n+1$ est divisible par 5.",
            ),
            (
                "Si n ≡ 2 [5], n² + 1 ≡ 5 ≡ 0 [5]. Si n ≡ 3 [5], n² + 1 ≡ 10 ≡ 0 [5].",
                "Si $n\\equiv2\\ [5]$, $n^2+1\\equiv5\\equiv0\\ [5]$. Si $n\\equiv3\\ [5]$, $n^2+1\\equiv10\\equiv0\\ [5]$.",
            ),
            (
                "Dans tous les cas, 5 divise n⁵ − n. (C'est le petit théorème de Fermat : n⁵ ≡ n [5].)",
                "Dans tous les cas, 5 divise $n^5-n$. (C'est le petit théorème de Fermat : $n^5\\equiv n\\ [5]$.)",
            ),
        ],
        "5.5 Défis : Bronze, Argent, Or": [
            (
                "Quel est le dernier chiffre de 3²⁰²⁶ ?",
                "Quel est le dernier chiffre de $3^{2026}$ ?",
            ),
            (
                "Le dernier chiffre est le reste modulo 10. 3¹ ≡ 3, 3² ≡ 9, 3³ ≡ 7, 3⁴ ≡ 1 [10]. 2 026 = 4 × 506 + 2, donc 3²⁰²⁶ ≡ 3² = 9 [10]. Le dernier chiffre est 9.",
                "Le dernier chiffre est le reste modulo 10. $3^1\\equiv3$, $3^2\\equiv9$, $3^3\\equiv7$, $3^4\\equiv1\\ [10]$. $2\\,026=4\\times506+2$, donc $3^{2026}\\equiv3^2=9\\ [10]$. Le dernier chiffre est 9.",
            ),
            (
                "Résoudre dans ℤ le système x ≡ 2 [3] et x ≡ 3 [5].",
                "Résoudre dans $\\mathbb Z$ le système $x\\equiv2\\ [3]$ et $x\\equiv3\\ [5]$.",
            ),
            (
                "x ≡ 3 [5] donne x = 3 + 5k. Alors 3 + 5k ≡ 2 [3], soit 5k ≡ −1 ≡ 2 [3], soit 2k ≡ 2 [3], donc k ≡ 1 [3] (2 est inversible modulo 3). Donc k = 1 + 3m et x = 8 + 15m.",
                "$x\\equiv3\\ [5]$ donne $x=3+5k$. Alors $3+5k\\equiv2\\ [3]$, soit $5k\\equiv-1\\equiv2\\ [3]$, soit $2k\\equiv2\\ [3]$, donc $k\\equiv1\\ [3]$ (2 est inversible modulo 3). Donc $k=1+3m$ et $x=8+15m$.",
            ),
            (
                "Les solutions sont les entiers x ≡ 8 [15].",
                "Les solutions sont les entiers $x\\equiv8\\ [15]$.",
            ),
            (
                "Vérification : 8 = 3 × 2 + 2 et 8 = 5 × 1 + 3 ✓.",
                "Vérification : $8=3\\times2+2$ et $8=5\\times1+3$ ✓.",
            ),
            (
                "Montrer que, pour tout n ∈ ℕ, 7 divise 2³ⁿ⁺² + 3.",
                "Montrer que, pour tout $n\\in\\mathbb N$, 7 divise $2^{3n+2}+3$.",
            ),
            (
                "2³ⁿ⁺² = 4 × 8ⁿ et 8 ≡ 1 [7], donc 2³ⁿ⁺² ≡ 4 × 1 = 4 [7]. Alors 2³ⁿ⁺² + 3 ≡ 4 + 3 = 7 ≡ 0 [7].",
                "$2^{3n+2}=4\\times8^n$ et $8\\equiv1\\ [7]$, donc $2^{3n+2}\\equiv4\\times1=4\\ [7]$. Alors $2^{3n+2}+3\\equiv4+3=7\\equiv0\\ [7]$.",
            ),
        ],
        "6.1 Leçon : existence et solutions de ax + by = c": [
            (
                "Résoudre dans ℤ² l'équation (E) : ax + by = c, où a, b, c sont des entiers, a et b non nuls.",
                "Résoudre dans $\\mathbb Z^2$ l'équation $(E)$ : $ax+by=c$, où $a$, $b$, $c$ sont des entiers, $a$ et $b$ non nuls.",
            ),
            (
                "(E) admet des solutions si et seulement si PGCD(a, b) divise c.",
                "$(E)$ admet des solutions si et seulement si $\\operatorname{PGCD}(a,b)$ divise $c$.",
            ),
            (
                "Preuve : si d = PGCD(a, b) divise c, Bézout donne au + bv = d ; en multipliant par c/d on obtient une solution. Réciproquement, si (x, y) est solution, d divise ax + by = c.",
                "Preuve : si $d=\\operatorname{PGCD}(a,b)$ divise $c$, Bézout donne $au+bv=d$ ; en multipliant par $\\frac cd$ on obtient une solution. Réciproquement, si $(x,y)$ est solution, $d$ divise $ax+by=c$.",
            ),
            (
                "Exemple : 6x + 4y = 5 n'a pas de solution car PGCD(6, 4) = 2 ne divise pas 5.",
                "Exemple : $6x+4y=5$ n'a pas de solution car $\\operatorname{PGCD}(6,4)=2$ ne divise pas 5.",
            ),
            (
                "SOLUTIONS GÉNÉRALES (cas PGCD(a, b) = 1)",
                "SOLUTIONS GÉNÉRALES (cas $\\operatorname{PGCD}(a,b)=1$)",
            ),
            (
                "Si (x₀, y₀) est une solution particulière de ax + by = c avec a et b premiers entre eux, les solutions sont les couples",
                "Si $(x_0,y_0)$ est une solution particulière de $ax+by=c$ avec $a$ et $b$ premiers entre eux, les solutions sont les couples",
            ),
            (
                "(x, y) = (x₀ + bk, y₀ − ak), k ∈ ℤ.",
                "$(x,y)=(x_0+bk,\\ y_0-ak)$, $k\\in\\mathbb Z$.",
            ),
            (
                "Démonstration : si (x, y) est solution, a(x − x₀) = b(y₀ − y). Par Gauss, a divise y₀ − y : y₀ − y = ak, puis x − x₀ = bk. Réciproquement ces couples sont solutions.",
                "Démonstration : si $(x,y)$ est solution, $a(x-x_0)=b(y_0-y)$. Par Gauss, $a$ divise $y_0-y$ : $y_0-y=ak$, puis $x-x_0=bk$. Réciproquement ces couples sont solutions.",
            ),
            (
                "1. Vérifier que PGCD(a, b) divise c ; sinon, pas de solution.",
                "1. Vérifier que $\\operatorname{PGCD}(a,b)$ divise $c$ ; sinon, pas de solution.",
            ),
            (
                "2. Si PGCD(a, b) = d > 1, diviser toute l'équation par d.",
                "2. Si $\\operatorname{PGCD}(a,b)=d>1$, diviser toute l'équation par $d$.",
            ),
        ],
        "6.2 Leçon : un exemple complet et un problème": [
            (
                "EXEMPLE COMPLET : résoudre 252x + 198y = 36",
                "EXEMPLE COMPLET : résoudre $252x+198y=36$",
            ),
            (
                "• PGCD(252, 198) = 18, et 18 divise 36 : il y a des solutions.",
                "• $\\operatorname{PGCD}(252,198)=18$, et 18 divise 36 : il y a des solutions.",
            ),
            (
                "• On divise par 18 : 14x + 11y = 2, avec PGCD(14, 11) = 1.",
                "• On divise par 18 : $14x+11y=2$, avec $\\operatorname{PGCD}(14,11)=1$.",
            ),
            (
                "• 14 × 4 + 11 × (−5) = 56 − 55 = 1, donc 14 × 8 + 11 × (−10) = 2 : (x₀, y₀) = (8, −10).",
                "• $14\\times4+11\\times(-5)=56-55=1$, donc $14\\times8+11\\times(-10)=2$ : $(x_0,y_0)=(8,-10)$.",
            ),
            (
                "• Solutions : (x, y) = (8 + 11k, −10 − 14k), k ∈ ℤ.",
                "• Solutions : $(x,y)=(8+11k,\\ -10-14k)$, $k\\in\\mathbb Z$.",
            ),
            (
                "Vérification : 14(8 + 11k) + 11(−10 − 14k) = 112 + 154k − 110 − 154k = 2 ✓.",
                "Vérification : $14(8+11k)+11(-10-14k)=112+154k-110-154k=2$ ✓.",
            ),
            (
                "On résout 3x + 7y = 40 avec x, y ∈ ℕ. (11, 1) est une solution particulière (33 + 7 = 40) et PGCD(3, 7) = 1, donc les solutions sont (11 + 7k, 1 − 3k), k ∈ ℤ.",
                "On résout $3x+7y=40$ avec $x,y\\in\\mathbb N$. $(11,1)$ est une solution particulière ($33+7=40$) et $\\operatorname{PGCD}(3,7)=1$, donc les solutions sont $(11+7k,\\ 1-3k)$, $k\\in\\mathbb Z$.",
            ),
            (
                "Conditions : x ≥ 0 donne k ≥ −1 ; y ≥ 0 donne k ≤ 0. Donc k = −1 ou k = 0.",
                "Conditions : $x\\ge0$ donne $k\\ge-1$ ; $y\\ge0$ donne $k\\le0$. Donc $k=-1$ ou $k=0$.",
            ),
            (
                "Il y a deux possibilités : (4, 4) (4 timbres de 3 F et 4 de 7 F) ou (11, 1).",
                "Il y a deux possibilités : $(4,4)$ (4 timbres de 3 F et 4 de 7 F) ou $(11,1)$.",
            ),
            (
                "• Oublier de vérifier que PGCD(a, b) divise c.",
                "• Oublier de vérifier que $\\operatorname{PGCD}(a,b)$ divise $c$.",
            ),
            (
                "• Ne pas tenir compte des contraintes de signe (x ≥ 0, y ≥ 0) dans un problème concret.",
                "• Ne pas tenir compte des contraintes de signe ($x\\ge0$, $y\\ge0$) dans un problème concret.",
            ),
        ],
        "6.3 Exemples résolus pas à pas": [
            ("EXEMPLE 1 : résoudre 5x + 3y = 11", "EXEMPLE 1 : résoudre $5x+3y=11$"),
            (
                "Étape 1. PGCD(5, 3) = 1 divise 11 : il y a des solutions.",
                "Étape 1. $\\operatorname{PGCD}(5,3)=1$ divise 11 : il y a des solutions.",
            ),
            (
                "Étape 2. Solution particulière : 5 × 1 + 3 × 2 = 11, donc (x₀, y₀) = (1, 2).",
                "Étape 2. Solution particulière : $5\\times1+3\\times2=11$, donc $(x_0,y_0)=(1,2)$.",
            ),
            (
                "Étape 3. Solutions générales : (x, y) = (1 + 3k, 2 − 5k), k ∈ ℤ.",
                "Étape 3. Solutions générales : $(x,y)=(1+3k,\\ 2-5k)$, $k\\in\\mathbb Z$.",
            ),
            (
                "Vérification : 5(1 + 3k) + 3(2 − 5k) = 5 + 15k + 6 − 15k = 11 ✓.",
                "Vérification : $5(1+3k)+3(2-5k)=5+15k+6-15k=11$ ✓.",
            ),
            ("EXEMPLE 2 : résoudre 8x + 12y = 20", "EXEMPLE 2 : résoudre $8x+12y=20$"),
            (
                "Étape 1. PGCD(8, 12) = 4 divise 20.",
                "Étape 1. $\\operatorname{PGCD}(8,12)=4$ divise 20.",
            ),
            ("Étape 2. On divise par 4 : 2x + 3y = 5.", "Étape 2. On divise par 4 : $2x+3y=5$."),
            (
                "Étape 3. Solution particulière : (1, 1).",
                "Étape 3. Solution particulière : $(1,1)$.",
            ),
            (
                "Étape 4. Solutions : (x, y) = (1 + 3k, 1 − 2k), k ∈ ℤ.",
                "Étape 4. Solutions : $(x,y)=(1+3k,\\ 1-2k)$, $k\\in\\mathbb Z$.",
            ),
            (
                "Vérification : 2(1 + 3k) + 3(1 − 2k) = 5 ✓.",
                "Vérification : $2(1+3k)+3(1-2k)=5$ ✓.",
            ),
            ("EXEMPLE 3 : résoudre 9x + 6y = 4", "EXEMPLE 3 : résoudre $9x+6y=4$"),
            ("Étape 1. PGCD(9, 6) = 3.", "Étape 1. $\\operatorname{PGCD}(9,6)=3$."),
        ],
        "6.4 Exercices corrigés (avec indices)": [
            (
                "Essayez chaque exercice avant de lire la solution.",
                "Essaie chaque exercice avant de lire la solution.",
            ),
            (
                "Énoncé : résoudre dans ℤ² l'équation 7x + 4y = 1.",
                "Énoncé : résoudre dans $\\mathbb Z^2$ l'équation $7x+4y=1$.",
            ),
            (
                "Indice 1 : cherchez une solution à vue avec de petits entiers.",
                "Indice 1 : cherche une solution à vue avec de petits entiers.",
            ),
            ("Indice 2 : essayez x = −1.", "Indice 2 : essaie $x=-1$."),
            (
                "7 × (−1) + 4 × 2 = −7 + 8 = 1 : (x₀, y₀) = (−1, 2). PGCD(7, 4) = 1.",
                "$7\\times(-1)+4\\times2=-7+8=1$ : $(x_0,y_0)=(-1,2)$. $\\operatorname{PGCD}(7,4)=1$.",
            ),
            (
                "Les solutions sont (x, y) = (−1 + 4k, 2 − 7k), k ∈ ℤ.",
                "Les solutions sont $(x,y)=(-1+4k,\\ 2-7k)$, $k\\in\\mathbb Z$.",
            ),
            (
                "Énoncé : résoudre en entiers naturels l'équation 13x + 8y = 100.",
                "Énoncé : résoudre en entiers naturels l'équation $13x+8y=100$.",
            ),
            (
                "Indice 1 : 13 × 4 = 52 et 100 − 52 = 48.",
                "Indice 1 : $13\\times4=52$ et $100-52=48$.",
            ),
            (
                "Indice 2 : une fois la solution générale écrite, imposez x ≥ 0 et y ≥ 0.",
                "Indice 2 : une fois la solution générale écrite, impose $x\\ge0$ et $y\\ge0$.",
            ),
            (
                "13 × 4 + 8 × 6 = 52 + 48 = 100 : (4, 6) est solution particulière, et PGCD(13, 8) = 1.",
                "$13\\times4+8\\times6=52+48=100$ : $(4,6)$ est solution particulière, et $\\operatorname{PGCD}(13,8)=1$.",
            ),
            (
                "Solutions : (4 + 8k, 6 − 13k), k ∈ ℤ.",
                "Solutions : $(4+8k,\\ 6-13k)$, $k\\in\\mathbb Z$.",
            ),
            (
                "x ≥ 0 donne k ≥ 0 ; y ≥ 0 donne 13k ≤ 6, donc k ≤ 0. Donc k = 0.",
                "$x\\ge0$ donne $k\\ge0$ ; $y\\ge0$ donne $13k\\le6$, donc $k\\le0$. Donc $k=0$.",
            ),
            (
                "Le seul couple d'entiers naturels est (4, 6).",
                "Le seul couple d'entiers naturels est $(4,6)$.",
            ),
            (
                "Énoncé : résoudre dans ℤ² l'équation 17x − 5y = 3.",
                "Énoncé : résoudre dans $\\mathbb Z^2$ l'équation $17x-5y=3$.",
            ),
            (
                "Indice 1 : écrivez l'équation 17x − 5y = 3 sous la forme 17x + 5(−y) = 3.",
                "Indice 1 : écris l'équation $17x-5y=3$ sous la forme $17x+5(-y)=3$.",
            ),
            (
                "Indice 2 : cherchez x tel que 17x − 3 soit multiple de 5.",
                "Indice 2 : cherche $x$ tel que $17x-3$ soit multiple de 5.",
            ),
            (
                "17 × 4 − 5 × 13 = 68 − 65 = 3 : (x₀, y₀) = (4, 13). PGCD(17, 5) = 1.",
                "$17\\times4-5\\times13=68-65=3$ : $(x_0,y_0)=(4,13)$. $\\operatorname{PGCD}(17,5)=1$.",
            ),
            (
                "17(x − 4) = 5(y − 13) ; par Gauss, 5 divise x − 4 : x = 4 + 5k, puis y = 13 + 17k.",
                "$17(x-4)=5(y-13)$ ; par Gauss, 5 divise $x-4$ : $x=4+5k$, puis $y=13+17k$.",
            ),
            (
                "Solutions : (4 + 5k, 13 + 17k), k ∈ ℤ.",
                "Solutions : $(4+5k,\\ 13+17k)$, $k\\in\\mathbb Z$.",
            ),
            (
                "Vérification : 17(4 + 5k) − 5(13 + 17k) = 68 + 85k − 65 − 85k = 3 ✓.",
                "Vérification : $17(4+5k)-5(13+17k)=68+85k-65-85k=3$ ✓.",
            ),
        ],
        "6.5 Défis : Bronze, Argent, Or": [
            (
                "On résout 5x + 2y = 23 avec x, y ∈ ℕ. Alors 23 − 5x doit être pair et positif : x est impair et x ≤ 4, donc x ∈ {1, 3}.",
                "On résout $5x+2y=23$ avec $x,y\\in\\mathbb N$. Alors $23-5x$ doit être pair et positif : $x$ est impair et $x\\le4$, donc $x\\in\\{1,3\\}$.",
            ),
            (
                "x = 1 donne y = 9 ; x = 3 donne y = 4. Deux façons : (1, 9) et (3, 4).",
                "$x=1$ donne $y=9$ ; $x=3$ donne $y=4$. Deux façons : $(1,9)$ et $(3,4)$.",
            ),
            (
                "Montrer que 6x + 9y = 100 n'a pas de solution entière, alors que 6x + 9y = 105 en a.",
                "Montrer que $6x+9y=100$ n'a pas de solution entière, alors que $6x+9y=105$ en a.",
            ),
            (
                "PGCD(6, 9) = 3. 100 = 3 × 33 + 1 n'est pas divisible par 3 : pas de solution. 105 = 3 × 35 est divisible par 3 : il y a des solutions (par exemple x = 1, y = 11 : 6 + 99 = 105).",
                "$\\operatorname{PGCD}(6,9)=3$. $100=3\\times33+1$ n'est pas divisible par 3 : pas de solution. $105=3\\times35$ est divisible par 3 : il y a des solutions (par exemple $x=1$, $y=11$ : $6+99=105$).",
            ),
            (
                "7 ne peut pas être payé : 3x + 5y = 7 n'a pas de solution en entiers naturels (y = 0 donne x = 7/3, y = 1 donne x = 2/3).",
                "7 ne peut pas être payé : $3x+5y=7$ n'a pas de solution en entiers naturels ($y=0$ donne $x=\\frac73$, $y=1$ donne $x=\\frac23$).",
            ),
            (
                "Tout montant n ≥ 8 peut être payé : 8 = 3 + 5, 9 = 3 × 3, 10 = 5 × 2, puis on ajoute des pièces de 3 F pour obtenir les montants suivants.",
                "Tout montant $n\\ge8$ peut être payé : $8=3+5$, $9=3\\times3$, $10=5\\times2$, puis on ajoute des pièces de 3 F pour obtenir les montants suivants.",
            ),
        ],
        "7.1 Leçon : écriture d'un entier dans une base": [
            (
                "Soit b ≥ 2 un entier (la base). Tout entier naturel n non nul s'écrit de façon unique n = aₚbᵖ + … + a₁b + a₀, avec 0 ≤ aᵢ ≤ b − 1 et aₚ ≠ 0. On note n = (aₚ … a₁a₀)_b.",
                "Soit $b\\ge2$ un entier (la base). Tout entier naturel $n$ non nul s'écrit de façon unique $n=a_pb^p+\\dots+a_1b+a_0$, avec $0\\le a_i\\le b-1$ et $a_p\\neq0$. On note $n=(a_p\\dots a_1a_0)_b$.",
            ),
            (
                "Pour b = 2 (binaire), les chiffres sont 0 et 1. Pour b = 16, on utilise 0 à 9 puis A, B, C, D, E, F (A = 10, …, F = 15).",
                "Pour $b=2$ (binaire), les chiffres sont 0 et 1. Pour $b=16$, on utilise 0 à 9 puis A, B, C, D, E, F ($A=10$, …, $F=15$).",
            ),
            (
                "Exemple : (2013)₅ = 2 × 125 + 0 × 25 + 1 × 5 + 3 = 258.",
                "Exemple : $(2013)_5=2\\times125+0\\times25+1\\times5+3=258$.",
            ),
            (
                "DE LA BASE 10 VERS LA BASE b : divisions euclidiennes successives par b ; les restes, lus du dernier au premier, donnent les chiffres.",
                "DE LA BASE 10 VERS LA BASE b : divisions euclidiennes successives par $b$ ; les restes, lus du dernier au premier, donnent les chiffres.",
            ),
            ("45 = 2 × 22 + 1", "$45=2\\times22+1$"),
            ("22 = 2 × 11 + 0", "$22=2\\times11+0$"),
            ("11 = 2 × 5 + 1", "$11=2\\times5+1$"),
            ("5 = 2 × 2 + 1", "$5=2\\times2+1$"),
            ("2 = 2 × 1 + 0", "$2=2\\times1+0$"),
            ("1 = 2 × 0 + 1", "$1=2\\times0+1$"),
            (
                "Les restes, lus de bas en haut : 45 = (101101)₂.",
                "Les restes, lus de bas en haut : $45=(101101)_2$.",
            ),
            ("Vérification : 32 + 8 + 4 + 1 = 45.", "Vérification : $32+8+4+1=45$."),
            (
                "n s'écrit avec p + 1 chiffres en base b si et seulement si bᵖ ≤ n < bᵖ⁺¹.",
                "$n$ s'écrit avec $p+1$ chiffres en base $b$ si et seulement si $b^p\\le n<b^{p+1}$.",
            ),
        ],
        "7.2 Leçon : opérations et applications": [
            (
                "On pose les opérations comme en base 10, en tenant compte des retenues en base b.",
                "On pose les opérations comme en base 10, en tenant compte des retenues en base $b$.",
            ),
            ("Exemple en base 2 : (1011)₂ + (110)₂.", "Exemple en base 2 : $(1011)_2+(110)_2$."),
            ("En base 10 : 11 + 6 = 17 = (10001)₂.", "En base 10 : $11+6=17=(10001)_2$."),
            ("• 1 + 0 = 1", "• $1+0=1$"),
            ("• 1 + 1 = 10 : on écrit 0, retenue 1", "• $1+1=10$ : on écrit 0, retenue 1"),
            (
                "• 0 + 1 + 1 (retenue) = 10 : on écrit 0, retenue 1",
                "• $0+1+1$ (retenue) $=10$ : on écrit 0, retenue 1",
            ),
            (
                "• 1 + 0 + 1 (retenue) = 10 : on écrit 0, retenue 1",
                "• $1+0+1$ (retenue) $=10$ : on écrit 0, retenue 1",
            ),
            ("Résultat : (10001)₂.", "Résultat : $(10001)_2$."),
            (
                "• n se termine par 0 en base b si et seulement si b divise n.",
                "• $n$ se termine par 0 en base $b$ si et seulement si $b$ divise $n$.",
            ),
            (
                "• En base 2, n est pair si et seulement si son dernier chiffre est 0.",
                "• En base 2, $n$ est pair si et seulement si son dernier chiffre est 0.",
            ),
            (
                "• En base 7, (a₂a₁a₀)₇ = 49a₂ + 7a₁ + a₀ ≡ a₀ [7] : le dernier chiffre est le reste de la division par 7.",
                "• En base 7, $(a_2a_1a_0)_7=49a_2+7a_1+a_0\\equiv a_0\\ [7]$ : le dernier chiffre est le reste de la division par 7.",
            ),
            (
                "Comme 16 = 2⁴, on passe du binaire à l'hexadécimal en groupant les chiffres par quatre.",
                "Comme $16=2^4$, on passe du binaire à l'hexadécimal en groupant les chiffres par quatre.",
            ),
            (
                "(11010110)₂ = (1101 0110)₂ = (D6)₁₆, car 1101 = 13 = D et 0110 = 6.",
                "$(11010110)_2=(1101\\ 0110)_2=(\\mathrm{D6})_{16}$, car $1101=13=\\mathrm D$ et $0110=6$.",
            ),
            (
                "Vérification : 13 × 16 + 6 = 214 = 128 + 64 + 16 + 4 + 2.",
                "Vérification : $13\\times16+6=214=128+64+16+4+2$.",
            ),
            (
                "Déterminer la base b telle que (14)_b × 3 = (50)_b.",
                "Déterminer la base $b$ telle que $(14)_b\\times3=(50)_b$.",
            ),
            (
                "(14)_b = b + 4 et (50)_b = 5b. L'équation 3(b + 4) = 5b donne b = 6.",
                "$(14)_b=b+4$ et $(50)_b=5b$. L'équation $3(b+4)=5b$ donne $b=6$.",
            ),
            (
                "Vérification : (14)₆ = 10, 3 × 10 = 30 = (50)₆ (5 × 6).",
                "Vérification : $(14)_6=10$, $3\\times10=30=(50)_6$ ($5\\times6$).",
            ),
        ],
        "7.3 Exemples résolus pas à pas": [
            ("Étape 1. 200 = 3 × 66 + 2.", "Étape 1. $200=3\\times66+2$."),
            ("Étape 2. 66 = 3 × 22 + 0.", "Étape 2. $66=3\\times22+0$."),
            ("Étape 3. 22 = 3 × 7 + 1.", "Étape 3. $22=3\\times7+1$."),
            ("Étape 4. 7 = 3 × 2 + 1.", "Étape 4. $7=3\\times2+1$."),
            ("Étape 5. 2 = 3 × 0 + 2.", "Étape 5. $2=3\\times0+2$."),
            ("Solution : 200 = (21102)₃.", "Solution : $200=(21102)_3$."),
            (
                "Vérification : 2 × 81 + 27 + 9 + 0 + 2 = 200 ✓.",
                "Vérification : $2\\times81+27+9+0+2=200$ ✓.",
            ),
            (
                "EXEMPLE 2 : convertir (A3F)₁₆ en base 10",
                "EXEMPLE 2 : convertir $(\\mathrm{A3F})_{16}$ en base 10",
            ),
            ("Étape 1. A = 10 et F = 15.", "Étape 1. $\\mathrm A=10$ et $\\mathrm F=15$."),
            (
                "Étape 2. (A3F)₁₆ = 10 × 16² + 3 × 16 + 15.",
                "Étape 2. $(\\mathrm{A3F})_{16}=10\\times16^2+3\\times16+15$.",
            ),
            ("Étape 3. = 2 560 + 48 + 15 = 2 623.", "Étape 3. $=2\\,560+48+15=2\\,623$."),
            (
                "Étape 1. (11010110)₂ : on groupe par quatre en partant de la droite : 1101 et 0110.",
                "Étape 1. $(11010110)_2$ : on groupe par quatre en partant de la droite : 1101 et 0110.",
            ),
            ("Étape 2. 1101 = 13 = D et 0110 = 6.", "Étape 2. $1101=13=\\mathrm D$ et $0110=6$."),
            (
                "Solution : (11010110)₂ = (D6)₁₆ = 214.",
                "Solution : $(11010110)_2=(\\mathrm{D6})_{16}=214$.",
            ),
        ],
        "7.4 Exercices corrigés (avec indices)": [
            (
                "Essayez chaque exercice avant de lire la solution.",
                "Essaie chaque exercice avant de lire la solution.",
            ),
            ("Énoncé : écrire (1101)₂ en base 10.", "Énoncé : écrire $(1101)_2$ en base 10."),
            (
                "Indice 2 : additionnez les poids des chiffres égaux à 1.",
                "Indice 2 : additionne les poids des chiffres égaux à 1.",
            ),
            (
                "(1101)₂ = 1 × 8 + 1 × 4 + 0 × 2 + 1 × 1 = 13.",
                "$(1101)_2=1\\times8+1\\times4+0\\times2+1\\times1=13$.",
            ),
            ("Indice 1 : divisez successivement par 5.", "Indice 1 : divise successivement par 5."),
            (
                "Indice 2 : 1 000 = 5 × 200 + 0, puis divisez 200.",
                "Indice 2 : $1\\,000=5\\times200+0$, puis divise 200.",
            ),
            (
                "1 000 = 5 × 200 + 0 ; 200 = 5 × 40 + 0 ; 40 = 5 × 8 + 0 ; 8 = 5 × 1 + 3 ; 1 = 5 × 0 + 1.",
                "$1\\,000=5\\times200+0$ ; $200=5\\times40+0$ ; $40=5\\times8+0$ ; $8=5\\times1+3$ ; $1=5\\times0+1$.",
            ),
            (
                "1 000 = (13000)₅. Vérification : 625 + 3 × 125 = 1 000.",
                "$1\\,000=(13000)_5$. Vérification : $625+3\\times125=1\\,000$.",
            ),
            (
                "Énoncé : déterminer la base b telle que (35)_b + (24)_b = (62)_b.",
                "Énoncé : déterminer la base $b$ telle que $(35)_b+(24)_b=(62)_b$.",
            ),
            (
                "Indice 1 : exprimez chaque nombre en fonction de b.",
                "Indice 1 : exprime chaque nombre en fonction de $b$.",
            ),
            (
                "Indice 2 : les chiffres utilisés doivent être strictement inférieurs à b.",
                "Indice 2 : les chiffres utilisés doivent être strictement inférieurs à $b$.",
            ),
            (
                "(35)_b = 3b + 5, (24)_b = 2b + 4, (62)_b = 6b + 2. L'équation 5b + 9 = 6b + 2 donne b = 7.",
                "$(35)_b=3b+5$, $(24)_b=2b+4$, $(62)_b=6b+2$. L'équation $5b+9=6b+2$ donne $b=7$.",
            ),
            (
                "Le chiffre le plus grand est 6 < 7 : la base 7 convient.",
                "Le chiffre le plus grand est $6<7$ : la base 7 convient.",
            ),
            (
                "Vérification : (35)₇ = 26, (24)₇ = 18, 26 + 18 = 44 = (62)₇ ✓.",
                "Vérification : $(35)_7=26$, $(24)_7=18$, $26+18=44=(62)_7$ ✓.",
            ),
        ],
        "7.5 Défis : Bronze, Argent, Or": [
            (
                "Combien de chiffres compte 2¹⁰ écrit en base 2 ?",
                "Combien de chiffres compte $2^{10}$ écrit en base 2 ?",
            ),
            (
                "2¹⁰ = (10000000000)₂ : un 1 suivi de dix 0, soit 11 chiffres.",
                "$2^{10}=(10000000000)_2$ : un 1 suivi de dix 0, soit 11 chiffres.",
            ),
            (
                "Quelle est l'écriture en base 2 de 2ⁿ − 1 ?",
                "Quelle est l'écriture en base 2 de $2^n-1$ ?",
            ),
            (
                "2ⁿ − 1 = 2ⁿ⁻¹ + 2ⁿ⁻² + … + 2 + 1. Son écriture en base 2 est composée de n chiffres égaux à 1. Exemple : 7 = (111)₂ et 15 = (1111)₂.",
                "$2^n-1=2^{n-1}+2^{n-2}+\\dots+2+1$. Son écriture en base 2 est composée de $n$ chiffres égaux à 1. Exemple : $7=(111)_2$ et $15=(1111)_2$.",
            ),
            (
                "Déterminer les entiers dont l'écriture décimale est (ab) avec a ≠ 0, et dont l'écriture en base 7 est (ba).",
                "Déterminer les entiers dont l'écriture décimale est $\\overline{ab}$ avec $a\\neq0$, et dont l'écriture en base 7 est $(ba)_7$.",
            ),
            (
                "10a + b = 7b + a, soit 9a = 6b, soit 3a = 2b. Les chiffres b doivent être inférieurs à 7 pour la base 7 : b ∈ {0, …, 6}. Les couples vérifiant 3a = 2b avec a ≥ 1 sont (a, b) = (2, 3) et (4, 6).",
                "$10a+b=7b+a$, soit $9a=6b$, soit $3a=2b$. Les chiffres $b$ doivent être inférieurs à 7 pour la base 7 : $b\\in\\{0,\\dots,6\\}$. Les couples vérifiant $3a=2b$ avec $a\\ge1$ sont $(a,b)=(2,3)$ et $(4,6)$.",
            ),
            (
                "Les entiers sont 23 (= (32)₇) et 46 (= (64)₇).",
                "Les entiers sont 23 ($=(32)_7$) et 46 ($=(64)_7$).",
            ),
        ],
        "8.1 Fiche de méthodes": [
            (
                "• Factoriser (n³ − n = n(n − 1)(n + 1) est un produit de trois entiers consécutifs : divisible par 2 et par 3, donc par 6 d'après Gauss).",
                "• Factoriser ($n^3-n=n(n-1)(n+1)$ est un produit de trois entiers consécutifs : divisible par 2 et par 3, donc par 6 d'après Gauss).",
            ),
            (
                "• Raisonner par les restes (n = 3k, 3k + 1, 3k + 2) ou par congruences.",
                "• Raisonner par les restes ($n=3k$, $3k+1$, $3k+2$) ou par congruences.",
            ),
            (
                "  Exemple : 2n + 3 et n + 1 sont premiers entre eux car (2n + 3) − 2(n + 1) = 1.",
                "  Exemple : $2n+3$ et $n+1$ sont premiers entre eux car $(2n+3)-2(n+1)=1$.",
            ),
            (
                "• Équation ax + by = c : PGCD(a, b) divise-t-il c ? solution particulière, puis solutions générales.",
                "• Équation $ax+by=c$ : $\\operatorname{PGCD}(a,b)$ divise-t-il $c$ ? solution particulière, puis solutions générales.",
            ),
            (
                "  Exemple : xy − 2x − 3y = 1 équivaut à (x − 3)(y − 2) = 7. Les facteurs sont des diviseurs de 7 : (x − 3, y − 2) ∈ {(1, 7), (7, 1), (−1, −7), (−7, −1)}, d'où (x, y) ∈ {(4, 9), (10, 3), (2, −5), (−4, 1)}.",
                "  Exemple : $xy-2x-3y=1$ équivaut à $(x-3)(y-2)=7$. Les facteurs sont des diviseurs de 7 : $(x-3,\\ y-2)\\in\\{(1,7),(7,1),(-1,-7),(-7,-1)\\}$, d'où $(x,y)\\in\\{(4,9),(10,3),(2,-5),(-4,1)\\}$.",
            ),
            (
                "• Chercher le cycle des puissances modulo n, ou utiliser le petit théorème de Fermat.",
                "• Chercher le cycle des puissances modulo $n$, ou utiliser le petit théorème de Fermat.",
            ),
            (
                "  Exemple : 3¹⁰⁰ modulo 7. 3⁶ ≡ 1 [7] et 100 = 6 × 16 + 4, donc 3¹⁰⁰ ≡ 3⁴ = 81 ≡ 4 [7].",
                "  Exemple : $3^{100}$ modulo 7. $3^6\\equiv1\\ [7]$ et $100=6\\times16+4$, donc $3^{100}\\equiv3^4=81\\equiv4\\ [7]$.",
            ),
            (
                "• Écrire x = r + n k pour la première congruence, la reporter dans la seconde.",
                "• Écrire $x=r+nk$ pour la première congruence, la reporter dans la seconde.",
            ),
            (
                "• Base b vers base 10 : développer. Base 10 vers base b : divisions successives.",
                "• Base $b$ vers base 10 : développer. Base 10 vers base $b$ : divisions successives.",
            ),
            (
                "• Conclure « PGCD = 1 » à partir d'une égalité au + bv = 2.",
                "• Conclure « PGCD $=1$ » à partir d'une égalité $au+bv=2$.",
            ),
            (
                "• Simplifier une congruence par un facteur non inversible modulo n.",
                "• Simplifier une congruence par un facteur non inversible modulo $n$.",
            ),
        ],
        "8.2 Étude de cas : la clé de contrôle d'un code ISBN-10": [
            (
                "Un code ISBN-10 identifie un livre. Il comporte 9 chiffres d₁d₂…d₉ suivis d'une clé de contrôle c, qui peut valoir de 0 à 10 (10 s'écrit X). La clé est choisie pour que",
                "Un code ISBN-10 identifie un livre. Il comporte 9 chiffres $d_1d_2\\dots d_9$ suivis d'une clé de contrôle $c$, qui peut valoir de 0 à 10 (10 s'écrit X). La clé est choisie pour que",
            ),
            (
                "10d₁ + 9d₂ + 8d₃ + 7d₄ + 6d₅ + 5d₆ + 4d₇ + 3d₈ + 2d₉ + c ≡ 0 [11].",
                "$10d_1+9d_2+8d_3+7d_4+6d_5+5d_6+4d_7+3d_8+2d_9+c\\equiv0\\ [11]$.",
            ),
            (
                "Somme pondérée : 10×0 + 9×3 + 8×0 + 7×6 + 6×4 + 5×0 + 4×6 + 3×1 + 2×5 = 0 + 27 + 0 + 42 + 24 + 0 + 24 + 3 + 10 = 130.",
                "Somme pondérée : $10\\times0+9\\times3+8\\times0+7\\times6+6\\times4+5\\times0+4\\times6+3\\times1+2\\times5=0+27+0+42+24+0+24+3+10=130$.",
            ),
            (
                "130 = 11 × 11 + 9, donc 130 ≡ 9 [11]. On veut 9 + c ≡ 0 [11], soit c ≡ −9 ≡ 2 [11].",
                "$130=11\\times11+9$, donc $130\\equiv9\\ [11]$. On veut $9+c\\equiv0\\ [11]$, soit $c\\equiv-9\\equiv2\\ [11]$.",
            ),
            (
                "Si le chiffre de poids w (1 ≤ w ≤ 10) est remplacé par un autre chiffre, la somme pondérée change de w × δ, où δ est la différence entre les deux chiffres, avec 1 ≤ |δ| ≤ 10. Or 11 est premier et ne divise ni w ni δ : d'après le lemme d'Euclide, 11 ne divise pas wδ. La somme n'est plus divisible par 11.",
                "Si le chiffre de poids $w$ ($1\\le w\\le10$) est remplacé par un autre chiffre, la somme pondérée change de $w\\times\\delta$, où $\\delta$ est la différence entre les deux chiffres, avec $1\\le|\\delta|\\le10$. Or 11 est premier et ne divise ni $w$ ni $\\delta$ : d'après le lemme d'Euclide, 11 ne divise pas $w\\delta$. La somme n'est plus divisible par 11.",
            ),
            (
                "Si les chiffres de poids w + 1 et w sont échangés (a et b), la somme change de (w + 1)b + wa − (w + 1)a − wb = b − a. Cette différence est non nulle et strictement comprise entre −11 et 11 : elle n'est pas divisible par 11.",
                "Si les chiffres de poids $w+1$ et $w$ sont échangés ($a$ et $b$), la somme change de $(w+1)b+wa-(w+1)a-wb=b-a$. Cette différence est non nulle et strictement comprise entre $-11$ et 11 : elle n'est pas divisible par 11.",
            ),
            (
                "3. Tester votre programme sur 0-306-40615.",
                "3. Tester ton programme sur 0-306-40615.",
            ),
            (
                "Réponse de la question 1 : la somme pondérée vaut 74, 74 ≡ 8 [11], donc c ≡ −8 ≡ 3 [11] : la clé est 3.",
                "Réponse de la question 1 : la somme pondérée vaut 74, $74\\equiv8\\ [11]$, donc $c\\equiv-8\\equiv3\\ [11]$ : la clé est 3.",
            ),
        ],
        "8.3 Consignes de l'examen final": [
            (
                "• Durée : 20 minutes. Le chronomètre démarre dès que vous cliquez sur « Commencer le quiz » et continue si vous quittez la page.",
                "• Durée : 20 minutes. Le chronomètre démarre dès que tu cliques sur « Commencer le quiz » et continue si tu quittes la page.",
            ),
            (
                "• Relisez la fiche de méthodes (leçon 8.1).",
                "• Relis la fiche de méthodes (leçon 8.1).",
            ),
            (
                "• Entraînez-vous avec les défis Or de chaque chapitre.",
                "• Entraîne-toi avec les défis Or de chaque chapitre.",
            ),
            (
                "• Ne passez pas l'examen au dernier moment : une remise après l'heure limite est refusée.",
                "• Ne passe pas l'examen au dernier moment : une remise après l'heure limite est refusée.",
            ),
            (
                "• Gardez du papier : les calculs se font à la main.",
                "• Garde du papier : les calculs se font à la main.",
            ),
        ],
    },
    "Géométrie : Terminale C": {
        "1.3 Exercices corrigés et défis": [
            (
                "Indice 1 : développez $\\|\\vec u+\\vec v\\|^2$.",
                "Indice 1 : développe $\\|\\vec u+\\vec v\\|^2$.",
            ),
            (
                "Indice 1 : $MA^2-MB^2=0$, développez avec le milieu $I$.",
                "Indice 1 : $MA^2-MB^2=0$, développe avec le milieu $I$.",
            ),
        ],
        "2.3 Exercices corrigés et défis": [
            (
                "Indice 1 : cherchez le point fixe $z=iz+1+i$.",
                "Indice 1 : cherche le point fixe $z=iz+1+i$.",
            ),
        ],
        "3.3 Exercices corrigés et défis": [
            (
                "Indice 1 : remplacez les coordonnées dans l'équation du plan.",
                "Indice 1 : remplace les coordonnées dans l'équation du plan.",
            ),
            ("Indice 1 : calculez le produit scalaire.", "Indice 1 : calcule le produit scalaire."),
        ],
        "4.3 Exercices corrigés et défis": [
            (
                "Indice 1 : divisez par la somme des poids, 3.",
                "Indice 1 : divise par la somme des poids, 3.",
            ),
            (
                "Indice 1 : réduisez avec $G$ barycentre de $(A,1),(B,2)$.",
                "Indice 1 : réduis avec $G$ barycentre de $(A,1),(B,2)$.",
            ),
            (
                "Indice 1 : le milieu $A'$ de $[BC]$ est le barycentre de $(B,1),(C,1)$ ; utilisez l'associativité.",
                "Indice 1 : le milieu $A'$ de $[BC]$ est le barycentre de $(B,1),(C,1)$ ; utilise l'associativité.",
            ),
        ],
        "5.3 Exercices corrigés et défis": [
            ("Indice 1 : remplacez $y=7-x$.", "Indice 1 : remplace $y=7-x$."),
            (
                "Indice 1 : prenez un point de la seconde droite, par exemple $(3,0)$.",
                "Indice 1 : prends un point de la seconde droite, par exemple $(3,0)$.",
            ),
        ],
        "7.3 Exercices corrigés et défis": [
            ("Indice 1 : conjuguez d'abord.", "Indice 1 : conjugue d'abord."),
            (
                "Indice 1 : calculez $i\\,\\overline{\\bar z}$.",
                "Indice 1 : calcule $i\\,\\overline{\\bar z}$.",
            ),
        ],
    },
    "Préparation aux concours des grandes écoles scientifiques": {
        "1.3 Exercices corrigés et défis": [
            (
                "Indice 1 : considérez $(a-b)^2+(b-c)^2+(c-a)^2\\ge0$.",
                "Indice 1 : considère $(a-b)^2+(b-c)^2+(c-a)^2\\ge0$.",
            ),
            (
                "Indice 1 : appliquez AM-GM à $2x$ et $3y$, dont la somme est constante.",
                "Indice 1 : applique AM-GM à $2x$ et $3y$, dont la somme est constante.",
            ),
            (
                "Indice 1 : développez, puis utilisez $\\frac xy+\\frac yx\\ge2$.",
                "Indice 1 : développe, puis utilise $\\frac xy+\\frac yx\\ge2$.",
            ),
        ],
        "2.1 Leçon : calculer des sommes et résoudre des récurrences": [
            (
                "Après avoir trouvé une formule, vérifiez-la sur les premiers termes : c'est le meilleur filet de sécurité en concours.",
                "Après avoir trouvé une formule, vérifie-la sur les premiers termes : c'est le meilleur filet de sécurité en concours.",
            ),
        ],
        "2.3 Exercices corrigés et défis": [
            (
                "Indice 1 : multipliez par la quantité conjuguée : $\\frac1{\\sqrt k+\\sqrt{k+1}}=\\sqrt{k+1}-\\sqrt k$.",
                "Indice 1 : multiplie par la quantité conjuguée : $\\frac1{\\sqrt k+\\sqrt{k+1}}=\\sqrt{k+1}-\\sqrt k$.",
            ),
        ],
        "3.3 Exercices corrigés et défis": [
            (
                "Indice 1 : choisissez les hommes, puis les femmes, et multipliez.",
                "Indice 1 : choisis les hommes, puis les femmes, et multiplie.",
            ),
            (
                "Indice 1 : passez par l'événement contraire.",
                "Indice 1 : passe par l'événement contraire.",
            ),
        ],
        "4.1 Leçon : boîte à outils du concours": [
            (
                "Pour montrer qu'une situation est impossible, cherchez une quantité qui ne change jamais (un invariant) : parité, reste dans une division, coloration.",
                "Pour montrer qu'une situation est impossible, cherche une quantité qui ne change jamais (un invariant) : parité, reste dans une division, coloration.",
            ),
        ],
        "4.3 Exercices corrigés et défis": [
            (
                "Indice 2 : $x-y$ et $x+y$ ont la même parité ; listez les diviseurs de 15 avec leurs signes.",
                "Indice 2 : $x-y$ et $x+y$ ont la même parité ; liste les diviseurs de 15 avec leurs signes.",
            ),
            (
                "Indice 1 : échangez $x$ et $1-x$, puis résolvez le système.",
                "Indice 1 : échange $x$ et $1-x$, puis résous le système.",
            ),
        ],
        "5.3 Exercices corrigés et défis": [
            (
                "Indice 1 : étudiez $s_n=u_n+v_n$ et $d_n=u_n-v_n$.",
                "Indice 1 : étudie $s_n=u_n+v_n$ et $d_n=u_n-v_n$.",
            ),
        ],
        "6.3 Exercices corrigés et défis": [
            (
                "Indice 1 : TAF pour $\\ln$ entre 1 et $1+x$, ou étudiez $g(x)=x-\\ln(1+x)$.",
                "Indice 1 : TAF pour $\\ln$ entre 1 et $1+x$, ou étudie $g(x)=x-\\ln(1+x)$.",
            ),
        ],
    },
}
