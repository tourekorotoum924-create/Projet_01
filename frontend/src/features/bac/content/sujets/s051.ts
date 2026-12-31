import { L, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S051 = sujet(51, 'Bac blanc : matrice tridiagonale d’ordre 3, parabole définie par foyer et directrice, densité en sinus et fonction ln x / x²', 2, [
  partie('Exercice 1', 4, L`On considère les matrices $A=\begin{pmatrix}2&-1&0\\-1&2&-1\\0&-1&2\end{pmatrix}$ et $B=\begin{pmatrix}3&2&1\\2&4&2\\1&2&3\end{pmatrix}$.`, [
    q('1', 0.5, ['alg.8'], L`Calculer le déterminant de $A$.`, {
      answer: nb(4),
      hints: [L`Développe selon la première ligne.`],
      solution: L`$\det A=2(4-1)+1\times(-2-0)+0=6-2=4$.`,
    }),
    q('2', 1, ['alg.8'], L`Calculer $AB$. En déduire que $A$ est inversible et exprimer $A^{-1}$ à l'aide de $B$.`, {
      solution: L`$AB=4I_3$ (calcul ligne par colonne). Donc $A\left(\frac14B\right)=I_3$ : $A$ est inversible et $A^{-1}=\frac14B$.`,
    }),
    q('3', 0.75, ['alg.8'], L`Résoudre le système $\begin{cases}2x-y=1\\-x+2y-z=0\\-y+2z=1\end{cases}$.`, {
      answer: nbs(['$x=$', '$y=$', '$z=$'], [1, 1, 1]),
      hints: [L`$X=A^{-1}\begin{pmatrix}1\\0\\1\end{pmatrix}$.`],
      solution: L`$X=\frac14B\begin{pmatrix}1\\0\\1\end{pmatrix}=\frac14\begin{pmatrix}4\\4\\4\end{pmatrix}$ : $x=y=z=1$.`,
    }),
    q('4', 0.75, ['alg.8'], L`Résoudre de même $AX=\begin{pmatrix}0\\0\\4\end{pmatrix}$.`, {
      answer: nbs(['$x=$', '$y=$', '$z=$'], [1, 2, 3]),
      hints: [L`Seule la troisième colonne de $B$ intervient.`],
      solution: L`$X=\frac14\times4\begin{pmatrix}1\\2\\3\end{pmatrix}=\begin{pmatrix}1\\2\\3\end{pmatrix}$.`,
    }),
    q('5', 0.5, ['alg.8'], L`Vérifier que $x(2x-y)+y(-x+2y-z)+z(-y+2z)=x^2+(x-y)^2+(y-z)^2+z^2$. En déduire, sans calculer de déterminant, que le système $AX=0$ n'a que la solution nulle.`, {
      solution: L`Les deux membres valent $2x^2+2y^2+2z^2-2xy-2yz$. Si $AX=0$, chacune des trois parenthèses du membre de gauche est nulle, donc la somme de carrés est nulle : $x=0$, $y=x$, $z=y$, d'où $X=0$.`,
    }),
    q('6', 0.5, ['alg.8'], L`Démontrer que si les coordonnées de $Y$ sont positives, celles de la solution $X$ de $AX=Y$ le sont aussi.`, {
      solution: L`$X=A^{-1}Y=\frac14BY$ et tous les coefficients de $B$ sont positifs : chaque coordonnée de $X$ est une somme de produits positifs.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Dans un repère orthonormé, on considère le point $F(1\,;2)$ et la droite $\mathcal D$ d'équation $y=-2$. On note $\mathcal P$ l'ensemble des points équidistants de $F$ et de $\mathcal D$.`, [
    q('1', 0.75, ['geo.6'], L`Démontrer que $\mathcal P$ est la parabole d'équation $y=\dfrac{(x-1)^2}8$.`, {
      answer: expr('(x-1)^2/8', { label: '$y=$' }),
      hints: [L`$MF^2=d(M,\mathcal D)^2$ avec $d(M,\mathcal D)=|y+2|$.`],
      solution: L`$(x-1)^2+(y-2)^2=(y+2)^2\iff(x-1)^2=8y$.`,
    }),
    q('2', 0.25, ['geo.6'], L`Donner le sommet $S$ et l'axe de $\mathcal P$.`, {
      answer: nbs(['$x_S=$', '$y_S=$'], [1, 0]),
      hints: [L`Le sommet est le milieu entre $F$ et $\mathcal D$ sur l'axe.`],
      solution: L`Sommet $S(1\,;0)$, axe $x=1$.`,
    }),
    q('3', 0.5, ['geo.6'], L`Soit $P$ le point de $\mathcal P$ d'abscisse 5. Calculer $PF$ sans racine carrée.`, {
      answer: nb(4),
      hints: [L`Utilise la définition par foyer et directrice.`],
      solution: L`$y_P=2$, et $PF=d(P,\mathcal D)=2+2=4$.`,
    }),
    q('4', 0.5, ['geo.6', 'ana.2'], L`Déterminer la tangente $T$ à $\mathcal P$ en $P$.`, {
      answer: expr('x-3', { label: '$y=$' }),
      hints: [L`Dérive $\frac{(x-1)^2}8$.`],
      solution: L`Pente $\frac{5-1}4=1$ : $y=x-5+2=x-3$.`,
    }),
    q('5', 0.5, ['geo.6', 'geo.1'], L`Soit $H$ le projeté orthogonal de $P$ sur $\mathcal D$. Démontrer que $T$ est la médiatrice de $[FH]$.`, {
      solution: L`$H(5\,;-2)$, milieu de $[FH]$ : $(3\,;0)$, qui est sur $T$. $\overrightarrow{FH}(4\,;-4)$ est orthogonal au vecteur directeur $(1\,;1)$ de $T$. (Propriété optique de la parabole.)`,
    }),
    q('6', 0.5, ['geo.6'], L`La tangente $T$ coupe l'axe de $\mathcal P$ en $K$. Donner l'ordonnée de $K$ et vérifier que le triangle $FPK$ est isocèle en $F$.`, {
      answer: nb(-2),
      hints: [L`L'axe est la droite $x=1$.`],
      solution: L`$K(1\,;-2)$ et $FK=4=FP$ : $FPK$ est isocèle en $F$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`La durée $X$ (en heures) d'une tâche suit une loi de densité $f(t)=k\sin t$ sur $[0\,;\pi]$ (et 0 ailleurs).`, [
    q('1', 0.5, ['alg.9', 'ana.4'], L`Déterminer $k$.`, {
      answer: nb('0.5'),
      hints: [L`$\int_0^\pi\sin t\,dt=2$.`],
      solution: L`$2k=1$ donc $k=\frac12$.`,
    }),
    q('2', 0.5, ['alg.9'], L`Calculer $P\left(X\le\frac\pi3\right)$.`, {
      answer: nb('0.25'),
      hints: [L`Une primitive de $\frac12\sin t$ est $-\frac12\cos t$.`],
      solution: L`$\frac12\left(1-\cos\frac\pi3\right)=\frac14$.`,
    }),
    q('3', 1, ['alg.9', 'ana.4'], L`À l'aide d'une intégration par parties, calculer $E(X)=\displaystyle\int_0^\pi\frac t2\sin t\,dt$. Pouvait-on le prévoir ?`, {
      answer: nb('pi/2'),
      hints: [L`$u=t$, $v'=\sin t$.`],
      solution: L`$\int_0^\pi t\sin t\,dt=[-t\cos t]_0^\pi+\int_0^\pi\cos t\,dt=\pi$ ; $E(X)=\frac\pi2$. Prévisible : la densité est symétrique par rapport à $\frac\pi2$.`,
    }),
    q('4', 0.5, ['alg.9', 'alg.7'], L`Calculer $P\left(X>\frac\pi2\mid X>\frac\pi3\right)$.`, {
      answer: nb('2/3'),
      hints: [L`L'événement $X>\frac\pi2$ est inclus dans $X>\frac\pi3$.`],
      solution: L`$\frac{P(X>\pi/2)}{P(X>\pi/3)}=\frac{1/2}{3/4}=\frac23$.`,
    }),
    q('5', 0.5, ['alg.9'], L`Démontrer que, pour tout $a\in\left[0\,;\frac\pi2\right]$, $P\left(X\le\frac\pi2-a\right)=P\left(X\ge\frac\pi2+a\right)$. Interpréter.`, {
      solution: L`$P\left(X\le\frac\pi2-a\right)=\frac12\left(1-\cos\left(\frac\pi2-a\right)\right)=\frac12(1-\sin a)$ et $P\left(X\ge\frac\pi2+a\right)=\frac12\left(\cos\left(\frac\pi2+a\right)+1\right)=\frac12(1-\sin a)$. La loi est symétrique par rapport à $\frac\pi2$ : c'est aussi la médiane.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $]0\,;+\infty[$ par $f(x)=\dfrac{\ln x}{x^2}$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.5, ['ana.1', 'ana.3'], L`Déterminer les limites de $f$ en $0$ et en $+\infty$. Interpréter.`, {
        solution: L`En $0^+$ : $\ln x\to-\infty$ et $\frac1{x^2}\to+\infty$, donc $f\to-\infty$ (asymptote $x=0$). En $+\infty$ : $f(x)=\frac{\ln x}x\times\frac1x\to0$ (asymptote $y=0$).`,
      }),
      q('A.2', 0.75, ['ana.2', 'ana.3'], L`Démontrer que $f'(x)=\dfrac{1-2\ln x}{x^3}$, dresser le tableau de variations et donner le maximum de $f$.`, {
        answer: nb('1/(2*e)'),
        hints: [L`$f'$ s'annule en $\sqrt e$.`],
        solution: L`$f'(x)=\frac{\frac1x x^2-2x\ln x}{x^4}=\frac{1-2\ln x}{x^3}$ : $f$ croît sur $]0\,;\sqrt e]$, décroît ensuite. Maximum $f(\sqrt e)=\frac{1/2}{e}=\frac1{2e}$.`,
      }),
      q('A.3', 0.5, ['ana.2'], L`Déterminer la tangente $T$ à $\mathcal C$ au point où elle coupe l'axe des abscisses.`, {
        answer: expr('x-1', { label: '$y=$' }),
        hints: [L`$f(x)=0\iff x=1$.`],
        solution: L`$f(1)=0$ et $f'(1)=1$ : $y=x-1$.`,
      }),
      q('A.4', 0.5, ['ana.6'], L`On admet que $f''(x)=\dfrac{6\ln x-5}{x^4}$. Déterminer l'abscisse du point d'inflexion.`, {
        answer: nb('e^(5/6)'),
        hints: [L`$f''$ change de signe quand $6\ln x=5$.`],
        solution: L`$x=e^{5/6}\approx2{,}30$.`,
      }),
      q('A.5', 0.75, ['ana.3', 'ana.6'], L`En utilisant $\ln x\le x-1$, démontrer que $f(x)\le\dfrac1x-\dfrac1{x^2}$ pour tout $x>0$.`, {
        solution: L`On divise $\ln x\le x-1$ par $x^2>0$ : $f(x)\le\frac{x-1}{x^2}=\frac1x-\frac1{x^2}$.`,
      }),
      q('A.6', 0.5, ['ana.6'], L`Tracer $\mathcal C$ et $T$.`, {
        solution: L`$\mathcal C$ monte depuis $-\infty$, coupe l'axe en 1 avec la pente 1, atteint $\left(\sqrt e\,;0{,}18\right)$, puis redescend vers 0 en changeant de concavité vers $x\approx2{,}3$.`,
      }),
      q('B.1', 1, ['ana.4'], L`À l'aide d'une intégration par parties, calculer $I(x)=\displaystyle\int_1^x f(t)\,dt$ pour $x>1$.`, {
        answer: expr('1-(ln(x)+1)/x', { domain: [1.5, 10], label: '$I(x)=$' }),
        hints: [L`$u=\ln t$ et $v'=\frac1{t^2}$, donc $v=-\frac1t$.`],
        solution: L`$I(x)=\left[-\frac{\ln t}t\right]_1^x+\int_1^x\frac{dt}{t^2}=-\frac{\ln x}x-\frac1x+1$.`,
      }),
      q('B.2', 0.5, ['ana.1', 'ana.4'], L`Calculer la limite de $I(x)$ quand $x\to+\infty$ et interpréter.`, {
        answer: nb(1),
        hints: [L`$\frac{\ln x}x\to0$.`],
        solution: L`$I(x)\to1$ : l'aire sous $\mathcal C$ entre 1 et $x$ tend vers 1 quand $x\to+\infty$ : elle reste bornée bien que le domaine soit illimité.`,
      }),
      q('B.3', 1, ['ana.4', 'ana.6'], L`À l'aide de A.5, démontrer que $I(x)\le\ln x+\dfrac1x-1$ pour tout $x\ge1$, puis calculer $I(e)$ et vérifier l'inégalité pour $x=e$.`, {
        answer: nb('1-2/e'),
        hints: [L`Intègre $f(t)\le\frac1t-\frac1{t^2}$ entre 1 et $x$.`],
        solution: L`Par croissance de l'intégrale, $I(x)\le\left[\ln t+\frac1t\right]_1^x=\ln x+\frac1x-1$. $I(e)=1-\frac2e\approx0{,}264$ et $\ln e+\frac1e-1\approx0{,}368$ : l'inégalité est vérifiée.`,
      }),
      q('C.1', 1, ['ana.4', 'ana.6'], L`Justifier que $f$ est décroissante sur $[2\,;+\infty[$, puis que pour tout entier $k\ge2$ : $f(k+1)\le\displaystyle\int_k^{k+1}f(x)\,dx\le f(k)$.`, {
        solution: L`$2>\sqrt e\approx1{,}65$. Sur $[k\,;k+1]$, $f(k+1)\le f(x)\le f(k)$ ; on intègre sur un intervalle de longueur 1.`,
      }),
      q('C.2', 1.25, ['alg.4', 'ana.4'], L`On pose $S_n=\displaystyle\sum_{k=1}^nf(k)$. Démontrer que $(S_n)$ est croissante et que $S_n\le f(2)+\displaystyle\lim_{x\to+\infty}\int_2^xf(t)\,dt$, c'est-à-dire $S_n\le\dfrac{3\ln2+2}4$. Que peut-on en conclure ?`, {
        answer: nb('(3*ln(2)+2)/4'),
        hints: [L`Pour $k\ge3$, $f(k)\le\int_{k-1}^kf$ ; puis $\int_2^nf\le\lim_{x\to+\infty}\bigl(I(x)-I(2)\bigr)$.`],
        solution: L`$S_{n+1}-S_n=f(n+1)\ge0$. $f(1)=0$ et $\sum_{k=3}^nf(k)\le\int_2^nf\le1-I(2)=\frac{1+\ln2}2$. Donc $S_n\le\frac{\ln2}4+\frac{1+\ln2}2=\frac{3\ln2+2}4\approx1{,}02$. Croissante et majorée : $(S_n)$ converge (vers environ 0,937).`,
      }),
      q('C.3', 0.75, ['ana.1', 'ana.6'], L`Discuter, suivant le réel $m$, le nombre de solutions de l'équation $f(x)=m$. Donner ce nombre pour $m=0{,}1$.`, {
        answer: nb(2),
        hints: [L`Compare $m$ au maximum et utilise le théorème des valeurs intermédiaires sur chaque intervalle de monotonie.`],
        solution: L`Si $m\le0$ : une solution (dans $]0\,;1]$). Si $0<m<\frac1{2e}$ : deux solutions, une de chaque côté de $\sqrt e$. Si $m=\frac1{2e}$ : une. Si $m>\frac1{2e}$ : aucune. Pour $m=0{,}1<0{,}184$ : deux solutions.`,
      }),
      q('C.4', 1, ['ana.3', 'ana.4'], L`Démontrer que $\ln x\le\dfrac xe$ pour tout $x>0$ (étudier la tangente à la courbe de $\ln$ en $e$). En déduire que $f(x)\le\dfrac1{ex}$.`, {
        hints: [L`La fonction $\ln$ est concave ; sa tangente en $e$ a pour équation $y=\frac xe$.`],
        solution: L`$\ln$ est concave, donc sous sa tangente en $e$ : $y=\frac1e(x-e)+1=\frac xe$. On divise par $x^2>0$ : $f(x)\le\frac1{ex}$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 6: 'Partie B : intégrales', 9: 'Partie C : une somme et une équation' },
  ),
])
