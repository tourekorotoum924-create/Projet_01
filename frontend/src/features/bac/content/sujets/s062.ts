import { L, choix, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S062 = sujet(62, 'Bac blanc : restes de divisions et identité de Sophie Germain, cercle tangent à deux droites, densité 3x² et équation y′ + y = 2 cos x', 2, [
  partie('Exercice 1', 4, L`Questions sur les polynômes.`, [
    q('1', 0.5, ['alg.1'], L`Soit $n\ge1$. On écrit $x^n=Q(x)(x-1)(x-2)+\alpha x+\beta$. Démontrer, en remplaçant $x$ par 1 puis par 2, que $\alpha=2^n-1$ et $\beta=2-2^n$.`, {
      solution: L`$1=\alpha+\beta$ et $2^n=2\alpha+\beta$ ; par différence, $\alpha=2^n-1$, puis $\beta=1-\alpha=2-2^n$.`,
    }),
    q('2', 0.75, ['alg.1'], L`Donner le reste de la division de $x^5$ par $(x-1)(x-2)$.`, {
      answer: expr('31x-30', { label: '$R(x)=$' }),
      hints: [L`Applique la question 1 avec $n=5$.`],
      solution: L`$\alpha=31$, $\beta=-30$ : $R(x)=31x-30$.`,
    }),
    q('3', 0.75, ['alg.1'], L`Factoriser $P(x)=x^3-6x^2+11x-6$ et résoudre $P(x)\ge0$.`, {
      answer: choix([L`$[1\,;2]\cup[3\,;+\infty[$`, L`$]-\infty\,;1]\cup[2\,;3]$`, L`$[1\,;3]$`], 0),
      hints: [L`1 est racine évidente.`],
      solution: L`$P(x)=(x-1)(x^2-5x+6)=(x-1)(x-2)(x-3)$. Tableau de signes : $P\ge0$ sur $[1\,;2]\cup[3\,;+\infty[$.`,
    }),
    q('4', 0.75, ['alg.1'], L`Démontrer que $x^4+4=(x^2-2x+2)(x^2+2x+2)$.`, {
      solution: L`$(x^2+2)^2-(2x)^2=x^4+4x^2+4-4x^2=x^4+4$, et on factorise la différence de deux carrés.`,
    }),
    q('5', 0.75, ['alg.1', 'arith.4'], L`En déduire que $n^4+4$ n'est jamais premier pour un entier $n\ge2$. Donner le plus petit facteur premier de $5^4+4$.`, {
      answer: nb(17),
      hints: [L`$n^2-2n+2=(n-1)^2+1$.`],
      solution: L`Pour $n\ge2$, $n^2-2n+2=(n-1)^2+1\ge2$ et $n^2+2n+2>n^2-2n+2$ : deux facteurs strictement compris entre 1 et $n^4+4$. Pour $n=5$ : $629=17\times37$.`,
    }),
    q('6', 0.5, ['arith.5', 'arith.4'], L`À l'aide du petit théorème de Fermat, démontrer que 5 divise $n^4+4$ lorsque 5 ne divise pas $n$.`, {
      solution: L`5 est premier et ne divise pas $n$ : $n^4\equiv1\ [5]$, donc $n^4+4\equiv5\equiv0\ [5]$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Dans un repère orthonormé, on considère les droites $\mathcal D_1$ : $y=0$ et $\mathcal D_2$ : $4x-3y=0$.`, [
    q('1', 0.5, ['geo.5'], L`Démontrer que les points équidistants de $\mathcal D_1$ et $\mathcal D_2$ sont ceux des deux droites $y=\frac x2$ et $y=-2x$.`, {
      solution: L`$|y|=\frac{|4x-3y|}5\iff5y=4x-3y$ ou $5y=-(4x-3y)$, soit $y=\frac x2$ ou $y=-2x$ (les bissectrices).`,
    }),
    q('2', 0.75, ['geo.5'], L`Déterminer le centre $\Omega$ du cercle $\Gamma$ de rayon 1, tangent à $\mathcal D_1$ et à $\mathcal D_2$, dont le centre a des coordonnées positives et est sur $y=\frac x2$.`, {
      answer: nbs(['$x_\\Omega=$', '$y_\\Omega=$'], [2, 1]),
      hints: [L`La distance de $\Omega$ à $\mathcal D_1$ vaut $y_\Omega$.`],
      solution: L`$y_\Omega=1$ et $x_\Omega=2$ ; vérification : $\frac{|8-3|}5=1$.`,
    }),
    q('3', 0.5, ['geo.5', 'geo.1'], L`Déterminer le point de contact de $\Gamma$ avec $\mathcal D_2$.`, {
      answer: nbs(['$x=$', '$y=$'], ['6/5', '8/5']),
      hints: [L`C'est le projeté orthogonal de $\Omega$ sur $\mathcal D_2$, de vecteur normal $(4\,;-3)$.`],
      solution: L`$\Omega-t(4\,;-3)$ avec $4(2-4t)-3(1+3t)=0$ : $t=\frac15$, point $\left(\frac65\,;\frac85\right)$.`,
    }),
    q('4', 0.75, ['geo.5'], L`Écrire une équation de $\Gamma$ et déterminer le nombre de points communs à $\Gamma$ et à la droite $x+y=5$.`, {
      answer: nb(0),
      hints: [L`Compare la distance de $\Omega$ à la droite au rayon.`],
      solution: L`$x^2+y^2-4x-2y+4=0$. $d=\frac{|2+1-5|}{\sqrt2}=\sqrt2>1$ : aucun point commun.`,
    }),
    q('5', 0.5, ['geo.5', 'geo.2'], L`Démontrer que le cercle de centre $(-2\,;-1)$ et de rayon 1 est aussi tangent aux deux droites.`, {
      solution: L`C'est l'image de $\Gamma$ par la symétrie de centre $O$, qui conserve $\mathcal D_1$ et $\mathcal D_2$ (droites passant par $O$) et les distances.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Une variable aléatoire $X$ suit la loi de densité $f(x)=3x^2$ sur $[0\,;1]$ (et nulle ailleurs).`, [
    q('1', 0.5, ['alg.9'], L`Vérifier que $f$ est bien une densité de probabilité.`, {
      solution: L`$f\ge0$ et $\int_0^13x^2dx=1$.`,
    }),
    q('2', 0.5, ['alg.9'], L`Calculer $P\left(X\le\frac12\right)$.`, {
      answer: nb('1/8'),
      hints: [L`Une primitive de $3x^2$ est $x^3$.`],
      solution: L`$\left(\frac12\right)^3=\frac18$.`,
    }),
    q('3', 0.75, ['alg.9', 'ana.4'], L`Calculer $E(X)$.`, {
      answer: nb('0.75'),
      hints: [L`$\int_0^13x^3dx$.`],
      solution: L`$\left[\frac34x^4\right]_0^1=\frac34$.`,
    }),
    q('4', 0.75, ['alg.9', 'ana.3'], L`Déterminer la médiane $m$ de $X$ et en donner une valeur approchée à $10^{-3}$ près.`, {
      answer: nb('0.5^(1/3)'),
      hints: [L`$m^3=\frac12$.`],
      solution: L`$m^3=\frac12$, $m=e^{-\frac13\ln2}\approx0{,}794$.`,
    }),
    q('5', 0.5, ['alg.9', 'alg.7'], L`On prend deux variables $X$ et $Y$ indépendantes de même loi. Calculer la probabilité que les deux soient inférieures à $\frac12$.`, {
      answer: nb('1/64'),
      hints: [L`Indépendance.`],
      solution: L`$\frac18\times\frac18=\frac1{64}$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère l'équation différentielle $(E)$ : $y'+y=2\cos x$.`,
    [
      q('A.1', 0.75, ['ana.5', 'ana.2'], L`Déterminer les réels $a$ et $b$ tels que $x\mapsto a\cos x+b\sin x$ soit solution de $(E)$.`, {
        answer: nbs(['$a=$', '$b=$'], [1, 1]),
        hints: [L`Identifie les coefficients de $\cos x$ et de $\sin x$.`],
        solution: L`$(-a\sin x+b\cos x)+a\cos x+b\sin x=(a+b)\cos x+(b-a)\sin x=2\cos x$ : $a=b=1$.`,
      }),
      q('A.2', 0.75, ['ana.5'], L`En déduire les solutions de $(E)$.`, {
        solution: L`$y$ est solution si et seulement si $y-(\cos x+\sin x)$ vérifie $z'+z=0$, soit $z=Ce^{-x}$ : $y(x)=Ce^{-x}+\cos x+\sin x$.`,
      }),
      q('A.3', 0.5, ['ana.5'], L`Déterminer la solution $f$ telle que $f(0)=2$.`, {
        answer: expr('e^(-x)+cos(x)+sin(x)', { label: '$f(x)=$' }),
        hints: [L`$f(0)=C+1$.`],
        solution: L`$C=1$ : $f(x)=e^{-x}+\cos x+\sin x$.`,
      }),
      q('B.1', 0.5, ['ana.6'], L`On pose $p(x)=\cos x+\sin x$. Démontrer que $p(x)=\sqrt2\cos\left(x-\frac\pi4\right)$ et donner le maximum de $p$.`, {
        answer: nb('sqrt(2)'),
        hints: [L`Développe $\cos\left(x-\frac\pi4\right)$.`],
        solution: L`$\sqrt2\left(\cos x\cos\frac\pi4+\sin x\sin\frac\pi4\right)=\cos x+\sin x$. Maximum $\sqrt2$ (en $x=\frac\pi4$).`,
      }),
      q('B.2', 1, ['ana.1', 'ana.6'], L`On note $\mathcal C$ et $\Gamma$ les courbes de $f$ et de $p$ sur $[0\,;+\infty[$. Démontrer que $\mathcal C$ est au-dessus de $\Gamma$ et que l'écart vertical tend vers 0 en $+\infty$.`, {
        solution: L`$f(x)-p(x)=e^{-x}>0$ et $e^{-x}\to0$ : $\mathcal C$ se rapproche de $\Gamma$ (courbe « asymptote »).`,
      }),
      q('B.3', 0.5, ['ana.2'], L`Calculer $f'(x)$ et déterminer la tangente à $\mathcal C$ au point d'abscisse 0.`, {
        answer: expr('2', { label: '$y=$' }),
        hints: [L`Calcule $f(0)$ et $f'(0)$.`],
        solution: L`$f'(x)=-e^{-x}-\sin x+\cos x$, $f'(0)=0$ : tangente horizontale $y=2$.`,
      }),
      q('B.4', 1, ['ana.2', 'ana.6'], L`On pose $g(x)=e^x(\cos x-\sin x)$. Démontrer que $g'(x)=-2e^x\sin x$ et que $f'(x)=e^{-x}\left(g(x)-1\right)$. En déduire que $f$ est décroissante sur $[0\,;\pi]$.`, {
        hints: [L`Étudie le sens de variation de $g$ sur $[0\,;\pi]$ et compare $g$ à $g(0)$.`],
        solution: L`$g'(x)=e^x(\cos x-\sin x)+e^x(-\sin x-\cos x)=-2e^x\sin x$. Et $e^{-x}(g(x)-1)=\cos x-\sin x-e^{-x}=f'(x)$. Sur $[0\,;\pi]$, $\sin x\ge0$ : $g$ décroît, donc $g(x)\le g(0)=1$ et $f'(x)\le0$ : $f$ est décroissante sur $[0\,;\pi]$.`,
      }),
      q('B.5', 0.75, ['ana.3', 'ana.6'], L`Déterminer le plus petit réel $x_0$ tel que $0<f(x)-p(x)\le0{,}01$ pour tout $x\ge x_0$. Justifier.`, {
        answer: nb('ln(100)'),
        hints: [L`$f(x)-p(x)=e^{-x}$, fonction décroissante.`],
        solution: L`$e^{-x}$ est strictement décroissante : $e^{-x}\le0{,}01\iff x\ge\ln100\approx4{,}61$, et l'égalité a lieu en $\ln100$.`,
      }),
      q('B.6', 0.5, ['ana.6'], L`Tracer $\Gamma$ et $\mathcal C$ sur $[0\,;2\pi]$.`, {
        solution: L`$\Gamma$ est une sinusoïde d'amplitude $\sqrt2$ ; $\mathcal C$ part de $(0\,;2)$ avec une tangente horizontale, au-dessus de $\Gamma$, et s'en rapproche rapidement.`,
      }),
      q('C.1', 0.75, ['ana.4'], L`Calculer $\displaystyle\int_0^\pi f(x)\,dx$.`, {
        answer: nb('3-e^(-pi)'),
        hints: [L`Primitive : $-e^{-x}+\sin x-\cos x$.`],
        solution: L`$\left[-e^{-x}+\sin x-\cos x\right]_0^\pi=\left(-e^{-\pi}+1\right)-(-1-1)=3-e^{-\pi}$.`,
      }),
      q('C.2', 1, ['alg.4', 'ana.4'], L`On pose $u_n=\displaystyle\int_{2n\pi}^{2(n+1)\pi}f(x)\,dx$. Démontrer que $(u_n)$ est géométrique ; donner sa raison.`, {
        answer: nb('e^(-2*pi)'),
        hints: [L`L'intégrale de $p$ sur une période est nulle.`],
        solution: L`$\int_{2n\pi}^{2(n+1)\pi}p=0$, donc $u_n=\left[-e^{-x}\right]_{2n\pi}^{2(n+1)\pi}=e^{-2n\pi}\left(1-e^{-2\pi}\right)$ : raison $e^{-2\pi}$.`,
      }),
      q('C.3', 0.5, ['alg.4'], L`Calculer la limite de $u_0+u_1+\cdots+u_n$.`, {
        answer: nb(1),
        hints: [L`Somme géométrique de raison comprise entre 0 et 1.`],
        solution: L`$\left(1-e^{-2\pi}\right)\frac{1-e^{-2(n+1)\pi}}{1-e^{-2\pi}}=1-e^{-2(n+1)\pi}\to1$.`,
      }),
      q('C.4', 0.75, ['alg.4'], L`On pose $S_n=u_0+u_1+\cdots+u_n$. Démontrer, à l'aide de C.3, que $(S_n)$ est croissante, puis qu'elle est majorée par 1.`, {
        hints: [L`Signe de $u_n$ ; utilise C.3.`],
        solution: L`$u_n=e^{-2n\pi}(1-e^{-2\pi})>0$ : $(S_n)$ croît, et sa limite est 1 (C.3), donc $S_n\le1$.`,
      }),
      q('C.5', 0.75, ['ana.1', 'ana.2'], L`Démontrer que l'équation $f(x)=0$ a une unique solution $\gamma$ dans $\left[\frac\pi2\,;\pi\right]$, et en donner une valeur approchée arrondie à $10^{-2}$.`, {
        answer: nb('2.42'),
        hints: [L`Utilise B.4, puis les valeurs de $f$ en $\frac\pi2$ et en $\pi$.`],
        solution: L`$f$ est strictement décroissante sur $\left[\frac\pi2\,;\pi\right]$ (B.4 : $g$ y décroît strictement, donc $g<1$), $f\left(\frac\pi2\right)=e^{-\pi/2}+1>0$, $f(\pi)=e^{-\pi}-1<0$ : une unique solution. $f(2{,}415)>0>f(2{,}42)$ : $\gamma\approx2{,}42$.`,
      }),
    ],
    { 0: 'Partie A : l’équation différentielle', 3: 'Partie B : étude de f', 9: 'Partie C : intégrales et équation' },
  ),
])
