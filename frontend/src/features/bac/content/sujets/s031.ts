import { L, cx, nb, nbs, partie, q, sujet } from '../outils'

export const S031 = sujet(31, 'Bac blanc : similitude définie par deux points, densité 6x(1 − x), x² − y² = 45 et intégrales de xⁿ/(1 + x)', 2, [
  partie('Exercice 1', 4, L`Le plan complexe est rapporté à un repère orthonormé direct. On cherche la similitude indirecte $s$, d'écriture $z'=a\bar z+b$ ($a\ne0$), qui transforme $O$ en $A'(1+i)$ et le point $U$ d'affixe 1 en $B'(1+3i)$.`, [
    q('1', 1.25, ['geo.7', 'alg.2'], L`Déterminer $a$ et $b$ (on donnera $a$), puis le rapport de $s$.`, {
      answer: cx(0, 2),
      hints: [L`$s(0)=b$ et $s(1)=a+b$.`],
      solution: L`$s(0)=b=1+i$ ; $s(1)=a\times1+b=1+3i$, donc $a=2i$. $s$ : $z'=2i\bar z+1+i$, de rapport $|2i|=2$.`,
    }),
    q('2', 1, ['geo.7', 'alg.2'], L`Déterminer l'affixe $\omega$ du centre $\Omega$ de $s$.`, {
      answer: cx(-1, -1),
      hints: [L`Pose $z=x+iy$ et identifie dans $z=2i\bar z+1+i$.`],
      solution: L`$x+iy=2i(x-iy)+1+i=(2y+1)+i(2x+1)$ : $x=2y+1$ et $y=2x+1$, d'où $x=4x+3$, $x=-1$, $y=-1$. $\omega=-1-i$ (point invariant unique car le rapport est différent de 1).`,
    }),
    q('3', 0.75, ['geo.7', 'geo.2'], L`Déterminer l'écriture complexe de $s\circ s$ et préciser sa nature (centre et rapport).`, {
      answer: nb(4),
      hints: [L`$\overline{2i\bar z+1+i}=-2iz+1-i$.`],
      solution: L`$z''=2i(-2iz+1-i)+1+i=4z+3+3i$ : homothétie de rapport 4 ; son centre vérifie $z=4z+3+3i$, soit $z=-1-i=\omega$.`,
    }),
    q('4', 1, ['geo.7'], L`Démontrer que, pour tout point $M$ de la droite $\Delta$ d'équation $y=x$, $s(M)$ appartient à $\Delta$ et $z_{s(M)}-\omega=2(z_M-\omega)$. En déduire que $\Delta$ est l'axe de $s$. Donner l'affixe de $s(P)$ où $P$ a pour affixe $1+i$.`, {
      answer: cx(3, 3),
      hints: [L`Un point de $\Delta$ a pour affixe $t(1+i)$, $t\in\mathbb R$ ; calcule son image et compare avec $\omega=-1-i$.`],
      solution: L`$s\big(t(1+i)\big)=2it(1-i)+1+i=(2t+1)(1+i)\in\Delta$, et $(2t+1)(1+i)-\omega=(2t+2)(1+i)=2\big(t(1+i)-\omega\big)$. Sur $\Delta$ (qui passe par $\Omega$), $s$ agit comme l'homothétie de centre $\Omega$ et de rapport $+2$ : $\Delta$ est l'axe, et $s$ est la composée de la réflexion d'axe $\Delta$ et de cette homothétie. (La perpendiculaire en $\Omega$ est aussi invariante, mais $s$ y agit avec le rapport $-2$.) $s(1+i)=3+3i$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Une variable aléatoire $X$ a pour densité $f(x)=kx(1-x)$ sur $[0\,;1]$ (et nulle ailleurs).`, [
    q('1', 0.5, ['alg.9', 'ana.4'], L`Déterminer $k$.`, {
      answer: nb(6),
      hints: [L`$\displaystyle\int_0^1f(x)\,dx=1$ ; développe $x(1-x)$.`],
      solution: L`$k\times\frac16=1$, donc $k=6$.`,
    }),
    q('2', 0.5, ['alg.9'], L`Sans calcul d'intégrale, justifier que $P\left(X\le\frac12\right)=\frac12$.`, {
      solution: L`$f(1-x)=6(1-x)x=f(x)$ : la courbe de $f$ est symétrique par rapport à la droite $x=\frac12$. Les aires de part et d'autre sont égales et valent chacune $\frac12$.`,
    }),
    q('3', 0.5, ['alg.9', 'ana.4'], L`Calculer $E(X)$.`, {
      answer: nb('1/2'),
      hints: [L`$E(X)=\displaystyle\int_0^16x^2(1-x)\,dx$.`],
      solution: L`$6\left(\frac13-\frac14\right)=\frac12$ (cohérent avec la symétrie).`,
    }),
    q('4', 0.75, ['alg.9', 'ana.4'], L`Montrer que $P(X\le t)=3t^2-2t^3$ pour $t\in[0\,;1]$, puis calculer $P\left(\frac14\le X\le\frac34\right)$.`, {
      answer: nb('11/16'),
      hints: [L`Primitive de $6x-6x^2$ : $3x^2-2x^3$.`],
      solution: L`$F(t)=3t^2-2t^3$. $F\left(\frac34\right)=\frac{27}{16}-\frac{27}{32}=\frac{27}{32}$ et $F\left(\frac14\right)=\frac3{16}-\frac1{32}=\frac5{32}$ : la probabilité vaut $\frac{22}{32}=\frac{11}{16}$.`,
    }),
    q('5', 0.75, ['alg.9', 'ana.4'], L`Calculer la variance $V(X)$.`, {
      answer: nb('1/20'),
      hints: [L`$E(X^2)=\displaystyle\int_0^16x^3(1-x)\,dx$.`],
      solution: L`$E(X^2)=6\left(\frac14-\frac15\right)=\frac3{10}$ ; $V(X)=\frac3{10}-\frac14=\frac1{20}$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`On cherche les couples d'entiers naturels $(x,y)$ tels que $x^2-y^2=45$.`, [
    q('1', 0.75, ['arith.1'], L`Démontrer que $x-y$ et $x+y$ sont des diviseurs de 45 de même parité, avec $x-y\le x+y$.`, {
      solution: L`$(x-y)(x+y)=45$ avec $x+y>0$, donc $x-y>0$ et les deux sont des diviseurs positifs de 45, $x-y\le x+y$. Leur somme $2x$ est paire : ils ont la même parité.`,
    }),
    q('2', 1.25, ['arith.1', 'arith.6'], L`Résoudre l'équation dans $\mathbb N^2$. Combien de solutions y a-t-il ?`, {
      answer: nb(3),
      hints: [L`Liste les factorisations $45=d\times d'$ avec $d\le d'$ : $1\times45$, $3\times15$, $5\times9$.`],
      solution: L`$\begin{cases}x-y=d\\x+y=d'\end{cases}$ donne $x=\frac{d+d'}2$, $y=\frac{d'-d}2$. $(1,45)$ : $(23,22)$ ; $(3,15)$ : $(9,6)$ ; $(5,9)$ : $(7,2)$. Trois solutions (tous les diviseurs de 45 sont impairs, la condition de parité est toujours remplie).`,
    }),
    q('3', 0.5, ['arith.6'], L`Donner la solution pour laquelle $x$ est le plus petit.`, {
      answer: nbs(['$x=$', '$y=$'], [7, 2]),
      hints: [L`Utilise la liste obtenue à la question 2.`],
      solution: L`$(7\,;2)$ : $49-4=45$.`,
    }),
    q('4', 0.5, ['arith.5'], L`Démontrer que l'équation $x^2-y^2=2\,026$ n'a pas de solution entière.`, {
      solution: L`Un carré est congru à 0 ou 1 modulo 4, donc $x^2-y^2\equiv0$, $1$ ou $3\ [4]$. Or $2\,026=4\times506+2\equiv2\ [4]$ : impossible.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`Pour tout entier naturel $n$, on pose $I_n=\displaystyle\int_0^1\frac{x^n}{1+x}\,dx$.`,
    [
      q('A.1', 0.5, ['ana.4', 'ana.3'], L`Calculer $I_0$.`, {
        answer: nb('ln(2)'),
        hints: [L`Une primitive de $\frac1{1+x}$ est $\ln(1+x)$.`],
        solution: L`$I_0=\left[\ln(1+x)\right]_0^1=\ln2$.`,
      }),
      q('A.2', 0.75, ['ana.4', 'ana.3'], L`Vérifier que $\dfrac x{1+x}=1-\dfrac1{1+x}$ et calculer $I_1$.`, {
        answer: nb('1-ln(2)'),
        hints: [L`Intègre terme à terme.`],
        solution: L`$\frac x{1+x}=\frac{1+x-1}{1+x}$. $I_1=1-\ln2\approx0{,}307$.`,
      }),
      q('A.3', 1.25, ['ana.6', 'ana.3'], L`Démontrer que, pour tout $x\ge0$, $\dfrac x{1+x}\le\ln(1+x)\le x$ (on étudiera deux fonctions). En déduire un encadrement de $\ln2$ par deux décimaux simples.`, {
        solution: L`$u(x)=x-\ln(1+x)$ : $u'(x)=\frac x{1+x}\ge0$, $u(0)=0$, donc $u\ge0$. $v(x)=\ln(1+x)-\frac x{1+x}$ : $v'(x)=\frac1{1+x}-\frac1{(1+x)^2}=\frac x{(1+x)^2}\ge0$, $v(0)=0$, donc $v\ge0$. Pour $x=1$ : $\frac12\le\ln2\le1$.`,
      }),
      q('A.4', 0.5, ['ana.4', 'ana.6'], L`Tracer sur $[0\,;1]$ les courbes de $x\mapsto\dfrac1{1+x}$ et de $x\mapsto\dfrac{x^3}{1+x}$. Interpréter $I_0$ et $I_3$ comme des aires.`, {
        solution: L`La première décroît de 1 à $\frac12$ ; la seconde croît de 0 à $\frac12$ en restant collée à l'axe près de 0. $I_0$ et $I_3$ sont les aires (en u.a.) des domaines compris entre chaque courbe, l'axe des abscisses et les droites $x=0$ et $x=1$ ($I_3$ est bien plus petite).`,
      }),
      q('B.1', 1, ['ana.4', 'alg.4'], L`Démontrer que, pour tout $n$, $I_n+I_{n+1}=\dfrac1{n+1}$.`, {
        solution: L`$I_n+I_{n+1}=\displaystyle\int_0^1\frac{x^n(1+x)}{1+x}dx=\int_0^1x^ndx=\frac1{n+1}$.`,
      }),
      q('B.2', 0.5, ['ana.4'], L`En déduire $I_2$.`, {
        answer: nb('ln(2)-1/2'),
        hints: [L`$I_2=\frac12-I_1$.`],
        solution: L`$I_2=\frac12-(1-\ln2)=\ln2-\frac12\approx0{,}193$.`,
      }),
      q('B.3', 1, ['alg.4', 'ana.4'], L`Démontrer que la suite $(I_n)$ est positive et décroissante.`, {
        solution: L`Sur $[0\,;1]$, $\frac{x^n}{1+x}\ge0$ : $I_n\ge0$. Et $x^{n+1}\le x^n$, donc $\frac{x^{n+1}}{1+x}\le\frac{x^n}{1+x}$ et, par croissance de l'intégrale, $I_{n+1}\le I_n$.`,
      }),
      q('B.4', 0.75, ['alg.4', 'ana.1'], L`Démontrer que $0\le I_n\le\dfrac1{n+1}$ et en déduire la limite de $(I_n)$.`, {
        answer: nb(0),
        hints: [L`$\frac1{1+x}\le1$ sur $[0\,;1]$.`],
        solution: L`$0\le\frac{x^n}{1+x}\le x^n$, donc $0\le I_n\le\frac1{n+1}$. Gendarmes : $\lim I_n=0$.`,
      }),
      q('B.5', 1.25, ['alg.4', 'ana.1'], L`À l'aide de B.1 et B.3, démontrer que $\dfrac1{2(n+1)}\le I_n\le\dfrac1{2n}$ pour $n\ge1$. En déduire la limite de $nI_n$.`, {
        answer: nb('1/2'),
        hints: [L`$2I_{n+1}\le I_n+I_{n+1}\le2I_n$ ; applique-le aux rangs $n$ et $n-1$.`],
        solution: L`La décroissance donne $2I_{n+1}\le\frac1{n+1}\le2I_n$, d'où $I_n\ge\frac1{2(n+1)}$ ; et, au rang $n-1$, $2I_n\le\frac1n$. Donc $\frac n{2(n+1)}\le nI_n\le\frac12$ et $nI_n\to\frac12$.`,
      }),
      q('C.1', 1, ['alg.4'], L`On pose $S_n=1-\frac12+\frac13-\dots+\dfrac{(-1)^{n-1}}n$. Démontrer par récurrence que $I_n=(-1)^n\left(\ln2-S_n\right)$ pour tout $n\ge1$.`, {
        solution: L`$n=1$ : $S_1=1$ et $-(\ln2-1)=1-\ln2=I_1$. Si c'est vrai au rang $n$ : $I_{n+1}=\frac1{n+1}-I_n=\frac1{n+1}-(-1)^n(\ln2-S_n)=(-1)^{n+1}\left(\ln2-S_n-\frac{(-1)^{n}}{n+1}\right)=(-1)^{n+1}(\ln2-S_{n+1})$, car $S_{n+1}=S_n+\frac{(-1)^n}{n+1}$.`,
      }),
      q('C.2', 0.75, ['alg.4', 'ana.1'], L`En déduire la limite de $(S_n)$.`, {
        answer: nb('ln(2)'),
        hints: [L`$|\ln2-S_n|=I_n$.`],
        solution: L`$|S_n-\ln2|=I_n\to0$, donc $\lim S_n=\ln2$.`,
      }),
      q('C.3', 0.75, ['alg.4'], L`Déterminer un entier $n$ à partir duquel on est sûr que $S_n$ est une valeur approchée de $\ln2$ à $10^{-3}$ près (le plus petit possible avec la majoration de B.5).`, {
        answer: nb(500),
        hints: [L`$|S_n-\ln2|\le\frac1{2n}$.`],
        solution: L`$\frac1{2n}\le10^{-3}\iff n\ge500$ : $S_{500}$ convient. La convergence est lente.`,
      }),
    ],
    { 0: 'Partie A : premiers calculs', 4: 'Partie B : étude de la suite (Iₙ)', 9: 'Partie C : une somme alternée' },
  ),
])
