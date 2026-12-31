import { L, nb, nbs, partie, q, sujet } from '../outils'

export const S100 = sujet(100, 'Bac blanc : cercles inscrit et circonscrit d’un triangle rectangle (relation d’Euler), nombres palindromes, collection de trois vignettes et refroidissement d’une tasse de thé', 2, [
  partie('Exercice 1', 4, L`Dans un repère orthonormé d'origine $O$, on considère les points $A(4\,;0)$ et $B(0\,;3)$, et le triangle $OAB$.`, [
    q('1', 0.5, ['geo.5'], L`Démontrer que la droite $(AB)$ a pour équation $3x+4y=12$, et calculer la distance du point $I(1\,;1)$ à cette droite.`, {
      answer: nb(1),
      hints: [L`Distance de $(x_0\,;y_0)$ à $ax+by=c$ : $\frac{|ax_0+by_0-c|}{\sqrt{a^2+b^2}}$.`],
      solution: L`$A$ et $B$ vérifient l'équation. $d=\frac{|3+4-12|}5=1$.`,
    }),
    q('2', 1, ['geo.5'], L`Démontrer que le cercle $\Gamma$ de centre $I$ et de rayon 1 est tangent aux trois côtés du triangle (cercle inscrit). Déterminer son point de contact $H$ avec $(AB)$.`, {
      answer: nbs(['$x_H=$', '$y_H=$'], ['8/5', '9/5']),
      hints: [L`$H$ est le projeté orthogonal de $I$ sur $(AB)$ : $H=I+t(3\,;4)$.`],
      solution: L`La distance de $I$ aux droites $(OA)$ ($y=0$) et $(OB)$ ($x=0$) vaut 1, et à $(AB)$ aussi : $\Gamma$ est tangent aux trois droites, et les points de contact $(1\,;0)$, $(0\,;1)$, $H$ sont sur les côtés. $3(1+3t)+4(1+4t)=12$ donne $t=\frac15$ : $H\left(\frac85\,;\frac95\right)$, bien entre $A$ et $B$.`,
    }),
    q('3', 0.75, ['geo.5', 'geo.1'], L`Déterminer le centre $K$ et le rayon $R$ du cercle circonscrit au triangle $OAB$.`, {
      answer: nbs(['$x_K=$', '$y_K=$', '$R=$'], [2, '3/2', '5/2']),
      hints: [L`Le triangle est rectangle en $O$.`],
      solution: L`Le triangle est rectangle en $O$ : le centre est le milieu de l'hypoténuse, $K\left(2\,;\frac32\right)$, et $R=\frac{AB}2=\frac52$.`,
    }),
    q('4', 1, ['geo.5', 'geo.1'], L`Vérifier la relation d'Euler $KI^2=R^2-2Rr$, où $r$ est le rayon du cercle inscrit.`, {
      hints: [L`Calcule $KI^2$ à l'aide des coordonnées.`],
      solution: L`$KI^2=1^2+\left(\frac12\right)^2=\frac54$ et $R^2-2Rr=\frac{25}4-5=\frac54$.`,
    }),
    q('5', 0.75, ['geo.1', 'geo.5'], L`Vérifier que l'aire du triangle est égale au produit de $r$ par le demi-périmètre, et justifier ce résultat en découpant le triangle en trois triangles de sommet $I$.`, {
      answer: nb(6),
      hints: [L`Chacun des trois triangles a pour hauteur $r$.`],
      solution: L`Aire : $\frac{4\times3}2=6$ ; demi-périmètre $\frac{3+4+5}2=6$ et $r=1$. Les triangles $IOA$, $IAB$, $IBO$ ont pour hauteur $r$ : l'aire totale vaut $\frac r2(OA+AB+BO)=r\times\frac{3+4+5}2$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Un entier est un palindrome s'il se lit de la même façon de gauche à droite et de droite à gauche. Dans une base $n\ge2$, on considère le nombre $N=\overline{abba}_n$, où $a$ et $b$ sont des chiffres de cette base, $a\ne0$.`, [
    q('1', 0.5, ['arith.7', 'arith.1'], L`Démontrer que $N=(n+1)\left(a(n^2-n+1)+bn\right)$. En déduire que $N$ est divisible par $n+1$.`, {
      hints: [L`$N=a(n^3+1)+b(n^2+n)$ et $n^3+1=(n+1)(n^2-n+1)$.`],
      solution: L`$N=an^3+bn^2+bn+a=a(n^3+1)+bn(n+1)=(n+1)\left(a(n^2-n+1)+bn\right)$.`,
    }),
    q('2', 0.5, ['arith.7'], L`En base dix, combien y a-t-il de palindromes à quatre chiffres ? Pourquoi sont-ils tous divisibles par 11 ?`, {
      answer: nb(90),
      hints: [L`Choisis $a$ puis $b$.`],
      solution: L`9 choix pour $a$, 10 pour $b$ : 90 palindromes, tous multiples de $10+1=11$ (question 1) ; ici $N=11(91a+10b)$.`,
    }),
    q('3', 0.75, ['arith.5', 'arith.3'], L`Démontrer qu'un palindrome à quatre chiffres $\overline{abba}$ est divisible par 77 si et seulement si $b=0$ ou $b=7$. Combien y en a-t-il ?`, {
      answer: nb(18),
      hints: [L`$91=7\times13$ ; 7 est premier avec 10.`],
      solution: L`$77=7\times11$ avec 7 et 11 premiers entre eux : $77\mid N\iff7\mid91a+10b\iff7\mid10b\iff7\mid b$ (Gauss), soit $b\in\{0\,;7\}$. Cela donne $9\times2=18$ palindromes.`,
    }),
    q('4', 0.75, ['arith.7', 'arith.1'], L`En base deux, écrire les palindromes à quatre chiffres et donner leurs valeurs en base dix. Vérifier la question 1.`, {
      answer: nbs(['plus petit', 'plus grand'], [9, 15]),
      hints: [L`En base deux, le premier chiffre vaut 1, donc $a=1$.`],
      solution: L`$a=1$, $b\in\{0\,;1\}$ : $\overline{1001}_2=9$ et $\overline{1111}_2=15$, tous deux divisibles par $2+1=3$.`,
    }),
    q('5', 0.5, ['arith.5', 'arith.7'], L`Démontrer qu'un palindrome à cinq chiffres $\overline{abcba}$ (en base dix) est divisible par 11 si et seulement si $2a-2b+c\equiv0\ [11]$. Donner le reste de la division de 12 321 par 11.`, {
      answer: nb(1),
      hints: [L`Calcule les restes de $10\,001$, $1\,010$ et $100$ modulo 11.`],
      solution: L`$\overline{abcba}=10\,001a+1\,010b+100c$ avec $10\,001\equiv2$, $1\,010\equiv-2$ et $100\equiv1\ [11]$. Pour 12 321 : $2-4+3=1$, reste 1.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Abdoulaye collectionne trois vignettes différentes, vendues sous emballage opaque ; chaque achat donne l'une des trois vignettes, de façon équiprobable et indépendante des autres achats. On note $T$ le nombre d'achats nécessaires pour obtenir les trois vignettes.`, [
    q('1', 0.5, ['alg.7'], L`Calculer la probabilité qu'Abdoulaye ait les trois vignettes au bout de 3 achats.`, {
      answer: nb('2/9'),
      hints: [L`Les trois vignettes doivent être différentes : compte les suites favorables parmi les $3^3$.`],
      solution: L`$\frac{3\times2\times1}{27}=\frac29$.`,
    }),
    q('2', 0.5, ['alg.7'], L`Démontrer que la probabilité d'avoir les trois vignettes au bout de 4 achats vaut $\frac49$. En déduire $P(T=4)$.`, {
      answer: nb('2/9'),
      hints: [L`Compte les suites de 4 vignettes où il en manque au moins une : $3\times2^4-3$.`],
      solution: L`Suites où manque au moins une vignette : $3\times2^4-3\times1=45$ (on retire les suites constantes comptées deux fois). Favorables : $81-45=36$, probabilité $\frac{36}{81}=\frac49$. $P(T=4)=\frac49-\frac29=\frac29$.`,
    }),
    q('3', 0.5, ['alg.7'], L`On admet que lorsque chaque achat réussit avec la probabilité $p$, le nombre moyen d'achats pour un premier succès vaut $\frac1p$. En découpant l'attente en trois étapes (première vignette, une nouvelle, la dernière), calculer $E(T)$.`, {
      answer: nb('11/2'),
      hints: [L`Les probabilités d'obtenir une vignette nouvelle sont successivement 1, $\frac23$, $\frac13$.`],
      solution: L`$E(T)=1+\frac32+3=\frac{11}2=5{,}5$ achats.`,
    }),
    q('4', 0.5, ['alg.7'], L`Calculer $P(T>5)$.`, {
      answer: nb('31/81'),
      hints: [L`Compte comme en 2 les suites de 5 achats qui contiennent les trois vignettes.`],
      solution: L`Suites favorables : $3^5-3\times2^5+3=150$ ; $P(T\le5)=\frac{150}{243}=\frac{50}{81}$, donc $P(T>5)=\frac{31}{81}\approx0{,}38$.`,
    }),
    q('5', 0.5, ['alg.7'], L`Démontrer que pour $n\ge3$, $P(T=n)=\dfrac{2^{n-1}-2}{3^{n-1}}$, et calculer $P(T=6)$.`, {
      answer: nb('10/81'),
      hints: [L`Les $n-1$ premiers achats contiennent exactement deux vignettes différentes, et le $n$-ième donne la troisième.`],
      solution: L`On choisit la vignette manquante (3 façons) ; les suites de $n-1$ achats formées des deux autres, toutes deux présentes, sont au nombre de $2^{n-1}-2$ ; le dernier achat donne la manquante. $P(T=n)=\frac{3\left(2^{n-1}-2\right)}{3^{n-1}}\times\frac13$. Pour $n=6$ : $\frac{30}{243}=\frac{10}{81}$.`,
    }),
    q('6', 0.5, ['alg.7', 'ana.3'], L`Démontrer que pour $n\ge1$, $P(T>n)=3\left(\frac23\right)^n-3\left(\frac13\right)^n$, puis déterminer le plus petit $n$ tel que $P(T>n)\le0{,}01$.`, {
      answer: nb(15),
      hints: [L`$T>n$ signifie qu'au bout de $n$ achats, il manque au moins une vignette : compte les suites ne contenant que deux vignettes au plus.`],
      solution: L`Suites de $n$ achats où manque au moins une vignette : $3\times2^n-3$ (on retire les suites constantes comptées deux fois), d'où $P(T>n)=\frac{3\times2^n-3}{3^n}$. Par calcul des valeurs successives, $P(T>14)\approx0{,}0103$ et $P(T>15)\approx0{,}0068$ : $n=15$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`Sira pose une tasse de thé à $90\,^\circ$C dans une pièce à $20\,^\circ$C. On admet que la température $\theta(t)$ du thé ($t$ en minutes) vérifie l'équation différentielle $(E)$ : $\theta'=-k(\theta-20)$, où $k>0$. Dix minutes plus tard, le thé est à $55\,^\circ$C.`,
    [
      q('A.1', 0.5, ['ana.5'], L`En posant $y=\theta-20$, résoudre $(E)$ et démontrer que $\theta(t)=20+70e^{-kt}$.`, {
        hints: [L`$y'=-ky$.`],
        solution: L`$y'=\theta'=-ky$ : $y(t)=Ce^{-kt}$, donc $\theta(t)=20+Ce^{-kt}$. $\theta(0)=90$ donne $C=70$.`,
      }),
      q('A.2', 0.5, ['ana.5', 'ana.3'], L`Démontrer que $k=\dfrac{\ln2}{10}$, puis que $\theta(t)=20+70\times2^{-t/10}$.`, {
        answer: nb('ln(2)/10'),
        hints: [L`$\theta(10)=55$ donne $e^{-10k}=\frac12$.`],
        solution: L`$70e^{-10k}=35\iff e^{-10k}=\frac12\iff k=\frac{\ln2}{10}$. Alors $e^{-kt}=e^{-\frac t{10}\ln2}=2^{-t/10}$.`,
      }),
      q('A.3', 0.5, ['ana.1', 'ana.2'], L`Étudier le sens de variation de $\theta$ et sa limite en $+\infty$. Interpréter. Donner $\theta(20)$.`, {
        answer: nb('37.5'),
        hints: [L`$2^{-2}=\frac14$.`],
        solution: L`$\theta'(t)=-70ke^{-kt}<0$ : la température décroît vers 20 °C, celle de la pièce. $\theta(20)=20+\frac{70}4=37{,}5$ °C.`,
      }),
      q('A.4', 0.75, ['ana.3'], L`Au bout de combien de temps le thé sera-t-il à $30\,^\circ$C ? (en minutes, arrondi au dixième)`, {
        answer: nb('28.1'),
        hints: [L`Résous $2^{-t/10}=\frac17$.`],
        solution: L`$70\times2^{-t/10}=10\iff2^{t/10}=7\iff t=\frac{10\ln7}{\ln2}\approx28{,}1$ min.`,
      }),
      q('A.5', 0.5, ['ana.6'], L`Tracer la courbe de $\theta$ sur $[0\,;60]$.`, {
        solution: L`Courbe décroissante et convexe, partant de $(0\,;90)$, passant par $(10\,;55)$, $(20\,;37{,}5)$, $(28{,}1\,;30)$, et s'approchant de l'asymptote $y=20$.`,
      }),
      q('B.1', 0.75, ['ana.4'], L`Pour $x>0$, on appelle température moyenne sur $[0\,;x]$ le nombre $M(x)=\dfrac1x\displaystyle\int_0^x\theta(t)\,dt$. Démontrer que $M(x)=20+70\,h(kx)$, où $h(u)=\dfrac{1-e^{-u}}u$.`, {
        hints: [L`Une primitive de $e^{-kt}$ est $-\frac1ke^{-kt}$.`],
        solution: L`$\int_0^x\theta=20x+\frac{70}k\left(1-e^{-kx}\right)$, donc $M(x)=20+70\times\frac{1-e^{-kx}}{kx}=20+70\,h(kx)$.`,
      }),
      q('B.2', 0.75, ['ana.2', 'ana.3'], L`Démontrer que $h'(u)=\dfrac{(1+u)e^{-u}-1}{u^2}$, puis que $h$ est strictement décroissante sur $]0\,;+\infty[$. En déduire le sens de variation de $M$.`, {
        hints: [L`$(1+u)e^{-u}<1\iff e^u>1+u$ pour $u>0$.`],
        solution: L`$h'(u)=\frac{ue^{-u}-(1-e^{-u})}{u^2}=\frac{(1+u)e^{-u}-1}{u^2}$. Pour $u>0$, $e^u>1+u$ (la fonction $u\mapsto e^u-1-u$ a pour dérivée $e^u-1>0$ sur $]0\,;+\infty[$ et vaut 0 en 0), donc $(1+u)e^{-u}<1$ et $h'<0$. Comme $k>0$, $M$ est strictement décroissante.`,
      }),
      q('B.3', 0.75, ['ana.1'], L`Déterminer les limites de $M$ en $0^+$ et en $+\infty$. Interpréter.`, {
        answer: nbs(['en $0^+$', 'en $+\\infty$'], [90, 20]),
        hints: [L`$\frac{1-e^{-u}}u\to1$ quand $u\to0$ (nombre dérivé de $e^{-u}$ en 0, au signe près).`],
        solution: L`$h(u)\to1$ en $0^+$ : $M\to90$, la température initiale. $h(u)\to0$ en $+\infty$ : $M\to20$, la température de la pièce.`,
      }),
      q('B.4', 0.5, ['ana.4', 'ana.3'], L`Calculer la température moyenne du thé pendant les 30 premières minutes (arrondie au dixième).`, {
        answer: nb('49.5'),
        hints: [L`$e^{-30k}=2^{-3}$.`],
        solution: L`$M(30)=20+\frac{70\left(1-\frac18\right)}{3\ln2}\approx49{,}5$ °C.`,
      }),
      q('B.5', 0.5, ['ana.6'], L`Tracer la courbe de $M$ sur le graphique de la partie A, et expliquer pourquoi elle est au-dessus de celle de $\theta$.`, {
        hints: [L`$\theta$ est décroissante : sur $[0\,;x]$, $\theta(t)\ge\theta(x)$.`],
        solution: L`$\theta(t)\ge\theta(x)$ sur $[0\,;x]$, donc $M(x)\ge\theta(x)$ : la moyenne des températures passées dépasse la température présente. La courbe de $M$ part de 90, passe par $(30\,;49{,}5)$ et décroît lentement vers 20.`,
      }),
      q('B.6', 0.75, ['ana.4', 'ana.1'], L`À l'aide d'une intégration par parties, calculer $\displaystyle\int_0^xte^{-kt}\,dt$, puis sa limite quand $x\to+\infty$ (arrondie à l'unité).`, {
        answer: nb(208),
        hints: [L`Pose $u=t$ et $v'=e^{-kt}$ ; $xe^{-kx}\to0$.`],
        solution: L`$\int_0^xte^{-kt}dt=\left[-\frac tke^{-kt}\right]_0^x+\frac1k\int_0^xe^{-kt}dt=-\frac xke^{-kx}+\frac{1-e^{-kx}}{k^2}\to\frac1{k^2}=\frac{100}{(\ln2)^2}\approx208$.`,
      }),
      q('C.1', 0.75, ['alg.4'], L`Kamissa relève la température chaque minute : $u_n=\theta(n)$. Démontrer que $(u_n-20)$ est une suite géométrique dont on donnera la raison $q$, arrondie à $10^{-3}$.`, {
        answer: nb('0.933'),
        hints: [L`$u_{n+1}-20=70\times2^{-(n+1)/10}$.`],
        solution: L`$u_{n+1}-20=2^{-1/10}(u_n-20)$ : raison $q=2^{-1/10}\approx0{,}933$, premier terme 70.`,
      }),
      q('C.2', 0.75, ['alg.4', 'ana.4'], L`On pose $S_n=\displaystyle\sum_{j=0}^{n-1}(u_j-20)$. Calculer $S_n$, puis sa limite $S$ (arrondie à l'unité).`, {
        answer: nb(1045),
        hints: [L`Somme des termes d'une suite géométrique.`],
        solution: L`$S_n=70\times\frac{1-q^n}{1-q}\to\frac{70}{1-q}\approx1\,045$, car $0<q<1$.`,
      }),
      q('C.3', 0.75, ['ana.4', 'alg.4'], L`En utilisant la décroissance de $\theta$, démontrer que $\displaystyle\int_j^{j+1}(\theta(t)-20)\,dt\le u_j-20$, et en déduire que $\dfrac{70}k\le S$, puis comparer à la valeur trouvée en C.2.`, {
        hints: [L`Sur $[j\,;j+1]$, $\theta(t)\le\theta(j)$ ; $\int_0^n70e^{-kt}dt\to\frac{70}k$.`],
        solution: L`Sur $[j\,;j+1]$, $\theta(t)-20\le u_j-20$ ; en intégrant puis en sommant : $\int_0^n70e^{-kt}dt\le S_n$. À la limite : $\frac{70}k=\frac{700}{\ln2}\approx1\,010\le S\approx1\,045$. C'est cohérent : les relevés surestiment l'aire sous la courbe.`,
      }),
      q('C.4', 0.5, ['ana.4', 'alg.4'], L`Démontrer de même que $S\le\dfrac{70}k+70$.`, {
        hints: [L`Pour $j\ge1$, $u_j-20\le\int_{j-1}^j(\theta(t)-20)\,dt$.`],
        solution: L`Sur $[j-1\,;j]$, $\theta(t)\ge\theta(j)$ : $u_j-20\le\int_{j-1}^j(\theta-20)$. En sommant pour $j\ge1$ : $S_n-70\le\int_0^{n-1}70e^{-kt}dt\le\frac{70}k$, donc $S\le\frac{70}k+70\approx1\,080$.`,
      }),
      q('C.5', 0.5, ['alg.4', 'ana.3'], L`Déterminer le plus petit entier $n$ tel que $S_n\ge1\,000$.`, {
        answer: nb(46),
        hints: [L`Résous $70\times\frac{1-q^n}{1-q}\ge1\,000$, soit $q^n\le1-\frac{1\,000(1-q)}{70}$.`],
        solution: L`$q^n\le1-\frac{1000(1-q)}{70}\approx0{,}0433$, donc $n\ge\frac{\ln0{,}0433}{\ln q}\approx45{,}3$ : $n=46$.`,
      }),
    ],
    { 0: 'Partie A : la loi de refroidissement', 5: 'Partie B : la température moyenne', 11: 'Partie C : relevés minute par minute' },
  ),
])
