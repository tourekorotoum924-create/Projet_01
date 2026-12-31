import { L, choix, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S042 = sujet(42, 'Bac blanc : équation xy − 2x − 3y = 0, droites non coplanaires, maximum de deux dés et fonction √x − ln x', 2, [
  partie('Exercice 1', 4, L`Les parties A et B sont indépendantes.

Partie A : on cherche les couples d'entiers naturels $(x,y)$ tels que $xy-2x-3y=0$.
Partie B : on étudie, pour $n$ entier naturel, les diviseurs communs à $n+3$ et $n^2+2$.`, [
    q('A.1', 0.75, ['arith.1', 'alg.1'], L`Démontrer que l'équation équivaut à $(x-3)(y-2)=6$.`, {
      solution: L`$(x-3)(y-2)=xy-2x-3y+6$, donc $xy-2x-3y=0\iff(x-3)(y-2)=6$.`,
    }),
    q('A.2', 1, ['arith.1', 'arith.6'], L`Déterminer tous les couples d'entiers naturels solutions. Combien y en a-t-il ?`, {
      answer: nb(5),
      hints: [L`$x-3$ et $y-2$ sont des diviseurs de 6, positifs ou négatifs, avec $x-3\ge-3$ et $y-2\ge-2$.`],
      solution: L`$(x-3,y-2)\in\{(1,6),(2,3),(3,2),(6,1)\}$ ou bien deux diviseurs négatifs de produit 6 avec $x-3\ge-3$, $y-2\ge-2$ : seul $(-3,-2)$ convient. Solutions : $(4\,;8)$, $(5\,;5)$, $(6\,;4)$, $(9\,;3)$ et $(0\,;0)$, soit 5 couples.`,
    }),
    q('B.1', 1, ['arith.1'], L`Vérifier que $n^2+2=(n+3)(n-3)+11$. En déduire les entiers naturels $n$ tels que $n+3$ divise $n^2+2$.`, {
      answer: nb(8),
      hints: [L`$n+3$ divise $n^2+2$ si et seulement si il divise 11.`],
      solution: L`$(n+3)(n-3)+11=n^2-9+11=n^2+2$. Donc $n+3$ divise $n^2+2\iff n+3$ divise 11 ; comme $n+3\ge3$ et 11 est premier, $n+3=11$, $n=8$ (et $66=11\times6$).`,
    }),
    q('B.2', 0.75, ['arith.2', 'arith.5'], L`Démontrer que $\operatorname{PGCD}(n^2+2\,;n+3)$ vaut 1 ou 11, et qu'il vaut 11 si et seulement si $n\equiv8\ [11]$.`, {
      solution: L`Un diviseur commun divise $(n^2+2)-(n+3)(n-3)=11$ : le PGCD vaut 1 ou 11. Il vaut 11 si et seulement si 11 divise $n+3$ (alors il divise aussi $n^2+2=(n+3)(n-3)+11$), c'est-à-dire $n\equiv-3\equiv8\ [11]$.`,
    }),
    q('B.3', 0.5, ['arith.5', 'arith.2'], L`Déterminer le plus petit entier $n>8$ tel que $\operatorname{PGCD}(n^2+2\,;n+3)=11$, et vérifier.`, {
      answer: nb(19),
      hints: [L`Utilise la condition de B.2.`],
      solution: L`$n\equiv8\ [11]$ et $n>8$ : $n=19$. Vérification : $n+3=22$ et $n^2+2=363=3\times11^2$, PGCD 11.`,
    }),
  ]),

  partie('Exercice 2', 3, L`L'espace est muni d'un repère orthonormé. On considère la droite $\mathcal D_1$ passant par $A(1\,;0\,;2)$ et dirigée par $\vec u(1\,;1\,;0)$, et la droite $\mathcal D_2$ passant par $B(0\,;1\,;-1)$ et dirigée par $\vec v(1\,;0\,;1)$.`, [
    q('1', 0.25, ['geo.3'], L`Les droites $\mathcal D_1$ et $\mathcal D_2$ sont-elles parallèles ?`, {
      solution: L`$\vec u$ et $\vec v$ ne sont pas colinéaires (la deuxième coordonnée de $\vec v$ est nulle, pas celle de $\vec u$) : les droites ne sont pas parallèles.`,
    }),
    q('2', 1, ['geo.3'], L`Démontrer que $\mathcal D_1$ et $\mathcal D_2$ ne sont pas sécantes. Que peut-on en conclure ?`, {
      solution: L`Un point commun vérifierait $1+s=t$, $s=1$, $2=-1+t$ : $s=1$ et $t=3$, mais alors $1+s=2\ne3$. Pas de point commun et pas parallèles : les droites ne sont pas coplanaires.`,
    }),
    q('3', 0.5, ['geo.3', 'geo.1'], L`Déterminer une équation du plan $\mathcal P$ contenant $\mathcal D_1$ et parallèle à $\mathcal D_2$, sous la forme $x-y-z=d$. Donner $d$.`, {
      answer: nb(-1),
      hints: [L`Vérifie que $\vec n(1\,;-1\,;-1)$ est orthogonal à $\vec u$ et à $\vec v$.`],
      solution: L`$\vec n\cdot\vec u=1-1=0$ et $\vec n\cdot\vec v=1-1=0$ : $\vec n$ est normal à $\mathcal P$. $A\in\mathcal P$ : $d=1-0-2=-1$.`,
    }),
    q('4', 0.5, ['geo.3'], L`Calculer la distance de $B$ au plan $\mathcal P$. Que représente-t-elle ?`, {
      answer: nb('1/sqrt(3)'),
      hints: [L`$\mathcal P$ : $x-y-z+1=0$.`],
      solution: L`$\dfrac{|0-1+1+1|}{\sqrt3}=\dfrac1{\sqrt3}$. Comme $\mathcal D_2$ est parallèle à $\mathcal P$, c'est la distance de tout point de $\mathcal D_2$ à $\mathcal P$ (la plus courte distance entre les deux droites).`,
    }),
    q('5', 0.75, ['geo.3', 'geo.1'], L`Déterminer le point $M$ de $\mathcal D_1$ et le point $N$ de $\mathcal D_2$ tels que la droite $(MN)$ soit perpendiculaire à $\mathcal D_1$ et à $\mathcal D_2$. Donner les coordonnées de $M$ et vérifier que $MN$ est égale à la distance de la question 4.`, {
      answer: nbs(['$x_M=$', '$y_M=$', '$z_M=$'], ['7/3', '4/3', 2]),
      hints: [L`$M(1+s\,;s\,;2)$, $N(t\,;1\,;-1+t)$ ; écris $\overrightarrow{MN}\cdot\vec u=0$ et $\overrightarrow{MN}\cdot\vec v=0$.`],
      solution: L`$\overrightarrow{MN}(t-1-s\,;1-s\,;t-3)$. Les deux conditions donnent $t-2s=0$ et $2t-s-4=0$, d'où $s=\frac43$, $t=\frac83$. $M\left(\frac73\,;\frac43\,;2\right)$, $N\left(\frac83\,;1\,;\frac53\right)$, $\overrightarrow{MN}\left(\frac13\,;-\frac13\,;-\frac13\right)$ et $MN=\frac1{\sqrt3}$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`On lance deux dés cubiques équilibrés et on note $X$ le plus grand des deux numéros obtenus.`, [
    q('1', 0.5, ['alg.7'], L`Démontrer que, pour $k\in\{1,\dots,6\}$, $P(X\le k)=\dfrac{k^2}{36}$.`, {
      solution: L`$X\le k$ signifie que les deux dés donnent un résultat entre 1 et $k$ : $k\times k$ issues sur 36 équiprobables.`,
    }),
    q('2', 0.5, ['alg.7'], L`En déduire $P(X=k)$ et calculer $P(X=6)$.`, {
      answer: nb('11/36'),
      hints: [L`$P(X=k)=P(X\le k)-P(X\le k-1)$.`],
      solution: L`$P(X=k)=\frac{k^2-(k-1)^2}{36}=\frac{2k-1}{36}$ ; $P(X=6)=\frac{11}{36}$.`,
    }),
    q('3', 0.5, ['alg.7'], L`Calculer $E(X)$.`, {
      answer: nb('161/36'),
      hints: [L`$E(X)=\frac1{36}\sum k(2k-1)=\frac1{36}\left(2\sum k^2-\sum k\right)$.`],
      solution: L`$\sum_{k=1}^6k^2=91$ et $\sum k=21$ : $E(X)=\frac{182-21}{36}=\frac{161}{36}\approx4{,}47$.`,
    }),
    q('4', 1, ['alg.7', 'ana.3'], L`On répète $n$ fois l'expérience. Combien faut-il de répétitions au minimum pour que la probabilité d'obtenir au moins une fois $X=6$ dépasse 0,99 ?`, {
      answer: nb(13),
      hints: [L`Résous $1-\left(\frac{25}{36}\right)^n\ge0{,}99$.`],
      solution: L`$\left(\frac{25}{36}\right)^n\le0{,}01\iff n\ge\dfrac{\ln0{,}01}{\ln(25/36)}\approx12{,}6$ : au moins 13 répétitions.`,
    }),
    q('5', 0.5, ['alg.7'], L`Les deux dés ont donné des numéros différents. Quelle est la probabilité que $X=6$ ?`, {
      answer: nb('1/3'),
      hints: [L`Compte les couples de numéros différents contenant un 6.`],
      solution: L`30 couples ordonnés de numéros différents, dont 10 contiennent un 6 : $\frac{10}{30}=\frac13$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $]0\,;+\infty[$ par $f(x)=\sqrt x-\ln x$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.25, ['ana.1', 'ana.3'], L`Déterminer la limite de $f$ en 0.`, {
        answer: choix([L`$+\infty$`, '0', L`$-\infty$`], 0),
        hints: [L`$-\ln x\to+\infty$ quand $x\to0$.`],
        solution: L`$\sqrt x\to0$ et $-\ln x\to+\infty$ : $\lim_0f=+\infty$.`,
      }),
      q('A.2', 0.5, ['ana.1', 'ana.3'], L`En posant $X=\sqrt x$, démontrer que $\dfrac{\ln x}{\sqrt x}=\dfrac{2\ln X}X$, puis déterminer la limite de $f$ en $+\infty$.`, {
        solution: L`$\ln x=\ln X^2=2\ln X$. Quand $x\to+\infty$, $X\to+\infty$ et $\frac{\ln X}X\to0$. Donc $f(x)=\sqrt x\left(1-\frac{\ln x}{\sqrt x}\right)\to+\infty$.`,
      }),
      q('A.3', 0.5, ['ana.2'], L`Calculer $f'(x)$ et l'écrire sous la forme $\dfrac{\sqrt x-2}{2x}$.`, {
        answer: expr('(sqrt(x)-2)/(2x)', { domain: [0.5, 9], label: "$f'(x)=$" }),
        hints: [L`$(\sqrt x)'=\frac1{2\sqrt x}$ ; mets au même dénominateur $2x$.`],
        solution: L`$f'(x)=\frac1{2\sqrt x}-\frac1x=\frac{\sqrt x-2}{2x}$.`,
      }),
      q('A.4', 0.5, ['ana.6', 'ana.3'], L`Dresser le tableau de variations de $f$ et donner les coordonnées de son minimum.`, {
        answer: nbs(['abscisse', 'minimum'], [4, '2-2ln(2)']),
        hints: [L`$\sqrt x-2\ge0\iff x\ge4$.`],
        solution: L`$f$ décroît sur $]0\,;4]$, croît sur $[4\,;+\infty[$. Minimum $f(4)=2-\ln4=2-2\ln2\approx0{,}61$.`,
      }),
      q('A.5', 0.5, ['ana.3', 'ana.6'], L`En déduire que, pour tout $x>0$, $\ln x<\sqrt x$.`, {
        solution: L`$f(x)\ge2-2\ln2>0$ (car $\ln2<1$), donc $\sqrt x-\ln x>0$.`,
      }),
      q('A.6', 0.5, ['ana.2'], L`Déterminer une équation de la tangente à $\mathcal C$ au point d'abscisse 1. Donner $y=\ldots$`, {
        answer: expr('-x/2+3/2', { label: '$y=$' }),
        hints: [L`Tangente en $a$ : $y=f'(a)(x-a)+f(a)$.`],
        solution: L`$f(1)=1$, $f'(1)=-\frac12$ : $y=-\frac12(x-1)+1=-\frac x2+\frac32$.`,
      }),
      q('A.7', 0.5, ['ana.6', 'ana.2'], L`Démontrer que $f''(x)=\dfrac{4-\sqrt x}{4x^2}$ et en déduire l'abscisse du point d'inflexion de $\mathcal C$.`, {
        answer: nb(16),
        hints: [L`$f'(x)=\frac12x^{-1/2}-x^{-1}$.`],
        solution: L`$f''(x)=-\frac14x^{-3/2}+x^{-2}=\frac{4-\sqrt x}{4x^2}$, qui change de signe en $x=16$ : point d'inflexion $(16\,;4-4\ln2)$.`,
      }),
      q('A.8', 0.5, ['ana.6'], L`Tracer $\mathcal C$ et la tangente de la question A.6.`, {
        solution: L`Asymptote verticale $x=0$, minimum $(4\,;0{,}61)$, inflexion en 16, puis croissance lente (branche parabolique de direction $(Ox)$, car $\frac{f(x)}x\to0$).`,
      }),
      q('A.9', 1, ['ana.6', 'ana.2'], L`Soit $T$ la tangente de la question A.6. En posant $t=\sqrt x$ dans la dérivée de $h(x)=f(x)-\left(-\frac x2+\frac32\right)$, démontrer que $\mathcal C$ est au-dessus de $T$ sur $]0\,;+\infty[$.`, {
        hints: [L`$h'(x)=\frac1{2t}-\frac1{t^2}+\frac12$ : factorise le numérateur $t^2+t-2$.`],
        solution: L`$h'(x)=\frac{t^2+t-2}{2t^2}=\frac{(t+2)(t-1)}{2t^2}$ : négatif pour $x<1$, positif pour $x>1$. $h$ a un minimum en 1, $h(1)=0$, donc $h\ge0$.`,
      }),
      q('B.1', 1, ['ana.1', 'ana.3'], L`À l'aide de A.5, démontrer que, pour $x>1$, $0<\dfrac{\ln x}x<\dfrac1{\sqrt x}$, et retrouver la limite de $\dfrac{\ln x}x$ en $+\infty$.`, {
        answer: nb(0),
        hints: [L`Divise l'inégalité $\ln x<\sqrt x$ par $x>0$.`],
        solution: L`Pour $x>1$, $\ln x>0$ et $\frac{\ln x}x<\frac{\sqrt x}x=\frac1{\sqrt x}$ ; les gendarmes donnent $\lim\frac{\ln x}x=0$.`,
      }),
      q('B.2', 1, ['ana.1', 'ana.6'], L`Démontrer que l'équation $f(x)=1$ admet exactement deux solutions, dont $x=1$, et que l'autre, $\beta$, vérifie $12<\beta<13$.`, {
        solution: L`Sur $]0\,;4]$, $f$ est strictement décroissante et $f(1)=1$ : $x=1$ est la seule solution. Sur $[4\,;+\infty[$, $f$ est continue et strictement croissante de $2-2\ln2<1$ à $+\infty$ : une unique solution $\beta$. $f(12)\approx0{,}979<1$ et $f(13)\approx1{,}041>1$.`,
      }),
      q('C.1', 0.75, ['ana.4', 'ana.3'], L`Déterminer une primitive $F$ de $f$ sur $]0\,;+\infty[$ (on rappelle qu'une primitive de $\ln x$ est $x\ln x-x$).`, {
        answer: expr('2x^(3/2)/3-x*ln(x)+x', { domain: [0.5, 9], label: '$F(x)=$', upToConstant: true }),
        hints: [L`Une primitive de $\sqrt x=x^{1/2}$ est $\frac23x^{3/2}$.`],
        solution: L`$F(x)=\frac23x\sqrt x-x\ln x+x$.`,
      }),
      q('C.2', 0.75, ['ana.4'], L`Calculer l'aire du domaine limité par $\mathcal C$, l'axe des abscisses et les droites $x=1$ et $x=4$.`, {
        answer: nb('23/3-8ln(2)'),
        hints: [L`$f>0$ : l'aire vaut $F(4)-F(1)$.`],
        solution: L`$F(4)=\frac{16}3-8\ln2+4$ et $F(1)=\frac23+1$ : aire $\frac{23}3-8\ln2\approx2{,}12$ u.a.`,
      }),
      q('C.3', 1, ['alg.4', 'ana.3'], L`On pose $u_n=f(n^2)=n-2\ln n$ pour $n\ge1$. On admet que $\ln(1+t)\le t$ pour tout $t>0$. Démontrer que, pour $n\ge2$, $u_{n+1}-u_n\ge1-\dfrac2n\ge0$, puis déterminer la limite de $(u_n)$.`, {
        solution: L`$u_{n+1}-u_n=1-2\ln\left(1+\frac1n\right)$ et $\ln(1+t)\le t$ pour $t>0$, donc $u_{n+1}-u_n\ge1-\frac2n\ge0$ pour $n\ge2$. De plus $u_n=f(n^2)\to+\infty$ (A.2) : $(u_n)$ est croissante à partir du rang 2 et tend vers $+\infty$.`,
      }),
      q('C.4', 0.75, ['alg.4'], L`Déterminer le plus petit entier $n\ge2$ tel que $u_n\ge10$.`, {
        answer: nb(16),
        hints: [L`$(u_n)$ est croissante à partir du rang 2 : calcule quelques termes.`],
        solution: L`$u_{15}=15-2\ln15\approx9{,}58$ et $u_{16}=16-2\ln16\approx10{,}45$ ; la suite croît : $n=16$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 9: 'Partie B : conséquences', 11: 'Partie C : primitive, aire et suite' },
  ),
])
