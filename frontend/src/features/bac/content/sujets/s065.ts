import { L, cx, nb, nbs, partie, q, sujet } from '../outils'

export const S065 = sujet(65, 'Bac blanc : similitude indirecte donnée par son centre, son rapport et son axe, ajustement puissance, théorème de Gauss et intégrales de (1 − x)ⁿeˣ (le nombre e)', 2, [
  partie('Exercice 1', 4, L`Le plan complexe est rapporté à un repère orthonormé direct. On cherche l'écriture $z'=a\bar z+b$ de la similitude indirecte $s$ de centre $\Omega(i)$, de rapport $\sqrt2$ et d'axe la droite $\mathcal D$ : $y=x+1$.`, [
    q('1', 0.75, ['geo.7', 'alg.3'], L`On rappelle que si $a=re^{i\theta}$, l'axe a pour direction $e^{i\theta/2}$. Déterminer $a$ sous forme algébrique.`, {
      answer: cx(0, 'sqrt(2)'),
      hints: [L`L'axe a pour direction $e^{i\pi/4}$.`],
      solution: L`$\frac\theta2=\frac\pi4$, $\theta=\frac\pi2$ : $a=\sqrt2e^{i\pi/2}=\sqrt2i$.`,
    }),
    q('2', 0.75, ['geo.7', 'alg.2'], L`En écrivant que $\Omega$ est invariant, déterminer $b$.`, {
      answer: cx('-sqrt(2)', 1),
      hints: [L`$i=a\,\bar i+b$.`],
      solution: L`$i=\sqrt2i\times(-i)+b=\sqrt2+b$ : $b=-\sqrt2+i$.`,
    }),
    q('3', 1, ['geo.7', 'alg.3'], L`Vérifier que, pour $M$ d'affixe $z=i+te^{i\pi/4}$ ($t$ réel), on a $s(z)-i=\sqrt2(z-i)$, et interpréter.`, {
      hints: [L`$s(z)-i=a\overline{(z-i)}$.`],
      solution: L`$s(z)-i=a\bar z+b-(a\bar i+b)=a\overline{(z-i)}=\sqrt2e^{i\pi/2}te^{-i\pi/4}=\sqrt2te^{i\pi/4}$. Les points de $\mathcal D$ sont envoyés sur $\mathcal D$, avec $\overrightarrow{\Omega M'}=\sqrt2\overrightarrow{\Omega M}$.`,
    }),
    q('4', 0.75, ['geo.7'], L`Déterminer l'écriture de $s\circ s$ et sa nature.`, {
      answer: nbs(["rapport de l'homothétie"], [2]),
      hints: [L`$s\circ s(z)-i=a\overline{a\overline{(z-i)}}$.`],
      solution: L`$s\circ s(z)-i=a\bar a(z-i)=2(z-i)$ : homothétie de centre $\Omega$, de rapport 2.`,
    }),
    q('5', 0.75, ['geo.7', 'geo.5'], L`Déterminer l'image par $s$ du cercle de centre $\Omega$ et de rayon 1 ; donner son rayon.`, {
      answer: nb('sqrt(2)'),
      hints: [L`$\Omega$ est invariant ; les longueurs sont multipliées par le rapport.`],
      solution: L`Cercle de centre $\Omega$, de rayon $\sqrt2$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`On mesure une grandeur $y$ en fonction de $x$ :

$x_i$ : 1 ; 2 ; 3 ; 4 ; 5
$y_i$ : 2,0 ; 5,7 ; 10,4 ; 16,0 ; 22,4

On pose $X=\ln x$ et $Y=\ln y$. On donne $\bar X\approx0{,}9575$, $\bar Y\approx2{,}1314$, $V(X)\approx0{,}3231$ et $\operatorname{cov}(X,Y)\approx0{,}4845$.`, [
    q('1', 0.5, ['alg.6', 'ana.3'], L`Calculer $X$ et $Y$ pour $x=4$ (à $10^{-2}$ près).`, {
      answer: nbs(['$X=$', '$Y=$'], ['1.39', '2.77']),
      hints: [L`$\ln4$ et $\ln16$.`],
      solution: L`$X=\ln4\approx1{,}39$ et $Y=\ln16\approx2{,}77$.`,
    }),
    q('2', 0.75, ['alg.6'], L`Déterminer la droite de régression de $Y$ en $X$ (coefficients à $10^{-3}$ près).`, {
      answer: nbs(['$a=$', '$b=$'], ['1.500', '0.696']),
      hints: [L`$a=\frac{\operatorname{cov}(X,Y)}{V(X)}$ et $b=\bar Y-a\bar X$.`],
      solution: L`$a=\frac{0{,}4845}{0{,}3231}\approx1{,}500$ et $b\approx2{,}1314-1{,}4995\times0{,}9575\approx0{,}696$.`,
    }),
    q('3', 0.5, ['alg.6', 'ana.3'], L`En déduire un ajustement de la forme $y=kx^\alpha$. Donner $k$ à $10^{-3}$ près, en prenant $b=0{,}696$.`, {
      answer: nb('2.006'),
      hints: [L`$y=e^Y=e^be^{a\ln x}$.`],
      solution: L`$y=e^{0{,}696}x^{1{,}5}$ : $k\approx2{,}006$, $\alpha\approx1{,}5$.`,
    }),
    q('4', 0.75, ['alg.6'], L`Estimer $y$ pour $x=9$.`, {
      answer: nb('54.1'),
      hints: [L`$9^{1{,}5}=27$.`],
      solution: L`$y\approx2{,}006\times27\approx54{,}2$ (environ 54,1 avec $a=1{,}4995$).`,
    }),
    q('5', 0.5, ['alg.6'], L`On donne $V(Y)\approx0{,}7265$. Calculer le coefficient de corrélation de $(X,Y)$ à $10^{-3}$ près. L'ajustement est-il justifié ?`, {
      answer: nb('0.9999'),
      hints: [L`$r=\frac{\operatorname{cov}}{\sqrt{V(X)V(Y)}}$.`],
      solution: L`$r\approx\frac{0{,}4845}{\sqrt{0{,}3231\times0{,}7265}}\approx1{,}000$ (c'est-à-dire très proche de 1) : excellent ajustement.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Autour du théorème de Gauss.`, [
    q('1', 0.75, ['arith.3'], L`Soit $a$, $b$, $c$ des entiers tels que $a$ divise $bc$ et $\operatorname{PGCD}(a,b)=1$. À l'aide d'une relation de Bézout, démontrer que $a$ divise $c$.`, {
      solution: L`Il existe $u$, $v$ tels que $au+bv=1$. Alors $c=acu+bcv$ ; $a$ divise $acu$ et $bcv$ (car $a\mid bc$), donc $a$ divise $c$.`,
    }),
    q('2', 0.5, ['arith.3', 'arith.5'], L`Déterminer les entiers $n$ tels que 5 divise $4n+3$ ; donner le plus petit entier naturel solution.`, {
      answer: nb(3),
      hints: [L`$4\times4\equiv1\ [5]$.`],
      solution: L`$4n\equiv-3\equiv2\ [5]$ ; en multipliant par 4 : $n\equiv8\equiv3\ [5]$.`,
    }),
    q('3', 0.5, ['arith.3'], L`Démontrer que si 3 et 5 divisent un entier $m$, alors 15 divise $m$.`, {
      solution: L`$m=3k$ et 5 divise $3k$ avec $\operatorname{PGCD}(5,3)=1$ : 5 divise $k$, donc $15\mid m$.`,
    }),
    q('4', 0.75, ['arith.3', 'arith.2'], L`Démontrer que 18 divise $12k$ si et seulement si 3 divise $k$. Combien d'entiers $k$ de 1 à 30 conviennent ?`, {
      answer: nb(10),
      hints: [L`Simplifie par $\operatorname{PGCD}(12,18)=6$.`],
      solution: L`$18\mid12k\iff3\mid2k\iff3\mid k$ (Gauss, 3 premier avec 2). De 1 à 30 : 10 multiples de 3.`,
    }),
    q('5', 0.5, ['arith.3', 'arith.4'], L`Soit $a$ et $b$ deux entiers naturels non nuls premiers entre eux. Démontrer que $a+b$ et $ab$ sont premiers entre eux.`, {
      hints: [L`Raisonne par l'absurde avec un diviseur premier commun $p$ de $a+b$ et de $ab$.`],
      solution: L`Si un nombre premier $p$ divise $ab$, il divise $a$ ou $b$ (lemme d'Euclide), disons $a$. S'il divise aussi $a+b$, il divise $b=(a+b)-a$ : il divise $a$ et $b$, impossible. Donc $\operatorname{PGCD}(a+b,ab)=1$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`Pour tout entier $n\ge0$, on pose $I_n=\displaystyle\int_0^1(1-x)^ne^x\,dx$, et $S_n=\displaystyle\sum_{k=0}^n\frac1{k!}=1+1+\frac1{2!}+\cdots+\frac1{n!}$.`,
    [
      q('A.1', 0.5, ['ana.4'], L`Calculer $I_0$.`, {
        answer: nb('e-1'),
        hints: [L`Une primitive de $e^x$ est $e^x$.`],
        solution: L`$I_0=e-1$.`,
      }),
      q('A.2', 1, ['ana.4', 'alg.4'], L`À l'aide d'une intégration par parties, démontrer que $I_{n+1}=(n+1)I_n-1$.`, {
        hints: [L`$u=(1-x)^{n+1}$, $v'=e^x$.`],
        solution: L`$u'=-(n+1)(1-x)^n$, $v=e^x$ : $I_{n+1}=\left[(1-x)^{n+1}e^x\right]_0^1+(n+1)\int_0^1(1-x)^ne^xdx=-1+(n+1)I_n$.`,
      }),
      q('A.3', 0.5, ['ana.4'], L`En déduire $I_1$ et $I_2$.`, {
        answer: nbs(['$I_1=$', '$I_2=$'], ['e-2', '2*e-5']),
        hints: [L`Applique A.2 avec $n=0$ puis $n=1$.`],
        solution: L`$I_1=I_0-1=e-2$ et $I_2=2I_1-1=2e-5$.`,
      }),
      q('A.4', 0.5, ['ana.6'], L`Tracer sur $[0\,;1]$ les courbes des fonctions $x\mapsto(1-x)^ne^x$ pour $n=0$, $1$, $2$, et interpréter $I_n$.`, {
        solution: L`Pour $n=0$, la courbe de $e^x$ ; pour $n\ge1$, les courbes partent de $(0\,;1)$ et arrivent en $(1\,;0)$, de plus en plus basses. $I_n$ est l'aire sous la courbe correspondante.`,
      }),
      q('A.5', 1, ['ana.4', 'alg.4'], L`Démontrer que $0\le I_n\le\dfrac e{n+1}$ et que $(I_n)$ est décroissante. Déterminer sa limite.`, {
        answer: nb(0),
        hints: [L`Sur $[0\,;1]$, $0\le e^x\le e$ et $0\le1-x\le1$.`],
        solution: L`$0\le(1-x)^ne^x\le e(1-x)^n$ et $\int_0^1(1-x)^ndx=\frac1{n+1}$. Et $(1-x)^{n+1}\le(1-x)^n$ : décroissante. Gendarmes : $I_n\to0$.`,
      }),
      q('A.6', 0.75, ['ana.4', 'ana.6'], L`Démontrer que $I_n\ge\dfrac1{n+1}$, puis que $1\le(n+1)I_n\le e$.`, {
        hints: [L`$e^x\ge1$ sur $[0\,;1]$.`],
        solution: L`$(1-x)^ne^x\ge(1-x)^n$, d'intégrale $\frac1{n+1}$. Avec A.5 : $1\le(n+1)I_n\le e$.`,
      }),
      q('B.1', 1, ['alg.4'], L`Démontrer par récurrence que $\dfrac{I_n}{n!}=e-S_n$ pour tout $n\ge0$.`, {
        hints: [L`Divise la relation de A.2 par $(n+1)!$.`],
        solution: L`$n=0$ : $I_0=e-1=e-S_0$. On divise A.2 par $(n+1)!$ : $\frac{I_{n+1}}{(n+1)!}=\frac{I_n}{n!}-\frac1{(n+1)!}=e-S_n-\frac1{(n+1)!}=e-S_{n+1}$.`,
      }),
      q('B.2', 0.75, ['alg.4', 'ana.1'], L`En déduire que $S_n$ tend vers $e$.`, {
        solution: L`$0\le e-S_n=\frac{I_n}{n!}\le\frac e{(n+1)!}\to0$.`,
      }),
      q('B.3', 0.75, ['alg.4'], L`À partir de quel rang $n$ la majoration $e-S_n\le\dfrac3{(n+1)!}$ garantit-elle une erreur inférieure à $10^{-6}$ ?`, {
        answer: nb(9),
        hints: [L`$10!=3\,628\,800$.`],
        solution: L`Il faut $(n+1)!>3\times10^6$ : $9!=362\,880$ ne suffit pas, $10!$ oui : $n=9$.`,
      }),
      q('B.4', 0.5, ['alg.4'], L`Calculer $S_5$ sous forme de fraction irréductible.`, {
        answer: nb('163/60'),
        hints: [L`$1+1+\frac12+\frac16+\frac1{24}+\frac1{120}$.`],
        solution: L`$S_5=\frac{120+120+60+20+5+1}{120}=\frac{326}{120}=\frac{163}{60}\approx2{,}7167$.`,
      }),
      q('B.5', 0.75, ['ana.4'], L`Calculer $I_3$ et vérifier que $\dfrac{I_3}6=e-S_3$.`, {
        answer: nb('6*e-16'),
        hints: [L`$I_3=3I_2-1$.`],
        solution: L`$I_3=3(2e-5)-1=6e-16$ ; $\frac{I_3}6=e-\frac83$ et $S_3=1+1+\frac12+\frac16=\frac83$.`,
      }),
      q('C.1', 1, ['alg.4', 'ana.1'], L`Démontrer que $(n+1)I_n$ tend vers 1.`, {
        answer: nb(1),
        hints: [L`A.2 donne $(n+1)I_n=1+I_{n+1}$.`],
        solution: L`$(n+1)I_n=1+I_{n+1}\to1$ d'après A.5.`,
      }),
      q('C.2', 1, ['arith.1', 'alg.4'], L`On suppose que $e=\dfrac pq$ avec $p$, $q$ entiers, $q\ge2$. Démontrer que $q!\,(e-S_q)$ est un entier strictement compris entre 0 et 1, et conclure.`, {
        hints: [L`$q!\,S_q$ est entier ; utilise $0<\frac{I_q}{q!}\le\frac e{(q+1)!}$.`],
        solution: L`$q!\,e=p(q-1)!$ et $q!\,S_q=\sum\frac{q!}{k!}$ sont entiers. Et $0<q!(e-S_q)=I_q\le\frac e{q+1}\le\frac e3<1$. Contradiction : $e$ est irrationnel.`,
      }),
    ],
    { 0: 'Partie A : la suite (Iₙ)', 6: 'Partie B : approximation de e', 11: 'Partie C : deux conséquences' },
  ),
])
