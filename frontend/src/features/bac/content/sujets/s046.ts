import { L, choix, cx, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S046 = sujet(46, 'Bac blanc : preuve par neuf et ses limites, densité k(4 − x²), composées de rotations et équation y′ − 2y = −e²ˣ', 2, [
  partie('Exercice 1', 4, L`Preuve par neuf et ses limites.`, [
    q('1', 0.75, ['arith.5', 'arith.7'], L`Démontrer qu'un entier est congru modulo 9 à la somme de ses chiffres en base dix.`, {
      solution: L`$10\equiv1\ [9]$, donc $10^k\equiv1$ et $\overline{a_n\ldots a_0}=\sum a_k10^k\equiv\sum a_k\ [9]$.`,
    }),
    q('2', 1, ['arith.5'], L`Fanta vérifie le produit $347\times58=20\,126$ par la « preuve par neuf » (comparer les restes modulo 9 des deux membres). Faire la vérification, puis montrer que le résultat faux $20\,216$ passe aussi le test. Que peut-on en conclure ?`, {
      solution: L`$347\equiv5$ et $58\equiv4$, donc le produit $\equiv20\equiv2\ [9]$ ; $20\,126\equiv2+0+1+2+6=11\equiv2$ : le test est réussi. Mais $20\,216\equiv11\equiv2$ aussi : la preuve par neuf ne détecte pas une permutation de chiffres. Elle peut prouver qu'un calcul est faux, jamais qu'il est juste.`,
    }),
    q('3', 0.75, ['arith.5', 'arith.7'], L`Démontrer qu'échanger deux chiffres d'un nombre change ce nombre d'un multiple de 9. Pourquoi la preuve par neuf ne peut-elle pas détecter une telle erreur ?`, {
      solution: L`Échanger les chiffres de rangs $i$ et $j$ change le nombre de $(a_i-a_j)(10^j-10^i)$, et $10^j-10^i\equiv1-1=0\ [9]$. Les deux nombres ont donc le même reste modulo 9.`,
    }),
    q('4', 0.75, ['arith.1', 'arith.5'], L`Calculer l'écart entre le résultat faux $20\,216$ et le résultat juste, et vérifier qu'il est multiple de 9. Plus généralement, quelles erreurs la preuve par neuf laisse-t-elle passer ?`, {
      answer: nb(90),
      hints: [L`Soustrais les deux résultats.`],
      solution: L`$20\,216-20\,126=90=9\times10$. La preuve par neuf laisse passer toute erreur dont l'écart est un multiple de 9 (permutation de chiffres, oubli ou ajout d'un 0 ou d'un 9…).`,
    }),
    q('5', 0.75, ['arith.1', 'arith.5'], L`Déterminer le chiffre $a$ tel que le nombre $\overline{3a5a}$ soit divisible par 9. Est-il aussi divisible par 45 ?`, {
      answer: nb(5),
      hints: [L`$3+a+5+a\equiv0\ [9]$.`],
      solution: L`$8+2a\equiv0\ [9]\iff2a\equiv1\iff a\equiv5$ : $a=5$, nombre 3 555. Il se termine par 5 : divisible par 5 et par 9, premiers entre eux, donc par 45.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Une variable aléatoire $X$ a pour densité $f(x)=k\left(4-x^2\right)$ sur $[0\,;2]$ (et nulle ailleurs).`, [
    q('1', 0.25, ['alg.9', 'ana.4'], L`Déterminer $k$.`, {
      answer: nb('3/16'),
      hints: [L`$\displaystyle\int_0^2(4-x^2)\,dx=\frac{16}3$.`],
      solution: L`$k\times\frac{16}3=1$, $k=\frac3{16}$.`,
    }),
    q('2', 0.75, ['alg.9'], L`Calculer $P(X\le1)$.`, {
      answer: nb('11/16'),
      hints: [L`$\displaystyle\int_0^1(4-x^2)\,dx=4-\frac13$.`],
      solution: L`$\frac3{16}\times\frac{11}3=\frac{11}{16}$.`,
    }),
    q('3', 0.5, ['alg.9', 'ana.4'], L`Calculer $E(X)$.`, {
      answer: nb('3/4'),
      hints: [L`$E(X)=\frac3{16}\displaystyle\int_0^2(4x-x^3)\,dx$.`],
      solution: L`$\frac3{16}(8-4)=\frac34$.`,
    }),
    q('4', 1, ['alg.9', 'ana.1'], L`Démontrer que la médiane $m$ (telle que $P(X\le m)=\frac12$) est l'unique solution dans $[0\,;2]$ de $m^3-12m+8=0$, et l'encadrer à $10^{-2}$ près.`, {
      answer: choix([L`$0{,}69<m<0{,}70$`, L`$0{,}70<m<0{,}71$`, L`$0{,}68<m<0{,}69$`], 0),
      hints: [L`$\varphi(m)=m^3-12m+8$ est strictement décroissante sur $[0\,;2]$.`],
      solution: L`$\frac3{16}\left(4m-\frac{m^3}3\right)=\frac12\iff m^3-12m+8=0$. $\varphi'(m)=3m^2-12<0$ sur $[0\,;2[$, $\varphi(0)=8>0$, $\varphi(2)=-8<0$ : solution unique. $\varphi(0{,}69)\approx0{,}05>0$ et $\varphi(0{,}70)\approx-0{,}06<0$.`,
    }),
    q('5', 0.5, ['alg.9', 'alg.7'], L`Calculer $P(X>1\mid X>0{,}5)$.`, {
      answer: nb('40/81'),
      hints: [L`Une primitive de $\frac3{16}(4-x^2)$ est $\frac3{16}\left(4x-\frac{x^3}3\right)$.`],
      solution: L`$P(X>1)=1-\frac{11}{16}=\frac5{16}$ et $P(X>0{,}5)=1-\frac{47}{128}=\frac{81}{128}$ : $\frac{40/128}{81/128}=\frac{40}{81}\approx0{,}49$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Le plan complexe est rapporté à un repère orthonormé direct. On note $r_1$ la rotation de centre $O$ et d'angle $\frac\pi2$, $r_2$ la rotation de centre $A(2)$ et d'angle $\frac\pi2$, et $t$ la translation de vecteur d'affixe 2.`, [
    q('1', 1, ['geo.2'], L`Déterminer l'écriture complexe de $r_2\circ r_1$ et en déduire sa nature. Donner l'affixe de son centre.`, {
      answer: cx(1, -1),
      hints: [L`$r_2$ : $z'=i(z-2)+2$.`],
      solution: L`$r_2(r_1(z))=i(iz-2)+2=-z+2-2i$ : symétrie centrale (rotation d'angle $\pi$) de centre $\omega$ avec $\omega=-\omega+2-2i$, soit $\omega=1-i$.`,
    }),
    q('2', 0.75, ['geo.2'], L`Déterminer de même $r_1\circ r_2$ ; donner l'affixe de son centre.`, {
      answer: cx(1, 1),
      hints: [L`$r_1(r_2(z))=i\left(i(z-2)+2\right)$.`],
      solution: L`$i(iz-2i+2)=-z+2+2i$ : symétrie de centre $1+i$.`,
    }),
    q('3', 0.25, ['geo.2'], L`La composition des rotations est-elle commutative ?`, {
      solution: L`Non : $r_2\circ r_1\ne r_1\circ r_2$ (centres différents).`,
    }),
    q('4', 1, ['geo.2', 'alg.2'], L`Déterminer la nature de $r_1\circ t$ et l'affixe de son centre.`, {
      answer: cx(-1, 1),
      hints: [L`$r_1(t(z))=i(z+2)$ ; cherche le point invariant.`],
      solution: L`$z'=iz+2i$ : rotation d'angle $\frac\pi2$, de centre $\omega=\frac{2i}{1-i}=\frac{2i(1+i)}2=-1+i$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère l'équation différentielle $(E)$ : $y'-2y=-e^{2x}$.`,
    [
      q('A.1', 0.75, ['ana.5', 'ana.3'], L`Vérifier que $x\mapsto-xe^{2x}$ est une solution particulière de $(E)$.`, {
        solution: L`$(-xe^{2x})'=-e^{2x}-2xe^{2x}$, et $-e^{2x}-2xe^{2x}-2(-xe^{2x})=-e^{2x}$.`,
      }),
      q('A.2', 0.5, ['ana.5'], L`Démontrer que $y$ est solution de $(E)$ si et seulement si $y+xe^{2x}$ est solution de $y'=2y$. En déduire les solutions de $(E)$.`, {
        solution: L`$z=y+xe^{2x}$ vérifie $z'-2z=(y'-2y)+e^{2x}$, nul si et seulement si $y$ est solution. Donc $z=Ce^{2x}$ et $y(x)=(C-x)e^{2x}$, $C\in\mathbb R$.`,
      }),
      q('A.3', 0.5, ['ana.5'], L`Déterminer la solution $f$ telle que $f(0)=1$, et vérifier que c'est aussi la seule solution qui s'annule en 1.`, {
        answer: expr('(1-x)e^(2x)', { label: '$f(x)=$' }),
        hints: [L`Remplace $x$ par 0, puis par 1, dans $(C-x)e^{2x}$.`],
        solution: L`$C=1$ : $f(x)=(1-x)e^{2x}$. Et $(C-1)e^2=0\iff C=1$.`,
      }),
      q('B.1', 0.75, ['ana.1', 'ana.3'], L`On note $\mathcal C$ la courbe représentative de $f$ dans un repère orthonormé. Déterminer les limites de $f$ en $-\infty$ et en $+\infty$.`, {
        answer: choix([L`$0$ et $-\infty$`, L`$0$ et $+\infty$`, L`$-\infty$ et $-\infty$`], 0),
        hints: [L`En $-\infty$, $xe^{2x}\to0$ (croissances comparées).`],
        solution: L`En $-\infty$ : $e^{2x}\to0$ et $xe^{2x}\to0$, donc $f\to0$ (asymptote $y=0$). En $+\infty$ : $1-x\to-\infty$, $e^{2x}\to+\infty$, donc $f\to-\infty$.`,
      }),
      q('B.2', 0.5, ['ana.2'], L`Calculer $f'(x)$.`, {
        answer: expr('(1-2x)e^(2x)', { label: "$f'(x)=$" }),
        hints: [L`Produit $(1-x)\times e^{2x}$.`],
        solution: L`$f'(x)=-e^{2x}+2(1-x)e^{2x}=(1-2x)e^{2x}$.`,
      }),
      q('B.3', 0.5, ['ana.6'], L`Dresser le tableau de variations de $f$ ; donner les coordonnées de son maximum.`, {
        answer: nbs(['abscisse', 'maximum'], ['1/2', 'e/2']),
        hints: [L`$1-2x\ge0\iff x\le\frac12$.`],
        solution: L`$f$ croît sur $\left]-\infty\,;\frac12\right]$, décroît ensuite. Maximum $f\left(\frac12\right)=\frac12e$.`,
      }),
      q('B.4', 0.5, ['ana.6', 'ana.2'], L`Démontrer que $\mathcal C$ a un point d'inflexion et donner son abscisse.`, {
        answer: nb(0),
        hints: [L`$f''(x)=-4xe^{2x}$.`],
        solution: L`$f''(x)=-2e^{2x}+2(1-2x)e^{2x}=-4xe^{2x}$ change de signe en 0 : inflexion en $(0\,;1)$.`,
      }),
      q('B.5', 1, ['ana.6', 'ana.2'], L`Donner la tangente $T$ en ce point. En étudiant $h(x)=f(x)-(x+1)$ et ses deux premières dérivées, démontrer que $\mathcal C$ est au-dessus de $T$ sur $]-\infty\,;0]$ et au-dessous sur $[0\,;+\infty[$.`, {
        answer: expr('x+1', { label: '$T$ : $y=$' }),
        hints: [L`$h''=f''$ et $h(0)=h'(0)=0$.`],
        solution: L`$f(0)=f'(0)=1$ : $T$ : $y=x+1$. $h''(x)=-4xe^{2x}$ est positif sur $]-\infty\,;0]$ : $h'$ y croît jusqu'à $h'(0)=0$, donc $h'\le0$ et $h$ décroît jusqu'à $h(0)=0$ : $h\ge0$. Sur $[0\,;+\infty[$, $h''\le0$, $h'$ décroît depuis 0, $h'\le0$, $h$ décroît depuis 0 : $h\le0$.`,
      }),
      q('B.6', 0.5, ['ana.6'], L`Tracer $\mathcal C$ et cette tangente.`, {
        solution: L`Asymptote $y=0$ en $-\infty$, inflexion $(0\,;1)$ où la tangente $y=x+1$ traverse la courbe, maximum $\left(\frac12\,;1{,}36\right)$, zéro en 1, chute vers $-\infty$.`,
      }),
      q('C.1', 0.75, ['ana.4'], L`À l'aide d'une intégration par parties, calculer $\displaystyle\int_0^1xe^{2x}\,dx$. En déduire que $F(x)=\left(\frac34-\frac x2\right)e^{2x}$ est une primitive de $f$.`, {
        answer: nb('(e^2+1)/4'),
        hints: [L`$u=x$, $v'=e^{2x}$, donc $v=\frac12e^{2x}$.`],
        solution: L`$\left[\frac x2e^{2x}\right]_0^1-\frac12\int_0^1e^{2x}dx=\frac{e^2}2-\frac{e^2-1}4=\frac{e^2+1}4$. Et $F'(x)=-\frac12e^{2x}+2\left(\frac34-\frac x2\right)e^{2x}=(1-x)e^{2x}$.`,
      }),
      q('C.2', 0.75, ['ana.4'], L`Calculer l'aire du domaine limité par $\mathcal C$, l'axe des abscisses et les droites $x=0$ et $x=1$.`, {
        answer: nb('e^2/4-3/4'),
        hints: [L`$f\ge0$ sur $[0\,;1]$.`],
        solution: L`$F(1)-F(0)=\frac14e^2-\frac34\approx1{,}10$ u.a.`,
      }),
      q('C.3', 0.5, ['ana.4', 'ana.1'], L`Déterminer la limite de $\displaystyle\int_\lambda^0f(x)\,dx$ quand $\lambda\to-\infty$.`, {
        answer: nb('3/4'),
        hints: [L`$F(\lambda)\to0$.`],
        solution: L`$F(0)-F(\lambda)=\frac34-\left(\frac34-\frac\lambda2\right)e^{2\lambda}\to\frac34$.`,
      }),
      q('C.4', 0.75, ['ana.1', 'ana.6'], L`Démontrer que l'équation $f(x)=1$ a exactement deux solutions : 0 et un réel $\gamma\in\left]\frac12\,;1\right[$, puis encadrer $\gamma$ à $10^{-2}$ près.`, {
        answer: choix([L`$0{,}79<\gamma<0{,}80$`, L`$0{,}80<\gamma<0{,}81$`, L`$0{,}78<\gamma<0{,}79$`], 0),
        hints: [L`Bijections sur $\left]-\infty\,;\frac12\right]$ et sur $\left[\frac12\,;+\infty\right[$.`],
        solution: L`Sur $\left]-\infty\,;\frac12\right]$, $f$ croît strictement et $f(0)=1$ : seule solution 0. Sur $\left[\frac12\,;+\infty\right[$, $f$ décroît de $\frac e2>1$ à $-\infty$ : une solution $\gamma$, et $f(1)=0<1$ donne $\gamma<1$. $f(0{,}79)\approx1{,}020$ et $f(0{,}80)\approx0{,}991$.`,
      }),
      q('C.5', 0.75, ['alg.4'], L`On pose $u_n=f(-n)$ pour $n\ge0$. Démontrer que $(u_n)$ est décroissante et donner sa limite.`, {
        answer: nb(0),
        hints: [L`$u_n=(1+n)e^{-2n}$ ; compare $\frac{u_{n+1}}{u_n}$ à 1.`],
        solution: L`$\frac{u_{n+1}}{u_n}=\frac{n+2}{n+1}e^{-2}\le2e^{-2}<1$ : décroissante. $u_n\to0$ d'après B.1.`,
      }),
      q('C.6', 1, ['alg.4'], L`Démontrer par récurrence que $0<u_n\le\left(2e^{-2}\right)^n$, puis que $u_0+u_1+\cdots+u_n\le\dfrac1{1-2e^{-2}}$ pour tout $n$.`, {
        answer: nb('1/(1-2*e^(-2))'),
        hints: [L`Utilise $\frac{u_{n+1}}{u_n}\le2e^{-2}$ (C.5) et la somme d'une suite géométrique.`],
        solution: L`$u_0=1$. Si $u_n\le(2e^{-2})^n$, alors $u_{n+1}\le2e^{-2}u_n\le(2e^{-2})^{n+1}$. La somme est majorée par $\sum(2e^{-2})^k=\frac{1-(2e^{-2})^{n+1}}{1-2e^{-2}}\le\frac1{1-2e^{-2}}\approx1{,}37$.`,
      }),
    ],
    { 0: 'Partie A : résolution de (E)', 3: 'Partie B : étude de f', 9: 'Partie C : primitive, aires et équation' },
  ),
])
