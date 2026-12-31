import { L, choix, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S034 = sujet(34, 'Bac blanc : calendrier et congruences, plan dans un cube, codage par une matrice 3 × 3 et fonction x² − 2 ln x', 2, [
  partie('Exercice 1', 4, L`Le 1er janvier 2027 est un vendredi. On numérote les jours à partir de ce jour (jour 0). L'année 2027 compte 365 jours et l'année 2028, bissextile, en compte 366. Un jour de numéro $d$ tombe le même jour de la semaine que le jour 0 si et seulement si $d\equiv0\ [7]$.`, [
    q('1', 0.5, ['arith.5'], L`Quel jour de la semaine sera le 1er janvier 2028 ?`, {
      answer: choix(['samedi', 'vendredi', 'dimanche'], 0),
      hints: [L`Calcule le reste de 365 dans la division par 7.`],
      solution: L`$365=7\times52+1$ : le 1er janvier 2028 est un jour après vendredi, un samedi.`,
    }),
    q('2', 0.5, ['arith.5'], L`Quel jour de la semaine sera le 1er janvier 2029 ?`, {
      answer: choix(['lundi', 'dimanche', 'mardi'], 0),
      hints: [L`$366\equiv2\ [7]$.`],
      solution: L`$365+366=731=7\times104+3$ : trois jours après vendredi, un lundi.`,
    }),
    q('3', 0.75, ['arith.2', 'arith.5'], L`Un marché a lieu tous les 45 jours à partir du jour 0. Démontrer qu'il tombe un vendredi exactement les jours dont le numéro est multiple de 315.`, {
      solution: L`Le marché a lieu les jours $d=45x$ ; il tombe un vendredi si et seulement si $7\mid45x$. Comme $\operatorname{PGCD}(7,45)=1$, Gauss donne $7\mid x$, soit $d$ multiple de $45\times7=315=\operatorname{PPCM}(45,7)$ ; et réciproquement.`,
    }),
    q('4', 1.25, ['arith.5', 'arith.3'], L`Résoudre la congruence $45x\equiv3\ [7]$. En déduire le numéro du premier jour (après le jour 0) où le marché tombe un lundi.`, {
      answer: nbs(['numéro du jour'], [45]),
      hints: [L`$45\equiv3\ [7]$ ; un lundi correspond à $d\equiv3\ [7]$.`],
      solution: L`$45\equiv3\ [7]$ : $3x\equiv3\ [7]$, et 3 est inversible modulo 7 ($3\times5\equiv1$), donc $x\equiv1\ [7]$. Le premier marché un lundi est le jour $45\times1=45$ (le 15 février 2027).`,
    }),
    q('5', 1, ['arith.6'], L`Résoudre dans $\mathbb Z^2$ l'équation $45x-7y=3$. On écrira $x=1+7k$ : exprimer $y$ en fonction de $k$.`, {
      answer: expr('6+45k', { variable: 'k', domain: [-5, 5], label: '$y=$' }),
      hints: [L`$(1\,;6)$ est une solution particulière ; utilise le théorème de Gauss.`],
      solution: L`$45-42=3$ : $(1\,;6)$ est solution. Par différence, $45(x-1)=7(y-6)$ ; 7 divise $45(x-1)$ et est premier avec 45, donc $x=1+7k$, puis $y=6+45k$. Réciproquement, ces couples conviennent.`,
    }),
  ]),

  partie('Exercice 2', 3, L`On considère le cube $ABCDEFGH$ d'arête 1 et le repère orthonormé $\left(A\,;\overrightarrow{AB},\overrightarrow{AD},\overrightarrow{AE}\right)$ : $B(1\,;0\,;0)$, $D(0\,;1\,;0)$, $E(0\,;0\,;1)$, $G(1\,;1\,;1)$.`, [
    q('1', 0.75, ['geo.3', 'geo.1'], L`Démontrer que la droite $(AG)$ est orthogonale au plan $(BDE)$.`, {
      solution: L`$\overrightarrow{AG}(1\,;1\,;1)$, $\overrightarrow{BD}(-1\,;1\,;0)$, $\overrightarrow{BE}(-1\,;0\,;1)$ : $\overrightarrow{AG}\cdot\overrightarrow{BD}=0$ et $\overrightarrow{AG}\cdot\overrightarrow{BE}=0$. $\overrightarrow{AG}$ est orthogonal à deux vecteurs non colinéaires du plan.`,
    }),
    q('2', 0.5, ['geo.3'], L`En déduire une équation du plan $(BDE)$ sous la forme $x+y+z=d$. Donner $d$.`, {
      answer: nb(1),
      hints: [L`$\overrightarrow{AG}$ est normal au plan, qui passe par $B$.`],
      solution: L`$x+y+z=d$ avec $d=1+0+0=1$.`,
    }),
    q('3', 0.5, ['geo.3'], L`Calculer la distance de $A$ au plan $(BDE)$.`, {
      answer: nb('1/sqrt(3)'),
      hints: [L`Utilise la formule de la distance d'un point à un plan.`],
      solution: L`$d=\dfrac1{\sqrt3}=\dfrac{\sqrt3}3$.`,
    }),
    q('4', 0.75, ['geo.3'], L`Déterminer les coordonnées du point d'intersection $K$ de $(AG)$ et du plan $(BDE)$. Que représente $K$ pour le triangle $BDE$ ?`, {
      answer: nbs(['$x_K=$', '$y_K=$', '$z_K=$'], ['1/3', '1/3', '1/3']),
      hints: [L`Les points de $(AG)$ sont $(t\,;t\,;t)$.`],
      solution: L`$3t=1$ : $K\left(\frac13\,;\frac13\,;\frac13\right)$, qui est aussi $\left(\frac{x_B+x_D+x_E}3\,;\dots\right)$ : le centre de gravité du triangle équilatéral $BDE$.`,
    }),
    q('5', 0.5, ['geo.3'], L`Calculer le volume du tétraèdre $ABDE$ de deux façons et retrouver la distance de la question 3.`, {
      answer: nb('1/6'),
      hints: [L`Base $ABD$, hauteur $AE$ ; puis base $BDE$ (triangle équilatéral de côté $\sqrt2$).`],
      solution: L`$V=\frac13\times\frac12\times1=\frac16$. Aire de $BDE$ : $\frac{\sqrt3}4\times2=\frac{\sqrt3}2$. Donc $\frac16=\frac13\times\frac{\sqrt3}2\times h$, $h=\frac1{\sqrt3}$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Pour coder un message, on remplace un triplet d'entiers $X=\begin{pmatrix}x_1\\x_2\\x_3\end{pmatrix}$ par $Y=MX$, où $M=\begin{pmatrix}1&1&0\\0&1&1\\1&0&1\end{pmatrix}$.`, [
    q('1', 0.5, ['alg.8'], L`Calculer le déterminant de $M$.`, {
      answer: nb(2),
      hints: [L`Développe selon la première colonne.`],
      solution: L`$\det M=1\times(1-0)-0+1\times(1-0)=2$.`,
    }),
    q('2', 0.75, ['alg.8'], L`On pose $N=\begin{pmatrix}1&-1&1\\1&1&-1\\-1&1&1\end{pmatrix}$. Calculer $MN$ et en déduire $M^{-1}$.`, {
      solution: L`$MN=2I_3$, donc $M^{-1}=\frac12N$.`,
    }),
    q('3', 1, ['alg.8'], L`On reçoit $Y=\begin{pmatrix}5\\7\\6\end{pmatrix}$. Retrouver le message $X$.`, {
      answer: nbs(['$x_1=$', '$x_2=$', '$x_3=$'], [2, 3, 4]),
      hints: [L`$X=M^{-1}Y=\frac12NY$.`],
      solution: L`$NY=\begin{pmatrix}5-7+6\\5+7-6\\-5+7+6\end{pmatrix}=\begin{pmatrix}4\\6\\8\end{pmatrix}$, donc $X=\begin{pmatrix}2\\3\\4\end{pmatrix}$. Vérification : $MX=(5\,;7\,;6)$.`,
    }),
    q('4', 0.75, ['alg.8', 'arith.5'], L`Démontrer qu'un triplet d'entiers $Y$ est le codage d'un triplet d'entiers si et seulement si $y_1+y_2+y_3$ est pair.`, {
      solution: L`Si $Y=MX$, $y_1+y_2+y_3=2(x_1+x_2+x_3)$ est pair. Réciproquement, $X=\frac12NY$ a pour coordonnées $\frac{y_1-y_2+y_3}2$, $\frac{y_1+y_2-y_3}2$, $\frac{-y_1+y_2+y_3}2$ ; chaque numérateur a la même parité que $y_1+y_2+y_3$, donc est pair : $X$ est à coordonnées entières.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $]0\,;+\infty[$ par $f(x)=x^2-2\ln x$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.25, ['ana.1', 'ana.3'], L`Déterminer la limite de $f$ en 0.`, {
        answer: choix([L`$+\infty$`, L`$-\infty$`, '0'], 0),
        hints: [L`$-2\ln x\to+\infty$ quand $x\to0^+$.`],
        solution: L`$x^2\to0$ et $-2\ln x\to+\infty$ : $\lim_0f=+\infty$, l'axe des ordonnées est asymptote.`,
      }),
      q('A.2', 0.5, ['ana.1', 'ana.3'], L`En écrivant $f(x)=x^2\left(1-\dfrac{2\ln x}{x^2}\right)$, déterminer la limite de $f$ en $+\infty$.`, {
        solution: L`$\frac{\ln x}{x^2}=\frac{\ln x}x\times\frac1x\to0$ : la parenthèse tend vers 1 et $f(x)\to+\infty$.`,
      }),
      q('A.3', 0.75, ['ana.2', 'ana.3'], L`Calculer $f'(x)$ et l'écrire sous la forme d'un quotient factorisé.`, {
        answer: expr('2(x^2-1)/x', { domain: [0.3, 4], label: "$f'(x)=$" }),
        hints: [L`Dérive $x^2$, puis $-2\ln x$, et réduis au même dénominateur.`],
        solution: L`$f'(x)=2x-\frac2x=\dfrac{2(x^2-1)}x=\dfrac{2(x-1)(x+1)}x$.`,
      }),
      q('A.4', 0.5, ['ana.6'], L`Dresser le tableau de variations de $f$ et donner son minimum.`, {
        answer: nb(1),
        hints: [L`Sur $]0\,;+\infty[$, $f'(x)$ a le signe de $x-1$.`],
        solution: L`$f$ décroît sur $]0\,;1]$, croît sur $[1\,;+\infty[$ ; minimum $f(1)=1$.`,
      }),
      q('A.5', 0.5, ['ana.1', 'ana.6'], L`Étudier la limite de $\dfrac{f(x)}x$ en $+\infty$ et interpréter graphiquement.`, {
        answer: choix([L`branche parabolique de direction $(Oy)$`, L`branche parabolique de direction $(Ox)$`, L`asymptote oblique`], 0),
        hints: [L`$\frac{f(x)}x=x-\frac{2\ln x}x$.`],
        solution: L`$\frac{f(x)}x=x-2\frac{\ln x}x\to+\infty$ : branche parabolique de direction $(Oy)$.`,
      }),
      q('A.6', 0.5, ['ana.2'], L`Déterminer une équation de la tangente à $\mathcal C$ au point d'abscisse $e$. Donner $y=\ldots$`, {
        answer: expr('(2e-2/e)(x-e)+e^2-2', { label: '$y=$' }),
        hints: [L`Tangente en $a$ : $y=f'(a)(x-a)+f(a)$.`],
        solution: L`$y=\left(2e-\frac2e\right)(x-e)+e^2-2$, soit $y=\left(2e-\frac2e\right)x-e^2$.`,
      }),
      q('A.7', 0.5, ['ana.6', 'ana.2'], L`Démontrer que $f$ est convexe sur $]0\,;+\infty[$.`, {
        solution: L`$f''(x)=2+\frac2{x^2}>0$ : $f'$ est croissante, $f$ est convexe et $\mathcal C$ est au-dessus de ses tangentes.`,
      }),
      q('A.8', 0.5, ['ana.6'], L`Tracer $\mathcal C$ et la tangente de la question A.6.`, {
        solution: L`Asymptote $x=0$ (vers $+\infty$), minimum $(1\,;1)$, branche parabolique ; la tangente en $\left(e\,;e^2-2\right)\approx(2{,}72\,;5{,}39)$, de pente $\approx4{,}7$, passe sous la courbe.`,
      }),
      q('B.1', 1.25, ['ana.1', 'ana.6'], L`Démontrer que l'équation $f(x)=2$ admet exactement deux solutions $\alpha$ et $\beta$, avec $\alpha<1<\beta$, puis encadrer $\beta$ entre deux décimaux consécutifs d'ordre 1.`, {
        answer: choix([L`$1{,}7<\beta<1{,}8$`, L`$1{,}8<\beta<1{,}9$`, L`$1{,}6<\beta<1{,}7$`], 0),
        hints: [L`Théorème de la bijection sur $]0\,;1]$ et sur $[1\,;+\infty[$ ; calcule $f(1{,}7)$ et $f(1{,}8)$.`],
        solution: L`Sur $]0\,;1]$, $f$ est continue, strictement décroissante, de $+\infty$ à 1 : une solution $\alpha$. Sur $[1\,;+\infty[$, continue, strictement croissante, de 1 à $+\infty$ : une solution $\beta$. $f(1{,}7)\approx1{,}83<2$ et $f(1{,}8)\approx2{,}06>2$ : $1{,}7<\beta<1{,}8$.`,
      }),
      q('B.2', 0.5, ['ana.3'], L`On pose $\varphi(x)=\sqrt{2+2\ln x}$ pour $x\ge1$. Démontrer que $\beta$ est l'unique solution de $\varphi(x)=x$ sur $[1\,;+\infty[$.`, {
        solution: L`Pour $x\ge1$ : $\varphi(x)=x\iff2+2\ln x=x^2$ (les deux membres sont positifs) $\iff f(x)=2$, dont $\beta$ est la seule solution sur $[1\,;+\infty[$.`,
      }),
      q('B.3', 0.75, ['ana.6'], L`Démontrer que, si $x\in[1{,}5\,;2]$, alors $\varphi(x)\in[1{,}5\,;2]$.`, {
        solution: L`$\varphi$ est croissante (composée de fonctions croissantes). $\varphi(1{,}5)\approx1{,}677$ et $\varphi(2)\approx1{,}840$ : pour $x\in[1{,}5\,;2]$, $1{,}5\le\varphi(1{,}5)\le\varphi(x)\le\varphi(2)\le2$.`,
      }),
      q('B.4', 0.75, ['ana.2'], L`Démontrer que, pour $x\in[1{,}5\,;2]$, $0\le\varphi'(x)\le\frac12$.`, {
        solution: L`$\varphi'(x)=\dfrac{2/x}{2\sqrt{2+2\ln x}}=\dfrac1{x\varphi(x)}$, positif. Sur $[1{,}5\,;2]$ : $x\varphi(x)\ge1{,}5\times1{,}677\ge2$, donc $\varphi'(x)\le\frac12$.`,
      }),
      q('B.5', 1, ['alg.4', 'ana.2'], L`Soit $(u_n)$ définie par $u_0=1{,}5$ et $u_{n+1}=\varphi(u_n)$. On admet que $u_n\in[1{,}5\,;2]$ et, par l'inégalité des accroissements finis, $|u_{n+1}-\beta|\le\frac12|u_n-\beta|$. En déduire que $|u_n-\beta|\le\left(\frac12\right)^{n+1}$, que $(u_n)$ converge vers $\beta$, et le plus petit $n$ tel que $\left(\frac12\right)^{n+1}<10^{-3}$.`, {
        answer: nb(9),
        hints: [L`$|u_0-\beta|\le\frac12$ car $u_0$ et $\beta$ sont dans $[1{,}5\,;2]$.`],
        solution: L`Récurrence : $|u_0-\beta|\le\frac12$, et si $|u_n-\beta|\le\left(\frac12\right)^{n+1}$, alors $|u_{n+1}-\beta|\le\left(\frac12\right)^{n+2}$. Donc $u_n\to\beta$. $2^{n+1}>1\,000\iff n+1\ge10$ : $n=9$.`,
      }),
      q('C.1', 1, ['ana.4', 'ana.3'], L`Calculer $\displaystyle\int_1^ef(x)\,dx$ (on rappelle qu'une primitive de $\ln x$ est $x\ln x-x$).`, {
        answer: nb('e^3/3-7/3'),
        hints: [L`Une primitive de $f$ est $\frac{x^3}3-2(x\ln x-x)$.`],
        solution: L`$\left[\frac{x^3}3-2x\ln x+2x\right]_1^e=\left(\frac{e^3}3-2e+2e\right)-\left(\frac13+2\right)=\frac{e^3}3-\frac73\approx4{,}36$.`,
      }),
      q('C.2', 0.75, ['ana.4'], L`Calculer l'aire du domaine compris entre $\mathcal C$, la parabole d'équation $y=x^2$ et les droites $x=1$ et $x=e$.`, {
        answer: nb(2),
        hints: [L`Sur $[1\,;e]$, $x^2-f(x)=2\ln x\ge0$.`],
        solution: L`$\displaystyle\int_1^e2\ln x\,dx=2\left[x\ln x-x\right]_1^e=2\big(0-(-1)\big)=2$ u.a.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 8: 'Partie B : une équation et une suite', 13: 'Partie C : intégrales' },
  ),
])
