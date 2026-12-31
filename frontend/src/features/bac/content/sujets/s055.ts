import { L, choix, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S055 = sujet(55, 'Bac blanc : trois suites couplées et la matrice J, germination de graines, cercle circonscrit et fonction 2 ln x − x + 1/x', 2, [
  partie('Exercice 1', 4, L`Trois amies, Namaké, Kamissa et Fanta, gèrent chacune une réserve d'eau (en litres). Chaque jour, chacune remplace le contenu de sa réserve par la moyenne des contenus des deux autres : $u_{n+1}=\frac{v_n+w_n}2$, $v_{n+1}=\frac{u_n+w_n}2$, $w_{n+1}=\frac{u_n+v_n}2$, avec $u_0=6$, $v_0=w_0=0$. On note $X_n=\begin{pmatrix}u_n\\v_n\\w_n\end{pmatrix}$ et $J$ la matrice carrée d'ordre 3 dont tous les coefficients valent 1.`, [
    q('1', 0.5, ['alg.8', 'alg.4'], L`Écrire la matrice $M$ telle que $X_{n+1}=MX_n$ et démontrer que $u_n+v_n+w_n$ est constant. Donner sa valeur.`, {
      answer: nb(6),
      hints: [L`Additionne les trois relations.`],
      solution: L`$M=\frac12\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$. La somme des trois relations donne $u_{n+1}+v_{n+1}+w_{n+1}=u_n+v_n+w_n=6$.`,
    }),
    q('2', 0.75, ['alg.8'], L`Vérifier que $J^2=3J$ et que $M=\frac12(J-I_3)$.`, {
      solution: L`Chaque coefficient de $J^2$ vaut $1+1+1=3$. $J-I_3$ a des 0 sur la diagonale et des 1 ailleurs.`,
    }),
    q('3', 0.75, ['alg.8', 'alg.4'], L`Démontrer par récurrence que $M^n=a_nI_3+b_nJ$ avec $a_{n+1}=-\frac12a_n$ et $b_{n+1}=b_n+\frac12a_n$, $a_0=1$, $b_0=0$. Vérifier ensuite que $a_n=\left(-\frac12\right)^n$ et $b_n=\frac{1-a_n}3$.`, {
      solution: L`$M^0=I_3$. Si $M^n=a_nI+b_nJ$ : $M^{n+1}=(a_nI+b_nJ)\frac12(J-I)=-\frac{a_n}2I+\left(\frac{a_n}2+\frac{3b_n}2-\frac{b_n}2\right)J$. $(a_n)$ est géométrique de raison $-\frac12$ ; $\frac{1-a_{n+1}}3-\frac{1-a_n}3=\frac{a_n-a_{n+1}}3=\frac{a_n}2$ et $b_0=0$ : la formule est vérifiée par récurrence.`,
    }),
    q('4', 0.75, ['alg.8', 'alg.4'], L`En déduire que $u_n=2+4\left(-\frac12\right)^n$, puis calculer $u_5$.`, {
      answer: nb('1.875'),
      hints: [L`$JX_0=\begin{pmatrix}6\\6\\6\end{pmatrix}$.`],
      solution: L`$X_n=a_nX_0+b_nJX_0$, donc $u_n=6a_n+6b_n=6a_n+2(1-a_n)=2+4a_n$. $u_5=2-\frac4{32}=1{,}875$.`,
    }),
    q('5', 0.75, ['alg.4', 'ana.3'], L`Quelle est la limite de $(u_n)$ ? Déterminer le plus petit $n$ tel que $|u_n-2|\le10^{-3}$.`, {
      answer: nb(12),
      hints: [L`$|u_n-2|=\frac4{2^n}$.`],
      solution: L`$u_n\to2$ (chaque réserve tend vers 2 litres). $\frac4{2^n}\le10^{-3}\iff2^n\ge4\,000\iff n\ge\frac{\ln4000}{\ln2}\approx11{,}97$ : $n=12$.`,
    }),
    q('6', 0.5, ['alg.4'], L`Démontrer que $v_n=w_n$ pour tout $n$, puis calculer $v_3$.`, {
      answer: nb('2.25'),
      hints: [L`Récurrence ; puis utilise la somme constante.`],
      solution: L`$v_0=w_0$ et, si $v_n=w_n$, $v_{n+1}=\frac{u_n+w_n}2=\frac{u_n+v_n}2=w_{n+1}$. Donc $v_n=\frac{6-u_n}2=2-2\left(-\frac12\right)^n$ et $v_3=2+\frac14=2{,}25$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Binta sème des graines de gombo. Chaque graine germe avec la probabilité 0,75, indépendamment des autres. Elle sème d'abord 12 graines ; $X$ est le nombre de graines qui germent.`, [
    q('1', 0.5, ['alg.7'], L`Donner la loi de $X$, son espérance et sa variance.`, {
      answer: nbs(['$E(X)=$', '$V(X)=$'], [9, '2.25']),
      hints: [L`Douze épreuves de Bernoulli indépendantes.`],
      solution: L`$X\sim\mathcal B(12\,;0{,}75)$, $E(X)=9$, $V(X)=12\times0{,}75\times0{,}25=2{,}25$.`,
    }),
    q('2', 0.5, ['alg.7'], L`Calculer $P(X=9)$ à $10^{-3}$ près.`, {
      answer: nb('0.258'),
      hints: [L`$\binom{12}9=220$.`],
      solution: L`$220\times0{,}75^9\times0{,}25^3\approx0{,}258$.`,
    }),
    q('3', 0.75, ['alg.7'], L`Calculer la probabilité qu'au moins 10 graines germent, à $10^{-3}$ près.`, {
      answer: nb('0.391'),
      hints: [L`$P(X=10)+P(X=11)+P(X=12)$.`],
      solution: L`$66\times0{,}75^{10}\times0{,}25^2+12\times0{,}75^{11}\times0{,}25+0{,}75^{12}\approx0{,}232+0{,}127+0{,}032=0{,}391$.`,
    }),
    q('4', 1, ['alg.7'], L`Binta veut au moins 10 plants avec une probabilité d'au moins 0,9. On admet que cette probabilité augmente avec le nombre $n$ de graines semées. À l'aide de la calculatrice, déterminer le plus petit $n$ qui convient, en justifiant par deux valeurs encadrantes.`, {
      answer: nb(16),
      hints: [L`Calcule $P(Y\ge10)$ pour $Y\sim\mathcal B(n\,;0{,}75)$ et plusieurs valeurs de $n$.`],
      solution: L`Pour $n=15$ : $P(Y\ge10)\approx0{,}852<0{,}9$ ; pour $n=16$ : $\approx0{,}920\ge0{,}9$. Par croissance, $n=16$.`,
    }),
    q('5', 0.25, ['alg.7'], L`Avec 12 graines, calculer la probabilité qu'au plus 8 graines germent.`, {
      answer: nb('0.351'),
      hints: [L`Utilise la question 3 et l'événement contraire de « au moins 9 ».`],
      solution: L`$P(X\le8)=1-P(X=9)-P(X\ge10)\approx1-0{,}258-0{,}391=0{,}351$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Dans un repère orthonormé, on considère $A(1\,;1)$, $B(5\,;1)$ et $C(1\,;5)$.`, [
    q('1', 0.75, ['geo.5', 'geo.1'], L`Démontrer que le triangle $ABC$ est rectangle en $A$ et en déduire le centre $\Omega$ et le rayon de son cercle circonscrit $\Gamma$.`, {
      answer: nbs(['$x_\\Omega=$', '$y_\\Omega=$', 'rayon'], [3, 3, '2*sqrt(2)']),
      hints: [L`$\overrightarrow{AB}\cdot\overrightarrow{AC}$ ; l'hypoténuse est un diamètre.`],
      solution: L`$\overrightarrow{AB}(4\,;0)\cdot\overrightarrow{AC}(0\,;4)=0$. $[BC]$ est un diamètre : $\Omega(3\,;3)$, rayon $\frac{BC}2=\frac{4\sqrt2}2=2\sqrt2$.`,
    }),
    q('2', 0.5, ['geo.5'], L`Écrire une équation de $\Gamma$ sous la forme $x^2+y^2-6x-6y+c=0$ ; donner $c$.`, {
      answer: nb(10),
      hints: [L`Développe $(x-3)^2+(y-3)^2=8$.`],
      solution: L`$x^2+y^2-6x-6y+18-8=0$ : $c=10$.`,
    }),
    q('3', 0.5, ['geo.4'], L`Soit $G$ le barycentre de $(A,1)$, $(B,1)$, $(C,1)$. Calculer ses coordonnées et démontrer que $A$, $G$ et $\Omega$ sont alignés.`, {
      answer: nbs(['$x_G=$', '$y_G=$'], ['7/3', '7/3']),
      hints: [L`Compare $\overrightarrow{AG}$ et $\overrightarrow{A\Omega}$.`],
      solution: L`$G\left(\frac73\,;\frac73\right)$. $\overrightarrow{AG}\left(\frac43\,;\frac43\right)=\frac23\overrightarrow{A\Omega}$ : alignés (c'est la droite d'Euler, l'orthocentre étant $A$).`,
    }),
    q('4', 0.75, ['geo.5', 'geo.1'], L`Déterminer la tangente à $\Gamma$ en $B$.`, {
      answer: expr('x-4', { label: '$y=$' }),
      hints: [L`Elle est orthogonale à $\overrightarrow{\Omega B}$.`],
      solution: L`$\overrightarrow{\Omega B}(2\,;-2)$ : $2(x-5)-2(y-1)=0$, soit $y=x-4$.`,
    }),
    q('5', 0.5, ['geo.5', 'geo.1'], L`Démontrer que les tangentes à $\Gamma$ en $B$ et en $C$ sont parallèles, et donner l'équation de la tangente en $C$.`, {
      answer: expr('x+4', { label: '$y=$' }),
      hints: [L`$B$ et $C$ sont diamétralement opposés.`],
      solution: L`$[BC]$ est un diamètre : les deux tangentes sont perpendiculaires à $(BC)$, donc parallèles. En $C$ : $\overrightarrow{\Omega C}(-2\,;2)$, $-2(x-1)+2(y-5)=0$, soit $y=x+4$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $]0\,;+\infty[$ par $f(x)=2\ln x-x+\dfrac1x$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.5, ['ana.3'], L`Démontrer que $f\left(\dfrac1x\right)=-f(x)$ pour tout $x>0$.`, {
        solution: L`$f\left(\frac1x\right)=-2\ln x-\frac1x+x=-f(x)$.`,
      }),
      q('A.2', 0.5, ['ana.1', 'ana.3'], L`Déterminer la limite de $f$ en $+\infty$, puis en déduire, avec A.1, sa limite en $0$.`, {
        solution: L`$f(x)=x\left(\frac{2\ln x}x-1+\frac1{x^2}\right)\to-\infty$ en $+\infty$. En $0^+$ : $f(x)=-f\left(\frac1x\right)$ et $\frac1x\to+\infty$, donc $f\to+\infty$.`,
      }),
      q('A.3', 0.5, ['ana.2'], L`Démontrer que $f'(x)=-\dfrac{(x-1)^2}{x^2}$ et en déduire le sens de variation de $f$.`, {
        solution: L`$f'(x)=\frac2x-1-\frac1{x^2}=\frac{2x-x^2-1}{x^2}=-\frac{(x-1)^2}{x^2}\le0$, nul seulement en 1 : $f$ est strictement décroissante.`,
      }),
      q('A.4', 0.5, ['ana.6'], L`Calculer $f''(x)$. Démontrer que $\mathcal C$ a un point d'inflexion en lequel la tangente est horizontale ; donner son abscisse.`, {
        answer: nb(1),
        hints: [L`$f''(x)=-\frac2{x^2}+\frac2{x^3}$.`],
        solution: L`$f''(x)=\frac{2(1-x)}{x^3}$ change de signe en 1 ; $f(1)=0$ et $f'(1)=0$ : la tangente en $(1\,;0)$ est l'axe des abscisses, que $\mathcal C$ traverse.`,
      }),
      q('A.5', 0.75, ['ana.3', 'ana.6'], L`Donner le signe de $f$. En déduire que, pour tout $x>1$, $\ln x<\dfrac12\left(x-\dfrac1x\right)$.`, {
        solution: L`$f$ décroît strictement et $f(1)=0$ : $f>0$ sur $]0\,;1[$, $f<0$ sur $]1\,;+\infty[$. Pour $x>1$ : $2\ln x<x-\frac1x$.`,
      }),
      q('A.6', 0.5, ['ana.1', 'ana.6'], L`Déterminer les limites de $\dfrac{f(x)}x$ et de $f(x)+x$ en $+\infty$. Interpréter.`, {
        answer: choix([L`branche parabolique de direction $y=-x$`, L`asymptote $y=-x$`, L`branche parabolique de direction $(Ox)$`], 0),
        hints: [L`$f(x)+x=2\ln x+\frac1x$.`],
        solution: L`$\frac{f(x)}x\to-1$ mais $f(x)+x=2\ln x+\frac1x\to+\infty$ : branche parabolique de direction la droite $y=-x$.`,
      }),
      q('A.7', 0.5, ['ana.6'], L`Tracer $\mathcal C$.`, {
        solution: L`$\mathcal C$ descend de $+\infty$ (asymptote $x=0$), traverse l'axe en $(1\,;0)$ en y étant tangente, puis descend vers $-\infty$ ; $f(2)=2\ln2-1{,}5\approx-0{,}11$.`,
      }),
      q('A.8', 1.25, ['ana.1', 'ana.3'], L`Démontrer que, pour tout réel $m$, l'équation $f(x)=m$ a une unique solution $x_m$, et que $x_{-m}=\dfrac1{x_m}$.`, {
        hints: [L`Bijection, puis utilise A.1.`],
        solution: L`$f$ est continue, strictement décroissante de $+\infty$ à $-\infty$ : bijection de $]0\,;+\infty[$ sur $\mathbb R$. Et $f\left(\frac1{x_m}\right)=-f(x_m)=-m$, donc $x_{-m}=\frac1{x_m}$ par unicité.`,
      }),
      q('B.1', 0.75, ['ana.4'], L`Calculer l'aire du domaine limité par $\mathcal C$, l'axe des abscisses et les droites $x=1$ et $x=e$ (on rappelle qu'une primitive de $\ln$ est $x\ln x-x$).`, {
        answer: nb('e^2/2-7/2'),
        hints: [L`$f\le0$ sur $[1\,;e]$ : l'aire est $-\int_1^ef$.`],
        solution: L`Primitive : $2(x\ln x-x)-\frac{x^2}2+\ln x$. $\int_1^ef=\left(1-\frac{e^2}2\right)-\left(-2-\frac12\right)=\frac72-\frac{e^2}2$. Aire $\frac{e^2}2-\frac72\approx0{,}19$ u.a.`,
      }),
      q('B.2', 0.5, ['ana.3'], L`Appliquer A.5 à $x=\sqrt2$ pour majorer $\ln2$.`, {
        answer: nb('sqrt(2)/2'),
        hints: [L`$2\ln\sqrt2=\ln2$.`],
        solution: L`$\ln2<\sqrt2-\frac1{\sqrt2}=\frac{\sqrt2}2\approx0{,}707$.`,
      }),
      q('C.1', 1, ['ana.3', 'alg.4'], L`En appliquant A.5 à $x=\sqrt{\dfrac{n+1}n}$, démontrer que $\ln\left(1+\dfrac1n\right)<\dfrac1{\sqrt{n(n+1)}}$ pour tout $n\ge1$.`, {
        solution: L`$x>1$, $2\ln x=\ln\frac{n+1}n$ et $x-\frac1x=\frac{(n+1)-n}{\sqrt{n(n+1)}}=\frac1{\sqrt{n(n+1)}}$.`,
      }),
      q('C.2', 1, ['alg.4', 'ana.1'], L`On pose $T_n=\displaystyle\sum_{k=1}^n\frac1{\sqrt{k(k+1)}}$. Démontrer que $T_n>\ln(n+1)$ et en déduire la limite de $(T_n)$.`, {
        answer: choix([L`$+\infty$`, '1', '2'], 0),
        hints: [L`Somme les inégalités de C.1 : les logarithmes se télescopent.`],
        solution: L`$\sum_{k=1}^n\ln\frac{k+1}k=\ln(n+1)<T_n$, et $\ln(n+1)\to+\infty$ : $T_n\to+\infty$.`,
      }),
      q('C.3', 0.75, ['alg.4', 'ana.3'], L`Calculer $T_3$ à $10^{-3}$ près et vérifier l'inégalité de C.2 pour $n=3$.`, {
        answer: nb('1/sqrt(2)+1/sqrt(6)+1/sqrt(12)'),
        hints: [L`$T_3=\frac1{\sqrt2}+\frac1{\sqrt6}+\frac1{\sqrt{12}}$.`],
        solution: L`$T_3\approx0{,}707+0{,}408+0{,}289=1{,}404>\ln4\approx1{,}386$.`,
      }),
      q('C.4', 1, ['alg.4', 'ana.1'], L`Démontrer que $\sqrt k-\sqrt{k-1}\ge\dfrac1{2\sqrt k}$ pour $k\ge1$, puis que $T_n\le2\sqrt n-1$.`, {
        hints: [L`$\sqrt k-\sqrt{k-1}=\frac1{\sqrt k+\sqrt{k-1}}$ ; et $\frac1{\sqrt{k(k+1)}}\le\frac1{\sqrt k}$.`],
        solution: L`$\sqrt k+\sqrt{k-1}\le2\sqrt k$ donne l'inégalité. Pour $k\ge2$ : $\frac1{\sqrt{k(k+1)}}\le\frac1{\sqrt k}\le2\left(\sqrt k-\sqrt{k-1}\right)$ ; et le premier terme vaut $\frac1{\sqrt2}\le1$. Par télescopage, $T_n\le1+2\left(\sqrt n-1\right)=2\sqrt n-1$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 8: 'Partie B : aire et une majoration', 10: 'Partie C : une somme qui diverge' },
  ),
])
