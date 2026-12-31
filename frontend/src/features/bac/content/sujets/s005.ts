import { L, choix, cx, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S005 = sujet(5, 'Similitude indirecte, système 3×3 et suite récurrente', 2, [
  partie('Exercice 1', 5, L`Le plan complexe est rapporté à un repère orthonormé direct. On considère la transformation $s$ qui, au point $M$ d'affixe $z$, associe le point $M'$ d'affixe $z'=-i\bar z+2+2i$.`, [
    q('1', 0.5, ['geo.7', 'alg.2'], L`Calculer l'affixe de l'image du point $O$.`, {
      answer: cx(2, 2),
      hints: [L`Remplace $z$ par 0.`],
      solution: L`$z'=-i\times0+2+2i=2+2i$.`,
    }),
    q('2', 0.5, ['geo.7', 'alg.2'], L`Calculer l'affixe de l'image du point $A$ d'affixe $1+i$.`, {
      answer: cx(1, 1),
      hints: [L`$\overline{1+i}=1-i$ ; développe $-i(1-i)$ en remplaçant $i^2$ par $-1$.`],
      solution: L`$z'=-i(1-i)+2+2i=-i-1+2+2i=1+i$ : le point $A$ est invariant.`,
    }),
    q('3', 1.5, ['geo.7', 'alg.2'], L`Déterminer l'ensemble $\Delta$ des points invariants par $s$.`, {
      answer: choix([L`la droite d'équation $x+y=2$`, L`le seul point $A$`, L`la droite d'équation $y=x$`], 0),
      hints: [L`Pose $z=x+iy$ et écris $z=-i\bar z+2+2i$ ; identifie parties réelles et imaginaires.`],
      solution: L`Avec $z=x+iy$ : $-i(x-iy)+2+2i=(2-y)+i(2-x)$. $z$ est invariant si $x=2-y$ et $y=2-x$ : les deux équations reviennent à $x+y=2$. $\Delta$ est la droite d'équation $x+y=2$.`,
    }),
    q('4', 1, ['geo.7'], L`En déduire la nature de $s$.`, {
      answer: choix([L`la réflexion d'axe $\Delta$`, L`une rotation de centre $A$`, L`une similitude indirecte de rapport 2`], 0),
      hints: [L`$s$ est de la forme $z'=a\bar z+b$ avec $|a|=1$, et elle a une droite de points invariants.`],
      solution: L`$s$ s'écrit $z'=a\bar z+b$ avec $|a|=|-i|=1$ : c'est une isométrie indirecte. Elle laisse fixe chaque point de la droite $\Delta$ : c'est la réflexion (symétrie orthogonale) d'axe $\Delta$.`,
    }),
    q('5', 1.5, ['geo.7'], L`Soit $g$ la transformation d'écriture complexe $z'=2(-i\bar z+2+2i)$. Déterminer l'affixe $\omega$ de son unique point invariant.`, {
      answer: cx('4/3', '4/3'),
      hints: [L`Pose $\omega=x+iy$ dans $\omega=-2i\bar\omega+4+4i$ et identifie.`],
      solution: L`$g$ est une similitude indirecte de rapport 2. Avec $\omega=x+iy$ : $x+iy=(4-2y)+i(4-2x)$, soit $x=4-2y$ et $y=4-2x$. Alors $x=4-2(4-2x)=4x-4$, d'où $x=\frac43$ et $y=\frac43$ : $\omega=\frac43+\frac43i$.`,
    }),
  ]),

  partie('Exercice 2', 5, L`On considère le système $(S)$ : $\begin{cases}x+y+z=6\\2x-y+z=3\\x+2y-z=2\end{cases}$ et la matrice $A=\begin{pmatrix}1&1&1\\2&-1&1\\1&2&-1\end{pmatrix}$.`, [
    q('1', 1.5, ['alg.8'], L`Calculer le déterminant de $A$.`, {
      answer: nb(7),
      hints: [L`Développe selon la première ligne, ou applique la règle de Sarrus.`],
      solution: L`$\det A=1\times((-1)(-1)-1\times2)-1\times(2\times(-1)-1\times1)+1\times(2\times2-(-1)\times1)=-1+3+5=7$.`,
    }),
    q('2', 0.5, ['alg.8'], L`Le système $(S)$ admet-il une solution unique ?`, {
      answer: choix(['Oui', 'Non, aucune solution', 'Non, une infinité de solutions'], 0),
      hints: [L`Que dit le déterminant de la matrice du système ?`],
      solution: L`$\det A=7\neq0$ : $A$ est inversible et $(S)$ admet une unique solution.`,
    }),
    q('3', 2, ['alg.8', 'alg.5'], L`Résoudre $(S)$.`, {
      answer: nbs(['$x=$', '$y=$', '$z=$'], [1, 2, 3]),
      hints: [L`Additionne la deuxième et la troisième équation pour éliminer $z$ ; fais de même avec la première et la troisième.`],
      solution: L`$L_2+L_3$ : $3x+y=5$. $L_1+L_3$ : $2x+3y=8$. De $y=5-3x$ : $2x+15-9x=8$, $x=1$, puis $y=2$ et $z=6-x-y=3$. Vérification : $2-2+3=3$ et $1+4-3=2$. Solution : $(1\,;2\,;3)$.`,
    }),
    q('4', 1, ['alg.8'], L`Calculer le déterminant de la matrice $2A$.`, {
      answer: nb(56),
      hints: [L`Multiplier une matrice 3×3 par 2, c'est multiplier chacune de ses 3 lignes par 2.`],
      solution: L`$\det(2A)=2^3\det A=8\times7=56$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`Soit $f$ la fonction définie sur $]-1\,;+\infty[$ par $f(x)=x-\ln(1+x)$.`,
    [
      q('A.1', 1, ['ana.2', 'ana.3'], L`Calculer $f'(x)$ et l'écrire sous forme d'un quotient.`, {
        answer: expr('x/(1+x)', { domain: [0, 3], label: "$f'(x)=$" }),
        hints: [L`$(\ln u)'=\frac{u'}u$, puis réduis au même dénominateur.`],
        solution: L`$f'(x)=1-\dfrac1{1+x}=\dfrac{x}{1+x}$.`,
      }),
      q('A.2', 1, ['ana.6'], L`Étudier les variations de $f$ ; en déduire le minimum de $f$ et le signe de $f(x)$.`, {
        answer: nb(0),
        hints: [L`Sur $]-1\,;+\infty[$, $1+x>0$ : $f'(x)$ a le signe de $x$.`],
        solution: L`$f$ est décroissante sur $]-1\,;0]$ et croissante sur $[0\,;+\infty[$. Son minimum est $f(0)=0$ : pour tout $x>-1$, $f(x)\ge0$, c'est-à-dire $\ln(1+x)\le x$.`,
      }),
      q('A.3', 0.5, ['ana.1', 'ana.3'], L`Déterminer la limite de $f$ en $-1$.`, {
        answer: choix([L`$+\infty$`, L`$-\infty$`, L`$-1$`], 0),
        hints: [L`Quand $x\to-1$, $1+x\to0^+$ : que devient $\ln(1+x)$ ?`],
        solution: L`$\ln(1+x)\to-\infty$ quand $x\to-1^+$, donc $f(x)\to+\infty$ : la droite $x=-1$ est asymptote verticale.`,
      }),
      q('A.4', 1, ['ana.1', 'ana.3'], L`Déterminer la limite de $f$ en $+\infty$.`, {
        answer: choix([L`$+\infty$`, '0', '1'], 0),
        hints: [L`Écris $f(x)=x\left(1-\dfrac{\ln(1+x)}{x}\right)$.`],
        solution: L`$f(x)=x\left(1-\dfrac{\ln(1+x)}x\right)$. Or $\dfrac{\ln(1+x)}x=\dfrac{\ln(1+x)}{1+x}\times\dfrac{1+x}{x}$, produit d'un terme qui tend vers 0 (croissances comparées, avec $X=1+x\to+\infty$) et d'un terme qui tend vers 1 : il tend vers 0. Donc $\lim_{x\to+\infty}f(x)=+\infty$.`,
      }),
      q('B.1', 0.5, ['alg.4', 'ana.3'], L`On définit la suite $(u_n)$ par $u_0=1$ et $u_{n+1}=f(u_n)$. Calculer $u_1$.`, {
        answer: nb('1-ln(2)'),
        hints: [L`$u_1=f(1)$.`],
        solution: L`$u_1=f(1)=1-\ln2\approx0{,}307$.`,
      }),
      q('B.2', 2, ['alg.4', 'ana.6'], L`Démontrer par récurrence que, pour tout $n$, $0\le u_n\le1$.`, {
        solution: L`Initialisation : $u_0=1\in[0\,;1]$. Hérédité : si $0\le u_n\le1$, comme $f$ est croissante sur $[0\,;1]$, $f(0)\le f(u_n)\le f(1)$, soit $0\le u_{n+1}\le1-\ln2\le1$. La propriété est vraie pour tout $n$.`,
      }),
      q('B.3', 1, ['alg.4'], L`Montrer que la suite $(u_n)$ est décroissante.`, {
        solution: L`$u_{n+1}-u_n=-\ln(1+u_n)\le0$ car $1+u_n\ge1$. La suite est décroissante.`,
      }),
      q('B.4', 1, ['alg.4', 'ana.1'], L`En déduire que $(u_n)$ converge, et déterminer sa limite $\ell$.`, {
        answer: nb(0),
        hints: [L`Une suite décroissante et minorée converge ; $\ell$ vérifie $f(\ell)=\ell$ ($f$ est continue).`],
        solution: L`$(u_n)$ est décroissante et minorée par 0 : elle converge vers $\ell\in[0\,;1]$. Comme $f$ est continue, $f(\ell)=\ell$, soit $\ln(1+\ell)=0$, donc $\ell=0$.`,
      }),
      q('C.1', 1, ['ana.4', 'ana.3'], L`Calculer $\displaystyle\int_0^1\ln(1+x)\,dx$ (on pourra vérifier que $x\mapsto(1+x)\ln(1+x)-x$ est une primitive de $x\mapsto\ln(1+x)$).`, {
        answer: nb('2ln(2)-1'),
        hints: [L`Dérive $(1+x)\ln(1+x)-x$ pour vérifier, puis calcule $F(1)-F(0)$.`],
        solution: L`$\left((1+x)\ln(1+x)-x\right)'=\ln(1+x)+1-1=\ln(1+x)$. Donc $\displaystyle\int_0^1\ln(1+x)\,dx=2\ln2-1-0=2\ln2-1$.`,
      }),
      q('C.2', 1, ['ana.4'], L`En déduire $\displaystyle\int_0^1f(x)\,dx$.`, {
        answer: nb('3/2-2ln(2)'),
        hints: [L`$\displaystyle\int_0^1x\,dx=\frac12$.`],
        solution: L`$\displaystyle\int_0^1f(x)\,dx=\frac12-(2\ln2-1)=\frac32-2\ln2\approx0{,}114$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 4: 'Partie B : une suite récurrente', 8: 'Partie C : calcul intégral' },
  ),
], 120)
