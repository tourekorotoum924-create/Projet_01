import { L, choix, cx, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S025 = sujet(25, 'Bac blanc : carrés parfaits, similitude indirecte, petit théorème de Fermat et équation y′ + y = 2e⁻ˣ', 2, [
  partie('Exercice 1', 4, L`On considère la suite $(u_n)$ définie par $u_0=1$ et, pour tout entier naturel $n$, $u_{n+1}=u_n+2n+3$.`, [
    q('1', 0.5, ['alg.4'], L`Calculer $u_1$ et $u_2$.`, {
      answer: nbs(['$u_1=$', '$u_2=$'], [4, 9]),
      hints: [L`$u_1=u_0+2\times0+3$.`],
      solution: L`$u_1=1+3=4$ et $u_2=4+2+3=9$.`,
    }),
    q('2', 1.25, ['alg.4'], L`Conjecturer une expression de $u_n$ en fonction de $n$, puis la démontrer par récurrence.`, {
      answer: expr('(n+1)^2', { variable: 'n', domain: [0, 8], label: '$u_n=$' }),
      hints: [L`$1$, $4$, $9$ : reconnais des carrés.`, L`Pour l'hérédité, remplace $u_n$ par la formule conjecturée dans $u_{n+1}=u_n+2n+3$, puis factorise.`],
      solution: L`Conjecture : $u_n=(n+1)^2$. Initialisation : $u_0=1=1^2$. Hérédité : si $u_n=(n+1)^2$, alors $u_{n+1}=n^2+2n+1+2n+3=n^2+4n+4=(n+2)^2$.`,
    }),
    q('3', 0.5, ['alg.4'], L`Déterminer l'entier $n$ tel que $u_n=2\,025$.`, {
      answer: nb(44),
      hints: [L`$2\,025$ est un carré parfait.`],
      solution: L`$(n+1)^2=2\,025=45^2$ et $n+1>0$ : $n=44$.`,
    }),
    q('4', 0.75, ['alg.1', 'alg.4'], L`Déterminer les entiers $n$ tels que $u_n-5(n+1)+6=0$.`, {
      answer: nbs(['', ''], [1, 2], true),
      hints: [L`Pose $X=n+1$ : $X^2-5X+6=0$.`],
      solution: L`$X^2-5X+6=0$ a pour solutions $X=2$ et $X=3$, donc $n=1$ ou $n=2$.`,
    }),
    q('5', 1, ['alg.4'], L`Pour tout entier $n\ge1$, exprimer $\displaystyle\sum_{k=0}^{n-1}(2k+3)$ en fonction de $n$ (on remarquera que $2k+3=u_{k+1}-u_k$). Vérifier le résultat pour $n=1$.`, {
      answer: expr('n^2+2n', { variable: 'n', domain: [1, 10], label: 'somme :' }),
      hints: [L`Les termes de la somme $\sum(u_{k+1}-u_k)$ se simplifient deux à deux.`],
      solution: L`$\displaystyle\sum_{k=0}^{n-1}(u_{k+1}-u_k)=u_n-u_0=(n+1)^2-1=n^2+2n$. Pour $n=1$ : la somme vaut $3=1+2$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Le plan complexe est rapporté à un repère orthonormé direct. On considère la transformation $s$ d'écriture complexe $z'=2i\bar z+1$.`, [
    q('1', 0.5, ['geo.7'], L`Justifier que $s$ est une similitude indirecte et donner son rapport.`, {
      answer: nb(2),
      hints: [L`Forme $z'=a\bar z+b$ : le rapport est $|a|$.`],
      solution: L`$a=2i\ne0$ : similitude indirecte de rapport $|2i|=2$.`,
    }),
    q('2', 1, ['geo.7', 'alg.2'], L`Déterminer l'affixe du centre $\Omega$ de $s$.`, {
      answer: cx('-1/3', '-2/3'),
      hints: [L`Pose $z=x+iy$ et identifie les parties réelle et imaginaire de $z=2i\bar z+1$.`],
      solution: L`$x+iy=2i(x-iy)+1=(2y+1)+2ix$ : $x=2y+1$ et $y=2x$, d'où $x=4x+1$, $x=-\frac13$, $y=-\frac23$. $\omega=-\frac13-\frac23i$.`,
    }),
    q('3', 1, ['geo.7', 'geo.2'], L`Déterminer l'écriture complexe de $s\circ s$ ; c'est une homothétie de centre $\Omega$. Donner son rapport.`, {
      answer: nb(4),
      hints: [L`$\overline{2i\bar z+1}=-2iz+1$.`],
      solution: L`$z''=2i(-2iz+1)+1=4z+1+2i$ : homothétie de rapport 4 (et de centre $\Omega$, car $4\omega+1+2i=\omega$).`,
    }),
    q('4', 0.5, ['geo.7'], L`Déterminer l'affixe de l'image par $s$ du point $A$ d'affixe $1+i$.`, {
      answer: cx(3, 2),
      hints: [L`$\overline{1+i}=1-i$.`],
      solution: L`$2i(1-i)+1=2i+2+1=3+2i$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`On rappelle le petit théorème de Fermat : si $p$ est premier et ne divise pas $a$, alors $a^{p-1}\equiv1\ [p]$.`, [
    q('1', 0.75, ['arith.4', 'arith.5'], L`Déterminer le reste de la division de $2^{100}$ par 13.`, {
      answer: nb(3),
      hints: [L`13 est premier : $2^{12}\equiv1\ [13]$. Écris $100=12q+r$.`],
      solution: L`$100=12\times8+4$, donc $2^{100}\equiv2^4=16\equiv3\ [13]$.`,
    }),
    q('2', 0.25, ['arith.4', 'arith.5'], L`Déterminer le reste de la division de $5^{13}$ par 13.`, {
      answer: nb(5),
      hints: [L`Multiplie $5^{12}\equiv1\ [13]$ par 5.`],
      solution: L`$5^{13}=5^{12}\times5\equiv5\ [13]$.`,
    }),
    q('3', 0.75, ['arith.5'], L`Déterminer le plus petit entier $k>0$ tel que $2^k\equiv1\ [13]$.`, {
      answer: nb(12),
      hints: [L`Calcule les puissances successives de 2 modulo 13.`],
      solution: L`Modulo 13, les puissances $2^1,\dots,2^{12}$ valent $2, 4, 8, 3, 6, 12, 11, 9, 5, 10, 7, 1$ : la première égale à 1 est $2^{12}$, donc $k=12$.`,
    }),
    q('4', 0.75, ['arith.4', 'arith.5'], L`Déterminer le reste de la division de $2^{2026}+3$ par 13.`, {
      answer: nb(0),
      hints: [L`$2\,026=12\times168+10$ ; calcule $2^{10}$ modulo 13.`],
      solution: L`$2^{2026}\equiv2^{10}=1\,024=78\times13+10\equiv10\ [13]$, donc $2^{2026}+3\equiv13\equiv0$ : 13 divise $2^{2026}+3$.`,
    }),
    q('5', 0.5, ['arith.4', 'arith.5'], L`Démontrer que, pour tout entier naturel $n$, 13 divise $n^{13}-n$.`, {
      solution: L`Si 13 divise $n$, il divise $n^{13}-n=n(n^{12}-1)$. Sinon, d'après le petit théorème de Fermat, $n^{12}\equiv1\ [13]$, donc $n^{13}\equiv n\ [13]$. Dans les deux cas, $13\mid n^{13}-n$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère l'équation différentielle $(E)$ : $y'+y=2e^{-x}$, où $y$ est une fonction dérivable sur $\mathbb R$.`,
    [
      q('A.1', 0.5, ['ana.5'], L`Vérifier que $g(x)=2xe^{-x}$ est une solution de $(E)$.`, {
        solution: L`$g'(x)=2e^{-x}-2xe^{-x}$, donc $g'(x)+g(x)=2e^{-x}$.`,
      }),
      q('A.2', 1, ['ana.5'], L`Montrer que $y$ est solution de $(E)$ si et seulement si $y-g$ est solution de $y'+y=0$. En déduire les solutions de $(E)$.`, {
        solution: L`$(y-g)'+(y-g)=(y'+y)-(g'+g)=y'+y-2e^{-x}$ : nul si et seulement si $y$ est solution de $(E)$. Les solutions de $y'+y=0$ sont $Ce^{-x}$, d'où $y(x)=(2x+C)e^{-x}$, $C\in\mathbb R$.`,
      }),
      q('A.3', 0.5, ['ana.5'], L`Déterminer la solution $f$ de $(E)$ telle que $f(0)=-1$.`, {
        answer: expr('(2x-1)e^(-x)', { label: '$f(x)=$' }),
        hints: [L`$f(0)=C$.`],
        solution: L`$C=-1$ : $f(x)=(2x-1)e^{-x}$.`,
      }),
      q('B.1', 0.25, ['ana.1', 'ana.3'], L`Déterminer la limite de $f$ en $+\infty$.`, {
        answer: nb(0),
        hints: [L`$f(x)=\dfrac{2x}{e^x}-\dfrac1{e^x}$.`],
        solution: L`Croissances comparées : $\frac{2x}{e^x}\to0$ ; et $e^{-x}\to0$. $\lim_{+\infty}f=0$.`,
      }),
      q('B.2', 0.25, ['ana.1', 'ana.3'], L`Déterminer la limite de $f$ en $-\infty$.`, {
        answer: choix([L`$-\infty$`, L`$+\infty$`, '0'], 0),
        hints: [L`$2x-1\to-\infty$ et $e^{-x}\to+\infty$.`],
        solution: L`Produit de $2x-1\to-\infty$ par $e^{-x}\to+\infty$ : $\lim_{-\infty}f=-\infty$.`,
      }),
      q('B.3', 0.75, ['ana.2', 'ana.3'], L`Calculer $f'(x)$.`, {
        answer: expr('(3-2x)e^(-x)', { label: "$f'(x)=$" }),
        hints: [L`Tu peux utiliser $f'=2e^{-x}-f$ grâce à $(E)$.`],
        solution: L`$f'(x)=2e^{-x}-(2x-1)e^{-x}=(3-2x)e^{-x}$.`,
      }),
      q('B.4', 0.75, ['ana.6'], L`Dresser le tableau de variations de $f$ et donner les coordonnées de son maximum.`, {
        answer: nbs(['abscisse', 'maximum'], ['3/2', '2e^(-3/2)']),
        hints: [L`$f'(x)$ a le signe de $3-2x$.`],
        solution: L`$f$ croît sur $\left]-\infty\,;\frac32\right]$ et décroît ensuite. Maximum : $f\left(\frac32\right)=2e^{-3/2}\approx0{,}446$.`,
      }),
      q('B.5', 0.75, ['ana.6', 'ana.2'], L`Calculer $f''(x)$ et déterminer l'abscisse du point d'inflexion de la courbe de $f$.`, {
        answer: nb('5/2'),
        hints: [L`Dérive $f'(x)=(3-2x)e^{-x}$ comme un produit.`],
        solution: L`$f''(x)=-2e^{-x}-(3-2x)e^{-x}=(2x-5)e^{-x}$ change de signe en $\frac52$ : point d'inflexion d'abscisse $\frac52$.`,
      }),
      q('B.6', 0.75, ['ana.2'], L`Déterminer une équation de la tangente à la courbe au point où elle coupe l'axe des abscisses. Donner $y=\ldots$`, {
        answer: expr('2e^(-1/2)(x-1/2)', { label: '$y=$' }),
        hints: [L`$f(x)=0\iff x=\frac12$ ; calcule $f'\left(\frac12\right)$.`],
        solution: L`$f'\left(\frac12\right)=2e^{-1/2}$ : $y=2e^{-1/2}\left(x-\frac12\right)$.`,
      }),
      q('B.7', 0.5, ['ana.6'], L`Tracer la courbe de $f$ et la tangente de la question B.6.`, {
        solution: L`Branche vers $-\infty$ en $-\infty$, passage par $(0\,;-1)$ et $\left(\frac12\,;0\right)$ avec la tangente de pente $2e^{-1/2}\approx1{,}21$, maximum $\left(\frac32\,;2e^{-3/2}\right)\approx(1{,}5\,;0{,}45)$, inflexion en $\frac52$, asymptote $y=0$ en $+\infty$.`,
      }),
      q('C.1', 0.5, ['ana.4'], L`Vérifier que $F(x)=-(2x+1)e^{-x}$ est une primitive de $f$.`, {
        solution: L`$F'(x)=-2e^{-x}+(2x+1)e^{-x}=(2x-1)e^{-x}=f(x)$.`,
      }),
      q('C.2', 1, ['ana.4'], L`Calculer l'aire, en unités d'aire, du domaine limité par la courbe, l'axe des abscisses et les droites $x=\frac12$ et $x=3$ (arrondie à $10^{-3}$).`, {
        answer: nb('2e^(-1/2)-7e^(-3)'),
        hints: [L`$f\ge0$ sur $\left[\frac12\,;3\right]$ : l'aire vaut $F(3)-F\left(\frac12\right)$.`],
        solution: L`$F(3)-F\left(\frac12\right)=-7e^{-3}+2e^{-1/2}\approx0{,}865$ u.a.`,
      }),
      q('C.3', 1, ['ana.4', 'ana.1'], L`Pour $\lambda>\frac12$, on pose $\mathcal A(\lambda)=\displaystyle\int_{1/2}^\lambda f(x)\,dx$. Déterminer la limite de $\mathcal A(\lambda)$ quand $\lambda\to+\infty$.`, {
        answer: nb('2e^(-1/2)'),
        hints: [L`$\mathcal A(\lambda)=F(\lambda)-F\left(\frac12\right)$ et $(2\lambda+1)e^{-\lambda}\to0$.`],
        solution: L`$\mathcal A(\lambda)=2e^{-1/2}-(2\lambda+1)e^{-\lambda}\to2e^{-1/2}\approx1{,}213$.`,
      }),
      q('C.4', 0.75, ['ana.4'], L`Calculer l'aire, en unités d'aire, du domaine limité par la courbe, l'axe des abscisses et les droites $x=0$ et $x=\frac12$.`, {
        answer: nb('2e^(-1/2)-1'),
        hints: [L`$f\le0$ sur $\left[0\,;\frac12\right]$ : l'aire vaut $F(0)-F\left(\frac12\right)$.`],
        solution: L`$F(0)-F\left(\frac12\right)=-1+2e^{-1/2}\approx0{,}213$ u.a.`,
      }),
      q('C.5', 0.75, ['ana.4', 'alg.4'], L`Pour tout entier $n\ge1$, on pose $v_n=\displaystyle\int_n^{n+1}f(x)\,dx$. Exprimer $v_n$ en fonction de $n$, puis justifier que $(v_n)$ est décroissante et déterminer sa limite.`, {
        answer: expr('(2n+1)e^(-n)-(2n+3)e^(-n-1)', { variable: 'n', domain: [1, 6], label: '$v_n=$' }),
        hints: [L`$v_n=F(n+1)-F(n)$ ; pour la décroissance, utilise les variations de $f$ sur $\left[\frac32\,;+\infty\right[$.`],
        solution: L`$v_n=F(n+1)-F(n)=(2n+1)e^{-n}-(2n+3)e^{-(n+1)}$. Pour $n\ge2$, $f$ est décroissante sur $[n\,;n+2]$, donc $f(x+1)\le f(x)$ sur $[n\,;n+1]$ et $v_{n+1}\le v_n$ ; de plus $v_2\approx0{,}33\le v_1\approx0{,}43$. Par croissances comparées, $ne^{-n}\to0$, donc $\lim v_n=0$.`,
      }),
    ],
    { 0: 'Partie A : résolution de (E)', 3: 'Partie B : étude de f', 10: 'Partie C : aires' },
  ),
])
