import { L, choix, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S010 = sujet(10, 'Divisibilité, barycentre dans l’espace et le nombre e', 2, [
  partie('Exercice 1', 5, L`Soit $n$ un entier naturel. On pose $A_n=n(n+1)(2n+1)$.`, [
    q('1', 0.5, ['arith.1'], L`Justifier que $A_n$ est pair.`, {
      solution: L`$n$ et $n+1$ sont deux entiers consécutifs : l'un des deux est pair, donc leur produit l'est, et $A_n$ aussi.`,
    }),
    q('2', 1.5, ['arith.1', 'arith.5'], L`En étudiant les restes de $n$ modulo 3, montrer que $A_n$ est divisible par 3, puis par 6.`, {
      solution: L`Si $n\equiv0\ [3]$, 3 divise $n$. Si $n\equiv1\ [3]$, $2n+1\equiv3\equiv0\ [3]$. Si $n\equiv2\ [3]$, $n+1\equiv0\ [3]$. Dans tous les cas, 3 divise $A_n$.
$A_n$ est divisible par 2 et par 3, premiers entre eux : il est divisible par 6 (corollaire du théorème de Gauss).`,
    }),
    q('3', 1, ['arith.2', 'arith.1'], L`Soit $d=\operatorname{PGCD}(n+1,\ n^2+1)$. En remarquant que $n^2+1=(n+1)(n-1)+2$, montrer que $d$ divise 2. Quelle est la plus grande valeur possible de $d$ ?`, {
      answer: nb(2),
      hints: [L`$d$ divise $n^2+1$ et $(n+1)(n-1)$ : il divise leur différence.`],
      solution: L`$d$ divise $n^2+1$ et $(n+1)(n-1)$, donc leur différence $2$. Ainsi $d=1$ ou $d=2$.`,
    }),
    q('4', 1, ['arith.2'], L`Déterminer $d$ selon la parité de $n$. Que vaut $d$ pour $n=7$ ?`, {
      answer: nb(2),
      hints: [L`$n=7$ est impair : $n+1$ et $n^2+1$ sont-ils pairs ?`],
      solution: L`$\operatorname{PGCD}(8,50)=2$. Plus généralement, $d=2$ si $n$ est impair ($n+1$ et $n^2+1$ pairs), $d=1$ si $n$ est pair.`,
    }),
    q('5', 1, ['alg.4', 'arith.1'], L`On admet que $1^2+2^2+\dots+n^2=\dfrac{A_n}{6}$. Calculer $1^2+2^2+\dots+20^2$.`, {
      answer: nb(2870),
      hints: [L`Remplace $n$ par la bonne valeur dans la formule admise.`],
      solution: L`$\dfrac{20\times21\times41}{6}=\dfrac{17\,220}{6}=2\,870$.`,
    }),
  ]),

  partie('Exercice 2', 5, L`L'espace est rapporté à un repère orthonormé. On considère les points $A(1\,;2\,;0)$, $B(3\,;0\,;2)$ et $C(-1\,;4\,;4)$.`, [
    q('1', 1, ['geo.4', 'geo.3'], L`Déterminer les coordonnées du barycentre $G$ de $(A,1)$, $(B,2)$, $(C,1)$.`, {
      answer: nbs(['$x_G=$', '$y_G=$', '$z_G=$'], ['1.5', '1.5', 2]),
      hints: [L`$x_G=\dfrac{1\times x_A+2x_B+1\times x_C}{4}$, de même pour $y_G$ et $z_G$.`],
      solution: L`$x_G=\frac{1+6-1}4=\frac32$, $y_G=\frac{2+0+4}4=\frac32$, $z_G=\frac{0+4+4}4=2$ : $G\left(\frac32\,;\frac32\,;2\right)$.`,
    }),
    q('2', 1.5, ['geo.4'], L`Soit $I$ le milieu de $[AC]$. Quelle est la position de $G$ ?`, {
      answer: choix([L`$G$ est le milieu de $[IB]$`, L`$G$ est le milieu de $[AB]$`, L`$G=I$`], 0),
      hints: [L`Associativité : $(A,1),(C,1)$ peut être remplacé par $(I,2)$.`],
      solution: L`$I(0\,;3\,;2)$ est le barycentre de $(A,1),(C,1)$ ; par associativité, $G$ est le barycentre de $(I,2),(B,2)$ : c'est le milieu de $[IB]$. Vérification : $\frac{0+3}2=\frac32$, $\frac{3+0}2=\frac32$, $\frac{2+2}2=2$.`,
    }),
    q('3', 1.5, ['geo.3', 'geo.1'], L`Le plan médiateur de $[AB]$ a une équation de la forme $x-y+z+d=0$. Déterminer $d$.`, {
      answer: nb(-2),
      hints: [L`$\overrightarrow{AB}(2\,;-2\,;2)$ est normal au plan, qui passe par le milieu de $[AB]$.`],
      solution: L`$\overrightarrow{AB}(2\,;-2\,;2)$ est colinéaire à $(1\,;-1\,;1)$. Le milieu de $[AB]$ est $(2\,;1\,;1)$ : $2-1+1+d=0$, $d=-2$. Plan : $x-y+z-2=0$.`,
    }),
    q('4', 1, ['geo.3'], L`Le point $C$ est-il équidistant de $A$ et de $B$ ?`, {
      answer: choix(['Non', 'Oui'], 0),
      hints: [L`Remplace les coordonnées de $C$ dans l'équation du plan médiateur.`],
      solution: L`$-1-4+4-2=-3\neq0$ : $C$ n'est pas dans le plan médiateur de $[AB]$, donc $CA\neq CB$ (en effet $CA=\sqrt{24}$ et $CB=\sqrt{36}=6$).`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $\mathbb R$ par $f(x)=e^x-x-1$.`,
    [
      q('A.1', 0.5, ['ana.2', 'ana.3'], L`Calculer $f'(x)$.`, {
        answer: expr('e^x-1', { label: "$f'(x)=$" }),
        hints: [L`$(e^x)'=e^x$.`],
        solution: L`$f'(x)=e^x-1$.`,
      }),
      q('A.2', 1, ['ana.6', 'ana.3'], L`Étudier les variations de $f$ et donner son minimum. En déduire que, pour tout réel $x$, $e^x\ge1+x$.`, {
        answer: nb(0),
        hints: [L`$e^x-1>0\iff x>0$.`],
        solution: L`$f$ est décroissante sur $]-\infty\,;0]$, croissante sur $[0\,;+\infty[$ ; son minimum est $f(0)=0$. Donc $f(x)\ge0$ : $e^x\ge1+x$ pour tout réel $x$.`,
      }),
      q('A.3', 0.5, ['ana.6'], L`Étudier la convexité de $f$.`, {
        answer: choix([L`$f$ est convexe sur $\mathbb R$`, L`$f$ est concave sur $\mathbb R$`, L`$f$ change de convexité en 0`], 0),
        hints: [L`Calcule $f''(x)$.`],
        solution: L`$f''(x)=e^x>0$ : $f$ est convexe sur $\mathbb R$.`,
      }),
      q('A.4', 0.5, ['ana.2'], L`Déterminer une équation de la tangente à la courbe de la fonction exponentielle au point d'abscisse 0. Donner $y=\ldots$`, {
        answer: expr('x+1', { label: '$y=$' }),
        hints: [L`$e^0=1$ et $(e^x)'=e^x$.`],
        solution: L`$y=e^0(x-0)+e^0=x+1$. L'inégalité $e^x\ge1+x$ dit que la courbe de $\exp$ est au-dessus de cette tangente (fonction convexe).`,
      }),
      q('A.5', 0.5, ['ana.6', 'ana.3'], L`Combien de solutions l'équation $e^x=x+1$ a-t-elle ?`, {
        answer: nb(1),
        hints: [L`$e^x=x+1\iff f(x)=0$ : utilise le tableau de variations.`],
        solution: L`$f(x)=0$ seulement en son minimum strict, $x=0$ : l'équation a une seule solution.`,
      }),
      q('B.1', 1.5, ['ana.3'], L`En appliquant l'inégalité $e^x\ge1+x$ à $x=\ln(1+t)$, montrer que $\ln(1+t)\le t$ pour tout $t>-1$.`, {
        solution: L`Pour $t>-1$, posons $x=\ln(1+t)$ : $e^{\ln(1+t)}=1+t\ge1+\ln(1+t)$, d'où $\ln(1+t)\le t$.`,
      }),
      q('B.2', 1.5, ['alg.4', 'ana.3'], L`Pour $n\ge1$, on pose $u_n=\left(1+\frac1n\right)^n$. Montrer que $u_n\le e$.`, {
        solution: L`$\ln u_n=n\ln\left(1+\frac1n\right)\le n\times\frac1n=1$ (question B.1 avec $t=\frac1n$). Comme $\exp$ est croissante, $u_n\le e^1=e$.`,
      }),
      q('B.3', 1.5, ['alg.4', 'ana.1', 'ana.3'], L`On admet que $\lim_{h\to0}\dfrac{\ln(1+h)}{h}=1$. Déterminer la limite de $(u_n)$.`, {
        answer: nb('e'),
        hints: [L`Pose $h=\frac1n$ : $\ln u_n=\dfrac{\ln(1+h)}{h}$.`],
        solution: L`$\ln u_n=\dfrac{\ln\left(1+\frac1n\right)}{\frac1n}\to1$ quand $n\to+\infty$. Par continuité de $\exp$, $u_n=e^{\ln u_n}\to e$.`,
      }),
      q('C.1', 1, ['ana.5', 'ana.3'], L`Déterminer la solution de l'équation différentielle $y'=-y+3$ qui vaut 1 en 0.`, {
        answer: expr('3-2e^(-x)', { label: '$y=$' }),
        hints: [L`Cherche une solution constante, puis les solutions de $y'=-y$.`],
        solution: L`La constante 3 est solution ; les solutions sont $y=Ce^{-x}+3$. $y(0)=C+3=1$ donne $C=-2$ : $y=3-2e^{-x}$.`,
      }),
      q('C.2', 1.5, ['ana.4'], L`Calculer $\displaystyle\int_0^1f(x)\,dx$.`, {
        answer: nb('e-5/2'),
        hints: [L`Intègre terme à terme : $e^x$, $x$ et 1.`, L`Une primitive de $f$ est $e^x-\frac{x^2}2-x$.`],
        solution: L`$\displaystyle\int_0^1f(x)\,dx=\left[e^x-\frac{x^2}2-x\right]_0^1=e-\frac12-1-1=e-\frac52\approx0{,}218$.`,
      }),
    ],
    { 0: 'Partie A : une inégalité fondamentale', 5: 'Partie B : une suite qui tend vers e', 8: 'Partie C : prolongements' },
  ),
], 120)
