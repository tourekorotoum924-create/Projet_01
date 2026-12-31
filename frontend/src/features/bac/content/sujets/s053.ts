import { L, choix, cx, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S053 = sujet(53, 'Bac blanc : similitude z′ = (1 + i√3)z̄ − i√3, matrices de rotation, équation 15x − 21y = 9 et fonction √(x² + 1) − x', 2, [
  partie('Exercice 1', 4, L`Le plan complexe est rapporté à un repère orthonormé direct. On considère la transformation $s$ d'écriture complexe $z'=(1+i\sqrt3)\bar z-i\sqrt3$.`, [
    q('1', 0.75, ['geo.7', 'alg.2'], L`Démontrer que $s$ est une similitude indirecte et donner son rapport.`, {
      answer: nb(2),
      hints: [L`Écriture $z'=a\bar z+b$ avec $a\ne0$.`],
      solution: L`L'écriture est de la forme $a\bar z+b$ avec $a=1+i\sqrt3\ne0$ : similitude indirecte de rapport $|a|=2$.`,
    }),
    q('2', 0.5, ['geo.7', 'alg.2'], L`Déterminer l'image du point d'affixe 2.`, {
      answer: cx(2, 'sqrt(3)'),
      hints: [L`$\bar2=2$.`],
      solution: L`$2(1+i\sqrt3)-i\sqrt3=2+i\sqrt3$.`,
    }),
    q('3', 0.75, ['geo.7', 'alg.2'], L`En posant $z=x+iy$, démontrer que $s$ a un unique point invariant $\Omega$ ; donner son affixe.`, {
      answer: cx(1, 0),
      hints: [L`Sépare parties réelle et imaginaire de $z=(1+i\sqrt3)\bar z-i\sqrt3$.`],
      solution: L`$(1+i\sqrt3)(x-iy)-i\sqrt3=(x+\sqrt3y)+i(\sqrt3x-y-\sqrt3)$. Il faut $x=x+\sqrt3y$, donc $y=0$, puis $0=\sqrt3(x-1)$, donc $x=1$. Unique point invariant $\Omega(1)$.`,
    }),
    q('4', 0.75, ['geo.7', 'geo.2'], L`Déterminer l'écriture complexe de $s\circ s$ et préciser sa nature.`, {
      answer: expr('4x-3', { variable: 'x', label: "$s\\circ s$ : $z''=$ (écrire avec $x$ à la place de $z$)" }),
      hints: [L`$\overline{(1+i\sqrt3)\bar z-i\sqrt3}=(1-i\sqrt3)z+i\sqrt3$.`],
      solution: L`$s\circ s(z)=(1+i\sqrt3)\left((1-i\sqrt3)z+i\sqrt3\right)-i\sqrt3=4z+i\sqrt3-3-i\sqrt3=4z-3$ : homothétie de centre $\Omega(1)$ et de rapport 4.`,
    }),
    q('5', 0.75, ['geo.7', 'alg.3'], L`Démontrer que les points $M$ d'affixe $1+te^{i\pi/6}$ ($t$ réel) vérifient, en notant $M'=s(M)$, $\overrightarrow{\Omega M'}=2\,\overrightarrow{\Omega M}$. Que représente cette droite pour $s$ ?`, {
      answer: choix(['l’axe de $s$', 'une droite invariante sans propriété particulière', 'la médiatrice de $[\\Omega M]$'], 0),
      hints: [L`$s(z)-1=(1+i\sqrt3)(\bar z-1)$ et $1+i\sqrt3=2e^{i\pi/3}$.`],
      solution: L`$s(z)-1=2e^{i\pi/3}\times te^{-i\pi/6}=2te^{i\pi/6}=2(z-1)$. C'est l'axe de $s$ : $s$ est la composée de la réflexion d'axe cette droite et de l'homothétie de centre $\Omega$ et de rapport 2.`,
    }),
    q('6', 0.5, ['geo.7', 'geo.5'], L`Déterminer l'image par $s$ du cercle de centre $O$ et de rayon 1 : donner l'ordonnée de son centre et son rayon.`, {
      answer: nbs(['ordonnée du centre', 'rayon'], ['-sqrt(3)', 2]),
      hints: [L`Image du centre, rayon multiplié par le rapport.`],
      solution: L`$s(0)=-i\sqrt3$ : cercle de centre $(0\,;-\sqrt3)$ et de rayon 2.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Pour tout réel $\theta$, on pose $R(\theta)=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$.`, [
    q('1', 0.5, ['alg.5'], L`Démontrer que $R(a)R(b)=R(a+b)$ pour tous réels $a$ et $b$.`, {
      solution: L`Le coefficient en haut à gauche vaut $\cos a\cos b-\sin a\sin b=\cos(a+b)$, et de même pour les autres avec les formules d'addition.`,
    }),
    q('2', 0.5, ['alg.5', 'alg.4'], L`En déduire que $R(\theta)^n=R(n\theta)$, puis le plus petit entier $n\ge1$ tel que $R\left(\frac\pi6\right)^n=I_2$.`, {
      answer: nb(12),
      hints: [L`Il faut $\frac{n\pi}6$ multiple de $2\pi$.`],
      solution: L`Récurrence immédiate avec la question 1. $R\left(\frac{n\pi}6\right)=I_2\iff\cos\frac{n\pi}6=1$ (ce qui entraîne $\sin\frac{n\pi}6=0$) $\iff n$ multiple de 12 : $n=12$.`,
    }),
    q('3', 0.5, ['alg.5'], L`Calculer $\det R(\theta)$ et démontrer que $R(\theta)^{-1}=R(-\theta)$.`, {
      answer: nb(1),
      hints: [L`$\cos^2+\sin^2$.`],
      solution: L`$\det R(\theta)=\cos^2\theta+\sin^2\theta=1$, et $R(\theta)R(-\theta)=R(0)=I_2$.`,
    }),
    q('4', 1, ['alg.5', 'alg.3'], L`Démontrer que $R(\theta)=I_2$ si et seulement si $\theta$ est un multiple de $2\pi$. En déduire les réels $\theta\in[0\,;2\pi[$ tels que $R(\theta)^3=I_2$ ; combien y en a-t-il ?`, {
      answer: nb(3),
      hints: [L`$R(\theta)=I_2\iff\cos\theta=1$ et $\sin\theta=0$ ; puis $R(\theta)^3=R(3\theta)$.`],
      solution: L`$R(\theta)=I_2\iff\cos\theta=1$ et $\sin\theta=0\iff\theta\in2\pi\mathbb Z$. $R(\theta)^3=R(3\theta)=I_2\iff3\theta=2k\pi\iff\theta=\frac{2k\pi}3$ : dans $[0\,;2\pi[$, $\theta\in\left\{0\,;\frac{2\pi}3\,;\frac{4\pi}3\right\}$, trois valeurs.`,
    }),
    q('5', 0.5, ['alg.5', 'geo.1'], L`Démontrer que, pour tout vecteur $X=\begin{pmatrix}x\\y\end{pmatrix}$, $R(\theta)X$ a la même norme que $X$. Interpréter.`, {
      solution: L`$(x\cos\theta-y\sin\theta)^2+(x\sin\theta+y\cos\theta)^2=x^2+y^2$ (les doubles produits s'annulent). $R(\theta)$ représente la rotation vectorielle d'angle $\theta$, qui conserve les longueurs.`,
    }),
  ]),

  partie('Exercice 3', 3, L`On considère l'équation $(E)$ : $15x-21y=9$, d'inconnues entières $x$ et $y$.`, [
    q('1', 0.5, ['arith.6', 'arith.2'], L`Justifier que $(E)$ a des solutions et qu'elle équivaut à $5x-7y=3$.`, {
      solution: L`$\operatorname{PGCD}(15,21)=3$ divise 9 ; on divise par 3.`,
    }),
    q('2', 1, ['arith.6', 'arith.3'], L`Vérifier que $(2\,;1)$ est une solution particulière, puis résoudre $(E)$ en exprimant $x$ en fonction d'un entier $k$ à partir de cette solution.`, {
      answer: expr('2+7x', { variable: 'x', domain: [-3, 3], label: '$x_k=$ (écrire avec $x$ à la place de $k$)' }),
      hints: [L`Soustrais $5\times2-7\times1=3$ et applique le théorème de Gauss.`],
      solution: L`$5\times2-7\times1=3$. Si $5x-7y=3$, alors $5(x-2)=7(y-1)$ ; 7 divise $5(x-2)$ et est premier avec 5, donc divise $x-2$ (Gauss) : $x=2+7k$, puis $y=1+5k$. Réciproquement ces couples conviennent.`,
    }),
    q('3', 0.5, ['arith.6'], L`Combien y a-t-il de solutions avec $0\le x\le50$ ?`, {
      answer: nb(7),
      hints: [L`$0\le2+7k\le50$.`],
      solution: L`$k\in\{0,\dots,6\}$ : 7 solutions.`,
    }),
    q('4', 0.5, ['arith.6'], L`Déterminer la solution où $x$ et $y$ dépassent tous deux 10 avec $x$ le plus petit possible.`, {
      answer: nbs(['$x=$', '$y=$'], [16, 11]),
      hints: [L`Les deux conditions donnent chacune une contrainte sur $k$.`],
      solution: L`$2+7k>10\iff k\ge2$ et $1+5k>10\iff k\ge2$ : $k=2$, $(16\,;11)$.`,
    }),
    q('5', 0.5, ['arith.2', 'arith.6'], L`Démontrer que $\operatorname{PGCD}(x,y)$ divise 3 pour toute solution, puis trouver la solution avec $0<x<30$ pour laquelle il vaut 3.`, {
      answer: nbs(['$x=$', '$y=$'], [9, 6]),
      hints: [L`Un diviseur commun de $x$ et $y$ divise $5x-7y$.`],
      solution: L`Un diviseur commun divise $5x-7y=3$. Il faut $3\mid2+7k$ et $3\mid1+5k$ : $k\equiv1\ [3]$. Avec $0<x<30$ : $k=1$, $(9\,;6)$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $\mathbb R$ par $f(x)=\sqrt{x^2+1}-x$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.5, ['ana.1'], L`Démontrer que $f(x)=\dfrac1{\sqrt{x^2+1}+x}$ pour tout réel $x$, puis déterminer la limite de $f$ en $+\infty$.`, {
        answer: nb(0),
        hints: [L`Multiplie par la quantité conjuguée.`],
        solution: L`$(\sqrt{x^2+1}-x)(\sqrt{x^2+1}+x)=x^2+1-x^2=1$, et $\sqrt{x^2+1}+x>|x|+x\ge0$. Le dénominateur tend vers $+\infty$ : $f\to0$.`,
      }),
      q('A.2', 0.5, ['ana.1', 'ana.6'], L`Déterminer la limite de $f$ en $-\infty$ et démontrer que la droite $\Delta$ : $y=-2x$ est asymptote à $\mathcal C$ en $-\infty$.`, {
        answer: expr('-2x', { label: '$\\Delta$ : $y=$' }),
        hints: [L`$f(x)+2x=\sqrt{x^2+1}+x$ : utilise encore le conjugué.`],
        solution: L`En $-\infty$, $-x\to+\infty$ donc $f\to+\infty$. $f(x)+2x=\sqrt{x^2+1}+x=\frac1{\sqrt{x^2+1}-x}\to0$.`,
      }),
      q('A.3', 0.5, ['ana.2'], L`Calculer $f'(x)$ et démontrer que $f$ est strictement décroissante sur $\mathbb R$.`, {
        solution: L`$f'(x)=\frac x{\sqrt{x^2+1}}-1=\frac{x-\sqrt{x^2+1}}{\sqrt{x^2+1}}$, et $\sqrt{x^2+1}>\sqrt{x^2}=|x|\ge x$ : $f'(x)<0$.`,
      }),
      q('A.4', 0.5, ['ana.6'], L`On admet que $f''(x)=\dfrac1{(x^2+1)\sqrt{x^2+1}}$. Étudier la convexité de $f$.`, {
        answer: choix(['convexe', 'concave', 'change de convexité en 0'], 0),
        hints: [L`Signe de $f''$.`],
        solution: L`$f''>0$ : $f$ est convexe sur $\mathbb R$.`,
      }),
      q('A.5', 0.5, ['ana.6'], L`Démontrer que $\mathcal C$ est au-dessus de $\Delta$ et au-dessus de l'axe des abscisses.`, {
        solution: L`$f(x)+2x=\sqrt{x^2+1}+x>0$ et $f(x)>0$ (A.1 et A.3 : $\sqrt{x^2+1}>|x|$).`,
      }),
      q('A.6', 0.5, ['ana.2'], L`Déterminer la tangente $T$ en 0.`, {
        answer: expr('1-x', { label: '$y=$' }),
        hints: [L`$f(0)=1$, $f'(0)=-1$.`],
        solution: L`$y=1-x$.`,
      }),
      q('A.7', 0.5, ['ana.6'], L`Tracer $\Delta$, $T$ et $\mathcal C$.`, {
        solution: L`$\mathcal C$ descend, convexe, de l'asymptote $y=-2x$ à gauche vers l'axe des abscisses à droite, en passant par $(0\,;1)$ au-dessus de $T$.`,
      }),
      q('B.1', 0.5, ['ana.1'], L`Justifier que $f$ est une bijection de $\mathbb R$ sur $]0\,;+\infty[$.`, {
        solution: L`$f$ est continue, strictement décroissante, de limites $+\infty$ en $-\infty$ et 0 en $+\infty$.`,
      }),
      q('B.2', 1, ['ana.1', 'alg.1'], L`Pour $y>0$, résoudre $f(x)=y$ et en déduire la réciproque $g$ de $f$.`, {
        answer: expr('(1-x^2)/(2x)', { domain: [0.2, 3], label: '$g(x)=$' }),
        hints: [L`$\sqrt{x^2+1}=x+y$ ; élève au carré (avec $x+y\ge0$).`],
        solution: L`$\sqrt{x^2+1}=x+y\iff x+y\ge0$ et $x^2+1=x^2+2xy+y^2$, soit $x=\frac{1-y^2}{2y}$ ; on vérifie $x+y=\frac{1+y^2}{2y}>0$. Donc $g(x)=\frac{1-x^2}{2x}$ sur $]0\,;+\infty[$.`,
      }),
      q('B.3', 1, ['ana.1', 'alg.1'], L`Démontrer que l'équation $f(x)=x$ a une unique solution (étudier $x\mapsto f(x)-x$), puis la calculer.`, {
        answer: nb('1/sqrt(3)'),
        hints: [L`$\sqrt{x^2+1}=2x$ impose $x\ge0$.`],
        solution: L`$\varphi(x)=f(x)-x$ est continue et strictement décroissante (A.3), de limite $+\infty$ en $-\infty$ et $-\infty$ en $+\infty$ : $\varphi(x)=0$ a une unique solution. Puis $\sqrt{x^2+1}=2x\iff x\ge0$ et $x^2+1=4x^2$ : $x=\frac1{\sqrt3}$.`,
      }),
      q('B.4', 1, ['ana.1', 'alg.1'], L`Résoudre l'inéquation $f(x)\le2$ de deux façons : à l'aide de $g$ et du sens de variation de $f$, puis directement en élevant au carré.`, {
        answer: nb('-0.75'),
        hints: [L`$f$ est décroissante ; calcule $g(2)$.`],
        solution: L`$f$ décroissante : $f(x)\le2=f(g(2))\iff x\ge g(2)=\frac{1-4}4=-\frac34$. Directement : $\sqrt{x^2+1}\le x+2\iff x+2\ge0$ et $x^2+1\le x^2+4x+4\iff x\ge-\frac34$. Solutions : $\left[-\frac34\,;+\infty\right[$.`,
      }),
      q('C.1', 0.75, ['alg.4', 'ana.1'], L`On pose $u_n=f(n)$ pour $n\ge1$. Démontrer que $\dfrac1{2n+1}\le u_n\le\dfrac1{2n}$.`, {
        solution: L`$u_n=\frac1{\sqrt{n^2+1}+n}$ et $n\le\sqrt{n^2+1}\le n+1$ (car $n^2+1\le n^2+2n+1$). Donc $2n\le\sqrt{n^2+1}+n\le2n+1$ ; on passe à l'inverse.`,
      }),
      q('C.2', 0.75, ['alg.4', 'ana.1'], L`En déduire la limite de $nu_n$.`, {
        answer: nb('0.5'),
        hints: [L`Multiplie l'encadrement par $n$.`],
        solution: L`$\frac n{2n+1}\le nu_n\le\frac12$ et $\frac n{2n+1}\to\frac12$ : $nu_n\to\frac12$ (gendarmes).`,
      }),
      q('C.3', 0.5, ['alg.4'], L`Déterminer le plus petit entier $n$ tel que $u_n<0{,}01$.`, {
        answer: nb(50),
        hints: [L`$u_n<0{,}01\iff\sqrt{n^2+1}+n>100$.`],
        solution: L`$\sqrt{n^2+1}+n$ croît avec $n$ ; pour $n=49$ il vaut environ $98{,}01$, pour $n=50$ environ $100{,}01$ : $n=50$.`,
      }),
      q('C.4', 1, ['alg.4', 'ana.4'], L`Démontrer que, pour $k\ge1$, $\dfrac1{2k+1}\ge\displaystyle\int_k^{k+1}\frac{dt}{2t+1}$, puis que $u_1+u_2+\cdots+u_n\ge\dfrac12\ln\dfrac{2n+3}3$. Que peut-on en déduire ?`, {
        hints: [L`$t\mapsto\frac1{2t+1}$ décroît ; utilise C.1 et une primitive $\frac12\ln(2t+1)$.`],
        solution: L`Sur $[k\,;k+1]$, $\frac1{2t+1}\le\frac1{2k+1}$ ; on intègre. Avec C.1, $u_k\ge\frac1{2k+1}\ge\frac12\ln\frac{2k+3}{2k+1}$ ; la somme se télescope en $\frac12\ln\frac{2n+3}3\to+\infty$ : la somme des $u_k$ tend vers $+\infty$, bien que $u_k\to0$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 7: 'Partie B : la fonction réciproque', 11: 'Partie C : une suite' },
  ),
])
