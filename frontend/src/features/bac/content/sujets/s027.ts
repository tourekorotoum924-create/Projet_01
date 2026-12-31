import { L, choix, cx, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S027 = sujet(27, 'Bac blanc : racines quatrièmes de −8 + 8i√3, lignes de niveau, base douze et oscillations amorties', 2, [
  partie('Exercice 1', 4, L`Le plan complexe est rapporté à un repère orthonormé direct. On considère l'équation $(E)$ : $z^4=-8+8i\sqrt3$.`, [
    q('1', 0.5, ['alg.3'], L`Donner le module et l'argument principal de $-8+8i\sqrt3$.`, {
      answer: nbs(['module', 'argument'], [16, '2pi/3']),
      hints: [L`Mets 16 en facteur : $-\frac12+i\frac{\sqrt3}2$.`],
      solution: L`$|-8+8i\sqrt3|=\sqrt{64+192}=16$ et $-8+8i\sqrt3=16\left(-\frac12+i\frac{\sqrt3}2\right)=16e^{2i\pi/3}$.`,
    }),
    q('2', 1, ['alg.3'], L`En posant $z=re^{i\theta}$, résoudre $(E)$. Donner sous forme algébrique la solution dont l'argument appartient à $\left]0\,;\frac\pi2\right[$.`, {
      answer: cx('sqrt(3)', 1),
      hints: [L`$r^4=16$ et $4\theta=\frac{2\pi}3+2k\pi$.`],
      solution: L`$r=2$ et $\theta=\frac\pi6+\frac{k\pi}2$, $k\in\{0,1,2,3\}$ : $z_0=2e^{i\pi/6}=\sqrt3+i$, $z_1=iz_0=-1+i\sqrt3$, $z_2=-z_0=-\sqrt3-i$, $z_3=-iz_0=1-i\sqrt3$.`,
    }),
    q('3', 0.75, ['alg.3', 'geo.2'], L`On note $A_k$ le point d'affixe $z_k$. Démontrer que $A_0A_1A_2A_3$ est un carré de centre $O$ et calculer son aire.`, {
      answer: nb(8),
      hints: [L`Passe de $z_k$ à $z_{k+1}$ par la multiplication par $i$.`],
      solution: L`$z_{k+1}=iz_k$ (et $z_0=iz_3$) : chaque sommet est l'image du précédent par la rotation de centre $O$ et d'angle $\frac\pi2$, donc les côtés ont même longueur et se succèdent à angle droit : c'est un carré de centre $O$. Côté : $|z_1-z_0|=|i-1|\times2=2\sqrt2$, aire 8.`,
    }),
    q('4', 0.5, ['alg.2'], L`Calculer $z_0+z_1+z_2+z_3$ et $z_0z_1z_2z_3$.`, {
      answer: nbs(['somme (partie réelle)', 'produit (partie réelle)'], [0, '8']),
      hints: [L`$z_2=-z_0$ et $z_3=-z_1$.`],
      solution: L`$z_2=-z_0$, $z_3=-z_1$ : la somme est nulle. Produit : $z_0z_1z_2z_3=(z_0z_2)(z_1z_3)=(-z_0^2)(-z_1^2)=(z_0z_1)^2=(iz_0^2)^2=-z_0^4=8-8i\sqrt3$ ; sa partie réelle vaut 8.`,
    }),
    q('5', 0.5, ['alg.2', 'alg.3'], L`En déduire les solutions de l'équation $(z-1)^4=-8+8i\sqrt3$. Donner celle de plus grande partie réelle.`, {
      answer: cx('1+sqrt(3)', 1),
      hints: [L`Pose $Z=z-1$.`],
      solution: L`$z=1+z_k$ : la plus grande partie réelle est celle de $1+\sqrt3+i$.`,
    }),
    q('6', 0.75, ['alg.3', 'arith.5'], L`Pour quels entiers $n$ le nombre $z_0^n$ est-il imaginaire pur ? Donner le plus petit entier $n>0$ qui convient.`, {
      answer: nb(3),
      hints: [L`$z_0^n=2^ne^{in\pi/6}$ : quand l'argument vaut-il $\frac\pi2$ modulo $\pi$ ?`],
      solution: L`$z_0^n$ est imaginaire pur $\iff\frac{n\pi}6\equiv\frac\pi2\ [\pi]\iff n\equiv3\ [6]$. Le plus petit est $n=3$ : $z_0^3=8e^{i\pi/2}=8i$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Dans un repère orthonormé, on considère les points $A(-2\,;0)$ et $B(2\,;0)$ ; $I$ est le milieu de $[AB]$ (c'est l'origine $O$).`, [
    q('1', 0.75, ['geo.1'], L`Démontrer que, pour tout point $M$, $MA^2-MB^2=2\overrightarrow{IM}\cdot\overrightarrow{AB}$.`, {
      solution: L`$MA^2-MB^2=\left(\overrightarrow{MA}-\overrightarrow{MB}\right)\cdot\left(\overrightarrow{MA}+\overrightarrow{MB}\right)$. Or $\overrightarrow{MA}-\overrightarrow{MB}=\overrightarrow{BA}$ et $\overrightarrow{MA}+\overrightarrow{MB}=2\overrightarrow{MI}$, donc $MA^2-MB^2=2\overrightarrow{MI}\cdot\overrightarrow{BA}=2\overrightarrow{IM}\cdot\overrightarrow{AB}$. (Vérification en coordonnées : $(x+2)^2-(x-2)^2=8x=2\times\overrightarrow{IM}\cdot\overrightarrow{AB}$ avec $\overrightarrow{AB}(4\,;0)$.)`,
    }),
    q('2', 0.75, ['geo.1', 'geo.5'], L`Déterminer l'ensemble $\mathcal D$ des points $M$ tels que $MA^2-MB^2=8$. Donner son équation $x=\ldots$`, {
      answer: nb(1),
      hints: [L`En coordonnées, $MA^2-MB^2=(x+2)^2-(x-2)^2$.`],
      solution: L`$(x+2)^2-(x-2)^2=8x=8\iff x=1$ : $\mathcal D$ est la droite perpendiculaire à $(AB)$ passant par $H(1\,;0)$.`,
    }),
    q('3', 0.75, ['geo.4', 'geo.5'], L`Soit $G$ le barycentre de $(A,1)$ et $(B,2)$. Montrer que $MA^2+2MB^2=3MG^2+\dfrac{32}3$, puis déterminer l'ensemble $\Gamma$ des points $M$ tels que $MA^2+2MB^2=14$ ; donner son rayon.`, {
      answer: nb('sqrt(10)/3'),
      hints: [L`$G\left(\frac23\,;0\right)$ ; développe avec $\overrightarrow{MA}=\overrightarrow{MG}+\overrightarrow{GA}$ et utilise $\overrightarrow{GA}+2\overrightarrow{GB}=\vec0$.`],
      solution: L`$G\left(\frac{-2+4}3\,;0\right)=\left(\frac23\,;0\right)$. $MA^2+2MB^2=3MG^2+GA^2+2GB^2=3MG^2+\frac{64}9+2\times\frac{16}9=3MG^2+\frac{32}3$. Donc $3MG^2=\frac{10}3$, $MG=\frac{\sqrt{10}}3$ : cercle de centre $G$ et de rayon $\frac{\sqrt{10}}3$.`,
    }),
    q('4', 0.75, ['geo.5'], L`Déterminer les points d'intersection de $\mathcal D$ et $\Gamma$. Donner l'ordonnée positive.`, {
      answer: nb(1),
      hints: [L`Un point de $\mathcal D$ s'écrit $(1\,;y)$ ; écris $MG^2=\frac{10}9$.`],
      solution: L`$\left(1-\frac23\right)^2+y^2=\frac{10}9\iff y^2=1$ : points $(1\,;1)$ et $(1\,;-1)$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`En base douze, on utilise les chiffres $0,1,\dots,9$ ainsi que $\alpha$ (pour dix) et $\beta$ (pour onze).`, [
    q('1', 0.75, ['arith.7'], L`Écrire 2 026 en base douze.`, {
      answer: choix([L`$\overline{120\alpha}_{12}$`, L`$\overline{12\alpha0}_{12}$`, L`$\overline{1\alpha02}_{12}$`], 0),
      hints: [L`$12^3=1\,728$ et $12^2=144$.`],
      solution: L`$2\,026=1\times1\,728+298$, $298=2\times144+10$, $10=0\times12+10$ : $2\,026=\overline{120\alpha}_{12}$.`,
    }),
    q('2', 0.75, ['arith.7', 'arith.5'], L`Démontrer qu'un entier est congru, modulo 11, à la somme de ses chiffres en base douze.`, {
      solution: L`$12\equiv1\ [11]$, donc $12^k\equiv1\ [11]$ pour tout $k$, et $n=\sum a_k12^k\equiv\sum a_k\ [11]$.`,
    }),
    q('3', 0.75, ['arith.7', 'arith.5'], L`Déterminer le chiffre $a$ (de 0 à $\beta$) tel que $\overline{1a5}_{12}$ soit divisible par 11.`, {
      answer: nb(5),
      hints: [L`D'après la question 2, il faut que 11 divise $1+a+5$.`],
      solution: L`$1+a+5=a+6$ doit être multiple de 11, avec $0\le a\le11$ : $a=5$. Vérification : $\overline{155}_{12}=144+60+5=209=11\times19$.`,
    }),
    q('4', 0.75, ['arith.7', 'arith.1'], L`Démontrer qu'un entier est divisible par 4 si et seulement si son dernier chiffre en base douze est 0, 4 ou 8.`, {
      solution: L`$n=12q+a_0$ et 4 divise 12, donc $n\equiv a_0\ [4]$. Ainsi $4\mid n\iff4\mid a_0$, avec $0\le a_0\le11$ : $a_0\in\{0,4,8\}$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère l'équation différentielle $(E)$ : $y''+2y'+2y=0$, où $y$ est une fonction deux fois dérivable sur $\mathbb R$.`,
    [
      q('A.1', 0.5, ['ana.5', 'alg.1'], L`Résoudre dans $\mathbb C$ l'équation caractéristique de $(E)$. Donner la solution de partie imaginaire positive.`, {
        answer: cx(-1, 1),
        hints: [L`$r^2+2r+2=0$ : $\Delta=-4$.`],
        solution: L`$\Delta=4-8=-4=(2i)^2$ : $r=-1\pm i$.`,
      }),
      q('A.2', 0.5, ['ana.5'], L`En déduire les solutions de $(E)$.`, {
        solution: L`Racines $-1\pm i$ : $y(x)=e^{-x}(a\cos x+b\sin x)$, $a,b\in\mathbb R$.`,
      }),
      q('A.3', 0.75, ['ana.5'], L`Déterminer la solution $f$ de $(E)$ telle que $f(0)=1$ et $f'(0)=-1$.`, {
        answer: expr('e^(-x)cos(x)', { label: '$f(x)=$' }),
        hints: [L`$f(0)=a$ et $f'(0)=-a+b$.`],
        solution: L`$y'(x)=e^{-x}\left((b-a)\cos x-(a+b)\sin x\right)$, donc $f'(0)=b-a$. $a=1$ et $b-a=-1$ : $b=0$. $f(x)=e^{-x}\cos x$.`,
      }),
      q('B.1', 0.75, ['ana.1', 'ana.3'], L`On étudie $f$ sur $[0\,;+\infty[$. Démontrer que $|f(x)|\le e^{-x}$ et en déduire la limite de $f$ en $+\infty$.`, {
        answer: nb(0),
        hints: [L`$|\cos x|\le1$, puis théorème des gendarmes.`],
        solution: L`$|f(x)|=e^{-x}|\cos x|\le e^{-x}$, donc $-e^{-x}\le f(x)\le e^{-x}$ ; les deux bornes tendent vers 0 : $\lim_{+\infty}f=0$.`,
      }),
      q('B.2', 1.0, ['ana.2', 'alg.3'], L`Calculer $f'(x)$, puis montrer que $f'(x)=-\sqrt2\,e^{-x}\sin\left(x+\frac\pi4\right)$.`, {
        answer: expr('-e^(-x)(cos(x)+sin(x))', { domain: [0, 6], label: "$f'(x)=$" }),
        hints: [L`$\cos x+\sin x=\sqrt2\left(\cos x\sin\frac\pi4+\sin x\cos\frac\pi4\right)$.`],
        solution: L`$f'(x)=-e^{-x}\cos x-e^{-x}\sin x=-e^{-x}(\cos x+\sin x)$. Or $\cos x+\sin x=\sqrt2\sin\left(x+\frac\pi4\right)$, d'où le résultat.`,
      }),
      q('B.3', 1, ['ana.6'], L`Dresser le tableau de variations de $f$ sur $[0\,;\pi]$ et donner les coordonnées de son minimum sur cet intervalle.`, {
        answer: nbs(['abscisse', 'minimum'], ['3pi/4', '-sqrt(2)/2*e^(-3pi/4)']),
        hints: [L`Sur $[0\,;\pi]$, $x+\frac\pi4\in\left[\frac\pi4\,;\frac{5\pi}4\right]$ : où le sinus change-t-il de signe ?`],
        solution: L`$\sin\left(x+\frac\pi4\right)>0$ pour $x<\frac{3\pi}4$ et $<0$ ensuite : $f$ décroît sur $\left[0\,;\frac{3\pi}4\right]$ et croît sur $\left[\frac{3\pi}4\,;\pi\right]$. Minimum : $f\left(\frac{3\pi}4\right)=-\frac{\sqrt2}2e^{-3\pi/4}\approx-0{,}067$.`,
      }),
      q('B.4', 0.75, ['ana.6', 'ana.3'], L`Déterminer les abscisses des points où $\mathcal C$ coupe l'axe des abscisses, puis celles des points communs à $\mathcal C$ et à la courbe $\Gamma$ de $x\mapsto e^{-x}$ (sur $[0\,;+\infty[$).`, {
        solution: L`$f(x)=0\iff\cos x=0\iff x=\frac\pi2+k\pi$, $k\in\mathbb N$. $f(x)=e^{-x}\iff\cos x=1\iff x=2k\pi$, $k\in\mathbb N$. (De même, $\mathcal C$ touche la courbe de $-e^{-x}$ aux points d'abscisses $(2k+1)\pi$.)`,
      }),
      q('B.5', 0.5, ['ana.6'], L`Tracer sur $[0\,;2\pi]$ les courbes de $e^{-x}$, de $-e^{-x}$ et la courbe $\mathcal C$.`, {
        solution: L`$\mathcal C$ oscille entre les deux courbes « enveloppes », qu'elle touche en $0$, $\pi$, $2\pi$ ; elle coupe l'axe en $\frac\pi2$ et $\frac{3\pi}2$ ; l'amplitude diminue très vite (minimum $\approx-0{,}067$ en $\frac{3\pi}4$).`,
      }),
      q('B.6', 1, ['ana.1', 'ana.6'], L`Démontrer que l'équation $f(x)=x$ admet une unique solution $\ell$ dans $\left[0\,;\frac\pi2\right]$, et que $0{,}5<\ell<0{,}6$.`, {
        solution: L`Sur $\left[0\,;\frac\pi2\right]$, $\cos x+\sin x>0$, donc $f'(x)<0$ : $\psi(x)=f(x)-x$ est strictement décroissante, $\psi(0)=1>0$, $\psi\left(\frac\pi2\right)=-\frac\pi2<0$ : une unique solution. $f(0{,}5)\approx0{,}532>0{,}5$ et $f(0{,}6)\approx0{,}453<0{,}6$.`,
      }),
      q('C.1', 0.25, ['ana.4'], L`Vérifier que $F(x)=\dfrac{e^{-x}}2(\sin x-\cos x)$ est une primitive de $f$.`, {
        solution: L`$F'(x)=-\frac{e^{-x}}2(\sin x-\cos x)+\frac{e^{-x}}2(\cos x+\sin x)=\frac{e^{-x}}2\times2\cos x=f(x)$.`,
      }),
      q('C.2', 0.5, ['ana.4'], L`Calculer $\displaystyle\int_0^{\pi/2}f(x)\,dx$.`, {
        answer: nb('(1+e^(-pi/2))/2'),
        hints: [L`$F\left(\frac\pi2\right)-F(0)$.`],
        solution: L`$F\left(\frac\pi2\right)=\frac{e^{-\pi/2}}2$ et $F(0)=-\frac12$ : l'intégrale vaut $\dfrac{1+e^{-\pi/2}}2\approx0{,}604$.`,
      }),
      q('C.3', 1, ['ana.4'], L`Pour tout entier naturel $k$, on note $a_k$ l'aire du domaine limité par $\mathcal C$ et l'axe des abscisses entre $\frac\pi2+k\pi$ et $\frac\pi2+(k+1)\pi$. Montrer que $F\left(\frac\pi2+k\pi\right)=\frac{(-1)^k}2e^{-\pi/2-k\pi}$, puis calculer $a_0$.`, {
        answer: nb('(1+e^(-pi))e^(-pi/2)/2'),
        hints: [L`$\sin\left(\frac\pi2+k\pi\right)=(-1)^k$ et $\cos\left(\frac\pi2+k\pi\right)=0$ ; $f$ garde un signe constant sur chaque intervalle.`],
        solution: L`$F\left(\frac\pi2+k\pi\right)=\frac{e^{-\pi/2-k\pi}}2\left((-1)^k-0\right)$. Donc $a_k=\left|F\left(\frac\pi2+(k+1)\pi\right)-F\left(\frac\pi2+k\pi\right)\right|=\frac{e^{-\pi/2-k\pi}}2\left(1+e^{-\pi}\right)$. Pour $k=0$ : $a_0=\frac{(1+e^{-\pi})e^{-\pi/2}}2\approx0{,}108$.`,
      }),
      q('C.4', 0.75, ['alg.4'], L`Démontrer que $(a_k)$ est une suite géométrique ; donner sa raison.`, {
        answer: nb('e^(-pi)'),
        hints: [L`Calcule $\dfrac{a_{k+1}}{a_k}$ avec l'expression trouvée en C.3.`],
        solution: L`$\dfrac{a_{k+1}}{a_k}=\dfrac{e^{-\pi/2-(k+1)\pi}}{e^{-\pi/2-k\pi}}=e^{-\pi}$ : géométrique de raison $e^{-\pi}\approx0{,}043$.`,
      }),
      q('C.5', 0.75, ['alg.4', 'ana.1'], L`On pose $S_n=a_0+a_1+\dots+a_n$. Déterminer la limite de $(S_n)$.`, {
        answer: nb('(1+e^(-pi))e^(-pi/2)/(2(1-e^(-pi)))'),
        hints: [L`Somme des termes d'une suite géométrique de raison $q$ avec $0<q<1$.`],
        solution: L`$S_n=a_0\dfrac{1-e^{-(n+1)\pi}}{1-e^{-\pi}}\to\dfrac{a_0}{1-e^{-\pi}}=\dfrac{(1+e^{-\pi})e^{-\pi/2}}{2(1-e^{-\pi})}\approx0{,}113$.`,
      }),
    ],
    { 0: 'Partie A : résolution de (E)', 3: 'Partie B : étude de f', 9: 'Partie C : aires successives' },
  ),
])
