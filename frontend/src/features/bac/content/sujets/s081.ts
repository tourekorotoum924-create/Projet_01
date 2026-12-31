import { L, cx, nb, partie, q, sujet } from '../outils'

export const S081 = sujet(81, 'Bac blanc : barycentres à coefficients cos²t et sin²t, loi de densité 1/x sur [1 ; e], nombres premiers jumeaux et encadrements polynomiaux de cos x', 2, [
  partie('Exercice 1', 4, L`Le plan complexe est rapporté à un repère orthonormé. On considère les points $A$, $B$, $C$ d'affixes $2$, $2i$ et $-2$. Pour $t\in\left[0\,;\frac\pi2\right]$, on note $M_t$ le barycentre de $(A,\cos^2t)$ et $(B,\sin^2t)$.`, [
    q('1', 0.5, ['geo.4'], L`Justifier que $M_t$ existe pour tout $t$ et exprimer son affixe $z_t$.`, {
      hints: [L`Calcule la somme des coefficients.`],
      solution: L`$\cos^2t+\sin^2t=1\ne0$ : le barycentre existe, et $z_t=2\cos^2t+2i\sin^2t$.`,
    }),
    q('2', 0.75, ['geo.4', 'alg.2'], L`Démontrer que $M_t$ appartient au segment $[AB]$. Donner $z_t$ pour $t=\frac\pi6$.`, {
      answer: cx('1.5', '0.5'),
      hints: [L`Regarde le signe des coefficients ; vérifie aussi l'équation de $(AB)$.`],
      solution: L`Barycentre de deux points à coefficients positifs : $M_t\in[AB]$ (et $x+y=2\cos^2t+2\sin^2t=2$). Pour $t=\frac\pi6$ : $2\times\frac34+2i\times\frac14=\frac32+\frac12i$.`,
    }),
    q('3', 0.75, ['geo.4'], L`Pour quelle valeur de $t$ le point $M_t$ est-il le milieu $I$ de $[AB]$ ?`, {
      answer: nb('pi/4'),
      hints: [L`Le milieu correspond à des coefficients égaux.`],
      solution: L`Il faut $\cos^2t=\sin^2t$, soit $\cos2t=0$ ; sur $\left[0\,;\frac\pi2\right]$ : $t=\frac\pi4$.`,
    }),
    q('4', 1, ['geo.4', 'alg.2'], L`Pour $k\ne-2$, on note $G_k$ le barycentre de $(A,1)$, $(B,1)$, $(C,k)$. Exprimer son affixe, et déterminer $k$ pour que $G_k$ soit sur l'axe des ordonnées. Donner l'affixe de $G_k$ obtenue.`, {
      answer: cx(0, '2/3'),
      hints: [L`$g_k=\frac{2+2i-2k}{2+k}$ ; la partie réelle doit être nulle.`],
      solution: L`$g_k=\frac{2+2i+k(-2)}{2+k}=\frac{2-2k}{2+k}+\frac{2}{2+k}i$. Partie réelle nulle : $k=1$, et $g_1=\frac23i$.`,
    }),
    q('5', 1, ['geo.4', 'geo.5'], L`Déterminer l'ensemble $\Gamma$ des points $M$ tels que $\left\|\overrightarrow{MA}+\overrightarrow{MB}\right\|=\left\|\overrightarrow{MA}-\overrightarrow{MB}\right\|$, et donner son rayon. Vérifier que $O\in\Gamma$.`, {
      answer: nb('sqrt(2)'),
      hints: [L`Réduis chaque membre à l'aide du milieu $I$ de $[AB]$.`],
      solution: L`$\overrightarrow{MA}+\overrightarrow{MB}=2\overrightarrow{MI}$ et $\overrightarrow{MA}-\overrightarrow{MB}=\overrightarrow{BA}$ : $2MI=AB=2\sqrt2$. $\Gamma$ est le cercle de centre $I(1+i)$ et de rayon $\sqrt2$ ; $OI=|1+i|=\sqrt2$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Une variable aléatoire $X$ prend ses valeurs dans $[1\,;e]$ et suit la loi de densité $f(x)=\dfrac kx$ sur cet intervalle.`, [
    q('1', 0.5, ['alg.9', 'ana.3', 'ana.4'], L`Déterminer le réel $k$.`, {
      answer: nb(1),
      hints: [L`L'intégrale de la densité sur $[1\,;e]$ vaut 1.`],
      solution: L`$\int_1^e\frac kxdx=k\ln e=k=1$.`,
    }),
    q('2', 0.75, ['alg.9'], L`Calculer $P(X\le2)$ et $P(X>2)$ ; donner $P(X\le2)$.`, {
      answer: nb('ln(2)'),
      hints: [L`$P(X\le2)=\int_1^2\frac{dx}x$.`],
      solution: L`$P(X\le2)=\ln2\approx0{,}693$ et $P(X>2)=1-\ln2\approx0{,}307$.`,
    }),
    q('3', 0.5, ['alg.9', 'ana.4'], L`Calculer l'espérance $E(X)=\displaystyle\int_1^ex\,f(x)\,dx$.`, {
      answer: nb('e-1'),
      hints: [L`Calcule le produit $xf(x)$ avant d'intégrer.`],
      solution: L`$E(X)=\int_1^e1\,dx=e-1\approx1{,}72$.`,
    }),
    q('4', 0.5, ['alg.9', 'ana.3'], L`Déterminer la médiane $m$ de $X$, c'est-à-dire le réel tel que $P(X\le m)=\frac12$.`, {
      answer: nb('sqrt(e)'),
      hints: [L`Exprime $P(X\le m)$ par une intégrale.`],
      solution: L`$\ln m=\frac12$ : $m=\sqrt e\approx1{,}65$.`,
    }),
    q('5', 0.75, ['alg.9', 'ana.4'], L`Calculer $E(X^2)=\displaystyle\int_1^ex^2f(x)\,dx$ (valeur à saisir), puis démontrer que la variance de $X$ vaut $\dfrac{(e-1)(3-e)}2$.`, {
      answer: nb('(e^2-1)/2'),
      hints: [L`$x^2f(x)=x$ ; pour la variance, $V(X)=E(X^2)-E(X)^2$ et factorise par $e-1$.`],
      solution: L`$E(X^2)=\int_1^ex\,dx=\frac{e^2-1}2$. $V(X)=\frac{(e-1)(e+1)}2-(e-1)^2=(e-1)\left(\frac{e+1}2-e+1\right)=\frac{(e-1)(3-e)}2\approx0{,}242$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Deux nombres premiers $p$ et $p+2$ sont dits jumeaux. Dans tout l'exercice, $p\ge5$.`, [
    q('1', 0.75, ['arith.4', 'arith.5'], L`Démontrer que tout nombre premier $q\ge5$ est congru à 1 ou à 5 modulo 6.`, {
      hints: [L`Élimine les restes 0, 2, 3 et 4 modulo 6.`],
      solution: L`Si $q\equiv0$, 2 ou 4 $[6]$, $q$ est pair ; si $q\equiv3\ [6]$, 3 divise $q$. Comme $q\ge5$ est premier, il reste $q\equiv1$ ou $5\ [6]$.`,
    }),
    q('2', 0.75, ['arith.4', 'arith.5'], L`On suppose $p$ et $p+2$ premiers. Démontrer que $p\equiv5\ [6]$, puis que 6 divise $p+1$.`, {
      hints: [L`Si $p\equiv1\ [6]$, que vaut $p+2$ modulo 6 ?`],
      solution: L`Si $p\equiv1$, alors $p+2\equiv3\ [6]$ serait divisible par 3, et supérieur à 3 : impossible. Donc $p\equiv5\ [6]$ et $p+1\equiv0\ [6]$.`,
    }),
    q('3', 0.75, ['arith.1', 'arith.4'], L`En déduire que $p(p+2)+1$ est divisible par 36.`, {
      hints: [L`$p(p+2)+1=(p+1)^2$.`],
      solution: L`$p(p+2)+1=p^2+2p+1=(p+1)^2$, et $p+1=6k$, d'où $(p+1)^2=36k^2$.`,
    }),
    q('4', 0.75, ['arith.5'], L`On admet que 2 027 et 2 029 sont premiers. Donner le reste de $2\,027\times2\,029$ dans la division par 36.`, {
      answer: nb(35),
      hints: [L`Utilise la question 3.`],
      solution: L`$2\,027\times2\,029=36k-1\equiv-1\equiv35\ [36]$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On cherche à encadrer $\cos x$ par des polynômes. On admet que $\sin x\le x$ pour tout $x\ge0$.`,
    [
      q('A.1', 0.75, ['ana.2', 'ana.6'], L`Pour $x\ge0$, on pose $g(x)=\cos x-1+\dfrac{x^2}2$. Étudier le sens de variation de $g$ et démontrer que $1-\dfrac{x^2}2\le\cos x$ pour tout $x\ge0$.`, {
        hints: [L`$g'(x)=x-\sin x$.`],
        solution: L`$g'(x)=-\sin x+x\ge0$ : $g$ croît sur $[0\,;+\infty[$, et $g(0)=0$, donc $g\ge0$.`,
      }),
      q('A.2', 0.75, ['ana.2', 'ana.6'], L`Pour $x\ge0$, on pose $h(x)=1-\dfrac{x^2}2+\dfrac{x^4}{24}-\cos x$. Calculer $h'$ et $h''$, et démontrer que $h(x)\ge0$ pour tout $x\ge0$.`, {
        hints: [L`$h''=g$ ; étudie successivement $h'$ puis $h$, à partir de leurs valeurs en 0.`],
        solution: L`$h'(x)=-x+\frac{x^3}6+\sin x$ et $h''(x)=-1+\frac{x^2}2+\cos x=g(x)\ge0$. $h'$ croît depuis $h'(0)=0$, donc $h'\ge0$ ; $h$ croît depuis $h(0)=0$, donc $h\ge0$.`,
      }),
      q('A.3', 0.75, ['ana.6'], L`En déduire que $1-\dfrac{x^2}2\le\cos x\le1-\dfrac{x^2}2+\dfrac{x^4}{24}$ pour tout réel $x$, puis une valeur approchée de $\cos0{,}1$ arrondie à $10^{-3}$.`, {
        answer: nb('0.995'),
        hints: [L`Les trois fonctions sont paires.`],
        solution: L`Pour $x<0$, on applique l'encadrement à $-x$ : toutes les fonctions sont paires. Pour $x=0{,}1$ : $0{,}995\le\cos0{,}1\le0{,}995+\frac{10^{-4}}{24}\approx0{,}9950042$ : $\cos0{,}1\approx0{,}99500$ à $10^{-5}$ près.`,
      }),
      q('A.4', 0.5, ['ana.6'], L`Déduire de A.2 que $\sin x\ge x-\dfrac{x^3}6$ pour tout $x\ge0$.`, {
        hints: [L`Relis le signe de $h'$.`],
        solution: L`On a montré $h'(x)\ge0$, soit $\sin x-x+\frac{x^3}6\ge0$.`,
      }),
      q('B.1', 1, ['ana.4'], L`En intégrant l'encadrement de A.3 entre 0 et 1, démontrer que $\dfrac56\le\sin1\le\dfrac{101}{120}$.`, {
        hints: [L`Une primitive de $\cos$ est $\sin$.`],
        solution: L`$\int_0^1\cos x\,dx=\sin1$, $\int_0^1\left(1-\frac{x^2}2\right)dx=1-\frac16=\frac56$ et $\int_0^1\frac{x^4}{24}dx=\frac1{120}$ : $\frac56\le\sin1\le\frac56+\frac1{120}=\frac{101}{120}$.`,
      }),
      q('B.2', 0.5, ['ana.4'], L`En déduire que $\left|\sin1-\dfrac{201}{240}\right|\le\dfrac1{240}$.`, {
        hints: [L`$\frac{201}{240}$ est le milieu de l'intervalle obtenu.`],
        solution: L`$\frac{201}{240}$ est le milieu de $\left[\frac{200}{240}\,;\frac{202}{240}\right]$, de demi-longueur $\frac1{240}$ ; $\sin1\approx0{,}8375$ à $0{,}0042$ près.`,
      }),
      q('B.3', 1, ['alg.4', 'ana.1'], L`On pose $u_n=n^2\left(1-\cos\frac1n\right)$ pour $n\ge1$. Démontrer que $\dfrac12-\dfrac1{24n^2}\le u_n\le\dfrac12$, et en déduire la limite de $(u_n)$.`, {
        answer: nb('0.5'),
        hints: [L`Applique A.3 avec $x=\frac1n$, puis multiplie par $n^2$.`],
        solution: L`$\frac1{2n^2}-\frac1{24n^4}\le1-\cos\frac1n\le\frac1{2n^2}$ ; en multipliant par $n^2$, on obtient l'encadrement, et $u_n\to\frac12$ (gendarmes).`,
      }),
      q('B.4', 0.75, ['alg.4'], L`On pose $v_n=\displaystyle\sum_{k=1}^n\left(1-\cos\frac1k\right)$. Démontrer que $(v_n)$ est croissante et majorée par 1. (On pourra utiliser $\frac1{k^2}\le\frac1{k-1}-\frac1k$ pour $k\ge2$.)`, {
        hints: [L`Majore chaque terme par $\frac1{2k^2}$, puis fais apparaître une somme télescopique.`],
        solution: L`Chaque terme est positif ($\cos\le1$) : $(v_n)$ croît. $v_n\le\frac12\sum_{k=1}^n\frac1{k^2}\le\frac12\left(1+\sum_{k=2}^n\left(\frac1{k-1}-\frac1k\right)\right)=\frac12\left(2-\frac1n\right)<1$. Elle converge donc.`,
      }),
      q('C.1', 0.75, ['ana.1', 'ana.2'], L`Démontrer que l'équation $\cos x=x$ admet une unique solution $d$ dans $[0\,;1]$.`, {
        hints: [L`Étudie $k(x)=\cos x-x$ sur $[0\,;1]$.`],
        solution: L`$k'(x)=-\sin x-1<0$ sur $[0\,;1]$ (car $\sin x\ge0$) : $k$ est continue, strictement décroissante, avec $k(0)=1>0$ et $k(1)=\cos1-1<0$ : une unique solution $d$.`,
      }),
      q('C.2', 0.75, ['ana.6', 'alg.1'], L`En utilisant $\cos d\ge1-\dfrac{d^2}2$, démontrer que $d\ge\sqrt3-1$.`, {
        hints: [L`$d=\cos d\ge1-\frac{d^2}2$ ; étudie le signe du trinôme $\frac{x^2}2+x-1$ sur $[0\,;1]$.`],
        solution: L`$d\ge1-\frac{d^2}2$, soit $d^2+2d-2\ge0$. Les racines de $x^2+2x-2$ sont $-1\pm\sqrt3$ ; comme $d\ge0$, on a $d\ge-1+\sqrt3\approx0{,}732$ (la vraie valeur est environ 0,739).`,
      }),
      q('C.3', 0.25, ['ana.6'], L`Tracer sur $\left[0\,;\frac\pi2\right]$ les courbes de $\cos$, de $x\mapsto1-\frac{x^2}2$ et la droite $y=x$, et faire apparaître $d$.`, {
        solution: L`La parabole est sous la courbe de $\cos$ et la touche en $(0\,;1)$ ; elles coupent la droite $y=x$ en $\sqrt3-1\approx0{,}73$ et en $d\approx0{,}74$ respectivement.`,
      }),
      q('C.4', 0.5, ['ana.1'], L`Donner $d$ arrondi à $10^{-2}$.`, {
        answer: nb('0.74'),
        hints: [L`Calcule $k(0{,}735)$ et $k(0{,}745)$.`],
        solution: L`$k(0{,}735)\approx0{,}007>0>-0{,}010\approx k(0{,}745)$ : $d\approx0{,}74$.`,
      }),
      q('C.5', 1, ['alg.4', 'ana.2'], L`On définit $u_0=1$ et $u_{n+1}=\cos u_n$. Démontrer que $u_n\in[0\,;1]$ pour tout $n$. En admettant l'inégalité des accroissements finis, démontrer que $|u_{n+1}-d|\le\sin1\times|u_n-d|$, puis que $|u_n-d|\le(\sin1)^n$. En déduire la limite de $(u_n)$.`, {
        hints: [L`$\cos$ envoie $[0\,;1]$ dans $[\cos1\,;1]$ ; sur $[0\,;1]$, $|\cos'x|=\sin x\le\sin1$, et $d=\cos d$.`],
        solution: L`Par récurrence, $u_n\in[0\,;1]$ donne $u_{n+1}=\cos u_n\in[\cos1\,;1]\subset[0\,;1]$. Comme $d=\cos d$ et $|\sin x|\le\sin1$ sur $[0\,;1]$ : $|\cos u_n-\cos d|\le\sin1\times|u_n-d|$. Par récurrence, $|u_n-d|\le(\sin1)^n|u_0-d|\le(\sin1)^n$, qui tend vers 0 car $0<\sin1<1$ : $u_n\to d$.`,
      }),
      q('C.6', 0.75, ['alg.4', 'ana.3'], L`À partir de quel rang cette majoration garantit-elle $|u_n-d|<10^{-3}$ ?`, {
        answer: nb(41),
        hints: [L`Passe au logarithme ; $\ln(\sin1)<0$.`],
        solution: L`$(\sin1)^n<10^{-3}\iff n>\frac{\ln10^{-3}}{\ln(\sin1)}\approx40{,}02$ : à partir de $n=41$.`,
      }),
    ],
    { 0: 'Partie A : encadrements', 4: 'Partie B : intégrale et suites', 8: 'Partie C : l’équation cos x = x' },
  ),
])
