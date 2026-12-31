import { L, cx, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S032 = sujet(32, 'Bac blanc : polynôme à coefficients complexes, barycentre dans l’espace, deux droites de régression et y″ + 4y = 0', 2, [
  partie('Exercice 1', 4, L`Le plan complexe est rapporté à un repère orthonormé direct. On considère le polynôme $P(z)=z^3-(4+i)z^2+(13+4i)z-13i$.`, [
    q('1', 0.5, ['alg.2'], L`Vérifier que $i$ est une racine de $P$.`, {
      solution: L`$i^3=-i$, $i^2=-1$ : $P(i)=-i+(4+i)+(13+4i)i-13i=-i+4+i+13i-4-13i=0$.`,
    }),
    q('2', 1, ['alg.2', 'alg.1'], L`Déterminer les réels $b$ et $c$ tels que $P(z)=(z-i)(z^2+bz+c)$.`, {
      answer: nbs(['$b=$', '$c=$'], [-4, 13]),
      hints: [L`Développe et identifie le coefficient de $z^2$ et le terme constant.`],
      solution: L`$(z-i)(z^2+bz+c)=z^3+(b-i)z^2+(c-ib)z-ic$. Par identification : $b-i=-(4+i)$, donc $b=-4$ ; $-ic=-13i$, donc $c=13$. Vérification : $c-ib=13+4i$.`,
    }),
    q('3', 0.75, ['alg.2', 'alg.1'], L`Résoudre dans $\mathbb C$ l'équation $P(z)=0$. Donner la solution de partie imaginaire strictement positive différente de $i$.`, {
      answer: cx(2, 3),
      hints: [L`$z^2-4z+13=0$ : $\Delta=-36$.`],
      solution: L`$\Delta=16-52=-36=(6i)^2$ : $z=2\pm3i$. Solutions : $i$, $2+3i$, $2-3i$.`,
    }),
    q('4', 0.75, ['alg.2', 'geo.1'], L`On note $A$, $B$, $C$ les points d'affixes $i$, $2+3i$, $2-3i$. Calculer l'aire du triangle $ABC$.`, {
      answer: nb(6),
      hints: [L`$[BC]$ est sur la droite $x=2$ : prends-le pour base.`],
      solution: L`$BC=6$ et la distance de $A$ à la droite $x=2$ vaut 2 : aire $=\frac{6\times2}2=6$.`,
    }),
    q('5', 1, ['alg.2', 'geo.5'], L`Déterminer le centre et le rayon du cercle passant par $A$, $B$ et $C$. Donner l'abscisse du centre et le rayon.`, {
      answer: nbs(['abscisse du centre', 'rayon'], [3, 'sqrt(10)']),
      hints: [L`Le centre est sur la médiatrice de $[BC]$, c'est-à-dire l'axe des abscisses : centre $(a\,;0)$.`],
      solution: L`Centre $\Omega(a\,;0)$ avec $\Omega A=\Omega B$ : $a^2+1=(a-2)^2+9\iff4a=12\iff a=3$. Rayon $\sqrt{9+1}=\sqrt{10}$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`L'espace est muni d'un repère orthonormé. On considère les points $A(2\,;0\,;1)$, $B(0\,;4\,;-1)$ et $C(1\,;1\,;3)$, et $G$ le barycentre de $(A,1)$, $(B,1)$, $(C,2)$.`, [
    q('1', 0.75, ['geo.4', 'geo.3'], L`Déterminer les coordonnées de $G$.`, {
      answer: nbs(['$x_G=$', '$y_G=$', '$z_G=$'], [1, '1.5', '1.5']),
      hints: [L`$x_G=\dfrac{x_A+x_B+2x_C}4$.`],
      solution: L`$G\left(\frac{2+0+2}4\,;\frac{0+4+2}4\,;\frac{1-1+6}4\right)=(1\,;1{,}5\,;1{,}5)$.`,
    }),
    q('2', 1, ['geo.4', 'geo.3'], L`Déterminer l'ensemble $\mathcal S$ des points $M$ tels que $\left\|\overrightarrow{MA}+\overrightarrow{MB}+2\overrightarrow{MC}\right\|=\left\|\overrightarrow{MA}-\overrightarrow{MB}\right\|$. Donner son rayon.`, {
      answer: nb('sqrt(6)/2'),
      hints: [L`$\overrightarrow{MA}+\overrightarrow{MB}+2\overrightarrow{MC}=4\overrightarrow{MG}$ et $\overrightarrow{MA}-\overrightarrow{MB}=\overrightarrow{BA}$.`],
      solution: L`$4MG=AB=\sqrt{4+16+4}=2\sqrt6$, soit $MG=\frac{\sqrt6}2$ : $\mathcal S$ est la sphère de centre $G$ et de rayon $\frac{\sqrt6}2$.`,
    }),
    q('3', 1, ['geo.4', 'geo.3', 'geo.1'], L`Déterminer l'ensemble $\mathcal P$ des points $M$ tels que $\left(\overrightarrow{MA}+\overrightarrow{MB}+2\overrightarrow{MC}\right)\cdot\left(\overrightarrow{MA}-\overrightarrow{MB}\right)=0$, sous la forme $x-2y+z=d$. Donner $d$.`, {
      answer: nb('-0.5'),
      hints: [L`La condition s'écrit $\overrightarrow{MG}\cdot\overrightarrow{BA}=0$.`],
      solution: L`$4\overrightarrow{MG}\cdot\overrightarrow{BA}=0$ : $\mathcal P$ est le plan passant par $G$ et de vecteur normal $\overrightarrow{BA}(2\,;-4\,;2)$, soit $x-2y+z=d$ avec $d=1-3+1{,}5=-0{,}5$.`,
    }),
    q('4', 0.25, ['geo.3'], L`Quelle est la nature de l'intersection de $\mathcal S$ et $\mathcal P$ ?`, {
      solution: L`$G\in\mathcal P$ : $\mathcal P$ passe par le centre de $\mathcal S$, l'intersection est un grand cercle, de centre $G$ et de rayon $\frac{\sqrt6}2$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`On donne la série statistique double :

$x_i$ : 2, 4, 6, 8, 10
$y_i$ : 3,1 ; 4,8 ; 7,2 ; 8,9 ; 11,0

On donne $V(x)=8$, $V(y)=7{,}94$ et $\operatorname{cov}(x,y)=7{,}96$.`, [
    q('1', 0.5, ['alg.6'], L`Calculer les coordonnées du point moyen $G$.`, {
      answer: nbs(['$\\bar x=$', '$\\bar y=$'], [6, 7]),
      hints: [L`Fais la moyenne de chaque ligne.`],
      solution: L`$\bar x=\frac{30}5=6$ et $\bar y=\frac{35}5=7$.`,
    }),
    q('2', 1, ['alg.6'], L`Déterminer la droite de régression $D_1$ de $y$ en $x$ : $y=ax+b$.`, {
      answer: nbs(['$a=$', '$b=$'], ['0.995', '1.03']),
      hints: [L`$a=\dfrac{\operatorname{cov}(x,y)}{V(x)}$ et $b=\bar y-a\bar x$.`],
      solution: L`$a=\frac{7{,}96}8=0{,}995$ et $b=7-0{,}995\times6=1{,}03$.`,
    }),
    q('3', 0.75, ['alg.6'], L`Déterminer la droite de régression $D_2$ de $x$ en $y$ : $x=a'y+b'$ ($a'$ à $10^{-3}$ près, $b'$ à $10^{-2}$ près, calculé avec la valeur exacte de $a'$).`, {
      answer: nbs(["$a'=$", "$b'=$"], ['1.0025', '-1.019']),
      hints: [L`$a'=\dfrac{\operatorname{cov}(x,y)}{V(y)}$ et $b'=\bar x-a'\bar y$.`],
      solution: L`$a'=\frac{7{,}96}{7{,}94}\approx1{,}003$ et $b'=6-a'\times7\approx-1{,}018$.`,
    }),
    q('4', 0.75, ['alg.6'], L`Démontrer que $aa'=r^2$, où $r$ est le coefficient de corrélation linéaire, puis calculer $r$ (à $10^{-4}$ près). Quel est le point commun à $D_1$ et $D_2$ ?`, {
      answer: nb('0.9988'),
      hints: [L`$r=\dfrac{\operatorname{cov}(x,y)}{\sqrt{V(x)V(y)}}$.`],
      solution: L`$aa'=\dfrac{\operatorname{cov}^2}{V(x)V(y)}=r^2$. $r=\dfrac{7{,}96}{\sqrt{8\times7{,}94}}\approx0{,}9988$ ($r>0$ comme la covariance). Les deux droites passent par $G(6\,;7)$, et elles sont presque confondues car $r^2$ est proche de 1.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère l'équation différentielle $(E)$ : $y''+4y=0$, où $y$ est une fonction deux fois dérivable sur $\mathbb R$.`,
    [
      q('A.1', 0.5, ['ana.5'], L`Donner la forme générale des solutions de $(E)$.`, {
        solution: L`$y''+\omega^2y=0$ avec $\omega=2$ : $y(x)=\alpha\cos2x+\beta\sin2x$, $\alpha,\beta\in\mathbb R$.`,
      }),
      q('A.2', 0.5, ['ana.5'], L`Déterminer la solution $f$ telle que $f(0)=1$ et $f'(0)=2\sqrt3$.`, {
        answer: expr('cos(2x)+sqrt(3)sin(2x)', { label: '$f(x)=$' }),
        hints: [L`$f(0)=\alpha$ et $f'(0)=2\beta$.`],
        solution: L`$\alpha=1$ et $2\beta=2\sqrt3$, $\beta=\sqrt3$ : $f(x)=\cos2x+\sqrt3\sin2x$.`,
      }),
      q('A.3', 0.5, ['ana.5', 'alg.3'], L`Démontrer que, pour tout réel $x$, $f(x)=2\cos\left(2x-\frac\pi3\right)$.`, {
        solution: L`$2\cos\left(2x-\frac\pi3\right)=2\left(\cos2x\cos\frac\pi3+\sin2x\sin\frac\pi3\right)=\cos2x+\sqrt3\sin2x$.`,
      }),
      q('B.1', 0.5, ['ana.6'], L`Démontrer que $f$ est périodique de période $\pi$. Sur quel intervalle suffit-il de l'étudier ?`, {
        solution: L`$f(x+\pi)=2\cos\left(2x+2\pi-\frac\pi3\right)=f(x)$. Il suffit de l'étudier sur un intervalle de longueur $\pi$, par exemple $[0\,;\pi]$.`,
      }),
      q('B.2', 0.25, ['ana.2'], L`Calculer $f'(x)$.`, {
        answer: expr('-4sin(2x-pi/3)', { label: "$f'(x)=$" }),
        hints: [L`$(\cos u)'=-u'\sin u$.`],
        solution: L`$f'(x)=-4\sin\left(2x-\frac\pi3\right)$.`,
      }),
      q('B.3', 1, ['ana.6'], L`Dresser le tableau de variations de $f$ sur $[0\,;\pi]$. Donner les abscisses du maximum et du minimum.`, {
        answer: nbs(['abscisse du maximum', 'abscisse du minimum'], ['pi/6', '2pi/3']),
        hints: [L`Pour $x\in[0\,;\pi]$, $2x-\frac\pi3\in\left[-\frac\pi3\,;\frac{5\pi}3\right]$ : étudie le signe du sinus.`],
        solution: L`$\sin\left(2x-\frac\pi3\right)<0$ pour $2x-\frac\pi3\in\left[-\frac\pi3\,;0\right[$, $>0$ sur $]0\,;\pi[$, $<0$ sur $\left]\pi\,;\frac{5\pi}3\right]$. $f$ croît sur $\left[0\,;\frac\pi6\right]$, décroît sur $\left[\frac\pi6\,;\frac{2\pi}3\right]$, croît sur $\left[\frac{2\pi}3\,;\pi\right]$. Maximum $f\left(\frac\pi6\right)=2$, minimum $f\left(\frac{2\pi}3\right)=-2$.`,
      }),
      q('B.4', 0.5, ['ana.6', 'alg.3'], L`Résoudre l'équation $f(x)=1$ sur $[0\,;\pi]$.`, {
        answer: nbs(['', '', ''], [0, 'pi/3', 'pi'], true),
        hints: [L`$\cos\left(2x-\frac\pi3\right)=\frac12\iff2x-\frac\pi3=\pm\frac\pi3+2k\pi$.`],
        solution: L`$2x-\frac\pi3=\frac\pi3+2k\pi$ donne $x=\frac\pi3+k\pi$ ; $2x-\frac\pi3=-\frac\pi3+2k\pi$ donne $x=k\pi$. Sur $[0\,;\pi]$ : $0$, $\frac\pi3$, $\pi$.`,
      }),
      q('B.5', 0.5, ['ana.2'], L`Déterminer une équation de la tangente à la courbe de $f$ au point d'abscisse 0. Donner $y=\ldots$`, {
        answer: expr('2sqrt(3)x+1', { label: '$y=$' }),
        hints: [L`$f(0)=1$ et $f'(0)=2\sqrt3$.`],
        solution: L`$y=2\sqrt3x+1$.`,
      }),
      q('B.6', 0.5, ['ana.6'], L`Résoudre dans $\mathbb R$ l'équation $f(x)=2$.`, {
        solution: L`$\cos\left(2x-\frac\pi3\right)=1\iff2x-\frac\pi3=2k\pi\iff x=\frac\pi6+k\pi$, $k\in\mathbb Z$.`,
      }),
      q('B.7', 0.5, ['ana.6'], L`Tracer la courbe de $f$ sur $[0\,;\pi]$, avec sa tangente en 0.`, {
        solution: L`Sinusoïde d'amplitude 2 : départ en $(0\,;1)$ avec la pente $2\sqrt3\approx3{,}46$, maximum $\left(\frac\pi6\,;2\right)$, zéros en $\frac{5\pi}{12}$ et $\frac{11\pi}{12}$, minimum $\left(\frac{2\pi}3\,;-2\right)$, retour en $(\pi\,;1)$.`,
      }),
      q('B.8', 1.25, ['ana.1', 'ana.6'], L`Démontrer que l'équation $f(x)=x$ admet une unique solution $\ell$ dans $\left[0\,;\frac\pi2\right]$, et que $1<\ell<1{,}1$.`, {
        solution: L`Sur $\left[0\,;\frac\pi6\right]$, $f(x)\ge1$ (car $f$ y croît de 1 à 2) et $x\le\frac\pi6<1$ : pas de solution. Sur $\left[\frac\pi6\,;\frac\pi2\right]$, $\psi(x)=f(x)-x$ est continue et strictement décroissante ($f$ décroît), avec $\psi\left(\frac\pi6\right)=2-\frac\pi6>0$ et $\psi\left(\frac\pi2\right)=-1-\frac\pi2<0$ : une unique solution $\ell$. $f(1)\approx1{,}159>1$ et $f(1{,}1)\approx0{,}812<1{,}1$ : $1<\ell<1{,}1$.`,
      }),
      q('C.1', 0.75, ['ana.4'], L`Vérifier que $F(x)=\sin\left(2x-\frac\pi3\right)$ est une primitive de $f$, puis calculer $\displaystyle\int_0^{\pi/6}f(x)\,dx$.`, {
        answer: nb('sqrt(3)/2'),
        hints: [L`$F\left(\frac\pi6\right)-F(0)$.`],
        solution: L`$F'(x)=2\cos\left(2x-\frac\pi3\right)=f(x)$. $F\left(\frac\pi6\right)-F(0)=\sin0-\sin\left(-\frac\pi3\right)=\frac{\sqrt3}2$.`,
      }),
      q('C.2', 0.25, ['ana.4'], L`Calculer la valeur moyenne de $f$ sur $[0\,;\pi]$.`, {
        answer: nb(0),
        hints: [L`$F(\pi)-F(0)$.`],
        solution: L`$\frac1\pi\left(F(\pi)-F(0)\right)=\frac1\pi\left(\sin\frac{5\pi}3-\sin\left(-\frac\pi3\right)\right)=0$.`,
      }),
      q('C.3', 0.75, ['ana.4'], L`Calculer l'aire totale, en unités d'aire, du domaine limité par la courbe de $f$ et l'axe des abscisses sur $[0\,;\pi]$.`, {
        answer: nb(4),
        hints: [L`Découpe aux zéros $\frac{5\pi}{12}$ et $\frac{11\pi}{12}$ et utilise $F$.`],
        solution: L`$F\left(\frac{5\pi}{12}\right)=\sin\frac\pi2=1$, $F\left(\frac{11\pi}{12}\right)=\sin\frac{3\pi}2=-1$, $F(0)=F(\pi)=-\frac{\sqrt3}2$. Aire $=\left(1+\frac{\sqrt3}2\right)+2+\left(1-\frac{\sqrt3}2\right)=4$.`,
      }),
      q('C.4', 0.75, ['ana.4', 'alg.3'], L`Démontrer que $f(x)^2=2+2\cos\left(4x-\frac{2\pi}3\right)$, puis calculer la valeur moyenne de $f^2$ sur $[0\,;\pi]$.`, {
        answer: nb(2),
        hints: [L`$\cos^2u=\frac{1+\cos2u}2$.`],
        solution: L`$f^2=4\cos^2\left(2x-\frac\pi3\right)=2\left(1+\cos\left(4x-\frac{2\pi}3\right)\right)$. Une primitive de $\cos\left(4x-\frac{2\pi}3\right)$ est $\frac14\sin\left(4x-\frac{2\pi}3\right)$, qui prend la même valeur en 0 et en $\pi$ : la valeur moyenne vaut 2.`,
      }),
      q('C.5', 1, ['alg.4', 'ana.2'], L`Démontrer par récurrence que, pour tout entier naturel $n$, la dérivée $n$-ième de $f$ est $f^{(n)}(x)=2^{n+1}\cos\left(2x-\frac\pi3+\frac{n\pi}2\right)$.`, {
        solution: L`Pour $n=0$ : $f(x)=2\cos\left(2x-\frac\pi3\right)$. Si c'est vrai au rang $n$ : $f^{(n+1)}(x)=-2^{n+2}\sin\left(2x-\frac\pi3+\frac{n\pi}2\right)=2^{n+2}\cos\left(2x-\frac\pi3+\frac{n\pi}2+\frac\pi2\right)$, car $-\sin u=\cos\left(u+\frac\pi2\right)$.`,
      }),
    ],
    { 0: 'Partie A : résolution de (E)', 3: 'Partie B : étude de f', 11: 'Partie C : intégrales et dérivées successives' },
  ),
])
