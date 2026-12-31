import { L, choix, cx, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S057 = sujet(57, 'Bac blanc : un chiffrement modulo 55, symétrique d’un point par rapport à un plan, équation du troisième degré et équation y′ − y = −x²', 2, [
  partie('Exercice 1', 4, L`Un chiffrement simplifié : on code un nombre $m$ (avec $0\le m<55$) par le reste $c$ de $m^3$ dans la division par 55, et on décode $c$ par le reste de $c^{27}$ dans la division par 55.`, [
    q('1', 0.5, ['arith.4'], L`Décomposer 55 en facteurs premiers et calculer $(p-1)(q-1)$ où $p$ et $q$ sont ces facteurs.`, {
      answer: nb(40),
      hints: [L`$55=5\times11$.`],
      solution: L`$55=5\times11$ et $4\times10=40$.`,
    }),
    q('2', 0.75, ['arith.3', 'arith.5'], L`Vérifier que $3\times27\equiv1\ [40]$. Que représente 27 pour 3 modulo 40 ?`, {
      solution: L`$81=2\times40+1$ : 27 est l'inverse de 3 modulo 40 (relation de Bézout $3\times27-2\times40=1$).`,
    }),
    q('3', 0.75, ['arith.5'], L`Coder le nombre $m=2$, puis le nombre $m=7$ ; donner le code de 7.`, {
      answer: nb(13),
      hints: [L`$7^3=343$.`],
      solution: L`$2^3=8$ ; $343=6\times55+13$ : le code de 7 est 13.`,
    }),
    q('4', 1, ['arith.4', 'arith.5', 'arith.3'], L`Soit $m$ premier avec 55 (pour les autres $m$, on vérifierait directement que les deux membres sont nuls modulo 5 ou modulo 11). À l'aide du petit théorème de Fermat, démontrer que $m^{81}\equiv m$ modulo 5 et modulo 11, puis modulo 55.`, {
      solution: L`Modulo 5 : $m^4\equiv1$, donc $m^{80}=(m^4)^{20}\equiv1$ et $m^{81}\equiv m$. Modulo 11 : $m^{10}\equiv1$, donc $m^{80}\equiv1$ et $m^{81}\equiv m$. Ainsi 5 et 11 divisent $m^{81}-m$ ; ils sont premiers entre eux, donc 55 le divise (Gauss).`,
    }),
    q('5', 0.5, ['arith.5'], L`En déduire que le décodage redonne $m$ : $c^{27}\equiv m\ [55]$ (on admettra que c'est encore vrai si $m$ n'est pas premier avec 55).`, {
      solution: L`$c^{27}\equiv(m^3)^{27}=m^{81}\equiv m\ [55]$.`,
    }),
    q('6', 0.5, ['arith.5'], L`Décoder $c=8$.`, {
      answer: nb(2),
      hints: [L`Utilise la question 5 et le codage de la question 3.`],
      solution: L`8 est le code de 2, et le décodage redonne $m$ : on obtient 2.`,
    }),
  ]),

  partie('Exercice 2', 3, L`L'espace est muni d'un repère orthonormé. On considère le plan $\mathcal P$ d'équation $x+2y+2z-4=0$ et le point $A(1\,;2\,;4)$.`, [
    q('1', 0.5, ['geo.3'], L`Calculer la distance de $A$ au plan $\mathcal P$.`, {
      answer: nb(3),
      hints: [L`$\sqrt{1+4+4}=3$.`],
      solution: L`$\frac{|1+4+8-4|}3=\frac93=3$.`,
    }),
    q('2', 0.75, ['geo.3'], L`Donner une représentation paramétrique de la droite $\mathcal D$ passant par $A$ et orthogonale à $\mathcal P$, puis les coordonnées du projeté orthogonal $H$ de $A$ sur $\mathcal P$.`, {
      answer: nbs(['$x_H=$', '$y_H=$', '$z_H=$'], [0, 0, 2]),
      hints: [L`$\mathcal D$ est dirigée par $\vec n(1\,;2\,;2)$ ; remplace dans l'équation de $\mathcal P$.`],
      solution: L`$\mathcal D$ : $(1+t\,;2+2t\,;4+2t)$. $(1+t)+2(2+2t)+2(4+2t)-4=9+9t=0$ : $t=-1$, $H(0\,;0\,;2)$.`,
    }),
    q('3', 0.5, ['geo.3'], L`Déterminer les coordonnées du symétrique $A'$ de $A$ par rapport à $\mathcal P$.`, {
      answer: nbs(["$x_{A'}=$", "$y_{A'}=$", "$z_{A'}=$"], [-1, -2, 0]),
      hints: [L`$H$ est le milieu de $[AA']$.`],
      solution: L`$A'=2H-A=(-1\,;-2\,;0)$.`,
    }),
    q('4', 0.75, ['geo.3', 'geo.1'], L`Vérifier que $B(4\,;0\,;0)$ appartient à $\mathcal P$ et que $BA=BA'$. Démontrer que ce résultat est vrai pour tout point de $\mathcal P$.`, {
      solution: L`$4-4=0$. $BA^2=9+4+16=29$ et $BA'^2=25+4=29$. Pour $M\in\mathcal P$ : $\overrightarrow{MH}\perp\overrightarrow{HA}$, donc $MA^2=MH^2+HA^2=MH^2+HA'^2=MA'^2$ (Pythagore).`,
    }),
    q('5', 0.5, ['geo.3', 'geo.1'], L`Déterminer l'ensemble des points $M$ de l'espace tels que $MA=MA'$.`, {
      solution: L`C'est le plan médiateur de $[AA']$ : il passe par le milieu $H$ et est orthogonal à $\overrightarrow{AA'}$, colinéaire à $\vec n$. C'est donc $\mathcal P$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`On considère le polynôme $P(z)=z^3-3z^2+4z-2$.`, [
    q('1', 0.5, ['alg.1'], L`Vérifier que 1 est racine de $P$.`, {
      solution: L`$1-3+4-2=0$.`,
    }),
    q('2', 0.75, ['alg.1'], L`Déterminer les réels $a$ et $b$ tels que $P(z)=(z-1)(z^2+az+b)$.`, {
      answer: nbs(['$a=$', '$b=$'], [-2, 2]),
      hints: [L`Développe et identifie les coefficients.`],
      solution: L`$(z-1)(z^2+az+b)=z^3+(a-1)z^2+(b-a)z-b$ : $a-1=-3$, $b=2$ : $a=-2$, $b=2$.`,
    }),
    q('3', 0.75, ['alg.2'], L`Résoudre $P(z)=0$ dans $\mathbb C$. Donner la solution de partie imaginaire positive.`, {
      answer: cx(1, 1),
      hints: [L`Le discriminant de $z^2-2z+2$ vaut $-4$.`],
      solution: L`$z=1$ ou $z=\frac{2\pm2i}2=1\pm i$.`,
    }),
    q('4', 0.5, ['alg.2'], L`On note $A$, $B$, $C$ les points d'affixes $1$, $1+i$, $1-i$. Démontrer que $A$ est le milieu de $[BC]$.`, {
      solution: L`$\frac{(1+i)+(1-i)}2=1$.`,
    }),
    q('5', 0.5, ['alg.3'], L`Calculer $(1+i)^{10}$.`, {
      answer: cx(0, 32),
      hints: [L`$(1+i)^2=2i$.`],
      solution: L`$(1+i)^{10}=(2i)^5=32i^5=32i$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère l'équation différentielle $(E)$ : $y'-y=-x^2$, où $y$ est une fonction dérivable sur $\mathbb R$.`,
    [
      q('A.1', 0.5, ['ana.5'], L`Déterminer les réels $a$, $b$ et $c$ tels que la fonction $p : x\mapsto ax^2+bx+c$ soit solution de $(E)$.`, {
        answer: expr('x^2+2x+2', { label: '$p(x)=$' }),
        hints: [L`Calcule $p'-p$ et identifie les coefficients avec ceux de $-x^2$.`],
        solution: L`$p'-p=-ax^2+(2a-b)x+(b-c)$. Identification : $a=1$, $2a-b=0$, $b-c=0$, d'où $p(x)=x^2+2x+2$.`,
      }),
      q('A.2', 0.75, ['ana.5'], L`Démontrer que $y$ est solution de $(E)$ si et seulement si $y-p$ est solution de $y'=y$. En déduire les solutions de $(E)$.`, {
        solution: L`$(y-p)'-(y-p)=(y'-y)-(p'-p)=(y'-y)+x^2$, nul si et seulement si $y$ est solution de $(E)$. Donc $y-p=Ce^x$ et $y(x)=Ce^x+x^2+2x+2$.`,
      }),
      q('A.3', 0.25, ['ana.5'], L`Déterminer la solution $f$ de $(E)$ telle que $f(0)=1$.`, {
        answer: expr('x^2+2x+2-e^x', { label: '$f(x)=$' }),
        hints: [L`$f(0)=C+2$.`],
        solution: L`$C+2=1$ : $C=-1$ et $f(x)=x^2+2x+2-e^x$.`,
      }),
      q('B.1', 0.5, ['ana.1', 'ana.3'], L`On note $\mathcal C$ la courbe de $f$ dans un repère orthonormé. Déterminer les limites de $f$ en $-\infty$ et en $+\infty$.`, {
        solution: L`En $-\infty$ : $x^2+2x+2\to+\infty$ et $e^x\to0$, donc $f\to+\infty$. En $+\infty$ : $f(x)=e^x\left(\frac{x^2+2x+2}{e^x}-1\right)$ et $\frac{x^2}{e^x}\to0$ (croissances comparées), donc $f\to-\infty$.`,
      }),
      q('B.2', 0.75, ['ana.2', 'ana.3'], L`Calculer $f'(x)$ et $f''(x)$. Étudier les variations de $f'$ et donner son maximum.`, {
        hints: [L`Dérive deux fois, puis étudie le signe de $f''$ à l'aide de l'exponentielle.`],
        solution: L`$f'(x)=2x+2-e^x$ et $f''(x)=2-e^x$, positif sur $]-\infty\,;\ln2]$ et négatif ensuite. $f'$ croît puis décroît ; son maximum est $f'(\ln2)=2\ln2+2-2=2\ln2>0$. Limites : $f'\to-\infty$ en $-\infty$ et en $+\infty$.`,
      }),
      q('B.3', 1.25, ['ana.1', 'ana.2'], L`Démontrer que l'équation $f'(x)=0$ admet exactement deux solutions $a$ et $b$, avec $-1<a<0$ et $1<b<2$. Donner $b$ arrondi à $10^{-2}$.`, {
        answer: nb('1.68'),
        hints: [L`Applique le théorème des valeurs intermédiaires sur chaque intervalle où $f'$ est strictement monotone, puis calcule $f'(-1)$, $f'(0)$, $f'(1)$ et $f'(2)$.`],
        solution: L`Sur $]-\infty\,;\ln2]$, $f'$ est continue, strictement croissante, de $-\infty$ à $2\ln2>0$ : une seule solution $a$ ; $f'(-1)=-e^{-1}<0<1=f'(0)$, donc $-1<a<0$. Sur $[\ln2\,;+\infty[$, $f'$ décroît strictement de $2\ln2$ à $-\infty$ : une seule solution $b$ ; $f'(1)=4-e>0>6-e^2=f'(2)$, donc $1<b<2$. Balayage : $b\approx1{,}678$, arrondi $1{,}68$.`,
      }),
      q('B.4', 1, ['ana.2', 'ana.3'], L`Dresser le tableau de variations de $f$. Démontrer que $f(a)=a^2$ et $f(b)=b^2$.`, {
        hints: [L`Le signe de $f'$ découle de B.3 ; utilise $e^a=2a+2$.`],
        solution: L`$f'<0$ sur $]-\infty\,;a[$, $f'>0$ sur $]a\,;b[$, $f'<0$ sur $]b\,;+\infty[$ : $f$ décroît, croît, puis décroît. Comme $f'(a)=0$, $e^a=2a+2$, donc $f(a)=a^2+2a+2-(2a+2)=a^2$ ; de même $f(b)=b^2$.`,
      }),
      q('B.5', 0.75, ['ana.1', 'ana.2'], L`En déduire que $f(x)>0$ pour tout $x\le b$, puis que l'équation $f(x)=0$ admet une unique solution $\gamma$. Donner la valeur approchée de $\gamma$ par défaut à $10^{-2}$.`, {
        answer: nb('2.67'),
        hints: [L`Le minimum de $f$ sur $]-\infty\,;b]$ est atteint en $a$ ; calcule ensuite $f(2)$ et $f(3)$.`],
        solution: L`Sur $]-\infty\,;b]$, le minimum de $f$ est $f(a)=a^2>0$ ($a\ne0$). Sur $[b\,;+\infty[$, $f$ décroît strictement de $b^2>0$ à $-\infty$ : une unique solution $\gamma$. $f(2)=10-e^2>0>17-e^3=f(3)$, et $f(2{,}67)>0>f(2{,}68)$ : $\gamma\approx2{,}67$.`,
      }),
      q('B.6', 0.75, ['ana.1', 'ana.6'], L`On note $\mathcal P$ la parabole d'équation $y=x^2+2x+2$. Démontrer que $\lim\limits_{x\to-\infty}\left(f(x)-(x^2+2x+2)\right)=0$ et étudier la position relative de $\mathcal C$ et $\mathcal P$.`, {
        hints: [L`Simplifie la différence.`],
        solution: L`$f(x)-(x^2+2x+2)=-e^x\to0$ en $-\infty$ : $\mathcal C$ se rapproche de $\mathcal P$. Comme $-e^x<0$, $\mathcal C$ est au-dessous de $\mathcal P$ sur $\mathbb R$.`,
      }),
      q('B.7', 0.5, ['ana.1', 'ana.6'], L`Déterminer la limite de $\dfrac{f(x)}x$ en $+\infty$ et interpréter.`, {
        answer: choix([L`branche parabolique de direction $(Oy)$`, L`asymptote oblique`, L`branche parabolique de direction $(Ox)$`], 0),
        hints: [L`$\frac{e^x}x\to+\infty$.`],
        solution: L`$\frac{f(x)}x=x+2+\frac2x-\frac{e^x}x=x\left(1+\frac2x+\frac2{x^2}-\frac{e^x}{x^2}\right)$ et $\frac{e^x}{x^2}\to+\infty$ : la limite est $-\infty$, branche parabolique de direction $(Oy)$.`,
      }),
      q('B.8', 0.5, ['ana.6'], L`Tracer $\mathcal P$ et $\mathcal C$ (on prendra $a\approx-0{,}77$).`, {
        solution: L`$\mathcal C$ longe $\mathcal P$ par-dessous en $-\infty$, descend jusqu'à $(a\,;a^2)\approx(-0{,}77\,;0{,}59)$, passe par $(0\,;1)$, monte jusqu'à $(b\,;b^2)\approx(1{,}68\,;2{,}82)$, coupe l'axe des abscisses en $\gamma\approx2{,}67$ puis plonge vers $-\infty$.`,
      }),
      q('C.1', 0.75, ['ana.4', 'ana.1'], L`Pour $\lambda<0$, calculer l'aire $\mathcal A(\lambda)$ du domaine compris entre $\mathcal P$, $\mathcal C$ et les droites $x=\lambda$ et $x=0$, puis sa limite quand $\lambda\to-\infty$.`, {
        answer: nb(1),
        hints: [L`L'écart vertical vaut $e^x$.`],
        solution: L`$\mathcal A(\lambda)=\int_\lambda^0e^xdx=1-e^\lambda\to1$.`,
      }),
      q('C.2', 1.25, ['ana.4', 'ana.3'], L`On note $\mathcal A$ l'aire du domaine compris entre $\mathcal C$, l'axe des abscisses et les droites $x=0$ et $x=\gamma$. Démontrer que $\mathcal A=\dfrac{\gamma^3}3-1$.`, {
        hints: [L`Calcule une primitive de $f$, puis remplace $e^\gamma$ grâce à $f(\gamma)=0$.`],
        solution: L`$f\ge0$ sur $[0\,;\gamma]$, donc $\mathcal A=\left[\frac{x^3}3+x^2+2x-e^x\right]_0^\gamma=\frac{\gamma^3}3+\gamma^2+2\gamma-e^\gamma+1$. Or $e^\gamma=\gamma^2+2\gamma+2$, donc $\mathcal A=\frac{\gamma^3}3-1$.`,
      }),
      q('C.3', 0.5, ['ana.4'], L`En déduire une valeur approchée de $\mathcal A$ arrondie à $10^{-2}$ (on prendra $\gamma\approx2{,}674$).`, {
        answer: nb('5.37'),
        hints: [L`Remplace $\gamma$ dans la formule de C.2.`],
        solution: L`$\frac{2{,}674^3}3-1\approx6{,}374-1\approx5{,}37$ unités d'aire.`,
      }),
    ],
    { 0: 'Partie A : l’équation différentielle', 3: 'Partie B : étude de f', 11: 'Partie C : aires' },
  ),
])
