import { L, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S008 = sujet(8, 'Équation diophantienne, jeu de dé et suite d’intégrales', 2, [
  partie('Exercice 1', 5, L`Un commerçant vend des sacs de 7 kg et de 12 kg de riz. Il veut livrer exactement 200 kg. On cherche les entiers naturels $x$ (sacs de 7 kg) et $y$ (sacs de 12 kg) tels que $7x+12y=200$.`, [
    q('1', 0.5, ['arith.2', 'arith.6'], L`Calculer $\operatorname{PGCD}(7,12)$. L'équation $7x+12y=200$ a-t-elle des solutions entières ?`, {
      answer: nb(1),
      hints: [L`7 est premier et ne divise pas 12.`],
      solution: L`$\operatorname{PGCD}(7,12)=1$, qui divise 200 : d'après le théorème de Bézout, l'équation a des solutions dans $\mathbb Z^2$.`,
    }),
    q('2', 1, ['arith.5'], L`Déterminer un inverse de 7 modulo 12 dans $\{0,\dots,11\}$.`, {
      answer: nb(7),
      hints: [L`Cherche $u$ tel que $7u\equiv1\ [12]$ en essayant les petites valeurs.`],
      solution: L`$7\times7=49=4\times12+1$ : $7\times7\equiv1\ [12]$, donc 7 est son propre inverse modulo 12.`,
    }),
    q('3', 1, ['arith.5', 'arith.6'], L`En raisonnant modulo 12, trouver une solution particulière $(x_0,y_0)$ avec $0\le x_0<12$.`, {
      answer: nbs(['$x_0=$', '$y_0=$'], [8, 12]),
      hints: [L`L'équation donne $7x\equiv200\equiv8\ [12]$ ; multiplie par l'inverse de 7.`],
      solution: L`$7x\equiv8\ [12]$ donne $x\equiv7\times8=56\equiv8\ [12]$. Avec $x_0=8$ : $12y_0=200-56=144$, $y_0=12$.`,
    }),
    q('4', 1, ['arith.3', 'arith.6'], L`Résoudre l'équation dans $\mathbb Z^2$. On écrira les solutions avec $x=8+12k$, $k\in\mathbb Z$ : exprimer alors $y$ en fonction de $k$.`, {
      answer: expr('12-7k', { variable: 'k', domain: [-5, 5], label: '$y=$' }),
      hints: [L`$7(x-8)=12(12-y)$ : applique Gauss.`],
      solution: L`$7(x-8)=12(12-y)$ ; 12 divise $7(x-8)$ et $\operatorname{PGCD}(12,7)=1$, donc 12 divise $x-8$ : $x=8+12k$ et $y=12-7k$, $k\in\mathbb Z$. Réciproquement, $7(8+12k)+12(12-7k)=56+144=200$.`,
    }),
    q('5', 1.5, ['arith.6'], L`Combien y a-t-il de façons de livrer exactement 200 kg ? Les donner.`, {
      answer: nb(2),
      hints: [L`Impose $x\ge0$ et $y\ge0$ dans la solution générale.`],
      solution: L`$x=8+12k\ge0$ donne $k\ge0$ ; $y=12-7k\ge0$ donne $k\le1$. Donc $k=0$ ou $k=1$ : 2 façons, $(8\,;12)$ et $(20\,;5)$.`,
    }),
  ]),

  partie('Exercice 2', 5, L`On lance un dé cubique équilibré. Si on obtient 6, on gagne 10 F ; si on obtient 4 ou 5, on gagne 2 F ; sinon on perd 3 F. On note $X$ le gain algébrique (en francs).`, [
    q('1', 1, ['alg.7'], L`Calculer l'espérance $E(X)$.`, {
      answer: nb('5/6'),
      hints: [L`$P(X=10)=\frac16$, $P(X=2)=\frac26$, $P(X=-3)=\frac36$.`],
      solution: L`$E(X)=10\times\frac16+2\times\frac26-3\times\frac36=\frac{10+4-9}{6}=\frac56\approx0{,}83$ F : le jeu est favorable au joueur.`,
    }),
    q('2', 1, ['alg.7'], L`Calculer la variance $V(X)$.`, {
      answer: nb('785/36'),
      hints: [L`$V(X)=E(X^2)-E(X)^2$, avec $E(X^2)=\frac{100+8+27}{6}$.`],
      solution: L`$E(X^2)=\frac{100\times1+4\times2+9\times3}{6}=\frac{135}6=22{,}5$, donc $V(X)=22{,}5-\frac{25}{36}=\frac{785}{36}\approx21{,}81$.`,
    }),
    q('3', 1.5, ['alg.7'], L`On joue 10 parties indépendantes et on note $Y$ le nombre de 6 obtenus. Calculer $P(Y=2)$ (à $10^{-3}$ près).`, {
      answer: nb('45*(1/6)^2*(5/6)^8'),
      hints: [L`$Y$ suit la loi binomiale $\mathcal B\left(10\,;\frac16\right)$ ; $\binom{10}2=45$.`],
      solution: L`Les 10 parties sont indépendantes et chacune a deux issues (6, avec la probabilité $\frac16$, ou non) : $Y\sim\mathcal B\left(10\,;\frac16\right)$. $P(Y=2)=\binom{10}{2}\left(\frac16\right)^2\left(\frac56\right)^8=45\times\frac{5^8}{6^{10}}\approx0{,}291$.`,
    }),
    q('4', 1, ['alg.7'], L`Calculer la probabilité d'obtenir au moins un 6 en 10 parties.`, {
      answer: nb('1-(5/6)^10'),
      hints: [L`Événement contraire : aucun 6.`],
      solution: L`$P(Y\ge1)=1-\left(\frac56\right)^{10}\approx0{,}838$.`,
    }),
    q('5', 0.5, ['alg.7'], L`Calculer $E(Y)$.`, {
      answer: nb('5/3'),
      hints: [L`Pour $\mathcal B(n\,;p)$ : $E=np$.`],
      solution: L`$E(Y)=10\times\frac16=\frac53\approx1{,}67$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`Pour tout entier naturel $n$, on pose $I_n=\displaystyle\int_0^1x^ne^{-x}\,dx$.`,
    [
      q('A.1', 1, ['ana.4', 'ana.3'], L`Calculer $I_0$.`, {
        answer: nb('1-e^(-1)'),
        hints: [L`Une primitive de $e^{-x}$ est $-e^{-x}$.`],
        solution: L`$I_0=\left[-e^{-x}\right]_0^1=1-e^{-1}\approx0{,}632$.`,
      }),
      q('A.2', 1.5, ['ana.4'], L`À l'aide d'une intégration par parties, calculer $I_1$.`, {
        answer: nb('1-2/e'),
        hints: [L`Pose $u=x$, $v'=e^{-x}$ : $u'=1$, $v=-e^{-x}$.`],
        solution: L`$I_1=\left[-xe^{-x}\right]_0^1+\displaystyle\int_0^1e^{-x}\,dx=-e^{-1}+1-e^{-1}=1-\frac2e\approx0{,}264$.`,
      }),
      q('A.3', 2, ['ana.4', 'alg.4'], L`Démontrer que, pour tout $n$, $I_{n+1}=(n+1)I_n-\dfrac1e$.`, {
        solution: L`Par parties avec $u=x^{n+1}$, $v'=e^{-x}$ : $u'=(n+1)x^n$, $v=-e^{-x}$.
$I_{n+1}=\left[-x^{n+1}e^{-x}\right]_0^1+(n+1)\displaystyle\int_0^1x^ne^{-x}\,dx=-\frac1e+(n+1)I_n$.`,
      }),
      q('A.4', 1, ['ana.4', 'alg.4'], L`En déduire $I_2$.`, {
        answer: nb('2-5/e'),
        hints: [L`Applique la relation avec $n=1$.`],
        solution: L`$I_2=2I_1-\frac1e=2-\frac4e-\frac1e=2-\frac5e\approx0{,}161$.`,
      }),
      q('A.5', 1.5, ['ana.4', 'alg.4'], L`Montrer que, pour tout $n$, $0\le I_n\le\dfrac1{n+1}$.`, {
        solution: L`Pour $x\in[0\,;1]$ : $0\le e^{-x}\le1$, donc $0\le x^ne^{-x}\le x^n$. Par positivité de l'intégrale : $0\le I_n\le\displaystyle\int_0^1x^n\,dx=\frac1{n+1}$.`,
      }),
      q('A.6', 0.5, ['alg.4', 'ana.1'], L`En déduire la limite de $(I_n)$.`, {
        answer: nb(0),
        hints: [L`Théorème des gendarmes.`],
        solution: L`$\frac1{n+1}\to0$ : d'après le théorème des gendarmes, $\lim I_n=0$.`,
      }),
      q('B.1', 1, ['ana.5', 'ana.3'], L`Déterminer la solution de l'équation différentielle $y'=-y$ qui vaut 1 en 0.`, {
        answer: expr('e^(-x)', { label: '$y=$' }),
        hints: [L`Les solutions de $y'=ay$ sont $Ce^{ax}$.`],
        solution: L`Les solutions sont $y=Ce^{-x}$ ; $y(0)=C=1$ : $y=e^{-x}$ (la fonction intégrée dans $I_0$).`,
      }),
      q('B.2', 1.5, ['ana.5'], L`Déterminer la solution de $y''+4y=0$ vérifiant $y(0)=1$ et $y'(0)=2$.`, {
        answer: expr('cos(2x)+sin(2x)', { label: '$y=$' }),
        hints: [L`Les solutions de $y''+\omega^2y=0$ sont $A\cos\omega x+B\sin\omega x$ ; ici $\omega=2$.`],
        solution: L`$y=A\cos2x+B\sin2x$ ; $y(0)=A=1$ et $y'(0)=2B=2$, donc $B=1$ : $y=\cos2x+\sin2x$.`,
      }),
    ],
    { 0: 'Partie A : une suite d’intégrales', 6: 'Partie B : équations différentielles' },
  ),
], 120)
