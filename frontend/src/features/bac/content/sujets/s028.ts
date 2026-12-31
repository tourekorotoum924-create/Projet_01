import { L, choix, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S028 = sujet(28, 'Bac blanc : ellipse par foyer et directrice, ajustement en 1/x, PGCD paramétré et fonction (eˣ − 1)/(eˣ + 1)', 2, [
  partie('Exercice 1', 4, L`Dans un repère orthonormé, on considère le point $F(1\,;0)$ et la droite $\mathcal D$ d'équation $x=4$. On note $\mathcal E$ l'ensemble des points $M$ du plan tels que $MF=\frac12\,d(M,\mathcal D)$.`, [
    q('1', 1.25, ['geo.6'], L`Démontrer que $\mathcal E$ a pour équation $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ ; donner $a^2$ et $b^2$.`, {
      answer: nbs(['$a^2=$', '$b^2=$'], [4, 3]),
      hints: [L`Élève au carré : $(x-1)^2+y^2=\frac14(x-4)^2$, puis développe.`],
      solution: L`$MF^2=\frac14d(M,\mathcal D)^2\iff4\left((x-1)^2+y^2\right)=(x-4)^2\iff4x^2-8x+4+4y^2=x^2-8x+16\iff3x^2+4y^2=12\iff\dfrac{x^2}4+\dfrac{y^2}3=1$.`,
    }),
    q('2', 0.5, ['geo.6'], L`Préciser la nature de $\mathcal E$, son excentricité et l'abscisse positive $c$ de ses foyers. Vérifier que $F$ est un foyer.`, {
      answer: nb(1),
      hints: [L`$c^2=a^2-b^2$.`],
      solution: L`Ellipse de centre $O$, $a=2$, $b=\sqrt3$, $c=\sqrt{4-3}=1$ : foyers $(\pm1\,;0)$, donc $F$ en est un ; excentricité $e=\frac ca=\frac12$ (c'est le rapport de l'énoncé).`,
    }),
    q('3', 0.5, ['geo.6'], L`Démontrer que, pour tout réel $t$, le point $M(2\cos t\,;\sqrt3\sin t)$ appartient à $\mathcal E$.`, {
      solution: L`$\dfrac{4\cos^2t}4+\dfrac{3\sin^2t}3=\cos^2t+\sin^2t=1$.`,
    }),
    q('4', 1, ['geo.6', 'ana.2'], L`Soit $M_0\left(1\,;\frac32\right)$. Vérifier que $M_0\in\mathcal E$, puis déterminer une équation de la tangente $T$ à $\mathcal E$ en $M_0$. Donner $y=\ldots$`, {
      answer: expr('-x/2+2', { label: '$y=$' }),
      hints: [L`Près de $M_0$, $\mathcal E$ est la courbe de $\varphi(x)=\sqrt3\sqrt{1-\frac{x^2}4}$ : calcule $\varphi'(1)$.`],
      solution: L`$\frac14+\frac{9/4}3=\frac14+\frac34=1$ : $M_0\in\mathcal E$. $\varphi'(x)=\sqrt3\times\dfrac{-x/4}{\sqrt{1-x^2/4}}$, donc $\varphi'(1)=\sqrt3\times\dfrac{-1/4}{\sqrt3/2}=-\frac12$. $T$ : $y=-\frac12(x-1)+\frac32=-\frac x2+2$.`,
    }),
    q('5', 0.75, ['geo.6', 'geo.1'], L`La tangente $T$ coupe $\mathcal D$ en $P$. Déterminer $P$ et démontrer que le triangle $M_0FP$ est rectangle en $F$.`, {
      solution: L`Pour $x=4$ : $y=-2+2=0$, donc $P(4\,;0)$. $\overrightarrow{FM_0}\left(0\,;\frac32\right)$ et $\overrightarrow{FP}(3\,;0)$ : $\overrightarrow{FM_0}\cdot\overrightarrow{FP}=0$, le triangle est rectangle en $F$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Une usine étudie le prix unitaire $y$ (en centaines de F CFA) d'une pièce selon la quantité commandée $x$ (en centaines de pièces) :

Quantité $x_i$ : 1, 2, 3, 4, 5, 6
Prix $y_i$ : 9,8 ; 6,1 ; 4,2 ; 3,0 ; 2,4 ; 2,0

On donne, pour l'ajustement affine de $y$ en $x$ : $y\approx-1{,}466x+9{,}713$ et $r\approx-0{,}929$.`, [
    q('1', 0.75, ['alg.6'], L`Avec cet ajustement affine, estimer le prix pour $x=8$ (à $10^{-3}$ près). Que penser de ce résultat ?`, {
      answer: nb('-2.015'),
      hints: [L`Remplace $x$ par 8.`],
      solution: L`$y\approx-1{,}466\times8+9{,}713=-2{,}015$ : un prix négatif est absurde. Le nuage n'est pas rectiligne (les prix baissent de moins en moins vite) : l'ajustement affine n'est pas adapté, malgré $|r|$ assez grand.`,
    }),
    q('2', 0.25, ['alg.6'], L`On pose $t=\frac1x$. Calculer $\bar t$ (à $10^{-4}$ près).`, {
      answer: nb('49/120'),
      hints: [L`Fais la moyenne des six valeurs $1,\frac12,\dots,\frac16$.`],
      solution: L`$\bar t=\frac16\left(1+\frac12+\frac13+\frac14+\frac15+\frac16\right)=\frac{49}{120}\approx0{,}4083$.`,
    }),
    q('3', 1, ['alg.6'], L`Déterminer l'équation $y=at+b$ de la droite de régression de $y$ en $t$ (coefficients à $10^{-2}$ près).`, {
      answer: nbs(['$a=$', '$b=$'], ['9.34', '0.77']),
      hints: [L`$\bar y=\frac{27{,}5}6$ ; $a=\dfrac{\operatorname{cov}(t,y)}{V(t)}$, et la droite passe par $(\bar t\,;\bar y)$.`],
      solution: L`$\bar y\approx4{,}583$, $V(t)\approx0{,}08183$, $\operatorname{cov}(t,y)\approx0{,}7640$ : $a\approx9{,}34$ et $b=\bar y-a\bar t\approx0{,}77$. Donc $y\approx9{,}34\times\frac1x+0{,}77$.`,
    }),
    q('4', 0.5, ['alg.6'], L`Le coefficient de corrélation entre $t$ et $y$ vaut environ $0{,}991$. Quel ajustement faut-il préférer ? Justifier.`, {
      answer: choix([L`l'ajustement en $\frac1x$`, L`l'ajustement affine en $x$`, L`les deux se valent`], 0),
      hints: [L`Compare les deux valeurs de $|r|$ et la forme du nuage.`],
      solution: L`$0{,}991>0{,}929$ et le nuage $(t_i\,;y_i)$ est presque aligné : l'ajustement $y=\frac at+b$ décrit bien mieux la décroissance de plus en plus lente du prix.`,
    }),
    q('5', 0.5, ['alg.6'], L`Avec ce nouvel ajustement, estimer le prix pour $x=8$ (à $10^{-2}$ près).`, {
      answer: nb('1.94'),
      hints: [L`$t=\frac18$.`],
      solution: L`$y\approx\frac{9{,}34}8+0{,}77\approx1{,}94$ centaine de F, soit environ 194 F.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Pour tout entier naturel $n$, on pose $a=2n+1$ et $b=3n+5$, et on note $d=\operatorname{PGCD}(a,b)$.`, [
    q('1', 0.75, ['arith.2', 'arith.1'], L`Démontrer que $d$ divise 7. Quelles sont les valeurs possibles de $d$ ?`, {
      solution: L`$d$ divise $3a-2b=6n+3-6n-10=-7$. 7 étant premier, $d=1$ ou $d=7$.`,
    }),
    q('2', 0.75, ['arith.2', 'arith.5'], L`Démontrer que $d=7$ si et seulement si $n\equiv3\ [7]$. Donner le plus petit entier $n>10$ tel que $d=7$.`, {
      answer: nb(17),
      hints: [L`Résous $2n+1\equiv0\ [7]$ en multipliant par un inverse de 2 modulo 7.`],
      solution: L`Si $d=7$, 7 divise $2n+1$, soit $2n\equiv-1\equiv6\ [7]$ et, en multipliant par 4 ($2\times4\equiv1$), $n\equiv3\ [7]$. Réciproquement, si $n=7k+3$ : $a=14k+7$ et $b=21k+14$ sont multiples de 7, donc $d=7$. Plus petit $n>10$ : $n=17$.`,
    }),
    q('3', 0.5, ['arith.2', 'arith.3'], L`En déduire une condition nécessaire et suffisante sur $n$ pour que $a$ et $b$ soient premiers entre eux. Sont-ils premiers entre eux pour $n=2\,026$ ?`, {
      solution: L`D'après les questions 1 et 2, $d=1\iff n\not\equiv3\ [7]$. $2\,026=7\times289+3\equiv3\ [7]$ : pour $n=2\,026$, $d=7$, ils ne sont pas premiers entre eux.`,
    }),
    q('4', 1, ['arith.4', 'arith.5'], L`Démontrer que, pour tout nombre premier $p\ge5$, $p^2+2$ est divisible par 3. En déduire le nombre de nombres premiers $p$ tels que $p^2+2$ soit premier.`, {
      answer: nb(1),
      hints: [L`Un premier $p\ge5$ n'est pas multiple de 3 : $p\equiv1$ ou $p\equiv2\ [3]$.`, L`Examine séparément $p=2$ et $p=3$.`],
      solution: L`Si $p\equiv\pm1\ [3]$, $p^2\equiv1$ et $p^2+2\equiv0\ [3]$ ; comme $p^2+2>3$, il n'est pas premier. Restent $p=2$ ($6$, non premier) et $p=3$ ($11$, premier) : un seul nombre premier convient, $p=3$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $g$ définie sur $\mathbb R$ par $g(x)=\dfrac{e^x-1}{e^x+1}$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.5, ['ana.6'], L`Démontrer que $g$ est impaire.`, {
        solution: L`$g(-x)=\dfrac{e^{-x}-1}{e^{-x}+1}$ ; en multipliant numérateur et dénominateur par $e^x$ : $g(-x)=\dfrac{1-e^x}{1+e^x}=-g(x)$.`,
      }),
      q('A.2', 0.5, ['ana.1', 'ana.3'], L`Déterminer les limites de $g$ en $+\infty$ et en $-\infty$.`, {
        answer: nbs(['limite en $+\\infty$', 'limite en $-\\infty$'], [1, -1]),
        hints: [L`En $+\infty$, divise par $e^x$ ; en $-\infty$, $e^x\to0$.`],
        solution: L`$g(x)=\dfrac{1-e^{-x}}{1+e^{-x}}\to1$ en $+\infty$ ; en $-\infty$, $g(x)\to\frac{0-1}{0+1}=-1$. Asymptotes $y=1$ et $y=-1$.`,
      }),
      q('A.3', 0.75, ['ana.2', 'ana.3'], L`Calculer $g'(x)$.`, {
        answer: expr('2e^x/(e^x+1)^2', { label: "$g'(x)=$" }),
        hints: [L`Dérivée d'un quotient.`],
        solution: L`$g'(x)=\dfrac{e^x(e^x+1)-(e^x-1)e^x}{(e^x+1)^2}=\dfrac{2e^x}{(e^x+1)^2}>0$ : $g$ est strictement croissante.`,
      }),
      q('A.4', 0.75, ['ana.2'], L`Déterminer une équation de la tangente $T$ à $\mathcal C$ en $O$. Donner $y=\ldots$`, {
        answer: expr('x/2', { label: '$y=$' }),
        hints: [L`$g(0)=0$ ; calcule $g'(0)$.`],
        solution: L`$g'(0)=\frac24=\frac12$ : $T$ : $y=\frac x2$.`,
      }),
      q('A.5', 1, ['ana.6'], L`On pose $h(x)=\dfrac x2-g(x)$. Démontrer que $h'(x)=\dfrac{(e^x-1)^2}{2(e^x+1)^2}$, puis que $\mathcal C$ est au-dessous de $T$ sur $[0\,;+\infty[$ et au-dessus sur $]-\infty\,;0]$.`, {
        solution: L`$h'(x)=\frac12-\dfrac{2e^x}{(e^x+1)^2}=\dfrac{(e^x+1)^2-4e^x}{2(e^x+1)^2}=\dfrac{(e^x-1)^2}{2(e^x+1)^2}\ge0$. $h$ est croissante et $h(0)=0$ : $h\ge0$ sur $[0\,;+\infty[$ ($\mathcal C$ sous $T$) et $h\le0$ sur $]-\infty\,;0]$ ($\mathcal C$ au-dessus de $T$). $O$ est un point d'inflexion.`,
      }),
      q('A.6', 0.5, ['ana.6'], L`Tracer $T$, les asymptotes et $\mathcal C$.`, {
        solution: L`Courbe croissante, symétrique par rapport à $O$, comprise entre les asymptotes $y=-1$ et $y=1$, traversant sa tangente $y=\frac x2$ en $O$ (point d'inflexion).`,
      }),
      q('B.1', 0.5, ['ana.1', 'ana.6'], L`Justifier que $g$ réalise une bijection de $\mathbb R$ sur $]-1\,;1[$.`, {
        solution: L`$g$ est continue et strictement croissante sur $\mathbb R$, de limites $-1$ et $1$ : c'est une bijection de $\mathbb R$ sur $]-1\,;1[$.`,
      }),
      q('B.2', 0.5, ['ana.3'], L`Résoudre l'équation $g(x)=\frac12$.`, {
        answer: nb('ln(3)'),
        hints: [L`$2(e^x-1)=e^x+1$.`],
        solution: L`$2e^x-2=e^x+1\iff e^x=3\iff x=\ln3$.`,
      }),
      q('B.3', 1, ['ana.3'], L`Déterminer l'expression de la bijection réciproque $g^{-1}$ sur $]-1\,;1[$.`, {
        answer: expr('ln((1+x)/(1-x))', { domain: [-0.8, 0.8], label: '$g^{-1}(x)=$' }),
        hints: [L`Résous $y=\dfrac{e^x-1}{e^x+1}$ en $e^x$.`],
        solution: L`$y(e^x+1)=e^x-1\iff e^x(1-y)=1+y\iff e^x=\dfrac{1+y}{1-y}$ (positif pour $-1<y<1$) : $g^{-1}(y)=\ln\dfrac{1+y}{1-y}$.`,
      }),
      q('B.4', 0.5, ['ana.2'], L`Calculer $\left(g^{-1}\right)'(0)$ de deux façons.`, {
        answer: nb(2),
        hints: [L`$\left(g^{-1}\right)'(0)=\dfrac1{g'(0)}$ ; ou dérive l'expression trouvée en B.3.`],
        solution: L`$\frac1{g'(0)}=2$. Par l'expression : $\left(g^{-1}\right)'(y)=\frac1{1+y}+\frac1{1-y}$, qui vaut 2 en 0.`,
      }),
      q('C.1', 0.75, ['ana.4', 'ana.3'], L`Vérifier que $g(x)=1-\dfrac2{e^x+1}$, puis que $G(x)=2\ln(e^x+1)-x$ est une primitive de $g$.`, {
        solution: L`$1-\frac2{e^x+1}=\frac{e^x+1-2}{e^x+1}=g(x)$. $G'(x)=\frac{2e^x}{e^x+1}-1=\frac{2e^x-e^x-1}{e^x+1}=g(x)$.`,
      }),
      q('C.2', 0.75, ['ana.4', 'ana.3'], L`Calculer l'aire, en unités d'aire, du domaine limité par $\mathcal C$, l'axe des abscisses et les droites $x=0$ et $x=\ln3$.`, {
        answer: nb('ln(4/3)'),
        hints: [L`$g\ge0$ sur $[0\,;\ln3]$ ; calcule $G(\ln3)-G(0)$.`],
        solution: L`$G(\ln3)-G(0)=2\ln4-\ln3-2\ln2=2\ln2-\ln3=\ln\frac43\approx0{,}288$ u.a.`,
      }),
      q('C.3', 1, ['ana.4', 'alg.4'], L`Pour tout entier naturel $n$, on pose $u_n=\displaystyle\int_n^{n+1}\left(1-g(x)\right)dx$. Démontrer que $0\le u_n\le2e^{-n}$ et en déduire la limite de $(u_n)$.`, {
        answer: nb(0),
        hints: [L`$1-g(x)=\dfrac2{e^x+1}$ et $e^x+1\ge e^x$.`],
        solution: L`$0\le\dfrac2{e^x+1}\le2e^{-x}$, donc $0\le u_n\le\displaystyle\int_n^{n+1}2e^{-x}dx=2e^{-n}(1-e^{-1})\le2e^{-n}$. Gendarmes : $\lim u_n=0$.`,
      }),
      q('C.4', 1, ['ana.4', 'ana.1'], L`On pose $S_n=u_0+u_1+\dots+u_n$. Exprimer $S_n$ à l'aide de $G$ et déterminer la limite de $(S_n)$. Interpréter graphiquement.`, {
        answer: nb('2ln(2)'),
        hints: [L`$S_n=\displaystyle\int_0^{n+1}(1-g(x))\,dx$ (relation de Chasles) ; pense à $\ln(e^x+1)=x+\ln(1+e^{-x})$.`],
        solution: L`$S_n=(n+1)-2\ln\left(e^{n+1}+1\right)+(n+1)+2\ln2=2\ln2-2\ln\left(1+e^{-(n+1)}\right)\to2\ln2\approx1{,}386$. C'est l'aire du domaine infini compris entre l'asymptote $y=1$, $\mathcal C$ et l'axe des ordonnées, pour $x\ge0$.`,
      }),
    ],
    { 0: 'Partie A : étude de g', 6: 'Partie B : bijection réciproque', 10: 'Partie C : aires' },
  ),
])
