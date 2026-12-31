import { L, choix, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S037 = sujet(37, 'Bac blanc : PGCD de nombres 2ⁿ − 1, ajustement en x², cercle d’Apollonius et équation x³ − 3x + 1 = 0', 2, [
  partie('Exercice 1', 4, L`Pour tout entier $n\ge1$, on pose $A_n=2^n-1$.`, [
    q('1', 0.5, ['arith.2'], L`À l'aide de l'algorithme d'Euclide, calculer $\operatorname{PGCD}(A_8\,;A_6)=\operatorname{PGCD}(255\,;63)$.`, {
      answer: nb(3),
      hints: [L`$255=4\times63+3$.`],
      solution: L`$255=4\times63+3$ et $63=21\times3$ : le PGCD vaut 3 $=A_2$.`,
    }),
    q('2', 1, ['arith.2', 'arith.1'], L`Soit $a>b\ge1$. Démontrer que $A_a=2^bA_{a-b}+A_b$, puis que $\operatorname{PGCD}(A_a\,;A_b)=\operatorname{PGCD}(A_{a-b}\,;A_b)$.`, {
      solution: L`$2^b(2^{a-b}-1)+2^b-1=2^a-2^b+2^b-1=A_a$. Un diviseur commun à $A_a$ et $A_b$ divise $2^bA_{a-b}$ ; il est impair (car $A_b$ l'est), donc premier avec $2^b$ et, par Gauss, il divise $A_{a-b}$. Réciproquement, un diviseur commun à $A_{a-b}$ et $A_b$ divise $A_a$. Les deux couples ont les mêmes diviseurs communs.`,
    }),
    q('3', 0.75, ['arith.2'], L`On admet qu'en répétant cette opération on obtient $\operatorname{PGCD}(A_a\,;A_b)=A_{\operatorname{PGCD}(a,b)}$. Calculer $\operatorname{PGCD}\left(2^{12}-1\,;2^{18}-1\right)$.`, {
      answer: nb(63),
      hints: [L`Calcule d'abord $\operatorname{PGCD}(12,18)$.`],
      solution: L`$A_{\operatorname{PGCD}(12,18)}=A_6=63$.`,
    }),
    q('4', 0.5, ['arith.3'], L`En déduire une condition nécessaire et suffisante sur $a$ et $b$ pour que $A_a$ et $A_b$ soient premiers entre eux. Vérifier avec $A_7=127$ et $A_3=7$.`, {
      solution: L`$A_a$ et $A_b$ sont premiers entre eux $\iff A_{\operatorname{PGCD}(a,b)}=1\iff\operatorname{PGCD}(a,b)=1$. Exemple : $\operatorname{PGCD}(7,3)=1$ et $127=18\times7+1$, donc $\operatorname{PGCD}(127,7)=1$.`,
    }),
    q('5', 0.75, ['arith.3', 'arith.6'], L`Résoudre dans $\mathbb Z^2$ l'équation $127x-7y=1$. On écrira $x=1+7k$ : exprimer $y$ en fonction de $k$.`, {
      answer: expr('18+127k', { variable: 'k', domain: [-5, 5], label: '$y=$' }),
      hints: [L`$127-7\times18=1$ fournit une solution particulière.`],
      solution: L`$(1\,;18)$ est solution. $127(x-1)=7(y-18)$ et $\operatorname{PGCD}(127,7)=1$ : $x=1+7k$, puis $y=18+127k$, $k\in\mathbb Z$ (réciproque immédiate).`,
    }),
    q('6', 0.5, ['arith.5'], L`Démontrer que 7 divise $2^n-1$ si et seulement si 3 divise $n$.`, {
      solution: L`$2^3=8\equiv1\ [7]$. Si $n=3q+r$ ($r\in\{0,1,2\}$), $2^n\equiv2^r\ [7]$, et $2^0=1$, $2^1=2$, $2^2=4$ : $2^n\equiv1\iff r=0$. (C'est aussi $\operatorname{PGCD}(A_n,A_3)=A_3\iff3\mid n$.)`,
    }),
  ]),

  partie('Exercice 2', 3, L`On relève la distance de freinage $y$ (en mètres) d'un véhicule selon sa vitesse $x$ (en dizaines de km/h) :

$x_i$ : 1, 2, 3, 4, 5
$y_i$ : 3,1 ; 6,0 ; 11,2 ; 17,9 ; 27,0

On pose $X=x^2$. On donne $V(X)=74{,}8$ et $\operatorname{cov}(X,y)=74{,}42$.`, [
    q('1', 0.25, ['alg.6'], L`Calculer $\bar X$ et $\bar y$.`, {
      answer: nbs(['$\\bar X=$', '$\\bar y=$'], [11, '13.04']),
      hints: [L`Les valeurs de $X$ sont 1, 4, 9, 16, 25.`],
      solution: L`$\bar X=\frac{55}5=11$ et $\bar y=\frac{65{,}2}5=13{,}04$.`,
    }),
    q('2', 1, ['alg.6'], L`Déterminer la droite de régression de $y$ en $X$ : $y=aX+b$ (à $10^{-3}$ près).`, {
      answer: nbs(['$a=$', '$b=$'], ['0.99492', '2.09588']),
      hints: [L`$a=\dfrac{\operatorname{cov}(X,y)}{V(X)}$, $b=\bar y-a\bar X$.`],
      solution: L`$a=\frac{74{,}42}{74{,}8}\approx0{,}995$ et $b=13{,}04-11a\approx2{,}096$. Donc $y\approx0{,}995x^2+2{,}096$.`,
    }),
    q('3', 0.75, ['alg.6'], L`On donne $V(y)\approx74{,}05$. Calculer le coefficient de corrélation entre $X$ et $y$ (à $10^{-4}$ près) et conclure.`, {
      answer: nb('0.9999'),
      hints: [L`$r=\dfrac{\operatorname{cov}(X,y)}{\sqrt{V(X)V(y)}}$.`],
      solution: L`$r=\dfrac{74{,}42}{\sqrt{74{,}8\times74{,}05}}\approx0{,}9999$ : la distance de freinage est très bien décrite par une fonction affine de $x^2$ (elle croît comme le carré de la vitesse).`,
    }),
    q('4', 0.5, ['alg.6'], L`Estimer la distance de freinage à 70 km/h (à $10^{-1}$ près).`, {
      answer: nb('50.8'),
      hints: [L`$x=7$, donc $X=49$.`],
      solution: L`$y\approx0{,}995\times49+2{,}096\approx50{,}8$ m.`,
    }),
    q('5', 0.5, ['alg.6', 'alg.1'], L`À partir de quelle vitesse (en km/h, à 0,1 près) la distance de freinage dépasse-t-elle 50 m ?`, {
      answer: nb('69.39'),
      hints: [L`Résous $0{,}995x^2+2{,}096\ge50$ avec $x>0$.`],
      solution: L`$x^2\ge\frac{50-2{,}096}{0{,}995}\approx48{,}15$, soit $x\ge6{,}939$ dizaines de km/h : environ 69,4 km/h.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Dans un repère orthonormé, on considère les points $A(0\,;0)$ et $B(3\,;0)$, et l'ensemble $\Gamma$ des points $M$ tels que $MA=2MB$.`, [
    q('1', 1, ['geo.5'], L`Démontrer que $\Gamma$ est un cercle ; donner l'abscisse de son centre et son rayon.`, {
      answer: nbs(['abscisse du centre', 'rayon'], [4, 2]),
      hints: [L`Élève au carré : $x^2+y^2=4\left((x-3)^2+y^2\right)$.`],
      solution: L`$MA^2=4MB^2\iff3x^2+3y^2-24x+36=0\iff x^2+y^2-8x+12=0\iff(x-4)^2+y^2=4$ : cercle de centre $(4\,;0)$, de rayon 2.`,
    }),
    q('2', 1, ['geo.5', 'geo.4'], L`Déterminer les points $I$ et $J$ de la droite $(AB)$ qui appartiennent à $\Gamma$ ($x_I<x_J$). Montrer que $I$ est le barycentre de $(A,1)$, $(B,2)$ et $J$ celui de $(A,1)$, $(B,-2)$.`, {
      answer: nbs(['$x_I=$', '$x_J=$'], [2, 6]),
      hints: [L`Sur $(AB)$, $y=0$ : résous $(x-4)^2=4$.`],
      solution: L`$(x-4)^2=4$ : $x=2$ ou $x=6$. Barycentre de $(A,1),(B,2)$ : $\frac{0+6}3=2$ ; de $(A,1),(B,-2)$ : $\frac{0-6}{-1}=6$.`,
    }),
    q('3', 0.5, ['geo.5', 'geo.1'], L`Démontrer que $[IJ]$ est un diamètre de $\Gamma$ et que, pour tout $M\in\Gamma$ distinct de $I$ et $J$, le triangle $MIJ$ est rectangle en $M$.`, {
      solution: L`Le milieu de $[IJ]$ est $(4\,;0)$, le centre, et $IJ=4=2\times2$. Un point du cercle de diamètre $[IJ]$ voit ce diamètre sous un angle droit.`,
    }),
    q('4', 0.5, ['geo.5'], L`Calculer la longueur $AT$ d'une tangente à $\Gamma$ issue de $A$ ($T$ point de contact).`, {
      answer: nb('2sqrt(3)'),
      hints: [L`Le triangle $A\Omega T$ est rectangle en $T$.`],
      solution: L`$AT^2=A\Omega^2-R^2=16-4=12$, $AT=2\sqrt3$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $\mathbb R$ par $f(x)=x^3-3x+1$, et $\mathcal C$ sa courbe.`,
    [
      q('A.1', 0.25, ['ana.1'], L`Déterminer les limites de $f$ en $-\infty$ et en $+\infty$.`, {
        answer: choix([L`$-\infty$ et $+\infty$`, L`$+\infty$ et $-\infty$`, L`$+\infty$ et $+\infty$`], 0),
        hints: [L`Un polynôme a la limite de son terme de plus haut degré.`],
        solution: L`$\lim_{-\infty}x^3=-\infty$ et $\lim_{+\infty}x^3=+\infty$.`,
      }),
      q('A.2', 0.75, ['ana.2', 'ana.6'], L`Dresser le tableau de variations de $f$ ; donner le maximum local et le minimum local.`, {
        answer: nbs(['maximum local', 'minimum local'], [3, -1]),
        hints: [L`$f'(x)=3(x^2-1)$.`],
        solution: L`$f'(x)=3(x-1)(x+1)$ : $f$ croît sur $]-\infty\,;-1]$, décroît sur $[-1\,;1]$, croît sur $[1\,;+\infty[$. Maximum local $f(-1)=3$, minimum local $f(1)=-1$.`,
      }),
      q('A.3', 1.25, ['ana.1', 'ana.6'], L`Démontrer que l'équation $f(x)=0$ admet exactement trois solutions $\alpha<\beta<\gamma$, avec $-2<\alpha<-1$, $0<\beta<1$ et $1<\gamma<2$.`, {
        solution: L`$f(-2)=-1$, $f(-1)=3$, $f(0)=1$, $f(1)=-1$, $f(2)=3$. Sur chacun des intervalles $[-2\,;-1]$, $[0\,;1]$ (contenu dans $[-1\,;1]$) et $[1\,;2]$, $f$ est continue, strictement monotone et change de signe : une unique solution dans chacun. Sur $]-\infty\,;-2]$, $f\le f(-2)<0$, sur $[-1\,;0]$, $f\ge f(0)>0$ ; sur $[2\,;+\infty[$, $f\ge f(2)=3>0$ : pas d'autre solution.`,
      }),
      q('A.4', 0.75, ['ana.6'], L`Démontrer que le point $I(0\,;1)$ est centre de symétrie de $\mathcal C$, et que c'est un point d'inflexion.`, {
        solution: L`$f(-x)+f(x)=(-x^3+3x+1)+(x^3-3x+1)=2=2\times1$ : $I$ est centre de symétrie. $f''(x)=6x$ change de signe en 0 : $I$ est un point d'inflexion.`,
      }),
      q('A.5', 0.5, ['ana.6'], L`Tracer $\mathcal C$ et sa tangente en $I$.`, {
        solution: L`Tangente en $I$ : $y=-3x+1$. Courbe en S, symétrique par rapport à $I$, maximum $(-1\,;3)$, minimum $(1\,;-1)$, coupant l'axe des abscisses trois fois.`,
      }),
      q('B.1', 1, ['alg.3'], L`À l'aide de la formule de Moivre ou des formules d'addition, démontrer que $\cos3\theta=4\cos^3\theta-3\cos\theta$.`, {
        solution: L`$\cos3\theta=\operatorname{Re}\left((\cos\theta+i\sin\theta)^3\right)=\cos^3\theta-3\cos\theta\sin^2\theta=\cos^3\theta-3\cos\theta(1-\cos^2\theta)=4\cos^3\theta-3\cos\theta$.`,
      }),
      q('B.2', 0.75, ['alg.3', 'alg.1'], L`En posant $x=2\cos\theta$, démontrer que $f(x)=2\cos3\theta+1$.`, {
        solution: L`$f(2\cos\theta)=8\cos^3\theta-6\cos\theta+1=2(4\cos^3\theta-3\cos\theta)+1=2\cos3\theta+1$.`,
      }),
      q('B.3', 1.25, ['alg.3', 'alg.1'], L`Résoudre $\cos3\theta=-\frac12$ pour $\theta\in[0\,;\pi]$. En déduire les valeurs exactes de $\alpha$, $\beta$, $\gamma$ et donner une valeur approchée de $\gamma$ à $10^{-3}$ près.`, {
        answer: nbs(['$\\gamma\\approx$'], ['2cos(2pi/9)']),
        hints: [L`$3\theta\in[0\,;3\pi]$ et $\cos u=-\frac12\iff u=\pm\frac{2\pi}3+2k\pi$.`],
        solution: L`$3\theta\in\left\{\frac{2\pi}3\,;\frac{4\pi}3\,;\frac{8\pi}3\right\}$, soit $\theta\in\left\{\frac{2\pi}9\,;\frac{4\pi}9\,;\frac{8\pi}9\right\}$. Les trois réels $2\cos\theta$ sont distincts (le cosinus est strictement décroissant sur $[0\,;\pi]$) et sont racines : $\gamma=2\cos\frac{2\pi}9\approx1{,}532$, $\beta=2\cos\frac{4\pi}9\approx0{,}347$, $\alpha=2\cos\frac{8\pi}9\approx-1{,}879$.`,
      }),
      q('B.4', 0.75, ['alg.1', 'alg.3'], L`En déduire que $\cos\dfrac{2\pi}9+\cos\dfrac{4\pi}9+\cos\dfrac{8\pi}9=0$.`, {
        solution: L`$x^3-3x+1=(x-\alpha)(x-\beta)(x-\gamma)$ ; le coefficient de $x^2$ donne $\alpha+\beta+\gamma=0$, soit $2\left(\cos\frac{2\pi}9+\cos\frac{4\pi}9+\cos\frac{8\pi}9\right)=0$.`,
      }),
      q('C.1', 0.5, ['ana.4'], L`Calculer $\displaystyle\int_0^1f(x)\,dx$.`, {
        answer: nb('-1/4'),
        hints: [L`Primitive : $\frac{x^4}4-\frac32x^2+x$.`],
        solution: L`$\frac14-\frac32+1=-\frac14$.`,
      }),
      q('C.2', 1, ['ana.4', 'alg.1'], L`En utilisant $\beta^3=3\beta-1$, démontrer que $\displaystyle\int_0^\beta f(x)\,dx=\frac34\beta(1-\beta)$, puis en donner une valeur approchée à $10^{-3}$ près.`, {
        answer: nb('3/4*2cos(4pi/9)*(1-2cos(4pi/9))'),
        hints: [L`$\beta^4=\beta\times\beta^3=3\beta^2-\beta$.`],
        solution: L`$\displaystyle\int_0^\beta f=\frac{\beta^4}4-\frac32\beta^2+\beta=\frac{3\beta^2-\beta}4-\frac{3\beta^2}2+\beta=-\frac34\beta^2+\frac34\beta=\frac34\beta(1-\beta)\approx0{,}170$. C'est l'aire du domaine compris entre $\mathcal C$, les axes et la droite $x=\beta$, puisque $f\ge0$ sur $[0\,;\beta]$.`,
      }),
      q('C.3', 0.25, ['ana.4'], L`Calculer l'aire du domaine compris entre $\mathcal C$, sa tangente en $I$ et les droites $x=0$ et $x=1$.`, {
        answer: nb('1/4'),
        hints: [L`$f(x)-(-3x+1)=x^3$.`],
        solution: L`$\displaystyle\int_0^1x^3dx=\frac14$ u.a.`,
      }),
      q('C.4', 1, ['alg.4', 'ana.1'], L`On pose $\varphi(x)=\dfrac{x^3+1}3$ et on définit $(u_n)$ par $u_0=0$, $u_{n+1}=\varphi(u_n)$. Démontrer que, pour tout $n$, $0\le u_n\le u_{n+1}\le\frac12$, puis que $(u_n)$ converge vers $\beta$.`, {
        solution: L`$\varphi$ est croissante sur $[0\,;+\infty[$ et $\varphi\left(\frac12\right)=\frac38\le\frac12$. $u_0=0\le u_1=\frac13\le\frac12$ ; si $0\le u_n\le u_{n+1}\le\frac12$, la croissance de $\varphi$ donne $\varphi(0)\le u_{n+1}\le u_{n+2}\le\varphi\left(\frac12\right)\le\frac12$. Croissante et majorée, $(u_n)$ converge vers $\ell\in\left[0\,;\frac12\right]$ avec $\varphi(\ell)=\ell$, soit $\ell^3-3\ell+1=0$ : $\ell=\beta$, seule racine dans $\left[0\,;\frac12\right]$ ($\beta\approx0{,}347$).`,
      }),
    ],
    { 0: 'Partie A : étude de f', 5: 'Partie B : résolution trigonométrique', 9: 'Partie C : intégrales et suite' },
  ),
])
