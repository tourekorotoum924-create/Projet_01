import { L, choix, cx, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S041 = sujet(41, 'Bac blanc : suite de points par une similitude directe, système à paramètre, 2 025 et 2 026 et équation y″ + y′ − 2y = 0', 2, [
  partie('Exercice 1', 4, L`Le plan complexe est rapporté à un repère orthonormé direct. On considère la transformation $s$ d'écriture $z'=(1+i)z+1$, et la suite de points $M_n$ d'affixes $z_n$ définie par $z_0=0$ et $z_{n+1}=(1+i)z_n+1$.`, [
    q('1', 0.75, ['geo.2', 'alg.3'], L`Démontrer que $s$ est une similitude directe ; préciser son centre $\Omega$, son rapport et son angle. Donner l'affixe $\omega$ de $\Omega$.`, {
      answer: cx(0, 1),
      hints: [L`Le centre est l'unique point invariant ; $1+i=\sqrt2e^{i\pi/4}$.`],
      solution: L`L'écriture est de la forme $z'=az+b$ avec $a=1+i\ne0$ et $a\ne1$ : similitude directe. $\omega=(1+i)\omega+1\iff-i\omega=1\iff\omega=i$. Avec $1+i=\sqrt2e^{i\pi/4}$ : rapport $\sqrt2$, angle $\frac\pi4$.`,
    }),
    q('2', 0.75, ['alg.4', 'geo.2'], L`Démontrer par récurrence que $z_n-\omega=(1+i)^n(z_0-\omega)$ pour tout $n$, puis que $\Omega M_n=\left(\sqrt2\right)^n$.`, {
      solution: L`Vrai pour $n=0$. On a $z_{n+1}-\omega=(1+i)z_n+1-(1+i)\omega-1=(1+i)(z_n-\omega)$, d'où l'hérédité. Donc $\Omega M_n=\left|1+i\right|^n\times|{-i}|=\left(\sqrt2\right)^n$.`,
    }),
    q('3', 0.75, ['alg.4', 'ana.3'], L`Déterminer le plus petit entier $n$ tel que $\Omega M_n>1\,000$.`, {
      answer: nb(20),
      hints: [L`$\left(\sqrt2\right)^n>1\,000\iff n\ln\sqrt2>\ln1\,000$.`],
      solution: L`$n>\frac{\ln1\,000}{\frac12\ln2}\approx19{,}93$ : $n=20$.`,
    }),
    q('4', 1, ['geo.2', 'alg.3'], L`Calculer $(1+i)^4$. En déduire que, pour tout $n$, les points $\Omega$, $M_n$ et $M_{n+4}$ sont alignés, et donner le réel $k$ tel que $\overrightarrow{\Omega M_{n+4}}=k\,\overrightarrow{\Omega M_n}$.`, {
      answer: nb(-4),
      hints: [L`$(1+i)^2=2i$.`],
      solution: L`$(1+i)^4=(2i)^2=-4$. Donc $z_{n+4}-\omega=-4(z_n-\omega)$ : $\overrightarrow{\Omega M_{n+4}}=-4\overrightarrow{\Omega M_n}$, les trois points sont alignés ($\Omega$ est entre les deux autres).`,
    }),
    q('5', 0.5, ['alg.2'], L`Calculer $z_4$.`, {
      answer: cx(0, 5),
      hints: [L`$z_4-i=-4(z_0-i)$.`],
      solution: L`$z_4=i-4(0-i)=5i$.`,
    }),
    q('6', 0.25, ['alg.2'], L`En déduire $z_8$ sans calcul supplémentaire de puissance.`, {
      answer: cx(0, -15),
      hints: [L`Applique la question 4 avec $n=4$.`],
      solution: L`$z_8-i=-4(z_4-i)=-16i$, donc $z_8=-15i$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Pour tout réel $m$, on considère le système $(S_m)$ : $\begin{cases}(m-1)x+2y=1\\2x+(m-1)y=1\end{cases}$ et sa matrice $A_m=\begin{pmatrix}m-1&2\\2&m-1\end{pmatrix}$.`, [
    q('1', 0.75, ['alg.5'], L`Calculer le déterminant de $A_m$ en fonction de $m$.`, {
      answer: expr('m^2-2m-3', { variable: 'm', domain: [-4, 6], label: '$\\det A_m=$' }),
      hints: [L`$\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc$.`],
      solution: L`$\det A_m=(m-1)^2-4=m^2-2m-3=(m-3)(m+1)$.`,
    }),
    q('2', 0.5, ['alg.5', 'alg.1'], L`Pour quelles valeurs de $m$ le système $(S_m)$ n'a-t-il pas une solution unique ?`, {
      answer: nbs(['', ''], [-1, 3], true),
      hints: [L`Factorise le déterminant.`],
      solution: L`$(S_m)$ a une solution unique si et seulement si $\det A_m\ne0$, soit $m\ne-1$ et $m\ne3$.`,
    }),
    q('3', 0.75, ['alg.5'], L`Résoudre $(S_2)$ à l'aide de la matrice inverse de $A_2$.`, {
      answer: nbs(['$x=$', '$y=$'], ['1/3', '1/3']),
      hints: [L`$A_2=\begin{pmatrix}1&2\\2&1\end{pmatrix}$, $\det A_2=-3$.`],
      solution: L`$A_2^{-1}=-\frac13\begin{pmatrix}1&-2\\-2&1\end{pmatrix}$ et $A_2^{-1}\begin{pmatrix}1\\1\end{pmatrix}=-\frac13\begin{pmatrix}-1\\-1\end{pmatrix}=\begin{pmatrix}\frac13\\\frac13\end{pmatrix}$.`,
    }),
    q('4', 0.5, ['alg.5'], L`Discuter les cas $m=3$ et $m=-1$ : dans chaque cas, le système a-t-il des solutions ? Donner le nombre de solutions pour $m=-1$.`, {
      answer: nb(0),
      hints: [L`Écris les deux équations dans chaque cas et compare-les.`],
      solution: L`$m=3$ : les deux équations s'écrivent $2x+2y=1$ : infinité de solutions $\left(x\,;\frac12-x\right)$. $m=-1$ : $-2x+2y=1$ et $2x-2y=1$ ; en additionnant, $0=2$ : aucune solution.`,
    }),
    q('5', 0.5, ['alg.5'], L`Pour $m\notin\{-1\,;3\}$, démontrer que l'unique solution de $(S_m)$ vérifie $x=y$ et l'exprimer en fonction de $m$.`, {
      answer: expr('1/(m+1)', { variable: 'm', domain: [0, 2], label: '$x=y=$' }),
      hints: [L`Soustrais les deux équations.`],
      solution: L`La différence donne $(m-3)(x-y)=0$, donc $x=y$ car $m\ne3$. Puis $(m+1)x=1$ : $x=y=\frac1{m+1}$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`On étudie les entiers 2 025 et 2 026.`, [
    q('1', 0.5, ['arith.4'], L`Décomposer 2 025 en produit de facteurs premiers et donner son nombre de diviseurs positifs.`, {
      answer: nb(15),
      hints: [L`2 025 se termine par 25 et la somme de ses chiffres vaut 9.`],
      solution: L`$2\,025=3^4\times5^2$ : $(4+1)(2+1)=15$ diviseurs.`,
    }),
    q('2', 1, ['arith.4'], L`On a $2\,026=2\times1\,013$. Démontrer que 1 013 est premier.`, {
      solution: L`$\sqrt{1\,013}<32$. 1 013 n'est divisible par aucun des nombres premiers 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31 (restes non nuls : par exemple $1\,013=7\times144+5=11\times92+1=13\times77+12=29\times34+27=31\times32+21$). Il est donc premier.`,
    }),
    q('3', 0.5, ['arith.2'], L`Démontrer que deux entiers consécutifs sont premiers entre eux. En déduire $\operatorname{PPCM}(2\,025\,;2\,026)$.`, {
      answer: nb(4102650),
      hints: [L`Un diviseur commun de $n$ et $n+1$ divise leur différence.`],
      solution: L`Un diviseur commun de $n$ et $n+1$ divise 1. Donc le PPCM est le produit : $2\,025\times2\,026=4\,102\,650$.`,
    }),
    q('4', 0.5, ['arith.4', 'arith.2'], L`Combien le nombre $2\,025\times2\,026$ a-t-il de diviseurs positifs ?`, {
      answer: nb(60),
      hints: [L`Écris sa décomposition en facteurs premiers.`],
      solution: L`$2\times3^4\times5^2\times1\,013$ : $2\times5\times3\times2=60$ diviseurs.`,
    }),
    q('5', 0.5, ['arith.4'], L`Quel est le plus petit entier $k\ge1$ tel que $2\,026\,k$ soit le carré d'un entier ?`, {
      answer: nb(2026),
      hints: [L`Dans un carré, chaque facteur premier a un exposant pair.`],
      solution: L`Les exposants de 2 et de 1 013 doivent devenir pairs : $k=2\times1\,013=2\,026$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère l'équation différentielle $(E)$ : $y''+y'-2y=0$.`,
    [
      q('A.1', 0.5, ['ana.5', 'alg.1'], L`Résoudre l'équation caractéristique de $(E)$.`, {
        answer: nbs(['', ''], [1, -2], true),
        hints: [L`$r^2+r-2=0$ a une racine évidente.`],
        solution: L`$r^2+r-2=(r-1)(r+2)=0$ : $r=1$ ou $r=-2$.`,
      }),
      q('A.2', 0.5, ['ana.5'], L`En déduire les solutions de $(E)$.`, {
        solution: L`$y(x)=\alpha e^x+\beta e^{-2x}$, $\alpha,\beta\in\mathbb R$.`,
      }),
      q('A.3', 0.75, ['ana.5'], L`Déterminer la solution $f$ telle que $f(0)=0$ et $f'(0)=3$.`, {
        answer: expr('e^x-e^(-2x)', { label: '$f(x)=$' }),
        hints: [L`$f(0)=\alpha+\beta$ et $f'(0)=\alpha-2\beta$.`],
        solution: L`$\alpha+\beta=0$ et $\alpha-2\beta=3$ : $\beta=-1$, $\alpha=1$. $f(x)=e^x-e^{-2x}$.`,
      }),
      q('B.1', 0.5, ['ana.1', 'ana.3'], L`On note $\mathcal C$ la courbe représentative de $f$ dans un repère orthonormé. Déterminer les limites de $f$ en $-\infty$ et en $+\infty$.`, {
        answer: choix([L`$-\infty$ et $+\infty$`, L`$0$ et $+\infty$`, L`$+\infty$ et $+\infty$`], 0),
        hints: [L`En $-\infty$, écris $f(x)=e^{-2x}\left(e^{3x}-1\right)$.`],
        solution: L`En $-\infty$ : $e^{-2x}\to+\infty$ et $e^{3x}-1\to-1$, donc $f\to-\infty$. En $+\infty$ : $e^x\to+\infty$ et $e^{-2x}\to0$, donc $f\to+\infty$.`,
      }),
      q('B.2', 0.5, ['ana.2', 'ana.6'], L`Calculer $f'(x)$ et en déduire le sens de variation de $f$.`, {
        answer: expr('e^x+2e^(-2x)', { label: "$f'(x)=$" }),
        hints: [L`$\left(e^{-2x}\right)'=-2e^{-2x}$.`],
        solution: L`$f'(x)=e^x+2e^{-2x}>0$ : $f$ est strictement croissante sur $\mathbb R$.`,
      }),
      q('B.3', 0.5, ['ana.3'], L`Résoudre $f(x)=0$ et en déduire le signe de $f$.`, {
        answer: nb(0),
        hints: [L`$f(x)=0\iff e^{3x}=1$.`],
        solution: L`$e^x=e^{-2x}\iff e^{3x}=1\iff x=0$. $f$ croissante : $f<0$ sur $]-\infty\,;0[$, $f>0$ sur $]0\,;+\infty[$.`,
      }),
      q('B.4', 0.75, ['ana.6', 'ana.1'], L`On note $\Gamma$ la courbe de $x\mapsto e^x$. Démontrer que $f(x)-e^x$ tend vers 0 en $+\infty$ et étudier la position de $\mathcal C$ par rapport à $\Gamma$.`, {
        solution: L`$f(x)-e^x=-e^{-2x}\to0$ en $+\infty$ : les courbes se rapprochent indéfiniment. Comme $-e^{-2x}<0$, $\mathcal C$ est toujours au-dessous de $\Gamma$.`,
      }),
      q('B.5', 0.25, ['ana.2'], L`Donner une équation de la tangente $T$ en $O$. Donner $y=\ldots$`, {
        answer: expr('3x', { label: '$y=$' }),
        hints: [L`$f(0)=0$ et $f'(0)=3$.`],
        solution: L`$T$ : $y=3x$.`,
      }),
      q('B.6', 0.75, ['ana.6', 'ana.3'], L`Calculer $f''(x)$ et démontrer que $\mathcal C$ a un unique point d'inflexion ; donner son abscisse exacte.`, {
        answer: nb('2ln(2)/3'),
        hints: [L`$f''(x)=e^x-4e^{-2x}$ s'annule quand $e^{3x}=4$.`],
        solution: L`$f''(x)=e^x-4e^{-2x}=e^{-2x}\left(e^{3x}-4\right)$, du signe de $e^{3x}-4$ : négatif pour $x<\frac{\ln4}3$, positif après. Inflexion unique en $x=\frac{\ln4}3=\frac{2\ln2}3\approx0{,}46$.`,
      }),
      q('B.7', 0.5, ['ana.6'], L`Tracer $\Gamma$, $T$ et $\mathcal C$.`, {
        solution: L`$\mathcal C$ monte de $-\infty$, traverse $O$ avec la pente 3, s'infléchit vers $x\approx0{,}46$, puis longe $\Gamma$ par-dessous.`,
      }),
      q('C.1', 1, ['ana.1', 'ana.3'], L`Justifier que $f$ est une bijection de $\mathbb R$ sur $\mathbb R$, puis résoudre $f(x)=\frac74$.`, {
        answer: nb('ln(2)'),
        hints: [L`Avec $X=e^x$ : $X-\frac1{X^2}=\frac74$  ; cherche une racine évidente.`],
        solution: L`$f$ est continue, strictement croissante, de limites $-\infty$ et $+\infty$ : bijection de $\mathbb R$ sur $\mathbb R$, donc l'équation a une unique solution. $f(\ln2)=2-\frac14=\frac74$ : c'est $x=\ln2$.`,
      }),
      q('C.2', 1, ['ana.4'], L`Calculer l'aire du domaine limité par $\mathcal C$, l'axe des abscisses et les droites $x=0$ et $x=\ln2$.`, {
        answer: nb('5/8'),
        hints: [L`Une primitive de $f$ est $e^x+\frac12e^{-2x}$.`],
        solution: L`$f\ge0$ sur $[0\,;\ln2]$ : $\left[e^x+\frac12e^{-2x}\right]_0^{\ln2}=\left(2+\frac18\right)-\left(1+\frac12\right)=\frac58$ u.a.`,
      }),
      q('C.3', 0.75, ['alg.4', 'ana.2'], L`Démontrer par récurrence que, pour tout entier $n\ge1$, la dérivée $n$-ième de $f$ est $f^{(n)}(x)=e^x-(-2)^ne^{-2x}$. Calculer $f^{(5)}(0)$.`, {
        answer: nb(33),
        hints: [L`Dérive $e^x-(-2)^ne^{-2x}$.`],
        solution: L`$f'(x)=e^x+2e^{-2x}$ : vrai pour $n=1$. La dérivée de $e^x-(-2)^ne^{-2x}$ est $e^x+2(-2)^ne^{-2x}=e^x-(-2)^{n+1}e^{-2x}$. $f^{(5)}(0)=1-(-32)=33$.`,
      }),
      q('C.4', 1, ['alg.4', 'ana.4'], L`Pour tout entier naturel $n$, on pose $v_n=\displaystyle\int_n^{n+1}\left(e^x-f(x)\right)dx$. Démontrer que $(v_n)$ est géométrique ; donner sa raison et calculer la limite de la somme $v_0+\dots+v_n$.`, {
        answer: nbs(['raison', 'limite de la somme'], ['e^(-2)', '1/2']),
        hints: [L`Calcule $e^x-f(x)$, puis une primitive.`],
        solution: L`$v_n=\left[-\frac12e^{-2x}\right]_n^{n+1}=\frac12e^{-2n}\left(1-e^{-2}\right)$ : géométrique de raison $e^{-2}$. $v_0+\dots+v_n=\frac12\left(1-e^{-2(n+1)}\right)\to\frac12$ (somme géométrique de raison comprise entre 0 et 1).`,
      }),
      q('C.5', 0.75, ['ana.6', 'ana.4'], L`Démontrer que $e^x-1\le f(x)\le e^x$ pour tout $x\ge0$. En déduire un encadrement de $\displaystyle\int_0^1f(x)\,dx$, puis calculer cette intégrale.`, {
        answer: nb('e-1.5+e^(-2)/2'),
        hints: [L`Pour $x\ge0$, $0<e^{-2x}\le1$.`],
        solution: L`$f(x)=e^x-e^{-2x}$ avec $0<e^{-2x}\le1$. Par croissance de l'intégrale : $e-2\le\int_0^1f\le e-1$. Et $\int_0^1f=\left[e^x+\frac12e^{-2x}\right]_0^1=e-\frac32+\frac{e^{-2}}2\approx1{,}29$.`,
      }),
    ],
    { 0: 'Partie A : résolution de (E)', 3: 'Partie B : étude de f', 10: 'Partie C : bijection et aires' },
  ),
])
