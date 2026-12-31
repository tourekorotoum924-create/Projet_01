import { L, choix, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S048 = sujet(48, 'Bac blanc : infinité de nombres premiers 4k + 3, tétraèdre trirectangle et théorème de de Gua, ajustement et résidus, fonction ln(x² − x + 1)', 2, [
  partie('Exercice 1', 4, L`On étudie les nombres premiers congrus à 3 modulo 4.`, [
    q('1', 0.5, ['arith.5', 'alg.4'], L`Démontrer qu'un produit d'entiers tous congrus à 1 modulo 4 est congru à 1 modulo 4.`, {
      solution: L`Si $a\equiv1$ et $b\equiv1\ [4]$, alors $ab\equiv1\ [4]$ ; par récurrence sur le nombre de facteurs, le résultat vaut pour tout produit.`,
    }),
    q('2', 1, ['arith.4', 'arith.5'], L`Soit $N$ un entier impair, $N\equiv3\ [4]$. Démontrer que $N$ possède au moins un diviseur premier congru à 3 modulo 4.`, {
      solution: L`$N$ est impair, donc tous ses facteurs premiers sont impairs, congrus à 1 ou 3 modulo 4. S'ils étaient tous congrus à 1, $N$ (produit de ces facteurs) serait congru à 1 modulo 4 (question 1), ce qui est faux. Donc l'un d'eux est congru à 3.`,
    }),
    q('3', 1, ['arith.4', 'arith.5'], L`On suppose qu'il n'existe qu'un nombre fini de nombres premiers congrus à 3 modulo 4 : $p_1,\dots,p_k$. On pose $N=4p_1p_2\cdots p_k-1$. Aboutir à une contradiction.`, {
      solution: L`$N\equiv-1\equiv3\ [4]$ et $N$ est impair : il a un diviseur premier $p\equiv3\ [4]$ (question 2), donc $p$ est l'un des $p_i$. Alors $p$ divise $4p_1\cdots p_k-N=1$ : impossible. Il y a une infinité de nombres premiers de la forme $4k+3$.`,
    }),
    q('4', 0.5, ['arith.4'], L`Avec $p_1=3$ et $p_2=7$, calculer $N$. Est-il premier ?`, {
      answer: nb(83),
      hints: [L`Teste les diviseurs premiers jusqu'à $\sqrt{83}$.`],
      solution: L`$N=4\times21-1=83$, qui n'est divisible ni par 2, 3, 5 ni 7 : il est premier, et $83\equiv3\ [4]$.`,
    }),
    q('5', 0.5, ['arith.4', 'arith.5'], L`Le nombre 2 027 est premier (on l'admet). Donner son reste modulo 4.`, {
      answer: nb(3),
      hints: [L`Regarde les deux derniers chiffres.`],
      solution: L`$2\,027=4\times506+3$ : c'est un nombre premier de la forme $4k+3$.`,
    }),
    q('6', 0.5, ['arith.4', 'arith.5'], L`Avec $p_1=3$, $p_2=7$, $p_3=11$, calculer $N=4p_1p_2p_3-1$, le décomposer en facteurs premiers et vérifier la question 2.`, {
      answer: nb(923),
      hints: [L`Essaie la division par 13.`],
      solution: L`$N=4\times231-1=923=13\times71$. $13\equiv1$ et $71\equiv3\ [4]$ : 71 est le diviseur premier congru à 3 modulo 4 annoncé.`,
    }),
  ]),

  partie('Exercice 2', 3, L`L'espace est muni d'un repère orthonormé d'origine $O$. Soit $a$, $b$, $c$ trois réels strictement positifs et $A(a\,;0\,;0)$, $B(0\,;b\,;0)$, $C(0\,;0\,;c)$. On note $H$ le projeté orthogonal de $O$ sur le plan $(ABC)$. Les applications numériques se font avec $a=2$, $b=3$, $c=6$.`, [
    q('1', 0.5, ['geo.3'], L`Vérifier que $\dfrac xa+\dfrac yb+\dfrac zc=1$ est une équation de $(ABC)$. Pour $a=2$, $b=3$, $c=6$, l'écrire sous la forme $3x+2y+z=d$ ; donner $d$.`, {
      answer: nb(6),
      hints: [L`Multiplie par 6.`],
      solution: L`$A$, $B$, $C$ (non alignés) la vérifient. En multipliant par 6 : $3x+2y+z=6$.`,
    }),
    q('2', 1, ['geo.3', 'geo.1'], L`Démontrer que $(BC)$ est orthogonale au plan $(OAH)$. En déduire que $H$ est l'orthocentre du triangle $ABC$.`, {
      solution: L`$(OH)$ est orthogonale au plan $(ABC)$, donc à $(BC)$. $(OA)$ est orthogonale à $(OB)$ et à $(OC)$, donc au plan $(OBC)$ et à $(BC)$. $(BC)$ est orthogonale à deux droites sécantes du plan $(OAH)$, donc à $(AH)$. De même $(CA)\perp(BH)$ : $H$ est l'orthocentre de $ABC$.`,
    }),
    q('3', 0.75, ['geo.3'], L`Démontrer que $\dfrac1{OH^2}=\dfrac1{a^2}+\dfrac1{b^2}+\dfrac1{c^2}$. Calculer $OH$ pour les valeurs numériques.`, {
      answer: nb('6/sqrt(14)'),
      hints: [L`$OH$ est la distance de $O$ au plan $(ABC)$.`],
      solution: L`$OH=\frac{1}{\sqrt{\frac1{a^2}+\frac1{b^2}+\frac1{c^2}}}$ par la formule de la distance. Ici $\frac14+\frac19+\frac1{36}=\frac{14}{36}$ et $OH=\frac6{\sqrt{14}}\approx1{,}60$.`,
    }),
    q('4', 0.75, ['geo.3', 'geo.1'], L`En calculant de deux façons le volume du tétraèdre $OABC$, démontrer que $\text{aire}(ABC)^2=\text{aire}(OAB)^2+\text{aire}(OBC)^2+\text{aire}(OCA)^2$. Calculer l'aire de $ABC$ pour les valeurs numériques.`, {
      answer: nb('3*sqrt(14)'),
      hints: [L`$V=\frac{abc}6=\frac13\,\text{aire}(ABC)\times OH$, puis utilise la question 3.`],
      solution: L`$\text{aire}(ABC)=\frac{3V}{OH}=\frac{abc}2\sqrt{\frac1{a^2}+\frac1{b^2}+\frac1{c^2}}$, d'où $\text{aire}(ABC)^2=\frac{b^2c^2+a^2c^2+a^2b^2}4$, somme des carrés des aires $\frac{ab}2$, $\frac{bc}2$, $\frac{ca}2$. Ici $9+81+36=126$ et l'aire vaut $\sqrt{126}=3\sqrt{14}$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`L'indice $y$ du prix d'un panier de produits évolue ainsi selon l'année de rang $x$ :

$x_i$ : 0, 1, 2, 3, 4, 5
$y_i$ : 50 ; 54 ; 59 ; 63 ; 66 ; 72`, [
    q('1', 0.25, ['alg.6'], L`Calculer les coordonnées du point moyen $G$.`, {
      answer: nbs(['$\\bar x=$', '$\\bar y=$'], ['2.5', '182/3']),
      hints: [L`$\sum y_i=364$.`],
      solution: L`$\bar x=2{,}5$ et $\bar y=\frac{364}6\approx60{,}67$.`,
    }),
    q('2', 1, ['alg.6'], L`Calculer $V(x)$ et $\operatorname{cov}(x,y)$, puis la droite de régression de $y$ en $x$ (coefficients à $10^{-2}$ près).`, {
      answer: nbs(['$a=$', '$b=$'], ['30/7', '1049/21']),
      hints: [L`$V(x)=\overline{x^2}-\bar x^2$ et $\operatorname{cov}(x,y)=\overline{xy}-\bar x\,\bar y$.`],
      solution: L`$a=\frac{12{,}5}{35/12}=\frac{30}7\approx4{,}29$ et $b=\bar y-2{,}5a\approx49{,}95$.`,
    }),
    q('3', 0.25, ['alg.6'], L`On donne $V(y)\approx53{,}89$. Calculer $r$ à $10^{-3}$ près.`, {
      answer: nb('0.997'),
      hints: [L`$r=\dfrac{\operatorname{cov}}{\sqrt{V(x)V(y)}}$.`],
      solution: L`$r\approx\frac{12{,}5}{\sqrt{2{,}917\times53{,}89}}\approx0{,}997$.`,
    }),
    q('4', 1, ['alg.6'], L`On note $e_i=y_i-(ax_i+b)$ les résidus. Démontrer que $\sum e_i=0$ (utiliser $b=\bar y-a\bar x$). Puis, avec les valeurs exactes $a=\frac{30}7$ et $b=\frac{1049}{21}$, calculer le résidu de l'année de rang 5 à $10^{-2}$ près.`, {
      answer: nb('0.62'),
      hints: [L`$\sum e_i=\sum y_i-a\sum x_i-6b$.`],
      solution: L`$\sum e_i=6\bar y-6a\bar x-6b=6(\bar y-a\bar x-b)=0$ : la droite passe par $G$ et les résidus se compensent. $e_5=72-\left(5\times\frac{30}7+\frac{1049}{21}\right)=\frac{13}{21}\approx0{,}62$.`,
    }),
    q('5', 0.5, ['alg.6'], L`Estimer l'indice de l'année de rang 8 (à $10^{-1}$ près).`, {
      answer: nb('84.2'),
      hints: [L`$8a+b$.`],
      solution: L`$8\times4{,}286+49{,}952\approx84{,}2$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie par $f(x)=\ln\left(x^2-x+1\right)$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.25, ['ana.3', 'alg.1'], L`Justifier que $f$ est définie sur $\mathbb R$.`, {
        solution: L`Le discriminant de $x^2-x+1$ vaut $-3<0$ : ce trinôme est toujours strictement positif.`,
      }),
      q('A.2', 0.75, ['ana.6'], L`Démontrer que $f(1-x)=f(x)$ pour tout réel $x$. Interpréter graphiquement.`, {
        solution: L`$(1-x)^2-(1-x)+1=1-2x+x^2-1+x+1=x^2-x+1$. La droite $x=\frac12$ est axe de symétrie de $\mathcal C$.`,
      }),
      q('A.3', 0.25, ['ana.1', 'ana.3'], L`Déterminer la limite de $f$ en $+\infty$.`, {
        answer: choix([L`$+\infty$`, '0', '1'], 0),
        hints: [L`$x^2-x+1\to+\infty$.`],
        solution: L`$\lim_{+\infty}f=+\infty$ (et de même en $-\infty$ par symétrie).`,
      }),
      q('A.4', 0.75, ['ana.2', 'ana.6'], L`Calculer $f'(x)$, dresser le tableau de variations et donner le minimum de $f$.`, {
        answer: nb('ln(3/4)'),
        hints: [L`$f'(x)=\dfrac{2x-1}{x^2-x+1}$.`],
        solution: L`$f'$ a le signe de $2x-1$ : $f$ décroît sur $\left]-\infty\,;\frac12\right]$, croît ensuite. Minimum $f\left(\frac12\right)=\ln\frac34\approx-0{,}29$.`,
      }),
      q('A.5', 0.5, ['ana.3'], L`Résoudre $f(x)=0$.`, {
        answer: nbs(['', ''], [0, 1], true),
        hints: [L`$x^2-x+1=1$.`],
        solution: L`$x^2-x=0\iff x=0$ ou $x=1$.`,
      }),
      q('A.6', 0.75, ['ana.6', 'ana.2'], L`On admet que $f''(x)=\dfrac{-2x^2+2x+1}{(x^2-x+1)^2}$. Déterminer les abscisses des points d'inflexion.`, {
        answer: nbs(['', ''], ['(1-sqrt(3))/2', '(1+sqrt(3))/2'], true),
        hints: [L`$-2x^2+2x+1=0$.`],
        solution: L`$\Delta=4+8=12$ : $x=\frac{-2\pm2\sqrt3}{-4}=\frac{1\mp\sqrt3}2$. $f''$ change de signe en ces deux points (symétriques par rapport à $\frac12$).`,
      }),
      q('A.7', 0.5, ['ana.1', 'ana.6'], L`Déterminer la limite de $\dfrac{f(x)}x$ en $+\infty$ et interpréter.`, {
        answer: choix([L`branche parabolique de direction $(Ox)$`, L`branche parabolique de direction $(Oy)$`, L`asymptote oblique`], 0),
        hints: [L`$f(x)=2\ln x+\ln\left(1-\frac1x+\frac1{x^2}\right)$ pour $x>0$.`],
        solution: L`$\frac{f(x)}x=\frac{2\ln x}x+\frac1x\ln\left(1-\frac1x+\frac1{x^2}\right)\to0$ : branche parabolique de direction $(Ox)$.`,
      }),
      q('A.8', 0.5, ['ana.6'], L`Tracer $\mathcal C$.`, {
        solution: L`Courbe en « U » évasé, symétrique par rapport à $x=\frac12$, minimum $\left(\frac12\,;-0{,}29\right)$, passant par $O$ et $(1\,;0)$, inflexions en $x\approx-0{,}37$ et $x\approx1{,}37$.`,
      }),
      q('B.1', 1, ['ana.2'], L`Déterminer les tangentes $T_0$ et $T_1$ aux points d'abscisses 0 et 1, et démontrer qu'elles se coupent sur l'axe de symétrie. Donner l'équation de $T_0$.`, {
        answer: expr('-x', { label: '$T_0$ : $y=$' }),
        hints: [L`Tangente en $a$ : $y=f'(a)(x-a)+f(a)$.`],
        solution: L`$T_0$ : $y=-x$ ; $T_1$ : $y=x-1$. Elles se coupent en $x=\frac12$ ($-x=x-1$), point $\left(\frac12\,;-\frac12\right)$, sur l'axe $x=\frac12$ (cohérent avec la symétrie).`,
      }),
      q('B.2', 0.75, ['ana.1', 'ana.3'], L`Démontrer que $f(x)-2\ln x$ tend vers 0 en $+\infty$. Interpréter.`, {
        solution: L`Pour $x>0$, $f(x)-2\ln x=\ln\left(1-\frac1x+\frac1{x^2}\right)\to\ln1=0$ : en $+\infty$, $\mathcal C$ se rapproche de la courbe de $x\mapsto2\ln x$.`,
      }),
      q('B.3', 1, ['ana.2', 'ana.6'], L`Soit $x_1=\frac{1+\sqrt3}2$ l'abscisse d'un point d'inflexion. Vérifier que $x_1^2-x_1+1=\frac32$, déterminer la tangente en ce point et l'ordonnée de son intersection avec l'axe de symétrie $x=\frac12$. Pourquoi la tangente à l'autre point d'inflexion passe-t-elle par le même point ?`, {
        answer: nb('ln(1.5)-1'),
        hints: [L`$x_1(x_1-1)=\frac{(1+\sqrt3)(\sqrt3-1)}4$ et $f'(x_1)=\frac{2x_1-1}{3/2}$.`],
        solution: L`$x_1^2-x_1=\frac{3-1}4=\frac12$. $f(x_1)=\ln\frac32$, $f'(x_1)=\frac{\sqrt3}{3/2}=\frac2{\sqrt3}$. En $x=\frac12$ : $x-x_1=-\frac{\sqrt3}2$, d'où $y=\ln\frac32-1$. Par la symétrie d'axe $x=\frac12$, l'autre tangente est l'image de celle-ci ; leur point commun sur l'axe est fixe.`,
      }),
      q('C.1', 0.75, ['ana.3', 'alg.1'], L`Résoudre l'équation $f(x)=1$.`, {
        answer: nbs(['', ''], ['(1-sqrt(4*e-3))/2', '(1+sqrt(4*e-3))/2'], true),
        hints: [L`$x^2-x+1=e$.`],
        solution: L`$x^2-x+1-e=0$ : $\Delta=4e-3>0$, $x=\frac{1\pm\sqrt{4e-3}}2$.`,
      }),
      q('C.2', 1, ['ana.3', 'ana.4'], L`En utilisant $\ln u\le u-1$ pour $u>0$, démontrer que $f(x)\le x^2-x$, puis que $\displaystyle\int_0^1f(x)\,dx\le-\frac16$.`, {
        solution: L`Avec $u=x^2-x+1$ : $f(x)\le x^2-x$. Par croissance de l'intégrale, $\displaystyle\int_0^1f\le\int_0^1(x^2-x)\,dx=\frac13-\frac12=-\frac16$.`,
      }),
      q('C.3', 1.25, ['alg.4', 'ana.1'], L`On pose $u_n=f(n)-2\ln n$ pour $n\ge1$. Démontrer que $u_n\le0$ et que $u_n\ge-\dfrac2n$ pour $n\ge2$ (on admet $\ln(1-t)\ge-2t$ pour $0\le t\le\frac12$). En déduire la limite de $(u_n)$.`, {
        answer: nb(0),
        hints: [L`$u_n=\ln\left(1-\frac1n+\frac1{n^2}\right)$ et $1-\frac1n\le1-\frac1n+\frac1{n^2}\le1$.`],
        solution: L`$1-\frac1n+\frac1{n^2}\le1$ pour $n\ge1$, donc $u_n\le0$. Par croissance de $\ln$, $u_n\ge\ln\left(1-\frac1n\right)\ge-\frac2n$ pour $n\ge2$ (avec $t=\frac1n\le\frac12$). Gendarmes : $u_n\to0$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 8: 'Partie B : tangentes et comportement', 11: 'Partie C : équation, intégrale et suite' },
  ),
])
