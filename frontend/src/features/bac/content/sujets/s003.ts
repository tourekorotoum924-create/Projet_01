import { L, choix, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S003 = sujet(3, 'Suites, ajustement affine et équation différentielle', 1, [
  partie('Exercice 1', 5, L`On considère la suite $(u_n)$ définie par $u_0=2$ et, pour tout entier naturel $n$, $u_{n+1}=\frac12u_n+3$.`, [
    q('1', 0.5, ['alg.4'], L`Calculer $u_1$ et $u_2$.`, {
      answer: nbs(['$u_1=$', '$u_2=$'], [4, 5]),
      hints: [L`Remplace $n$ par 0, puis par 1, dans la relation de récurrence.`],
      solution: L`$u_1=\frac12\times2+3=4$ et $u_2=\frac12\times4+3=5$.`,
    }),
    q('2', 1, ['alg.4'], L`On pose $v_n=u_n-6$. Montrer que $(v_n)$ est géométrique ; donner sa raison et son premier terme.`, {
      answer: nbs(['raison $q=$', '$v_0=$'], ['1/2', -4]),
      hints: [L`Exprime $v_{n+1}=u_{n+1}-6$ en fonction de $u_n$, puis de $v_n$.`],
      solution: L`$v_{n+1}=\frac12u_n+3-6=\frac12(u_n-6)=\frac12v_n$ : $(v_n)$ est géométrique de raison $\frac12$ et de premier terme $v_0=2-6=-4$.`,
    }),
    q('3', 0.5, ['alg.4'], L`Exprimer $u_n$ en fonction de $n$.`, {
      answer: expr('6-4*(1/2)^n', { variable: 'n', domain: [0, 8], label: '$u_n=$' }),
      hints: [L`$v_n=v_0\,q^n$, puis $u_n=v_n+6$.`],
      solution: L`$v_n=-4\left(\frac12\right)^n$, donc $u_n=6-4\left(\frac12\right)^n$.`,
    }),
    q('4', 0.5, ['alg.4', 'ana.1'], L`Déterminer la limite de $(u_n)$.`, {
      answer: nb(6),
      hints: [L`$q^n\to0$ quand $-1<q<1$.`],
      solution: L`$\left(\frac12\right)^n\to0$, donc $\lim u_n=6$.`,
    }),
    q('5', 1, ['alg.4'], L`Calculer la somme $S=u_0+u_1+\dots+u_9$.`, {
      answer: nb('52+1/128'),
      hints: [L`$S=6\times10+(v_0+\dots+v_9)$ : il y a 10 termes.`, L`Somme géométrique : $v_0\dfrac{1-q^{10}}{1-q}$.`],
      solution: L`$S=\sum_{k=0}^{9}(6+v_k)=60+(-4)\dfrac{1-\left(\frac12\right)^{10}}{1-\frac12}=60-8\left(1-\dfrac1{1024}\right)=52+\dfrac1{128}\approx52{,}008$.`,
    }),
    q('6', 1.5, ['alg.4'], L`Démontrer par récurrence que, pour tout $n$, $u_n<6$, puis que la suite $(u_n)$ est croissante.`, {
      solution: L`Initialisation : $u_0=2<6$. Hérédité : si $u_n<6$, alors $\frac12u_n+3<3+3=6$, soit $u_{n+1}<6$.
Puis $u_{n+1}-u_n=3-\frac12u_n=\frac12(6-u_n)>0$ : la suite est croissante (on le voit aussi sur $u_n=6-4\left(\frac12\right)^n$).`,
    }),
  ]),

  partie('Exercice 2', 5, L`Le tableau donne l'évolution du nombre $y$ d'abonnés (en milliers) d'une radio locale selon le rang $x$ de l'année.

$x$ : 1, 2, 3, 4, 5
$y$ : 4, 5, 7, 8, 11`, [
    q('1', 0.5, ['alg.6'], L`Calculer les coordonnées du point moyen $G$ du nuage.`, {
      answer: nbs(['$\\bar x=$', '$\\bar y=$'], [3, 7]),
      hints: [L`Moyenne des $x_i$, puis moyenne des $y_i$.`],
      solution: L`$\bar x=\frac{15}5=3$ et $\bar y=\frac{35}5=7$ : $G(3\,;7)$.`,
    }),
    q('2', 0.5, ['alg.6'], L`Calculer la variance $V(x)$.`, {
      answer: nb(2),
      hints: [L`Moyenne des carrés des écarts $x_i-\bar x$ : $-2,-1,0,1,2$.`],
      solution: L`$V(x)=\frac{4+1+0+1+4}{5}=2$.`,
    }),
    q('3', 1, ['alg.6'], L`Calculer la covariance $\operatorname{cov}(x,y)$.`, {
      answer: nb('3.4'),
      hints: [L`Les écarts $y_i-\bar y$ sont $-3,-2,0,1,4$ : multiplie-les deux à deux avec ceux de $x$, additionne, divise par 5.`],
      solution: L`$\operatorname{cov}(x,y)=\frac{(-2)(-3)+(-1)(-2)+0+1\times1+2\times4}{5}=\frac{17}{5}=3{,}4$.`,
    }),
    q('4', 1, ['alg.6'], L`Déterminer une équation $y=ax+b$ de la droite de régression de $y$ en $x$.`, {
      answer: nbs(['$a=$', '$b=$'], ['1.7', '1.9']),
      hints: [L`$a=\dfrac{\operatorname{cov}(x,y)}{V(x)}$ et la droite passe par $G$.`],
      solution: L`$a=\dfrac{3{,}4}{2}=1{,}7$ et $b=\bar y-a\bar x=7-5{,}1=1{,}9$ : $y=1{,}7x+1{,}9$.`,
    }),
    q('5', 1.5, ['alg.6'], L`Sachant que $V(y)=6$, calculer le coefficient de corrélation linéaire $r$ (à $10^{-3}$ près). L'ajustement affine est-il justifié ?`, {
      answer: nb('3.4/sqrt(12)'),
      hints: [L`$r=\dfrac{\operatorname{cov}(x,y)}{\sqrt{V(x)\,V(y)}}$.`],
      solution: L`$r=\dfrac{3{,}4}{\sqrt{2\times6}}=\dfrac{3{,}4}{\sqrt{12}}\approx0{,}981$. $r$ est proche de 1 : l'ajustement affine est justifié.`,
    }),
    q('6', 0.5, ['alg.6'], L`Estimer le nombre d'abonnés l'année de rang 7.`, {
      answer: nb('13.8'),
      hints: [L`Remplace $x$ par 7 dans l'équation de la droite.`],
      solution: L`$y=1{,}7\times7+1{,}9=13{,}8$ : environ 13 800 abonnés.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère l'équation différentielle $(E)$ : $y'+2y=4$, où $y$ est une fonction dérivable sur $\mathbb R$.`,
    [
      q('A.1', 0.5, ['ana.5'], L`Déterminer la solution constante de $(E)$.`, {
        answer: nb(2),
        hints: [L`Si $y=k$ est constante, $y'=0$.`],
        solution: L`$y=k$ constante est solution si $0+2k=4$, soit $k=2$.`,
      }),
      q('A.2', 1.5, ['ana.5', 'ana.3'], L`Résoudre $(E)$, puis déterminer la solution $g$ vérifiant $g(0)=0$.`, {
        answer: expr('2-2e^(-2x)', { label: '$g(x)=$' }),
        hints: [L`Solutions de $y'=-2y$ : $Ce^{-2x}$ ; on ajoute la solution constante.`, L`Utilise $g(0)=0$ pour trouver $C$.`],
        solution: L`Les solutions de $(E)$ sont $y=Ce^{-2x}+2$, $C\in\mathbb R$. $g(0)=C+2=0$ donne $C=-2$ : $g(x)=2-2e^{-2x}$.`,
      }),
      q('A.3', 0.5, ['ana.1'], L`Déterminer la limite de $g$ en $+\infty$.`, {
        answer: nb(2),
        hints: [L`$e^{-2x}\to0$ en $+\infty$.`],
        solution: L`$e^{-2x}\to0$, donc $\lim_{x\to+\infty}g(x)=2$.`,
      }),
      q('B.1', 1, ['ana.2'], L`On pose $f(x)=2-2e^{-2x}-x$ pour $x\ge0$. Calculer $f'(x)$.`, {
        answer: expr('4e^(-2x)-1', { domain: [0, 3], label: "$f'(x)=$" }),
        hints: [L`$(e^{-2x})'=-2e^{-2x}$.`],
        solution: L`$f'(x)=-2\times(-2)e^{-2x}-1=4e^{-2x}-1$.`,
      }),
      q('B.2', 1, ['ana.3'], L`Résoudre $f'(x)=0$.`, {
        answer: nb('ln(2)'),
        hints: [L`$4e^{-2x}=1\iff e^{-2x}=\frac14$ ; applique $\ln$.`],
        solution: L`$4e^{-2x}=1\iff-2x=\ln\frac14=-2\ln2\iff x=\ln2$.`,
      }),
      q('B.3', 1, ['ana.6'], L`Dresser le tableau de variations de $f$ sur $[0\,;+\infty[$ et calculer son maximum.`, {
        answer: nb('1.5-ln(2)'),
        hints: [L`$f'(x)>0$ pour $x<\ln2$ ; calcule $f(\ln2)$ avec $e^{-2\ln2}=\frac14$.`],
        solution: L`$f'(x)>0$ sur $[0\,;\ln2[$ et $f'(x)<0$ sur $]\ln2\,;+\infty[$. Le maximum est $f(\ln2)=2-\frac12-\ln2=\frac32-\ln2\approx0{,}807$.`,
      }),
      q('B.4', 0.5, ['ana.1'], L`Déterminer la limite de $f$ en $+\infty$.`, {
        answer: choix([L`$-\infty$`, '0', '2'], 0),
        hints: [L`$2-2e^{-2x}\to2$ et $-x\to-\infty$.`],
        solution: L`$2-2e^{-2x}\to2$ et $-x\to-\infty$ : $\lim_{x\to+\infty}f(x)=-\infty$.`,
      }),
      q('B.5', 2, ['ana.1', 'ana.6'], L`Montrer que l'équation $f(x)=0$ admet une unique solution $\alpha$ dans $[\ln2\,;+\infty[$, et donner une valeur approchée de $\alpha$ à $10^{-2}$ près.`, {
        answer: nb('1.9603'),
        hints: [L`Sur $[\ln2\,;+\infty[$, $f$ est continue et strictement décroissante ; compare $f(\ln2)$ et la limite en $+\infty$.`, L`Calcule $f(1{,}9)$ et $f(2)$, puis affine par balayage.`],
        solution: L`Sur $[\ln2\,;+\infty[$, $f$ est continue, strictement décroissante, de $\frac32-\ln2>0$ vers $-\infty$ : d'après le théorème des valeurs intermédiaires (bijection), l'équation $f(x)=0$ a une unique solution $\alpha$. $f(1{,}96)\approx0{,}0003>0$ et $f(1{,}97)\approx-0{,}009<0$, donc $1{,}96<\alpha<1{,}97$ : $\alpha\approx1{,}96$.`,
      }),
      q('C.1', 1, ['ana.4', 'ana.3'], L`Calculer $\displaystyle\int_0^1g(x)\,dx$.`, {
        answer: nb('1+e^(-2)'),
        hints: [L`Une primitive de $e^{-2x}$ est $-\frac12e^{-2x}$.`],
        solution: L`Une primitive de $g$ est $G(x)=2x+e^{-2x}$. $\displaystyle\int_0^1g=G(1)-G(0)=2+e^{-2}-1=1+e^{-2}\approx1{,}135$.`,
      }),
      q('C.2', 1, ['ana.4', 'ana.1'], L`Pour $n\in\mathbb N^*$, on pose $J_n=\displaystyle\int_0^ne^{-2x}\,dx$. Calculer $J_n$ puis sa limite.`, {
        answer: nbs(['$\\lim J_n=$'], ['1/2']),
        hints: [L`$J_n=\left[-\frac12e^{-2x}\right]_0^n$.`],
        solution: L`$J_n=\left[-\frac12e^{-2x}\right]_0^n=\frac12\left(1-e^{-2n}\right)$, donc $\lim J_n=\frac12$.`,
      }),
    ],
    { 0: 'Partie A : résolution d’une équation différentielle', 3: 'Partie B : étude d’une fonction', 8: 'Partie C : calculs d’intégrales' },
  ),
], 120)
