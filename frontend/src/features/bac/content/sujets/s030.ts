import { L, choix, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S030 = sujet(30, 'Bac blanc : clé de contrôle modulo 11, sphère coupée par un plan, A² = 2A + 3I et la fonction xˣ', 2, [
  partie('Exercice 1', 4, L`Un code de livre est formé de neuf chiffres $a_1a_2\dots a_9$ suivis d'une clé $a_{10}\in\{0,\dots,10\}$. Il est valide lorsque $S=10a_1+9a_2+8a_3+\dots+2a_9+a_{10}$ est divisible par 11 ; la clé sert à contrôler les neuf chiffres.`, [
    q('1', 1, ['arith.5'], L`Les neuf premiers chiffres d'un code sont $2\,0\,7\,0\,3\,6\,0\,2\,4$. Calculer la clé.`, {
      answer: nb(5),
      hints: [L`Calcule $10\times2+9\times0+8\times7+\dots+2\times4$, puis cherche $a_{10}$ tel que la somme totale soit multiple de 11.`],
      solution: L`$20+0+56+0+18+30+0+6+8=138$ et $138=11\times12+6$. Il faut $6+a_{10}\equiv0\ [11]$ : $a_{10}=5$.`,
    }),
    q('2', 1, ['arith.5', 'arith.4', 'arith.3'], L`Démontrer que si l'on se trompe sur un seul chiffre d'un code valide, le code obtenu n'est plus valide.`, {
      solution: L`Si le chiffre $a_i$ est remplacé par $b\ne a_i$, $S$ varie de $(11-i)(b-a_i)$. Or 11 est premier, $1\le11-i\le10$ et $1\le|b-a_i|\le10$ : 11 ne divise aucun des deux facteurs, donc (Gauss, ou lemme d'Euclide) il ne divise pas le produit. $S$ n'est plus multiple de 11.`,
    }),
    q('3', 1, ['arith.5'], L`Démontrer que si l'on échange deux chiffres consécutifs distincts $a_i$ et $a_{i+1}$ ($1\le i\le9$), l'erreur est aussi détectée.`, {
      solution: L`La variation de $S$ vaut $(11-i)(a_{i+1}-a_i)+(10-i)(a_i-a_{i+1})=a_{i+1}-a_i$, qui est non nulle et comprise entre $-10$ et $10$ : elle n'est pas multiple de 11. Le nouveau code n'est pas valide.`,
    }),
    q('4', 1, ['arith.5', 'arith.3'], L`Dans le code valide $2\,7\,x\,1\,4\,5\,9\,0\,3\,8$, un chiffre est illisible. Déterminer $x$.`, {
      answer: nb(8),
      hints: [L`Écris $S$ en fonction de $x$ et réduis modulo 11 ; un inverse de 8 modulo 11 est 7.`],
      solution: L`$S=20+63+8x+7+24+25+36+0+6+8=189+8x\equiv2+8x\ [11]$. Il faut $8x\equiv-2\equiv9\ [11]$ ; en multipliant par 7 ($8\times7=56\equiv1$) : $x\equiv63\equiv8\ [11]$. Donc $x=8$ (vérification : $189+64=253=11\times23$).`,
    }),
  ]),

  partie('Exercice 2', 3, L`L'espace est muni d'un repère orthonormé. On considère la sphère $\mathcal S$ d'équation $x^2+y^2+z^2-2x+4y-6z-11=0$ et le plan $\mathcal P$ d'équation $2x-y+2z-3=0$.`, [
    q('1', 0.75, ['geo.3'], L`Déterminer le centre $\Omega$ et le rayon $R$ de $\mathcal S$.`, {
      answer: nbs(['$x_\\Omega=$', '$y_\\Omega=$', '$z_\\Omega=$', '$R=$'], [1, -2, 3, 5]),
      hints: [L`Fais apparaître $(x-1)^2$, $(y+2)^2$ et $(z-3)^2$.`],
      solution: L`$(x-1)^2+(y+2)^2+(z-3)^2=11+1+4+9=25$ : $\Omega(1\,;-2\,;3)$, $R=5$.`,
    }),
    q('2', 0.5, ['geo.3'], L`Calculer la distance de $\Omega$ au plan $\mathcal P$.`, {
      answer: nb('7/3'),
      hints: [L`$d=\dfrac{|2x_\Omega-y_\Omega+2z_\Omega-3|}{3}$.`],
      solution: L`$d=\dfrac{|2+2+6-3|}{3}=\dfrac73$.`,
    }),
    q('3', 0.75, ['geo.3'], L`En déduire la nature de l'intersection de $\mathcal S$ et $\mathcal P$, et son rayon $r$.`, {
      answer: nb('4sqrt(11)/3'),
      hints: [L`Pythagore : $r^2=R^2-d^2$.`],
      solution: L`$d<R$ : l'intersection est un cercle, de rayon $r=\sqrt{25-\frac{49}9}=\sqrt{\frac{176}9}=\frac{4\sqrt{11}}3\approx4{,}42$.`,
    }),
    q('4', 1, ['geo.3', 'geo.1'], L`Déterminer les coordonnées du centre $H$ de ce cercle.`, {
      answer: nbs(['$x_H=$', '$y_H=$', '$z_H=$'], ['-5/9', '-11/9', '13/9']),
      hints: [L`$H$ est le projeté orthogonal de $\Omega$ sur $\mathcal P$ : $H(1+2t\,;-2-t\,;3+2t)$.`],
      solution: L`$2(1+2t)-(-2-t)+2(3+2t)-3=0\iff7+9t=0\iff t=-\frac79$. $H\left(-\frac59\,;-\frac{11}9\,;\frac{13}9\right)$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`On considère la matrice $A=\begin{pmatrix}1&2\\2&1\end{pmatrix}$ et $I=\begin{pmatrix}1&0\\0&1\end{pmatrix}$.`, [
    q('1', 0.75, ['alg.5'], L`Calculer $A^2$ et vérifier que $A^2=2A+3I$.`, {
      solution: L`$A^2=\begin{pmatrix}5&4\\4&5\end{pmatrix}$ et $2A+3I=\begin{pmatrix}2+3&4\\4&2+3\end{pmatrix}=\begin{pmatrix}5&4\\4&5\end{pmatrix}$.`,
    }),
    q('2', 0.75, ['alg.5'], L`En déduire que $A$ est inversible et que $A^{-1}=\frac13(A-2I)$. Donner la première ligne de $A^{-1}$.`, {
      answer: nbs(['coefficient (1,1)', 'coefficient (1,2)'], ['-1/3', '2/3']),
      hints: [L`$A^2-2A=3I$ s'écrit $A(A-2I)=3I$.`],
      solution: L`$A\times\frac13(A-2I)=\frac13(A^2-2A)=I$ : $A$ est inversible et $A^{-1}=\frac13\begin{pmatrix}-1&2\\2&-1\end{pmatrix}$.`,
    }),
    q('3', 0.75, ['alg.5'], L`Résoudre le système $\begin{cases}x+2y=5\\2x+y=4\end{cases}$ à l'aide de $A^{-1}$.`, {
      answer: nbs(['$x=$', '$y=$'], [1, 2]),
      hints: [L`$\begin{pmatrix}x\\y\end{pmatrix}=A^{-1}\begin{pmatrix}5\\4\end{pmatrix}$.`],
      solution: L`$\frac13\begin{pmatrix}-5+8\\10-4\end{pmatrix}=\begin{pmatrix}1\\2\end{pmatrix}$.`,
    }),
    q('4', 0.75, ['alg.5', 'alg.4'], L`Démontrer que, pour tout $n\ge1$, il existe des entiers $a_n$, $b_n$ tels que $A^n=a_nA+b_nI$, avec $a_{n+1}=2a_n+b_n$ et $b_{n+1}=3a_n$. Calculer $a_3$ et $b_3$.`, {
      answer: nbs(['$a_3=$', '$b_3=$'], [7, 6]),
      hints: [L`$A^{n+1}=A^nA=a_nA^2+b_nA$, puis remplace $A^2$.`],
      solution: L`$A^1=1A+0I$. Si $A^n=a_nA+b_nI$ : $A^{n+1}=a_nA^2+b_nA=a_n(2A+3I)+b_nA=(2a_n+b_n)A+3a_nI$. $a_1=1,b_1=0$ ; $a_2=2,b_2=3$ ; $a_3=7,b_3=6$ (donc $A^3=7A+6I$).`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $]0\,;+\infty[$ par $f(x)=x^x=e^{x\ln x}$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.5, ['ana.1', 'ana.3'], L`Déterminer la limite de $f$ en 0. Peut-on prolonger $f$ par continuité en 0 ?`, {
        answer: nb(1),
        hints: [L`$\lim_{x\to0}x\ln x=0$.`],
        solution: L`$x\ln x\to0$ et $\exp$ est continue en 0 : $f(x)\to e^0=1$. On prolonge $f$ en posant $f(0)=1$.`,
      }),
      q('A.2', 0.25, ['ana.1', 'ana.3'], L`Déterminer la limite de $f$ en $+\infty$.`, {
        answer: choix([L`$+\infty$`, '1', '0'], 0),
        hints: [L`Que devient $x\ln x$ quand $x$ devient très grand ?`],
        solution: L`$x\ln x\to+\infty$, donc $f(x)\to+\infty$.`,
      }),
      q('A.3', 0.75, ['ana.2', 'ana.3'], L`Calculer $f'(x)$.`, {
        answer: expr('(ln(x)+1)e^(x*ln(x))', { domain: [0.2, 3], label: "$f'(x)=$" }),
        hints: [L`$\left(e^u\right)'=u'e^u$ avec $u=x\ln x$.`],
        solution: L`$u'(x)=\ln x+1$, donc $f'(x)=(\ln x+1)x^x$.`,
      }),
      q('A.4', 0.75, ['ana.6', 'ana.3'], L`Dresser le tableau de variations de $f$ et donner les coordonnées de son minimum.`, {
        answer: nbs(['abscisse', 'minimum'], ['1/e', 'e^(-1/e)']),
        hints: [L`$x^x>0$ : $f'(x)$ a le signe de $\ln x+1$.`],
        solution: L`$\ln x+1\ge0\iff x\ge e^{-1}$ : $f$ décroît sur $\left]0\,;\frac1e\right]$, croît ensuite. Minimum : $f\left(\frac1e\right)=e^{-1/e}\approx0{,}692$.`,
      }),
      q('A.5', 0.25, ['ana.2'], L`Déterminer une équation de la tangente $T$ à $\mathcal C$ au point d'abscisse 1. Donner $y=\ldots$`, {
        answer: expr('x', { label: '$y=$' }),
        hints: [L`$f(1)=1$ ; calcule $f'(1)$.`],
        solution: L`$f'(1)=1$ : $T$ : $y=x$.`,
      }),
      q('A.6', 0.75, ['ana.6', 'ana.3'], L`Démontrer que, pour tout $x>0$, $x^x\ge x$. Interpréter graphiquement.`, {
        solution: L`$x^x\ge x\iff x\ln x\ge\ln x$ ($\ln$ croissante) $\iff(x-1)\ln x\ge0$, ce qui est vrai : $x-1$ et $\ln x$ ont toujours le même signe. $\mathcal C$ est au-dessus de la droite $T$ : $y=x$, et la touche en $(1\,;1)$.`,
      }),
      q('A.7', 0.5, ['ana.2', 'ana.1'], L`Déterminer la limite de $f'(x)$ quand $x\to0$. Qu'en déduit-on pour l'allure de $\mathcal C$ au voisinage du point $(0\,;1)$ ?`, {
        answer: choix([L`une demi-tangente verticale`, L`une demi-tangente horizontale`, L`une demi-tangente de pente $-1$`], 0),
        hints: [L`$\ln x+1\to-\infty$ et $x^x\to1$.`],
        solution: L`$f'(x)=(\ln x+1)x^x\to-\infty$ : la courbe du prolongement arrive en $(0\,;1)$ avec une demi-tangente verticale (on admet ce lien entre la limite de $f'$ et la tangente).`,
      }),
      q('A.8', 0.5, ['ana.6'], L`Tracer $T$ et $\mathcal C$ sur $[0\,;2]$.`, {
        solution: L`Départ en $(0\,;1)$ à la verticale, descente jusqu'au minimum $\left(\frac1e\,;0{,}69\right)$, remontée en touchant $y=x$ en $(1\,;1)$, puis croissance rapide ($f(2)=4$).`,
      }),
      q('B.1', 1.25, ['ana.1', 'ana.6'], L`Démontrer que l'équation $x^x=2$ admet une unique solution $\alpha$ sur $]0\,;+\infty[$, et encadrer $\alpha$ entre deux décimaux consécutifs d'ordre 2.`, {
        answer: choix([L`$1{,}55<\alpha<1{,}56$`, L`$1{,}56<\alpha<1{,}57$`, L`$1{,}54<\alpha<1{,}55$`], 0),
        hints: [L`Sur $]0\,;1]$, $x^x\le1$ ; sur $[1\,;+\infty[$, théorème de la bijection.`],
        solution: L`Sur $]0\,;1]$, $x\ln x\le0$ donc $f(x)\le1<2$ : pas de solution. Sur $[1\,;+\infty[$, $f$ est continue et strictement croissante de 1 à $+\infty$ : une unique solution $\alpha$. $f(1{,}55)\approx1{,}972$ et $f(1{,}56)\approx2{,}001$ : $1{,}55<\alpha<1{,}56$.`,
      }),
      q('B.2', 0.5, ['ana.3'], L`Résoudre l'équation $x^x=x$ sur $]0\,;+\infty[$.`, {
        answer: nb(1),
        hints: [L`Utilise la question A.6.`],
        solution: L`$x^x=x\iff(x-1)\ln x=0\iff x=1$.`,
      }),
      q('B.3', 0.75, ['ana.3'], L`Démontrer que $\left(\frac12\right)^{1/2}=\left(\frac14\right)^{1/4}$. En déduire les solutions de l'équation $f(x)=f\left(\frac14\right)$ sur $]0\,;1]$.`, {
        answer: nbs(['', ''], ['1/4', '1/2'], true),
        hints: [L`Compare $\frac12\ln\frac12$ et $\frac14\ln\frac14$ ; combien de solutions au plus de part et d'autre de $\frac1e$ ?`],
        solution: L`$\frac12\ln\frac12=-\frac{\ln2}2$ et $\frac14\ln\frac14=-\frac{2\ln2}4=-\frac{\ln2}2$ : égalité. $f$ est strictement monotone sur $\left]0\,;\frac1e\right]$ et sur $\left[\frac1e\,;1\right]$, donc l'équation a au plus une solution sur chacun : ce sont $\frac14$ et $\frac12$.`,
      }),
      q('C.1', 1, ['ana.6', 'ana.3'], L`On considère $h(x)=x^{1/x}=e^{\frac{\ln x}x}$ sur $]0\,;+\infty[$. Étudier les variations de $h$ et donner son maximum.`, {
        answer: nb('e^(1/e)'),
        hints: [L`Étudie d'abord $\frac{\ln x}x$, de dérivée $\frac{1-\ln x}{x^2}$.`],
        solution: L`$h'(x)=\dfrac{1-\ln x}{x^2}h(x)$, du signe de $1-\ln x$ : $h$ croît sur $]0\,;e]$, décroît sur $[e\,;+\infty[$. Maximum $h(e)=e^{1/e}\approx1{,}445$.`,
      }),
      q('C.2', 0.75, ['ana.6', 'alg.4'], L`Pour quel entier naturel $n\ge1$ le nombre $\sqrt[n]n=n^{1/n}$ est-il le plus grand ? Justifier.`, {
        answer: nb(3),
        hints: [L`D'après C.1, il suffit de comparer $h(2)$ et $h(3)$ : élève à la puissance 6.`],
        solution: L`$h$ croît sur $[1\,;e]$ et décroît sur $[e\,;+\infty[$, avec $2<e<3$ : le maximum sur les entiers est $h(2)$ ou $h(3)$. $\left(2^{1/2}\right)^6=8<9=\left(3^{1/3}\right)^6$ : c'est $n=3$.`,
      }),
      q('C.3', 0.5, ['alg.4', 'ana.1'], L`Déterminer la limite de la suite $\left(n^{1/n}\right)$.`, {
        answer: nb(1),
        hints: [L`$\frac{\ln n}n\to0$.`],
        solution: L`$n^{1/n}=e^{\ln n/n}\to e^0=1$.`,
      }),
      q('C.4', 1, ['ana.6', 'ana.3'], L`Sans calculatrice, démontrer que $e^\pi>\pi^e$.`, {
        solution: L`$e<\pi$ et $h$ est strictement décroissante sur $[e\,;+\infty[$ : $h(e)>h(\pi)$, soit $e^{1/e}>\pi^{1/\pi}$. La fonction $t\mapsto t^{e\pi}$ est strictement croissante sur $]0\,;+\infty[$ : $\left(e^{1/e}\right)^{e\pi}>\left(\pi^{1/\pi}\right)^{e\pi}$, c'est-à-dire $e^\pi>\pi^e$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 8: 'Partie B : équations', 11: 'Partie C : la fonction x^(1/x)' },
  ),
])
