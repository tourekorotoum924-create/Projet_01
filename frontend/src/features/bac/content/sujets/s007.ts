import { L, choix, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S007 = sujet(7, 'Petit théorème de Fermat, cercles et fonction rationnelle', 2, [
  partie('Exercice 1', 5, L`Les questions 3 et 4 sont indépendantes des autres.`, [
    q('1', 0.5, ['arith.5', 'arith.4'], L`11 est premier. D'après le petit théorème de Fermat, quel est le reste de la division de $2^{10}$ par 11 ?`, {
      answer: nb(1),
      hints: [L`Fermat : si $p$ est premier et ne divise pas $a$, $a^{p-1}\equiv1\ [p]$.`],
      solution: L`11 est premier et ne divise pas 2, donc $2^{10}\equiv1\ [11]$ (en effet $1\,024=93\times11+1$). Le reste est 1.`,
    }),
    q('2', 1, ['arith.5'], L`En déduire le reste de la division de $2^{2026}$ par 11.`, {
      answer: nb(9),
      hints: [L`Écris $2\,026=10\times202+6$.`],
      solution: L`$2^{2026}=(2^{10})^{202}\times2^6\equiv1\times64\ [11]$, et $64=5\times11+9$. Le reste est 9.`,
    }),
    q('3', 1, ['arith.4'], L`Décomposer 1 001 en produit de facteurs premiers (donner les trois facteurs).`, {
      answer: nbs(['', '', ''], [7, 11, 13], true),
      hints: [L`Teste la divisibilité par 7.`],
      solution: L`$1\,001=7\times143=7\times11\times13$.`,
    }),
    q('4', 0.5, ['arith.4'], L`Combien 1 001 a-t-il de diviseurs positifs ?`, {
      answer: nb(8),
      hints: [L`Pour $p_1^{a_1}p_2^{a_2}p_3^{a_3}$ : $(a_1+1)(a_2+1)(a_3+1)$ diviseurs.`],
      solution: L`$1\,001=7^1\times11^1\times13^1$ a $2\times2\times2=8$ diviseurs positifs.`,
    }),
    q('5', 1, ['arith.5', 'arith.3'], L`Résoudre dans $\mathbb Z$ la congruence $3x\equiv5\ [11]$. Donner le plus petit entier naturel solution.`, {
      answer: nb(9),
      hints: [L`Cherche un inverse de 3 modulo 11 : un entier $u$ tel que $3u\equiv1\ [11]$.`],
      solution: L`$3\times4=12\equiv1\ [11]$ : 4 est un inverse de 3. En multipliant par 4 : $x\equiv20\equiv9\ [11]$. Les solutions sont $x=9+11k$, $k\in\mathbb Z$.`,
    }),
    q('6', 1, ['arith.5', 'arith.4'], L`Démontrer que, pour tout entier $n$, $n^{11}-n$ est divisible par 11.`, {
      solution: L`Si 11 divise $n$, il divise $n^{11}-n=n(n^{10}-1)$. Sinon, d'après le petit théorème de Fermat, $n^{10}\equiv1\ [11]$, donc $n^{11}\equiv n\ [11]$. Dans les deux cas, $n^{11}-n\equiv0\ [11]$.`,
    }),
  ]),

  partie('Exercice 2', 5, L`Dans un repère orthonormé, on considère le cercle $\mathcal C$ d'équation $x^2+y^2-4x+2y-4=0$ et la droite $D$ d'équation $3x+4y+8=0$.`, [
    q('1', 1, ['geo.5'], L`Déterminer le centre $\Omega$ et le rayon $R$ de $\mathcal C$.`, {
      answer: nbs(['$x_\\Omega=$', '$y_\\Omega=$', '$R=$'], [2, -1, 3]),
      hints: [L`Fais apparaître $(x-2)^2$ et $(y+1)^2$ (forme canonique).`],
      solution: L`$x^2-4x+y^2+2y-4=(x-2)^2-4+(y+1)^2-1-4=0$, soit $(x-2)^2+(y+1)^2=9$ : $\Omega(2\,;-1)$ et $R=3$.`,
    }),
    q('2', 1, ['geo.5'], L`Calculer la distance de $\Omega$ à la droite $D$.`, {
      answer: nb(2),
      hints: [L`$d=\dfrac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}$.`],
      solution: L`$d(\Omega,D)=\dfrac{|6-4+8|}{\sqrt{9+16}}=\dfrac{10}5=2$.`,
    }),
    q('3', 0.5, ['geo.5'], L`Quelle est la position relative de $D$ et $\mathcal C$ ?`, {
      answer: choix([L`$D$ coupe $\mathcal C$ en deux points`, L`$D$ est tangente à $\mathcal C$`, L`$D$ ne coupe pas $\mathcal C$`], 0),
      hints: [L`Compare la distance trouvée au rayon.`],
      solution: L`$d(\Omega,D)=2<R=3$ : la droite coupe le cercle en deux points.`,
    }),
    q('4', 1, ['geo.5', 'geo.1'], L`Calculer la longueur de la corde déterminée par $D$ sur $\mathcal C$.`, {
      answer: nb('2sqrt(5)'),
      hints: [L`Le projeté $H$ de $\Omega$ sur $D$ est le milieu de la corde ; utilise le théorème de Pythagore dans le triangle $\Omega HA$.`],
      solution: L`Si $H$ est le projeté de $\Omega$ et $A$ une extrémité de la corde : $HA^2=R^2-\Omega H^2=9-4=5$. La corde mesure $2\sqrt5\approx4{,}47$.`,
    }),
    q('5', 1.5, ['geo.5', 'geo.1'], L`Vérifier que $A(2\,;2)$ est sur $\mathcal C$, puis déterminer une équation de la tangente à $\mathcal C$ en $A$. Donner $y=\ldots$`, {
      answer: expr('2', { label: '$y=$' }),
      hints: [L`La tangente en $A$ est perpendiculaire à $\overrightarrow{\Omega A}$.`],
      solution: L`$(2-2)^2+(2+1)^2=9$ : $A\in\mathcal C$. $\overrightarrow{\Omega A}(0\,;3)$ est normal à la tangente, qui a donc une équation $3y+c=0$ ; elle passe par $A$ : $y=2$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`Partie A : on considère le polynôme $P(x)=x^3-3x-2$. Partie B : on considère la fonction $f$ définie sur $]-1\,;+\infty[$ par $f(x)=x+\dfrac{4}{x+1}$, et $\mathcal C$ sa courbe.`,
    [
      q('A.1', 0.5, ['alg.1'], L`Calculer $P(-1)$.`, {
        answer: nb(0),
        hints: [L`Remplace $x$ par $-1$.`],
        solution: L`$P(-1)=-1+3-2=0$ : $-1$ est racine de $P$.`,
      }),
      q('A.2', 1, ['alg.1'], L`Déterminer les réels $a$ et $b$ tels que $P(x)=(x+1)(x^2+ax+b)$, puis factoriser complètement $P$.`, {
        answer: nbs(['$a=$', '$b=$'], [-1, -2]),
        hints: [L`Développe $(x+1)(x^2+ax+b)$ et identifie les coefficients avec $x^3-3x-2$.`],
        solution: L`$(x+1)(x^2+ax+b)=x^3+(a+1)x^2+(a+b)x+b$. On identifie : $a+1=0$, $b=-2$ (et $a+b=-3$ ✓). $P(x)=(x+1)(x^2-x-2)=(x+1)^2(x-2)$.`,
      }),
      q('A.3', 0.5, ['alg.1'], L`En déduire l'ensemble des solutions de $P(x)\ge0$.`, {
        answer: choix([L`$\{-1\}\cup[2\,;+\infty[$`, L`$[-1\,;2]$`, L`$[2\,;+\infty[$`], 0),
        hints: [L`$(x+1)^2\ge0$ : le signe de $P$ est celui de $x-2$, sauf là où $(x+1)^2$ s'annule.`],
        solution: L`$(x+1)^2\ge0$, nul seulement en $-1$. Donc $P(x)\ge0\iff x=-1$ ou $x\ge2$ : $S=\{-1\}\cup[2\,;+\infty[$.`,
      }),
      q('B.1', 1, ['ana.1'], L`Déterminer les limites de $f$ en $-1$ et en $+\infty$.`, {
        answer: choix([L`$+\infty$ en $-1$ et $+\infty$ en $+\infty$`, L`$-\infty$ en $-1$ et $+\infty$ en $+\infty$`, L`$+\infty$ en $-1$ et $4$ en $+\infty$`], 0),
        hints: [L`Quand $x\to-1^+$, $x+1\to0^+$.`],
        solution: L`En $-1^+$ : $\frac4{x+1}\to+\infty$, donc $f\to+\infty$ : la droite $x=-1$ est asymptote verticale. En $+\infty$ : $x\to+\infty$ et $\frac4{x+1}\to0$, donc $f\to+\infty$.`,
      }),
      q('B.2', 1, ['ana.2'], L`Calculer $f'(x)$.`, {
        answer: expr('1-4/(x+1)^2', { domain: [0, 3], label: "$f'(x)=$" }),
        hints: [L`$\left(\frac1u\right)'=-\frac{u'}{u^2}$.`],
        solution: L`$f'(x)=1-\dfrac{4}{(x+1)^2}=\dfrac{(x+1)^2-4}{(x+1)^2}=\dfrac{(x+3)(x-1)}{(x+1)^2}$.`,
      }),
      q('B.3', 1, ['ana.6'], L`Étudier les variations de $f$ et donner son minimum.`, {
        answer: nb(3),
        hints: [L`Sur $]-1\,;+\infty[$, $x+3>0$ : $f'(x)$ a le signe de $x-1$.`],
        solution: L`$f$ est décroissante sur $]-1\,;1]$, croissante sur $[1\,;+\infty[$ ; son minimum est $f(1)=1+2=3$.`,
      }),
      q('B.4', 1, ['ana.6', 'ana.1'], L`Montrer que la droite $\Delta$ d'équation $y=x$ est asymptote à $\mathcal C$ en $+\infty$, et préciser la position de $\mathcal C$ par rapport à $\Delta$.`, {
        solution: L`$f(x)-x=\dfrac4{x+1}\to0$ en $+\infty$ : $\Delta$ est asymptote. Comme $\dfrac4{x+1}>0$ sur $]-1\,;+\infty[$, $\mathcal C$ est au-dessus de $\Delta$.`,
      }),
      q('B.6', 1.5, ['ana.4', 'ana.3'], L`Calculer l'aire, en unités d'aire, du domaine compris entre $\mathcal C$, $\Delta$ et les droites $x=0$ et $x=e-1$.`, {
        answer: nb(4),
        hints: [L`Quelle est la position de $\mathcal C$ par rapport à $\Delta$ ? Écris l'aire comme l'intégrale de $f(x)-x$.`, L`Une primitive de $\frac4{x+1}$ est $4\ln(x+1)$.`],
        solution: L`$\mathcal A=\displaystyle\int_0^{e-1}\left(f(x)-x\right)dx=\left[4\ln(x+1)\right]_0^{e-1}=4\ln e-4\ln1=4$ unités d'aire.`,
      }),
      q('B.7', 1.5, ['ana.6', 'alg.1'], L`Résoudre l'équation $f(x)=5$ sur $]-1\,;+\infty[$.`, {
        answer: nbs(['', ''], ['2-sqrt(5)', '2+sqrt(5)'], true),
        hints: [L`Multiplie par $x+1>0$ : tu obtiens une équation du second degré.`],
        solution: L`$f(x)=5\iff x(x+1)+4=5(x+1)\iff x^2-4x-1=0$. $\Delta=20$ : $x=2\pm\sqrt5$. Les deux sont dans $]-1\,;+\infty[$ ($2-\sqrt5\approx-0{,}24$) : $S=\{2-\sqrt5\,;2+\sqrt5\}$.`,
      }),
      q('B.8', 1, ['ana.6', 'alg.1'], L`En déduire l'ensemble des solutions de $f(x)\le5$.`, {
        answer: choix([L`$[2-\sqrt5\,;2+\sqrt5]$`, L`$]-1\,;2+\sqrt5]$`, L`$[2+\sqrt5\,;+\infty[$`], 0),
        hints: [L`Sur $]-1\,;+\infty[$, $f(x)\le5$ équivaut à $x^2-4x-1\le0$ : un trinôme est du signe opposé à $a$ entre ses racines.`],
        solution: L`$f(x)\le5\iff x^2-4x-1\le0\iff2-\sqrt5\le x\le2+\sqrt5$ : $S=[2-\sqrt5\,;2+\sqrt5]$.`,
      }),
    ],
    { 0: 'Partie A : un polynôme', 3: 'Partie B : une fonction rationnelle' },
  ),
], 120)
