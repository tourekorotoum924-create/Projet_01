import { L, choix, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S020 = sujet(20, 'Bac blanc : deux marchés et une matrice, théorème de la médiane, tirage dans une urne et équation différentielle du second ordre', 2, [
  partie('Exercice 1', 4, L`Une ville compte 1 000 clients répartis entre deux marchés, A et B. Chaque semaine, 80 % des clients de A restent fidèles à A (les autres vont à B) et 70 % des clients de B restent fidèles à B (les autres vont à A). On note $a_n$ et $b_n$ les nombres (théoriques, pas forcément entiers) de clients de A et de B la semaine $n$, avec $a_0=1\,000$ et $b_0=0$, et $X_n=\begin{pmatrix}a_n\\b_n\end{pmatrix}$.`, [
    q('1', 0.5, ['alg.5'], L`Écrire la matrice $M$ telle que $X_{n+1}=MX_n$, puis calculer $X_2$.`, {
      answer: nbs(['$a_2=$', '$b_2=$'], [700, 300]),
      hints: [L`$a_{n+1}=0{,}8a_n+0{,}3b_n$ et $b_{n+1}=0{,}2a_n+0{,}7b_n$.`],
      solution: L`$M=\begin{pmatrix}0{,}8&0{,}3\\0{,}2&0{,}7\end{pmatrix}$. $X_1=\begin{pmatrix}800\\200\end{pmatrix}$, $X_2=\begin{pmatrix}640+60\\160+140\end{pmatrix}=\begin{pmatrix}700\\300\end{pmatrix}$.`,
    }),
    q('2', 1, ['alg.4', 'alg.5'], L`Justifier que $a_n+b_n=1\,000$ pour tout $n$, puis que $a_{n+1}=\alpha a_n+\beta$. Donner $\alpha$ et $\beta$.`, {
      answer: nbs(['$\\alpha=$', '$\\beta=$'], ['0.5', 300]),
      hints: [L`Additionne les deux relations ; puis remplace $b_n$ par $1\,000-a_n$.`],
      solution: L`$a_{n+1}+b_{n+1}=a_n+b_n$, donc $a_n+b_n=a_0+b_0=1\,000$. Alors $a_{n+1}=0{,}8a_n+0{,}3(1\,000-a_n)=0{,}5a_n+300$.`,
    }),
    q('3', 1.25, ['alg.4'], L`On pose $v_n=a_n-600$. Montrer que $(v_n)$ est géométrique et exprimer $a_n$ en fonction de $n$.`, {
      answer: expr('600+400*0.5^n', { variable: 'n', domain: [0, 6], label: '$a_n=$' }),
      hints: [L`Calcule $v_{n+1}=a_{n+1}-600$ en fonction de $v_n$.`],
      solution: L`$v_{n+1}=0{,}5a_n+300-600=0{,}5(a_n-600)=0{,}5v_n$ : géométrique de raison $0{,}5$ et de premier terme $v_0=400$. Donc $a_n=600+400\times0{,}5^n$.`,
    }),
    q('4', 0.25, ['alg.4'], L`Déterminer la limite de $(a_n)$. Interpréter.`, {
      answer: nb(600),
      hints: [L`$0{,}5^n\to0$.`],
      solution: L`$\lim a_n=600$ : à long terme, A compte environ 600 clients et B environ 400.`,
    }),
    q('5', 0.5, ['alg.4'], L`À partir de quelle semaine $a_n<601$ ?`, {
      answer: nb(9),
      hints: [L`$400\times0{,}5^n<1\iff2^n>400$.`],
      solution: L`$2^8=256$ et $2^9=512$ : à partir de $n=9$.`,
    }),
    q('6', 0.5, ['alg.4'], L`Sans utiliser la formule de la question 3, démontrer par récurrence que $a_n\ge600$ pour tout $n$, puis que $(a_n)$ est décroissante.`, {
      solution: L`$a_0=1\,000\ge600$ ; si $a_n\ge600$, alors $a_{n+1}=0{,}5a_n+300\ge300+300=600$. Puis $a_{n+1}-a_n=300-0{,}5a_n=-0{,}5(a_n-600)\le0$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`On considère un triangle $ABC$ tel que $AB=4$, $AC=6$ et $\widehat{BAC}=60°$. On note $I$ le milieu de $[BC]$.`, [
    q('1', 0.5, ['geo.1'], L`Calculer le produit scalaire $\overrightarrow{AB}\cdot\overrightarrow{AC}$.`, {
      answer: nb(12),
      hints: [L`$\overrightarrow{AB}\cdot\overrightarrow{AC}=AB\times AC\times\cos\widehat{BAC}$.`],
      solution: L`$4\times6\times\frac12=12$.`,
    }),
    q('2', 0.75, ['geo.1'], L`Calculer la longueur $BC$.`, {
      answer: nb('2sqrt(7)'),
      hints: [L`$BC^2=\left\|\overrightarrow{AC}-\overrightarrow{AB}\right\|^2$.`],
      solution: L`$BC^2=AC^2+AB^2-2\overrightarrow{AB}\cdot\overrightarrow{AC}=36+16-24=28$, donc $BC=2\sqrt7$.`,
    }),
    q('3', 0.75, ['geo.1'], L`À l'aide du théorème de la médiane, calculer $AI$.`, {
      answer: nb('sqrt(19)'),
      hints: [L`$AB^2+AC^2=2AI^2+\dfrac{BC^2}2$.`],
      solution: L`$52=2AI^2+14$, donc $AI^2=19$ et $AI=\sqrt{19}$.`,
    }),
    q('4', 1, ['geo.1', 'geo.5'], L`Déterminer l'ensemble des points $M$ du plan tels que $MB^2+MC^2=32$. Donner son rayon.`, {
      answer: nb(3),
      hints: [L`Pour tout $M$, $MB^2+MC^2=2MI^2+\dfrac{BC^2}2$.`],
      solution: L`$2MI^2+14=32\iff MI^2=9$ : c'est le cercle de centre $I$ et de rayon 3.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Une urne contient 3 boules rouges et 2 boules vertes, indiscernables au toucher. Sira tire simultanément 2 boules. On note $X$ le nombre de boules rouges obtenues.`, [
    q('1', 1, ['alg.7'], L`Déterminer la loi de $X$. Donner $P(X=2)$.`, {
      answer: nb('3/10'),
      hints: [L`Il y a $\binom52=10$ tirages équiprobables.`],
      solution: L`$P(X=0)=\frac{\binom22}{10}=\frac1{10}$, $P(X=1)=\frac{3\times2}{10}=\frac6{10}$, $P(X=2)=\frac{\binom32}{10}=\frac3{10}$.`,
    }),
    q('2', 0.5, ['alg.7'], L`Calculer l'espérance de $X$.`, {
      answer: nb('1.2'),
      hints: [L`$E(X)=\sum k\,P(X=k)$.`],
      solution: L`$E(X)=0\times0{,}1+1\times0{,}6+2\times0{,}3=1{,}2$.`,
    }),
    q('3', 0.75, ['alg.7'], L`Calculer la variance de $X$.`, {
      answer: nb('0.36'),
      hints: [L`$V(X)=E(X^2)-E(X)^2$.`],
      solution: L`$E(X^2)=0{,}6+4\times0{,}3=1{,}8$, donc $V(X)=1{,}8-1{,}44=0{,}36$.`,
    }),
    q('4', 0.75, ['alg.7'], L`Chaque boule rouge rapporte 500 F CFA et la partie coûte $a$ francs. On note $G=500X-a$ le gain. Pour quelle valeur de $a$ le jeu est-il équitable ?`, {
      answer: nb(600),
      hints: [L`Équitable signifie $E(G)=0$.`],
      solution: L`$E(G)=500\times1{,}2-a=600-a=0\iff a=600$ F CFA.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère l'équation différentielle $(E)$ : $y''-3y'+2y=0$, où $y$ est une fonction deux fois dérivable sur $\mathbb R$.`,
    [
      q('A.1', 0.5, ['ana.5', 'alg.1'], L`Écrire l'équation caractéristique de $(E)$ et la résoudre.`, {
        answer: nbs(['', ''], [1, 2], true),
        hints: [L`L'équation caractéristique est $r^2-3r+2=0$.`],
        solution: L`$r^2-3r+2=0$ : $\Delta=1$, $r=1$ ou $r=2$.`,
      }),
      q('A.2', 0.25, ['ana.5'], L`En déduire les solutions de $(E)$.`, {
        solution: L`Deux racines réelles distinctes : les solutions sont $y(x)=\alpha e^{x}+\beta e^{2x}$, $\alpha,\beta\in\mathbb R$.`,
      }),
      q('A.3', 0.75, ['ana.5'], L`Déterminer la solution $f$ de $(E)$ telle que $f(0)=0$ et $f'(0)=1$.`, {
        answer: expr('e^(2x)-e^x', { label: '$f(x)=$' }),
        hints: [L`$f(0)=\alpha+\beta$ et $f'(0)=\alpha+2\beta$.`],
        solution: L`$\alpha+\beta=0$ et $\alpha+2\beta=1$ : $\beta=1$, $\alpha=-1$. $f(x)=e^{2x}-e^x$.`,
      }),
      q('B.1', 0.25, ['ana.1', 'ana.3'], L`Déterminer la limite de $f$ en $-\infty$.`, {
        answer: nb(0),
        hints: [L`$e^x\to0$ et $e^{2x}\to0$.`],
        solution: L`$\lim_{-\infty}f=0$ : l'axe des abscisses est asymptote en $-\infty$.`,
      }),
      q('B.2', 0.25, ['ana.1', 'ana.3'], L`Déterminer la limite de $f$ en $+\infty$ (on pourra écrire $f(x)=e^{2x}\left(1-e^{-x}\right)$).`, {
        answer: choix([L`$+\infty$`, '0', L`$-\infty$`], 0),
        hints: [L`$e^{2x}\to+\infty$ et $1-e^{-x}\to1$.`],
        solution: L`$e^{2x}\to+\infty$ et $1-e^{-x}\to1$ : $\lim_{+\infty}f=+\infty$.`,
      }),
      q('B.3', 0.75, ['ana.2', 'ana.3'], L`Calculer $f'(x)$ et l'écrire sous forme factorisée.`, {
        answer: expr('e^x(2e^x-1)', { label: "$f'(x)=$" }),
        hints: [L`$(e^{2x})'=2e^{2x}$ ; mets $e^x$ en facteur.`],
        solution: L`$f'(x)=2e^{2x}-e^x=e^x(2e^x-1)$.`,
      }),
      q('B.4', 1, ['ana.6', 'ana.3'], L`Dresser le tableau de variations de $f$ et donner les coordonnées de son minimum.`, {
        answer: nbs(['abscisse', 'minimum'], ['-ln(2)', '-1/4']),
        hints: [L`$2e^x-1\ge0\iff x\ge-\ln2$.`],
        solution: L`$f$ décroît sur $]-\infty\,;-\ln2]$ et croît sur $[-\ln2\,;+\infty[$. Minimum : $f(-\ln2)=\frac14-\frac12=-\frac14$.`,
      }),
      q('B.5', 0.5, ['ana.2'], L`Déterminer une équation de la tangente à la courbe de $f$ au point d'abscisse 0. Donner $y=\ldots$`, {
        answer: expr('x', { label: '$y=$' }),
        hints: [L`$f(0)=0$ et $f'(0)=1$.`],
        solution: L`$y=x$.`,
      }),
      q('B.6', 0.75, ['ana.6'], L`Calculer $f''(x)$ et déterminer l'abscisse du point d'inflexion de la courbe.`, {
        answer: nb('-2ln(2)'),
        hints: [L`Dérive $f'(x)=2e^{2x}-e^x$, puis factorise par $e^x$.`],
        solution: L`$f''(x)=4e^{2x}-e^x=e^x(4e^x-1)$, qui change de signe en $x=-\ln4=-2\ln2$ : point d'inflexion.`,
      }),
      q('B.7', 0.5, ['ana.6'], L`Tracer la courbe de $f$ et sa tangente à l'origine.`, {
        solution: L`Asymptote $y=0$ en $-\infty$ (courbe en dessous), minimum $\left(-\ln2\,;-\frac14\right)$, inflexion en $-2\ln2$, passage par l'origine avec la tangente $y=x$, croissance rapide vers $+\infty$.`,
      }),
      q('C.1', 0.75, ['ana.3', 'alg.1'], L`Résoudre l'équation $f(x)=2$.`, {
        answer: nb('ln(2)'),
        hints: [L`Pose $X=e^x$ : $X^2-X-2=0$.`],
        solution: L`$X^2-X-2=0$ donne $X=2$ ou $X=-1$ ; $X=e^x>0$, donc $e^x=2$ et $x=\ln2$.`,
      }),
      q('C.2', 1, ['ana.4'], L`Calculer l'aire, en unités d'aire, du domaine limité par la courbe de $f$, l'axe des abscisses et les droites $x=-\ln2$ et $x=0$.`, {
        answer: nb('1/8'),
        hints: [L`$f\le0$ sur cet intervalle ; une primitive de $f$ est $F(x)=\frac12e^{2x}-e^x$.`],
        solution: L`Avec la primitive $F(x)=\frac12e^{2x}-e^x$ : $\displaystyle\int_{-\ln2}^0f=F(0)-F(-\ln2)=-\frac12-\left(\frac18-\frac12\right)=-\frac18$. L'aire vaut $\frac18$ u.a.`,
      }),
      q('C.3', 0.75, ['ana.4', 'ana.1'], L`Pour $\lambda<0$, on pose $\mathcal A(\lambda)=-\displaystyle\int_\lambda^0f(x)\,dx$. Déterminer la limite de $\mathcal A(\lambda)$ quand $\lambda\to-\infty$.`, {
        answer: nb('1/2'),
        hints: [L`$\mathcal A(\lambda)=F(\lambda)-F(0)$.`],
        solution: L`$\mathcal A(\lambda)=\frac12e^{2\lambda}-e^\lambda+\frac12\to\frac12$.`,
      }),
      q('C.4', 1.25, ['ana.6', 'ana.3'], L`On pose, pour $x\ge0$, $\varphi(x)=f(x)-x$. Montrer que $\varphi'(x)=(2e^x+1)(e^x-1)$, puis démontrer que, pour tout $x\ge0$, $f(x)\ge x$. Interpréter graphiquement à l'aide de la question B.5.`, {
        solution: L`$\varphi'(x)=2e^{2x}-e^x-1$ et $(2e^x+1)(e^x-1)=2e^{2x}-2e^x+e^x-1=2e^{2x}-e^x-1$. Pour $x\ge0$, $e^x\ge1$, donc $\varphi'(x)\ge0$ : $\varphi$ est croissante sur $[0\,;+\infty[$ et $\varphi(x)\ge\varphi(0)=0$. Ainsi, sur $[0\,;+\infty[$, la courbe de $f$ est au-dessus de sa tangente $y=x$ en 0.`,
      }),
      q('C.5', 0.75, ['ana.3', 'alg.1'], L`Montrer que l'équation $f(x)=1$ admet une unique solution réelle et la déterminer.`, {
        answer: nb('ln((1+sqrt(5))/2)'),
        hints: [L`Pose $X=e^x>0$ : $X^2-X-1=0$.`],
        solution: L`$X^2-X-1=0$ a pour solutions $\frac{1\pm\sqrt5}2$ ; seule $\frac{1+\sqrt5}2$ est positive. Donc $e^x=\frac{1+\sqrt5}2$ : unique solution $x=\ln\frac{1+\sqrt5}2\approx0{,}481$.`,
      }),
    ],
    { 0: 'Partie A : résolution de (E)', 3: 'Partie B : étude de f', 10: 'Partie C : équations, aires et inégalité' },
  ),
])
