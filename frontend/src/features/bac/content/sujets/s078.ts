import { L, choix, cx, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S078 = sujet(78, 'Bac blanc : suite de points par la similitude z ↦ (i/2) z̄, système x + my = 2, mx + 9y = 6, calculs en base cinq et suite uₙ₊₁ = 2 + ln uₙ', 2, [
  partie('Exercice 1', 4, L`Le plan complexe est rapporté à un repère orthonormé direct d'origine $O$. On considère la transformation $s$ d'écriture complexe $z'=\dfrac i2\bar z$, et la suite de points $M_n$ d'affixes $z_n$ définie par $z_0=4$ et $z_{n+1}=\dfrac i2\overline{z_n}$.`, [
    q('1', 0.5, ['geo.7'], L`Préciser la nature de $s$, son rapport et son centre ; donner le rapport.`, {
      answer: nb('0.5'),
      hints: [L`Un point invariant vérifie $|z|=\frac12|z|$.`],
      solution: L`$s$ est de la forme $z'=a\bar z$ avec $a=\frac i2$ : similitude indirecte de rapport $\frac12$. Si $z'=z$, alors $|z|=\frac12|z|$, donc $z=0$ : le centre est $O$.`,
    }),
    q('2', 0.75, ['geo.7'], L`Démontrer que pour tout point $M$ de la droite $\Delta$ d'équation $y=x$, $s(M)$ est l'image de $M$ par l'homothétie de centre $O$ et de rapport $\frac12$. Que représente $\Delta$ ?`, {
      hints: [L`Un point de $\Delta$ a pour affixe $t(1+i)$ avec $t$ réel.`],
      solution: L`$\frac i2\,\overline{t(1+i)}=\frac i2t(1-i)=\frac t2(1+i)$. Les points de $\Delta$ sont envoyés sur $\Delta$ par l'homothétie de centre $O$ et de rapport $\frac12$ : $\Delta$ est l'axe de $s$.`,
    }),
    q('3', 0.75, ['geo.7', 'alg.2'], L`Calculer $z_1$, $z_2$ et $z_3$ ; donner $z_3$.`, {
      answer: cx(0, 0.5),
      hints: [L`$\bar4=4$ et $\overline{2i}=-2i$.`],
      solution: L`$z_1=\frac i2\times4=2i$, $z_2=\frac i2\times(-2i)=1$, $z_3=\frac i2\times1=\frac i2$.`,
    }),
    q('4', 0.75, ['geo.7', 'alg.4'], L`Démontrer que $z_{n+2}=\dfrac14z_n$ pour tout $n$. En déduire $|z_{10}|$.`, {
      answer: nb('1/256'),
      hints: [L`$\overline{\frac i2\bar z}=-\frac i2z$.`],
      solution: L`$z_{n+2}=\frac i2\overline{z_{n+1}}=\frac i2\times\left(-\frac i2\right)z_n=\frac14z_n$ : $s\circ s$ est l'homothétie de centre $O$ et de rapport $\frac14$. Donc $z_{10}=\frac1{4^5}z_0=\frac4{1\,024}=\frac1{256}$.`,
    }),
    q('5', 0.75, ['geo.7', 'alg.4'], L`Justifier que $OM_n=\dfrac4{2^n}$ et que le triangle $OM_nM_{n+1}$ est rectangle en $O$. En déduire $M_nM_{n+1}$, puis la limite de la longueur $\ell_n=M_0M_1+M_1M_2+\cdots+M_{n-1}M_n$.`, {
      answer: nb('4*sqrt(5)'),
      hints: [L`Les points d'indice pair sont sur l'axe réel et ceux d'indice impair sur l'axe imaginaire.`],
      solution: L`$|z_{n+1}|=\frac12|z_n|$, d'où $OM_n=\frac4{2^n}$. Par récurrence avec la question 4, $z_{2k}$ est réel et $z_{2k+1}$ imaginaire pur : $(OM_n)\perp(OM_{n+1})$. $M_nM_{n+1}=\sqrt{OM_n^2+\frac14OM_n^2}=\frac{\sqrt5}2OM_n=\frac{2\sqrt5}{2^n}$. Somme géométrique : $\ell_n=2\sqrt5\times\frac{1-(1/2)^n}{1/2}\to4\sqrt5$.`,
    }),
    q('6', 0.5, ['alg.4', 'ana.3'], L`Déterminer le plus petit entier $n$ tel que $OM_n<10^{-3}$.`, {
      answer: nb(12),
      hints: [L`$\frac4{2^n}<10^{-3}\iff2^n>4\,000$.`],
      solution: L`$2^{11}=2\,048<4\,000<4\,096=2^{12}$ : $n=12$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Pour tout réel $m$, on considère le système $(S_m)$ : $\begin{cases}x+my=2\\mx+9y=6\end{cases}$ et sa matrice $A_m=\begin{pmatrix}1&m\\m&9\end{pmatrix}$.`, [
    q('1', 0.75, ['alg.5'], L`Calculer $\det A_m$. Pour quelles valeurs de $m$ le système a-t-il une unique solution ?`, {
      hints: [L`Factorise $9-m^2$.`],
      solution: L`$\det A_m=9-m^2=(3-m)(3+m)$ : solution unique si et seulement si $m\ne3$ et $m\ne-3$.`,
    }),
    q('2', 0.75, ['alg.5'], L`Pour $m\ne\pm3$, démontrer que la solution est $\left(\dfrac6{m+3}\,;\dfrac2{m+3}\right)$. Donner la solution pour $m=1$.`, {
      answer: nbs(['$x=$', '$y=$'], ['1.5', '0.5']),
      hints: [L`Tire $x$ de la première équation et remplace dans la seconde.`],
      solution: L`$x=2-my$, puis $m(2-my)+9y=6$, soit $(9-m^2)y=2(3-m)$ et $y=\frac2{3+m}$. Alors $x=2-\frac{2m}{m+3}=\frac6{m+3}$. Pour $m=1$ : $\left(\frac32\,;\frac12\right)$.`,
    }),
    q('3', 0.75, ['alg.5'], L`Étudier les cas $m=3$ et $m=-3$. Combien $(S_{-3})$ a-t-il de solutions ?`, {
      answer: choix(['aucune', 'une seule', 'une infinité'], 0),
      hints: [L`Compare la seconde équation à un multiple de la première.`],
      solution: L`$m=3$ : la seconde équation est le triple de la première : une infinité de solutions $(2-3y\,;y)$. $m=-3$ : $-3x+9y=6$ et $-3(x-3y)=-6$ sont incompatibles : aucune solution.`,
    }),
    q('4', 0.75, ['alg.5', 'geo.5'], L`Lorsque $m$ décrit $\mathbb R\setminus\{-3\,;3\}$, démontrer que le point solution décrit la droite d'équation $y=\frac x3$ privée de deux points, que l'on précisera.`, {
      hints: [L`Pose $t=\frac1{m+3}$ : quelles valeurs $t$ prend-il ?`],
      solution: L`Le point solution est $(6t\,;2t)$ avec $t=\frac1{m+3}$, donc sur la droite $y=\frac x3$. $t$ prend toutes les valeurs réelles sauf 0 et $\frac16$ (qui correspondrait à $m=3$) : la droite est privée de $O$ et de $\left(1\,;\frac13\right)$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Numération en base cinq.`, [
    q('1', 0.75, ['arith.7'], L`Écrire 2 026 en base cinq.`, {
      hints: [L`$5^4=625$.`],
      solution: L`$2\,026=3\times625+1\times125+1\times25+0\times5+1$ : $\overline{31101}_5$.`,
    }),
    q('2', 0.75, ['arith.7'], L`Effectuer en base cinq l'addition $\overline{31101}_5+\overline{4444}_5$, en posant les retenues, et vérifier en base dix. Donner le résultat écrit en base cinq.`, {
      answer: nb(41100),
      hints: [L`En base cinq, $1+4=\overline{10}_5$ : on pose 0 et on retient 1.`],
      solution: L`De droite à gauche : $1+4=\overline{10}$ (0, retenue 1) ; $0+4+1=\overline{10}$ (0, retenue 1) ; $1+4+1=\overline{11}$ (1, retenue 1) ; $1+4+1=\overline{11}$ (1, retenue 1) ; $3+1=4$. Résultat $\overline{41100}_5$. Vérification : $2\,026+624=2\,650=4\times625+125+25$.`,
    }),
    q('3', 0.75, ['arith.7', 'arith.5'], L`Démontrer que, en base cinq, un entier est congru modulo 6 à la somme alternée de ses chiffres $c_0-c_1+c_2-\cdots$ (en partant de la droite). En déduire le reste de 2 026 dans la division par 6.`, {
      answer: nb(4),
      hints: [L`$5\equiv-1\ [6]$.`],
      solution: L`$5^k\equiv(-1)^k\ [6]$, d'où le critère. Pour $\overline{31101}_5$ : $1-0+1-1+3=4$ ; vérification : $2\,026=6\times337+4$.`,
    }),
    q('4', 0.75, ['arith.7', 'arith.1'], L`Soit $a$ un chiffre de la base cinq. Démontrer que le nombre qui s'écrit $\overline{1aa1}_5$ est divisible par 6, et donner son quotient par 6 en fonction de $a$.`, {
      hints: [L`Écris le nombre en base dix.`],
      solution: L`$\overline{1aa1}_5=125+25a+5a+1=126+30a=6(21+5a)$ ; on retrouve que la somme alternée $1-a+a-1=0$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $]0\,;+\infty[$ par $f(x)=\ln x-x+2$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.25, ['ana.1', 'ana.3'], L`Déterminer les limites de $f$ en 0 et en $+\infty$.`, {
        hints: [L`En $+\infty$, factorise par $x$.`],
        solution: L`En $0^+$ : $\ln x\to-\infty$, $f\to-\infty$. En $+\infty$ : $f(x)=x\left(\frac{\ln x}x-1+\frac2x\right)$ et la parenthèse tend vers $-1$ : $f\to-\infty$.`,
      }),
      q('A.2', 0.75, ['ana.2'], L`Étudier les variations de $f$ et donner son maximum.`, {
        answer: nb(1),
        hints: [L`Calcule $f'(x)$ et étudie son signe.`],
        solution: L`$f'(x)=\frac1x-1=\frac{1-x}x$ : $f$ croît sur $]0\,;1]$, décroît sur $[1\,;+\infty[$. Maximum $f(1)=1$.`,
      }),
      q('A.3', 1, ['ana.1'], L`Démontrer que l'équation $f(x)=0$ admet exactement deux solutions $\alpha$ et $\beta$, avec $0{,}1<\alpha<0{,}2$ et $3<\beta<4$.`, {
        hints: [L`Applique le théorème des valeurs intermédiaires sur chaque intervalle de monotonie ; calcule $f(0{,}1)$, $f(0{,}2)$, $f(3)$ et $f(4)$.`],
        solution: L`Sur $]0\,;1]$, $f$ est continue, strictement croissante de $-\infty$ à $1>0$ : une solution $\alpha$ ; $f(0{,}1)\approx-0{,}40<0<0{,}19\approx f(0{,}2)$. Sur $[1\,;+\infty[$, $f$ décroît strictement de 1 à $-\infty$ : une solution $\beta$ ; $f(3)=\ln3-1>0>\ln4-2=f(4)$.`,
      }),
      q('A.4', 0.5, ['ana.1'], L`Donner $\beta$ arrondi à $10^{-2}$.`, {
        answer: nb('3.15'),
        hints: [L`Calcule $f(3{,}145)$ et $f(3{,}15)$.`],
        solution: L`$f(3{,}145)\approx0{,}0008>0>f(3{,}15)\approx-0{,}0026$ : $\beta\approx3{,}15$.`,
      }),
      q('A.5', 0.5, ['ana.1'], L`Donner $\alpha$ arrondi à $10^{-2}$.`, {
        answer: nb('0.16'),
        hints: [L`Calcule $f(0{,}155)$ et $f(0{,}165)$.`],
        solution: L`$f(0{,}155)<0<f(0{,}165)$ : $\alpha\approx0{,}16$.`,
      }),
      q('A.6', 0.5, ['ana.2', 'ana.6'], L`Étudier la convexité de $f$. Déterminer la tangente à $\mathcal C$ au point d'abscisse $e$ et préciser la position de $\mathcal C$ par rapport à elle.`, {
        answer: expr('(1/e-1)*x+2', { label: '$y=$' }),
        hints: [L`Utilise $y=f'(e)(x-e)+f(e)$.`],
        solution: L`$f''(x)=-\frac1{x^2}<0$ : $f$ est concave, $\mathcal C$ est au-dessous de ses tangentes. $y=\left(\frac1e-1\right)(x-e)+3-e=\left(\frac1e-1\right)x+2$.`,
      }),
      q('A.7', 0.5, ['ana.6'], L`Tracer $\mathcal C$ et cette tangente.`, {
        solution: L`$\mathcal C$ monte depuis $-\infty$ (le long de l'axe des ordonnées), coupe l'axe des abscisses en $\alpha\approx0{,}16$, atteint $(1\,;1)$, recoupe l'axe en $\beta\approx3{,}15$ puis descend ; la tangente en $(e\,;0{,}28)$ passe par $(0\,;2)$ au-dessus de $\mathcal C$.`,
      }),
      q('B.1', 0.25, ['alg.4', 'ana.6'], L`On pose $g(x)=2+\ln x$. Démontrer que $g(\beta)=\beta$, et que $g(x)\ge x$ pour tout $x\in[2\,;\beta]$.`, {
        hints: [L`$g(x)-x=f(x)$ ; utilise le signe de $f$ sur $[\alpha\,;\beta]$.`],
        solution: L`$g(\beta)-\beta=f(\beta)=0$. Sur $[\alpha\,;\beta]$, $f\ge0$ (variations de $f$), et $[2\,;\beta]\subset[\alpha\,;\beta]$ : $g(x)-x\ge0$.`,
      }),
      q('B.2', 1, ['alg.4'], L`On définit $u_0=2$ et $u_{n+1}=2+\ln u_n$. Démontrer par récurrence que $2\le u_n\le u_{n+1}\le\beta$ pour tout $n$.`, {
        hints: [L`$g$ est croissante ; utilise B.1 pour l'initialisation.`],
        solution: L`$u_1=2+\ln2\approx2{,}69$ : $2\le u_0\le u_1\le\beta$. Si $2\le u_n\le u_{n+1}\le\beta$, la croissance de $g$ donne $g(2)\le g(u_n)\le g(u_{n+1})\le g(\beta)$, soit $2\le2+\ln2\le u_{n+1}\le u_{n+2}\le\beta$.`,
      }),
      q('B.3', 0.75, ['alg.4', 'ana.1'], L`En déduire que $(u_n)$ converge, et déterminer sa limite.`, {
        hints: [L`La limite $\ell\in[2\,;\beta]$ vérifie $f(\ell)=0$.`],
        solution: L`Croissante et majorée par $\beta$ : elle converge vers $\ell\in[2\,;\beta]$, et par continuité de $g$, $\ell=2+\ln\ell$, soit $f(\ell)=0$. La seule solution dans $[2\,;\beta]$ est $\beta$ : $u_n\to\beta$.`,
      }),
      q('B.4', 1, ['alg.4', 'ana.3'], L`À l'aide de l'inégalité $\ln t\le t-1$ pour $t>0$ (admise), démontrer que $\beta-u_{n+1}\le\dfrac{\beta-u_n}2$, puis que $0\le\beta-u_n\le\dfrac{1{,}2}{2^n}$.`, {
        hints: [L`$\beta-u_{n+1}=\ln\beta-\ln u_n=\ln\frac\beta{u_n}$ ; utilise aussi $u_n\ge2$ et $\beta<3{,}2$.`],
        solution: L`$\beta-u_{n+1}=\ln\frac\beta{u_n}\le\frac\beta{u_n}-1=\frac{\beta-u_n}{u_n}\le\frac{\beta-u_n}2$. Par récurrence, $\beta-u_n\le\frac{\beta-2}{2^n}\le\frac{1{,}2}{2^n}$.`,
      }),
      q('B.5', 0.25, ['alg.4', 'ana.3'], L`À partir de quel rang cette majoration garantit-elle $\beta-u_n<10^{-3}$ ?`, {
        answer: nb(11),
        hints: [L`$\frac{1{,}2}{2^n}<10^{-3}\iff2^n>1\,200$.`],
        solution: L`$2^{10}=1\,024<1\,200<2\,048=2^{11}$ : à partir de $n=11$.`,
      }),
      q('C.1', 1, ['ana.4', 'ana.3'], L`Vérifier que $F(x)=x\ln x+x-\dfrac{x^2}2$ est une primitive de $f$. En utilisant $\ln\alpha=\alpha-2$ et $\ln\beta=\beta-2$, démontrer que l'aire $\mathcal A$ du domaine compris entre $\mathcal C$ et l'axe des abscisses vaut $\dfrac{(\beta-\alpha)(\alpha+\beta-2)}2$.`, {
        hints: [L`Calcule $F(\beta)$ en remplaçant $\ln\beta$, puis $F(\alpha)$ de même.`],
        solution: L`$F'(x)=\ln x+1+1-x=f(x)$. $F(\beta)=\beta(\beta-2)+\beta-\frac{\beta^2}2=\frac{\beta^2}2-\beta$, de même $F(\alpha)=\frac{\alpha^2}2-\alpha$. $f\ge0$ sur $[\alpha\,;\beta]$ : $\mathcal A=\frac{\beta^2-\alpha^2}2-(\beta-\alpha)=\frac{(\beta-\alpha)(\beta+\alpha-2)}2$.`,
      }),
      q('C.2', 0.25, ['ana.4'], L`En prenant $\alpha\approx0{,}1586$ et $\beta\approx3{,}1462$, donner $\mathcal A$ arrondie à $10^{-2}$.`, {
        answer: nb('1.95'),
        hints: [L`Remplace dans la formule de C.1.`],
        solution: L`$\frac{2{,}9876\times1{,}3048}2\approx1{,}95$ u.a.`,
      }),
      q('C.3', 0.5, ['ana.3'], L`Démontrer que $\dfrac\beta\alpha=e^{\beta-\alpha}$.`, {
        hints: [L`Soustrais les égalités $\ln\beta=\beta-2$ et $\ln\alpha=\alpha-2$.`],
        solution: L`$\ln\beta-\ln\alpha=\beta-\alpha$, soit $\ln\frac\beta\alpha=\beta-\alpha$, d'où le résultat.`,
      }),
      q('C.4', 1, ['ana.6', 'ana.3'], L`En étudiant $h(x)=\ln x-(x-1)+\dfrac{(x-1)^2}2$ sur $[1\,;+\infty[$, démontrer que $f(x)\ge1-\dfrac{(x-1)^2}2$ pour $x\ge1$. En déduire que $\beta\ge1+\sqrt2$.`, {
        hints: [L`$h'(x)=\frac{(x-1)^2}x$ ; puis applique l'inégalité en $x=\beta$.`],
        solution: L`$h'(x)=\frac1x-1+x-1=\frac{x^2-2x+1}x\ge0$ et $h(1)=0$ : $h\ge0$ sur $[1\,;+\infty[$, soit $\ln x-x+2\ge1-\frac{(x-1)^2}2$. En $\beta$ : $0\ge1-\frac{(\beta-1)^2}2$, donc $(\beta-1)^2\ge2$ et $\beta\ge1+\sqrt2\approx2{,}41$ (car $\beta>1$).`,
      }),
    ],
    { 0: 'Partie A : étude de f', 7: 'Partie B : la suite uₙ₊₁ = 2 + ln uₙ', 12: 'Partie C : aire et encadrement' },
  ),
])
