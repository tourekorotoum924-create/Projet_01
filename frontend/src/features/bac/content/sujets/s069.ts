import { L, choix, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S069 = sujet(69, 'Bac blanc : 2ⁿ + 3ⁿ divisible par 11, hyperbole donnée par une équation développée, loi binomiale B(n ; 0,2) et moyenne logarithmique (x − 1)/ln x', 2, [
  partie('Exercice 1', 4, L`On étudie les restes des puissances de 2 et de 3 dans la division par 11.`, [
    q('1', 0.5, ['arith.5'], L`Calculer le reste de $2^5$ dans la division par 11. En déduire que $2^{10}\equiv1\ [11]$, puis donner les restes de $2^n$ modulo 11 pour $n=0,\dots,9$.`, {
      hints: [L`Calcule $2^5=32$ et compare-le à un multiple de 11.`],
      solution: L`$2^5=32\equiv10\equiv-1\ [11]$, donc $2^{10}\equiv1$. Les restes de $2^n$ sont 1, 2, 4, 8, 5, 10, 9, 7, 3, 6, puis ils se répètent avec la période 10.`,
    }),
    q('2', 0.5, ['arith.5'], L`Vérifier que $3^5\equiv1\ [11]$ et donner les restes de $3^n$ modulo 11. Pourquoi ce résultat est-il compatible avec le petit théorème de Fermat ?`, {
      solution: L`$3^5=243=22\times11+1$. Les restes sont 1, 3, 9, 5, 4, de période 5. Fermat donne $3^{10}\equiv1$, et $3^{10}=(3^5)^2\equiv1$ : c'est cohérent (la période 5 divise 10).`,
    }),
    q('3', 1, ['arith.5'], L`Démontrer que $2^n+3^n$ est divisible par 11 si et seulement si $n\equiv5\ [10]$.`, {
      hints: [L`Les deux suites de restes sont de période 10 ; dresse un tableau pour $n$ de 0 à 9.`],
      solution: L`Les deux restes ne dépendent que de $n$ modulo 10. Pour $n=0,\dots,9$, $2^n+3^n$ est congru à $2,5,13,13,9,11,12,16,8,10$, soit $2,5,2,2,9,0,1,5,8,10$ modulo 11 : seul $n\equiv5\ [10]$ convient.`,
    }),
    q('4', 0.75, ['arith.5'], L`Quel est le plus petit entier $n>2\,026$ tel que 11 divise $2^n+3^n$ ?`, {
      answer: nb(2035),
      hints: [L`Cherche $n=10k+5$ juste au-dessus de 2 026.`],
      solution: L`$2\,025=10\times202+5$ est trop petit ; le suivant est $2\,035$.`,
    }),
    q('5', 0.75, ['arith.5'], L`Démontrer que 11 ne divise jamais $3^n+1$, mais que 11 divise $2^n+1$ si et seulement si $n\equiv5\ [10]$.`, {
      solution: L`$3^n+1$ est congru à 2, 4, 10, 6 ou 5 : jamais 0. $2^n\equiv-1\equiv10$ seulement pour $n\equiv5\ [10]$ (question 1).`,
    }),
    q('6', 0.5, ['arith.5', 'arith.4'], L`Donner le reste de $2^{2\,026}+3^{2\,026}$ dans la division par 11.`, {
      answer: nb(1),
      hints: [L`$2\,026\equiv6\ [10]$ et $2\,026\equiv1\ [5]$.`],
      solution: L`$2^{2\,026}\equiv2^6\equiv9$ et $3^{2\,026}\equiv3$ : la somme est congrue à $12\equiv1$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Dans un repère orthonormé, on considère l'ensemble $\mathcal K$ des points $M(x\,;y)$ tels que $9x^2-4y^2-18x-16y-43=0$.`, [
    q('1', 1, ['geo.6'], L`Démontrer que $\mathcal K$ est une hyperbole ; donner les coordonnées de son centre $\Omega$.`, {
      answer: nbs(['$x_\\Omega=$', '$y_\\Omega=$'], [1, -2]),
      hints: [L`Fais apparaître $9(x-1)^2$ et $4(y+2)^2$.`],
      solution: L`$9(x-1)^2-9-4(y+2)^2+16-43=0\iff\frac{(x-1)^2}4-\frac{(y+2)^2}9=1$ : hyperbole de centre $(1\,;-2)$, $a=2$, $b=3$.`,
    }),
    q('2', 0.75, ['geo.6'], L`Déterminer l'excentricité de $\mathcal K$.`, {
      answer: nb('sqrt(13)/2'),
      hints: [L`$c^2=a^2+b^2$.`],
      solution: L`$c=\sqrt{13}$, $e=\frac{\sqrt{13}}2$.`,
    }),
    q('3', 0.75, ['geo.6'], L`Déterminer les asymptotes de $\mathcal K$ ; donner celle de pente positive.`, {
      answer: expr('1.5x-3.5', { label: '$y=$' }),
      hints: [L`$y+2=\pm\frac ba(x-1)$.`],
      solution: L`$y+2=\pm\frac32(x-1)$ ; pente positive : $y=\frac32x-\frac72$.`,
    }),
    q('4', 0.5, ['geo.6'], L`Déterminer les abscisses des sommets de $\mathcal K$.`, {
      answer: nbs(['abscisse 1', 'abscisse 2'], [-1, 3], true),
      hints: [L`Les sommets sont sur la droite $y=-2$.`],
      solution: L`$(x-1)^2=4$ : $x=-1$ ou $x=3$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Un tireur atteint sa cible avec la probabilité 0,2 à chaque tir, indépendamment. Il tire $n$ fois ; $X$ est le nombre de tirs réussis.`, [
    q('1', 0.5, ['alg.7'], L`On sait que $E(X)=3$. Déterminer $n$ et $V(X)$.`, {
      answer: nbs(['$n=$', '$V(X)=$'], [15, '2.4']),
      hints: [L`$E(X)=0{,}2n$.`],
      solution: L`$0{,}2n=3$, $n=15$ ; $V(X)=15\times0{,}2\times0{,}8=2{,}4$.`,
    }),
    q('2', 0.5, ['alg.7'], L`Calculer $P(X=3)$ à $10^{-3}$ près.`, {
      answer: nb('0.250'),
      hints: [L`$\binom{15}3=455$.`],
      solution: L`$455\times0{,}2^3\times0{,}8^{12}\approx0{,}250$.`,
    }),
    q('3', 0.75, ['alg.7'], L`Calculer la probabilité d'atteindre la cible au moins une fois, à $10^{-3}$ près.`, {
      answer: nb('0.965'),
      hints: [L`Événement contraire.`],
      solution: L`$1-0{,}8^{15}\approx0{,}965$.`,
    }),
    q('4', 0.75, ['alg.7'], L`Sachant qu'il a atteint la cible au moins une fois, quelle est la probabilité qu'il ne l'ait atteinte qu'une fois ? (à $10^{-3}$ près)`, {
      answer: nb('0.137'),
      hints: [L`$\frac{P(X=1)}{P(X\ge1)}$.`],
      solution: L`$P(X=1)=15\times0{,}2\times0{,}8^{14}\approx0{,}132$ ; $\frac{0{,}132}{0{,}965}\approx0{,}137$.`,
    }),
    q('5', 0.5, ['alg.7'], L`Calculer $P(X\le2)$ à $10^{-3}$ près.`, {
      answer: nb('0.398'),
      hints: [L`$P(X=0)+P(X=1)+P(X=2)$.`],
      solution: L`$0{,}8^{15}+15\times0{,}2\times0{,}8^{14}+105\times0{,}2^2\times0{,}8^{13}\approx0{,}035+0{,}132+0{,}231=0{,}398$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $]0\,;+\infty[$ par $f(x)=\dfrac{x-1}{\ln x}$ si $x\ne1$ et $f(1)=1$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.75, ['ana.1', 'ana.3'], L`En reconnaissant un taux d'accroissement, démontrer que $f$ est continue en 1.`, {
        solution: L`$\frac{\ln x}{x-1}=\frac{\ln x-\ln1}{x-1}\to\ln'(1)=1$, donc $f(x)\to1=f(1)$.`,
      }),
      q('A.2', 0.75, ['ana.1', 'ana.3'], L`Déterminer les limites de $f$ en 0 et en $+\infty$, ainsi que celle de $\dfrac{f(x)}x$ en $+\infty$.`, {
        answer: choix([L`$0$, $+\infty$ et $0$`, L`$+\infty$, $+\infty$ et $1$`, L`$0$, $1$ et $0$`], 0),
        hints: [L`En 0, le numérateur tend vers $-1$ ; en $+\infty$, croissances comparées.`],
        solution: L`En $0^+$ : $\frac{-1}{-\infty}\to0$. En $+\infty$ : $\frac x{\ln x}\to+\infty$. Et $\frac{f(x)}x=\frac{x-1}x\times\frac1{\ln x}\to0$ : branche parabolique de direction $(Ox)$.`,
      }),
      q('A.3', 1, ['ana.2', 'ana.6'], L`Pour $x\ne1$, démontrer que $f'(x)=\dfrac{g(x)}{(\ln x)^2}$ avec $g(x)=\ln x-1+\dfrac1x$. Étudier $g$ et en déduire le sens de variation de $f$.`, {
        hints: [L`$g'(x)=\frac{x-1}{x^2}$.`],
        solution: L`Dérivée d'un quotient : $\frac{\ln x-\frac{x-1}x}{(\ln x)^2}$. $g$ a un minimum $g(1)=0$, donc $g\ge0$ et $f'\ge0$ : $f$ (continue) est croissante sur $]0\,;+\infty[$.`,
      }),
      q('A.4', 0.75, ['ana.3'], L`Démontrer que $f\left(\dfrac1x\right)=\dfrac{f(x)}x$ pour $x\ne1$.`, {
        solution: L`$f\left(\frac1x\right)=\frac{\frac1x-1}{-\ln x}=\frac{x-1}{x\ln x}=\frac{f(x)}x$.`,
      }),
      q('A.5', 0.5, ['ana.6'], L`Tracer $\mathcal C$.`, {
        solution: L`$\mathcal C$ part de l'origine (point non atteint), passe par $(1\,;1)$ et croît, de plus en plus lentement par rapport à $x$ ; $f(e)=e-1$.`,
      }),
      q('B.1', 1, ['ana.6', 'ana.3'], L`En étudiant $h(t)=2\ln t-t+\dfrac1t$, démontrer que $\ln x\le\dfrac{x-1}{\sqrt x}$ pour $x\ge1$.`, {
        hints: [L`$h'(t)=-\frac{(t-1)^2}{t^2}$ ; prends $t=\sqrt x$.`],
        solution: L`$h$ décroît et $h(1)=0$ : $h(t)\le0$ pour $t\ge1$. Avec $t=\sqrt x$ : $\ln x\le\sqrt x-\frac1{\sqrt x}=\frac{x-1}{\sqrt x}$.`,
      }),
      q('B.2', 1, ['ana.6', 'ana.3'], L`En étudiant $k(x)=\ln x-\dfrac{2(x-1)}{x+1}$, démontrer que $\ln x\ge\dfrac{2(x-1)}{x+1}$ pour $x\ge1$.`, {
        hints: [L`$k'(x)=\frac{(x-1)^2}{x(x+1)^2}$.`],
        solution: L`$k'(x)=\frac1x-\frac4{(x+1)^2}=\frac{(x-1)^2}{x(x+1)^2}\ge0$ et $k(1)=0$ : $k\ge0$ sur $[1\,;+\infty[$.`,
      }),
      q('B.3', 1, ['ana.6'], L`En déduire que $\sqrt x\le f(x)\le\dfrac{x+1}2$ pour $x>1$. Calculer $f(4)$ à $10^{-3}$ près et vérifier.`, {
        answer: nb('3/ln(4)'),
        hints: [L`Divise par $\ln x>0$.`],
        solution: L`Pour $x>1$, $\ln x>0$ : on inverse les inégalités de B.1 et B.2 après division. $f(4)=\frac3{\ln4}\approx2{,}164\in[2\,;2{,}5]$.`,
      }),
      q('B.4', 0.75, ['ana.6', 'alg.1'], L`Démontrer que $\dfrac{x+1}2-\sqrt x=\dfrac{\left(\sqrt x-1\right)^2}2$. En déduire que, pour $x>1$, $0\le f(x)-\sqrt x\le\dfrac{\left(\sqrt x-1\right)^2}2$.`, {
        solution: L`Développement direct. Avec B.3 : $0\le f(x)-\sqrt x\le\frac{x+1}2-\sqrt x$.`,
      }),
      q('C.1', 1, ['ana.1', 'ana.6'], L`Démontrer que l'équation $f(x)=2$ a une unique solution $\alpha$, et que $3\le\alpha\le4$.`, {
        hints: [L`Bijection ; puis utilise B.3 en $x=\alpha$.`],
        solution: L`$f$ est continue strictement croissante de $]0\,;+\infty[$ sur $]0\,;+\infty[$ : unique $\alpha$, et $\alpha>1$ car $f(1)=1$. B.3 : $\sqrt\alpha\le2$ donne $\alpha\le4$, et $\frac{\alpha+1}2\ge2$ donne $\alpha\ge3$.`,
      }),
      q('C.2', 0.75, ['ana.1'], L`Donner $\alpha$ à $10^{-2}$ près.`, {
        answer: nb('3.51'),
        hints: [L`Balaie entre 3 et 4.`],
        solution: L`$f(3{,}51)<2<f(3{,}52)$ : $\alpha\approx3{,}51$.`,
      }),
      q('C.3', 0.75, ['ana.4'], L`À l'aide de B.3, encadrer $\displaystyle\int_1^4f(x)\,dx$ ; donner la borne inférieure.`, {
        answer: nb('14/3'),
        hints: [L`$\int_1^4\sqrt x\,dx=\left[\frac23x^{3/2}\right]_1^4$.`],
        solution: L`$\frac{14}3\le\int_1^4f\le\int_1^4\frac{x+1}2dx=\frac{21}4$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 5: 'Partie B : encadrement par deux moyennes', 9: 'Partie C : équation et intégrale' },
  ),
])
