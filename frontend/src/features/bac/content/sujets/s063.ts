import { L, choix, cx, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S063 = sujet(63, 'Bac blanc : équation x² − 2y² = 1 et matrice, intersection de deux plans, lieux définis par un quotient complexe et fonction ln(eˣ − x)', 2, [
  partie('Exercice 1', 4, L`On cherche des couples d'entiers naturels $(x\,;y)$ tels que $x^2-2y^2=1$. On note $M=\begin{pmatrix}3&4\\2&3\end{pmatrix}$ et, pour un couple $(x\,;y)$, on pose $\begin{pmatrix}x'\\y'\end{pmatrix}=M\begin{pmatrix}x\\y\end{pmatrix}$.`, [
    q('1', 0.5, ['arith.6'], L`Vérifier que $(3\,;2)$ est une solution.`, {
      solution: L`$9-8=1$.`,
    }),
    q('2', 1, ['alg.5', 'arith.6'], L`Démontrer que $x'^2-2y'^2=x^2-2y^2$.`, {
      solution: L`$(3x+4y)^2-2(2x+3y)^2=9x^2+24xy+16y^2-8x^2-24xy-18y^2=x^2-2y^2$.`,
    }),
    q('3', 0.75, ['arith.6', 'alg.5'], L`Calculer le couple $(x'\,;y')$ obtenu à partir de $(3\,;2)$ et vérifier qu'il est solution.`, {
      answer: nbs(['$x=$', '$y=$'], [17, 12]),
      hints: [L`Applique $M$.`],
      solution: L`$(9+8\,;6+6)=(17\,;12)$ ; $289-288=1$.`,
    }),
    q('4', 0.75, ['alg.4', 'arith.6'], L`Démontrer que l'équation a une infinité de solutions dans $\mathbb N^2$.`, {
      solution: L`En itérant à partir de $(3\,;2)$, on obtient des solutions ($M$ conserve $x^2-2y^2$ et les coefficients sont entiers positifs), et $x'=3x+4y>x$ : elles sont toutes distinctes.`,
    }),
    q('5', 1, ['alg.4', 'ana.1'], L`Démontrer que, pour une solution avec $y\ge1$, $\left|\dfrac xy-\sqrt2\right|=\dfrac1{y\left(x+\sqrt2y\right)}$. Qu'en déduit-on pour les solutions successives ?`, {
      hints: [L`$\frac xy-\sqrt2=\frac{x-\sqrt2y}y$ et $(x-\sqrt2y)(x+\sqrt2y)=1$.`],
      solution: L`$x-\sqrt2y=\frac1{x+\sqrt2y}>0$, d'où l'égalité. Les $y$ successifs tendent vers $+\infty$ : $\frac xy\to\sqrt2$ (par exemple $\frac{17}{12}\approx1{,}4167$).`,
    }),
  ]),

  partie('Exercice 2', 3, L`L'espace est muni d'un repère orthonormé. On considère les plans $\mathcal P_1$ : $x+y+z=3$ et $\mathcal P_2$ : $x-y+2z=0$.`, [
    q('1', 0.5, ['geo.3'], L`Démontrer que $\mathcal P_1$ et $\mathcal P_2$ sont sécants. Sont-ils perpendiculaires ?`, {
      answer: choix(['non', 'oui'], 0),
      hints: [L`Compare les vecteurs normaux et calcule leur produit scalaire.`],
      solution: L`$\vec n_1(1\,;1\,;1)$ et $\vec n_2(1\,;-1\,;2)$ ne sont pas colinéaires : sécants. $\vec n_1\cdot\vec n_2=2\ne0$ : pas perpendiculaires.`,
    }),
    q('2', 0.75, ['geo.3'], L`Vérifier que la droite $\Delta$ passant par $A\left(\frac32\,;\frac32\,;0\right)$ et dirigée par $\vec u(3\,;-1\,;-2)$ est l'intersection des deux plans.`, {
      solution: L`$A$ vérifie les deux équations, et $\vec u\cdot\vec n_1=0$, $\vec u\cdot\vec n_2=3+1-4=0$ : $\Delta$ est contenue dans les deux plans, donc c'est leur intersection.`,
    }),
    q('3', 0.5, ['geo.3'], L`Calculer la distance de $O$ au plan $\mathcal P_1$.`, {
      answer: nb('sqrt(3)'),
      hints: [L`Formule de la distance d'un point à un plan.`],
      solution: L`$\frac3{\sqrt3}=\sqrt3$.`,
    }),
    q('4', 0.75, ['geo.3', 'geo.1'], L`Déterminer le point $K$ de $\Delta$ le plus proche de $O$.`, {
      answer: nbs(['$x_K=$', '$y_K=$', '$z_K=$'], ['6/7', '12/7', '3/7']),
      hints: [L`$\overrightarrow{OK}\cdot\vec u=0$ avec $K\left(\frac32+3t\,;\frac32-t\,;-2t\right)$.`],
      solution: L`$3\left(\frac32+3t\right)-\left(\frac32-t\right)+4t=3+14t=0$ : $t=-\frac3{14}$, $K\left(\frac67\,;\frac{12}7\,;\frac37\right)$.`,
    }),
    q('5', 0.5, ['geo.3'], L`Déterminer le symétrique $O'$ de $O$ par rapport à $\mathcal P_1$.`, {
      answer: nbs(["$x_{O'}=$", "$y_{O'}=$", "$z_{O'}=$"], [2, 2, 2]),
      hints: [L`Cherche le projeté $H$ de $O$ sur $\mathcal P_1$ : c'est le milieu de $[OO']$.`],
      solution: L`Projeté $H(1\,;1\,;1)$, milieu de $[OO']$ : $O'(2\,;2\,;2)$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Le plan complexe est rapporté à un repère orthonormé. On note $A(2i)$, $B(-1)$ et, pour $z\ne-1$, $z'=\dfrac{z-2i}{z+1}$.`, [
    q('1', 0.5, ['alg.2'], L`Calculer $z'$ pour $z=1$.`, {
      answer: cx('0.5', -1),
      hints: [L`Remplace $z$ par 1.`],
      solution: L`$z'=\frac{1-2i}2=\frac12-i$.`,
    }),
    q('2', 0.5, ['alg.2', 'geo.5'], L`Démontrer que $z'$ est réel si et seulement si $M$ est sur la droite $(AB)$ privée de $B$. Donner l'équation de cette droite.`, {
      answer: expr('2x+2', { label: '$y=$' }),
      hints: [L`$z'$ réel non nul $\iff(\overrightarrow{MB},\overrightarrow{MA})\equiv0\ [\pi]$ ; traite à part $z=2i$.`],
      solution: L`$\arg z'=(\overrightarrow{MB},\overrightarrow{MA})$ : $z'$ réel non nul $\iff M$, $A$, $B$ alignés ($M\ne A$, $M\ne B$), et $z'=0\iff M=A$. Droite $(AB)$ : $y=2x+2$.`,
    }),
    q('3', 0.75, ['alg.2', 'geo.5'], L`Démontrer que $z'$ est imaginaire pur si et seulement si $M$ est sur le cercle de diamètre $[AB]$ privé de $B$. Donner son rayon.`, {
      answer: nb('sqrt(5)/2'),
      hints: [L`$z'$ imaginaire pur non nul $\iff(\overrightarrow{MB},\overrightarrow{MA})\equiv\frac\pi2\ [\pi]$.`],
      solution: L`$z'$ imaginaire pur non nul $\iff\widehat{AMB}$ droit, et $z'=0$ pour $M=A$ : cercle de diamètre $[AB]$ privé de $B$. $AB=\sqrt5$, rayon $\frac{\sqrt5}2$.`,
    }),
    q('4', 0.5, ['alg.2', 'geo.5'], L`Déterminer l'ensemble des points $M$ tels que $|z'|=1$ ; en donner une équation.`, {
      answer: expr('-x/2+3/4', { label: '$y=$' }),
      hints: [L`$|z'|=\frac{MA}{MB}$.`],
      solution: L`$MA=MB$ : médiatrice de $[AB]$, passant par $\left(-\frac12\,;1\right)$ et orthogonale à $\overrightarrow{AB}(-1\,;-2)$ : $-\left(x+\frac12\right)-2(y-1)=0$, soit $y=-\frac x2+\frac34$.`,
    }),
    q('5', 0.5, ['alg.2'], L`Déterminer le point $M$ tel que $z'=i$.`, {
      answer: cx('-1.5', '1.5'),
      hints: [L`$z-2i=i(z+1)$.`],
      solution: L`$z(1-i)=3i$, $z=\frac{3i}{1-i}=\frac{3i(1+i)}2=-\frac32+\frac32i$.`,
    }),
    q('6', 0.25, ['alg.2'], L`Déterminer le point $M$ d'affixe de partie réelle positive tel que $z'=z$.`, {
      answer: cx(1, -1),
      hints: [L`$z-2i=z(z+1)$ donne $z^2=-2i$.`],
      solution: L`$z^2=-2i=(1-i)^2$ : $z=1-i$ ou $z=-1+i$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $\mathbb R$ par $f(x)=\ln\left(e^x-x\right)$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 1, ['ana.3', 'ana.2'], L`Démontrer que $e^x-x\ge1$ pour tout réel $x$. En déduire que $f$ est définie sur $\mathbb R$, que $f\ge0$, et donner son minimum.`, {
        answer: nb(0),
        hints: [L`Étudie $u(x)=e^x-x$ : $u'(x)=e^x-1$.`],
        solution: L`$u$ décroît sur $]-\infty\,;0]$, croît ensuite : $u(x)\ge u(0)=1>0$. Donc $f(x)=\ln u(x)\ge0$, avec $f(0)=0$.`,
      }),
      q('A.2', 0.75, ['ana.1', 'ana.3'], L`Déterminer les limites de $f$ en $-\infty$ et en $+\infty$.`, {
        solution: L`En $-\infty$ : $e^x\to0$ et $-x\to+\infty$. En $+\infty$ : $e^x-x=e^x(1-xe^{-x})\to+\infty$. Dans les deux cas $f\to+\infty$.`,
      }),
      q('A.3', 0.75, ['ana.2'], L`Calculer $f'(x)$ et dresser le tableau de variations de $f$.`, {
        answer: expr('(e^x-1)/(e^x-x)', { label: "$f'(x)=$" }),
        hints: [L`Dérivée de $\ln u$.`],
        solution: L`$f'(x)=\frac{e^x-1}{e^x-x}$, du signe de $x$ : décroissante sur $]-\infty\,;0]$, croissante ensuite.`,
      }),
      q('A.4', 1, ['ana.1', 'ana.6'], L`Démontrer que $f(x)=x+\ln\left(1-xe^{-x}\right)$, et que la droite $\Delta$ : $y=x$ est asymptote à $\mathcal C$ en $+\infty$. Préciser la position relative pour $x>0$.`, {
        answer: choix([L`$\mathcal C$ est au-dessous de $\Delta$`, L`$\mathcal C$ est au-dessus de $\Delta$`], 0),
        hints: [L`$xe^{-x}\to0$ en $+\infty$.`],
        solution: L`$e^x-x=e^x(1-xe^{-x})$. $\ln(1-xe^{-x})\to0$ ; pour $x>0$, $0<1-xe^{-x}<1$ : le logarithme est négatif, $\mathcal C$ est au-dessous de $\Delta$.`,
      }),
      q('A.5', 0.75, ['ana.1', 'ana.6'], L`Démontrer que $\dfrac{f(x)}x\to0$ en $-\infty$ et interpréter.`, {
        hints: [L`Pour $x<0$, $f(x)=\ln(-x)+\ln\left(1-\frac{e^x}x\right)$.`],
        solution: L`$\frac{\ln(-x)}x\to0$ et $\ln\left(1-\frac{e^x}x\right)\to0$ : branche parabolique de direction $(Ox)$ en $-\infty$.`,
      }),
      q('A.6', 0.5, ['ana.2'], L`Déterminer la tangente à $\mathcal C$ au point d'abscisse 1.`, {
        answer: expr('x-1+ln(e-1)', { label: '$y=$' }),
        hints: [L`Calcule $f(1)$ et $f'(1)$.`],
        solution: L`$f'(1)=1$ : $y=x-1+\ln(e-1)$.`,
      }),
      q('A.7', 0.5, ['ana.6'], L`Tracer $\Delta$ et $\mathcal C$.`, {
        solution: L`$\mathcal C$ descend lentement depuis $+\infty$, touche l'axe en $O$, puis remonte en se rapprochant de $\Delta$ par-dessous.`,
      }),
      q('B.1', 0.75, ['ana.1'], L`Démontrer que l'équation $f(x)=1$ a exactement deux solutions.`, {
        answer: nb(2),
        hints: [L`Théorème des valeurs intermédiaires sur chaque intervalle de monotonie.`],
        solution: L`Sur $]-\infty\,;0]$, $f$ décroît strictement de $+\infty$ à 0 ; sur $[0\,;+\infty[$, elle croît strictement de 0 à $+\infty$ : une solution sur chacun.`,
      }),
      q('B.2', 0.75, ['ana.1'], L`Donner l'arrondi à $10^{-2}$ de la solution positive.`, {
        answer: nb('1.42'),
        hints: [L`$e^x-x=e$.`],
        solution: L`$f(1{,}42)<1<f(1{,}43)$ : $x\approx1{,}42$.`,
      }),
      q('B.3', 1, ['ana.6', 'ana.3'], L`Démontrer que, pour $x\ge0$, $xe^{-x}\le\frac1e$, puis que $0\le x-f(x)\le\ln\dfrac e{e-1}$.`, {
        hints: [L`$x\mapsto xe^{-x}$ a un maximum en 1.`],
        solution: L`$(xe^{-x})'=(1-x)e^{-x}$ : maximum $\frac1e$. Donc $1-\frac1e\le1-xe^{-x}\le1$ et $0\le-\ln(1-xe^{-x})\le-\ln\left(1-\frac1e\right)=\ln\frac e{e-1}$.`,
      }),
      q('C.1', 1, ['ana.3', 'ana.6'], L`Démontrer que, pour $t\in[0\,;1[$, $-\ln(1-t)\le\dfrac t{1-t}$.`, {
        hints: [L`Étudie $k(t)=\frac t{1-t}+\ln(1-t)$.`],
        solution: L`$k'(t)=\frac1{(1-t)^2}-\frac1{1-t}=\frac t{(1-t)^2}\ge0$ et $k(0)=0$.`,
      }),
      q('C.2', 1.25, ['ana.4'], L`En déduire que, pour tout $\lambda>0$, l'aire comprise entre $\Delta$, $\mathcal C$ et les droites $x=0$ et $x=\lambda$ est majorée par $\dfrac e{e-1}$.`, {
        answer: nb('e/(e-1)'),
        hints: [L`Avec $t=xe^{-x}\le\frac1e$ ; et $\int_0^\lambda xe^{-x}dx\le1$.`],
        solution: L`$x-f(x)\le\frac{xe^{-x}}{1-1/e}=\frac e{e-1}xe^{-x}$, et $\int_0^\lambda xe^{-x}dx=1-(\lambda+1)e^{-\lambda}\le1$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 7: 'Partie B : équation et encadrement', 10: 'Partie C : une aire' },
  ),
])
