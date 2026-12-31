import { L, choix, cx, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S012 = sujet(12, 'Bac blanc : matrice d’ordre 3, loi uniforme, similitude, équation différentielle et exponentielle', 2, [
  partie('Exercice 1', 4, L`On considère les matrices $A=\begin{pmatrix}1&0&1\\1&1&0\\0&1&1\end{pmatrix}$, $I=\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}$ et $P=A-I$.`, [
    q('1', 0.5, ['alg.8'], L`Calculer le déterminant de $A$. La matrice $A$ est-elle inversible ?`, {
      answer: nb(2),
      hints: [L`Règle de Sarrus, ou développement selon la première ligne.`],
      solution: L`$\det A=1\times(1\times1-0\times1)-0+1\times(1\times1-1\times0)=1+1=2\neq0$ : $A$ est inversible.`,
    }),
    q('2', 0.75, ['alg.8'], L`Calculer $P^2$ puis $P^3$.`, {
      solution: L`$P=\begin{pmatrix}0&0&1\\1&0&0\\0&1&0\end{pmatrix}$, $P^2=\begin{pmatrix}0&1&0\\0&0&1\\1&0&0\end{pmatrix}$ et $P^3=P^2\times P=I$.`,
    }),
    q('3', 1, ['alg.8', 'alg.1'], L`En développant $(A-I)^3=I$ (les matrices $A$ et $I$ commutent), montrer que $A^3-3A^2+3A=2I$.`, {
      solution: L`Comme $AI=IA$, la formule du binôme s'applique : $(A-I)^3=A^3-3A^2+3A-I$. Avec $P^3=I$ : $A^3-3A^2+3A-I=I$, soit $A^3-3A^2+3A=2I$.`,
    }),
    q('4', 1, ['alg.8'], L`En déduire que $A^{-1}=\frac12\left(A^2-3A+3I\right)$, puis donner la première ligne de $A^{-1}$ (on donne $A^2=\begin{pmatrix}1&1&2\\2&1&1\\1&2&1\end{pmatrix}$).`, {
      answer: nbs(['$(A^{-1})_{11}=$', '$(A^{-1})_{12}=$', '$(A^{-1})_{13}=$'], ['1/2', '1/2', '-1/2']),
      hints: [L`Factorise $A$ à gauche dans $A^3-3A^2+3A=2I$.`, L`Calcule la première ligne de $A^2-3A+3I$, puis divise par 2.`],
      solution: L`$A\times\frac12(A^2-3A+3I)=\frac12(A^3-3A^2+3A)=I$, donc $A^{-1}=\frac12(A^2-3A+3I)$. Première ligne de $A^2-3A+3I$ : $(1-3+3\,;\ 1-0+0\,;\ 2-3+0)=(1\,;1\,;-1)$, d'où $\left(\frac12\,;\frac12\,;-\frac12\right)$.`,
    }),
    q('5', 0.75, ['alg.8'], L`Résoudre le système $\begin{cases}x+z=2\\x+y=4\\y+z=6\end{cases}$.`, {
      answer: nbs(['$x=$', '$y=$', '$z=$'], [0, 4, 2]),
      hints: [L`Le système s'écrit $AX=B$ : $X=A^{-1}B$. Ou additionne les trois équations.`],
      solution: L`En additionnant : $2(x+y+z)=12$, $x+y+z=6$, puis $x=6-6=0$, $y=6-2=4$, $z=6-4=2$. On trouve bien $X=A^{-1}\begin{pmatrix}2\\4\\6\end{pmatrix}=\begin{pmatrix}0\\4\\2\end{pmatrix}$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Un bus passe toutes les 20 minutes. Une personne arrive à l'arrêt à un instant au hasard ; son temps d'attente $X$, en minutes, suit la loi uniforme sur $[0\,;20]$.`, [
    q('1', 0.5, ['alg.9'], L`Calculer la probabilité d'attendre moins de 5 minutes.`, {
      answer: nb('1/4'),
      hints: [L`Loi uniforme sur $[a\,;b]$ : $P(c\le X\le d)=\dfrac{d-c}{b-a}$.`],
      solution: L`$P(X\le5)=\dfrac{5-0}{20}=\dfrac14$.`,
    }),
    q('2', 0.5, ['alg.9'], L`Calculer $P(5\le X\le12)$.`, {
      answer: nb('7/20'),
      hints: [L`Même formule, avec l'intervalle $[5\,;12]$.`],
      solution: L`$P(5\le X\le12)=\dfrac{12-5}{20}=\dfrac7{20}$.`,
    }),
    q('3', 0.25, ['alg.9'], L`Quel est le temps d'attente moyen ?`, {
      answer: nb(10),
      hints: [L`L'espérance d'une loi uniforme est le milieu de l'intervalle.`],
      solution: L`$E(X)=\dfrac{0+20}{2}=10$ minutes.`,
    }),
    q('4', 0.75, ['alg.9'], L`La personne attend depuis 5 minutes. Quelle est la probabilité que le bus arrive dans les 7 minutes qui suivent ?`, {
      answer: nb('7/15'),
      hints: [L`Calcule $P_{X>5}(X\le12)=\dfrac{P(5<X\le12)}{P(X>5)}$.`],
      solution: L`$P_{X>5}(X\le12)=\dfrac{7/20}{15/20}=\dfrac7{15}\approx0{,}467$ (la loi uniforme, elle, n'est pas sans mémoire).`,
    }),
    q('5', 0.5, ['alg.9', 'ana.4'], L`Pour un autre arrêt, l'attente a pour densité $f(x)=k(20-x)$ sur $[0\,;20]$. Déterminer $k$.`, {
      answer: nb('1/200'),
      hints: [L`Une densité vérifie $\displaystyle\int_0^{20}f(x)\,dx=1$.`],
      solution: L`$\displaystyle\int_0^{20}k(20-x)\,dx=k\left[20x-\frac{x^2}2\right]_0^{20}=200k=1$, donc $k=\dfrac1{200}$.`,
    }),
    q('6', 0.5, ['alg.9', 'ana.4'], L`Pour cet autre arrêt, calculer le temps d'attente moyen $\displaystyle\int_0^{20}x\,f(x)\,dx$ et le comparer à celui de la question 3.`, {
      answer: nb('20/3'),
      hints: [L`Développe $x(20-x)=20x-x^2$ avant d'intégrer.`],
      solution: L`$\dfrac1{200}\displaystyle\int_0^{20}(20x-x^2)\,dx=\dfrac1{200}\left(4\,000-\dfrac{8\,000}3\right)=\dfrac{20}3\approx6{,}7$ min : on attend en moyenne moins longtemps qu'avec la loi uniforme (10 min), car les petites attentes sont plus probables.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Le plan complexe est rapporté à un repère orthonormé direct. On considère la transformation $s$ d'écriture complexe $z'=(1+i)\bar z$.`, [
    q('1', 0.75, ['geo.7'], L`Quelle est la nature de $s$ ? Donner son rapport.`, {
      answer: nb('sqrt(2)'),
      hints: [L`$s$ est de la forme $z'=a\bar z+b$ : son rapport est $|a|$.`],
      solution: L`$s$ s'écrit $z'=a\bar z$ avec $a=1+i$, $|a|=\sqrt2\neq1$ : c'est une similitude indirecte de rapport $\sqrt2$.`,
    }),
    q('2', 0.5, ['geo.7', 'alg.2'], L`Déterminer l'affixe de son centre (unique point invariant).`, {
      answer: cx(0, 0),
      hints: [L`Pose $z=x+iy$ dans $z=(1+i)\bar z$ et identifie.`],
      solution: L`$(1+i)(x-iy)=(x+y)+i(x-y)$. $z$ est invariant si $x=x+y$ et $y=x-y$, soit $y=0$ et $x=0$ : le centre est $O$.`,
    }),
    q('3', 0.75, ['geo.7', 'geo.2'], L`Déterminer l'écriture complexe de $s\circ s$ et préciser sa nature. Donner son rapport.`, {
      answer: nb(2),
      hints: [L`Applique $s$ à $(1+i)\bar z$ et utilise les propriétés du conjugué d'un produit.`],
      solution: L`$s\circ s(z)=(1+i)\overline{(1+i)\bar z}=(1+i)(1-i)z=2z$ : c'est l'homothétie de centre $O$ et de rapport 2.`,
    }),
    q('4', 1, ['geo.7', 'alg.3'], L`On admet que $s=h\circ\sigma$, où $h$ est l'homothétie de centre $O$ et de rapport $\sqrt2$, et $\sigma$ la réflexion d'axe $\Delta$ passant par $O$. Sachant que $\sigma$ a pour écriture $z'=\frac{1+i}{\sqrt2}\bar z$, déterminer un angle $\varphi\in\,]0\,;\frac\pi2[$ tel que $\Delta$ soit dirigée par le vecteur d'affixe $e^{i\varphi}$.`, {
      answer: nb('pi/8'),
      hints: [L`La réflexion d'axe dirigé par $e^{i\varphi}$ s'écrit $z'=e^{2i\varphi}\bar z$.`, L`Écris $\frac{1+i}{\sqrt2}$ sous forme exponentielle.`],
      solution: L`La réflexion d'axe $(O,e^{i\varphi})$ s'écrit $z'=e^{2i\varphi}\bar z$. Ici $\frac{1+i}{\sqrt2}=e^{i\pi/4}$, donc $2\varphi=\frac\pi4$ et $\varphi=\frac\pi8$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`Partie A : on considère l'équation différentielle $(E)$ : $y'=-y+1$. Parties B et C : on étudie la fonction $f$ définie sur $\mathbb R$ par $f(x)=x-1+e^{-x}$ ; $\mathcal C$ est sa courbe et $\Delta$ la droite d'équation $y=x-1$.`,
    [
      q('A.1', 0.25, ['ana.5'], L`Déterminer la solution constante de $(E)$.`, {
        answer: nb(1),
        hints: [L`Si $y=k$, alors $y'=0$.`],
        solution: L`$0=-k+1$ : la fonction constante égale à 1 est solution.`,
      }),
      q('A.2', 1, ['ana.5', 'ana.3'], L`Résoudre $(E)$ et déterminer la solution $g$ telle que $g(0)=0$.`, {
        answer: expr('1-e^(-x)', { label: '$g(x)=$' }),
        hints: [L`Solutions : celles de $y'=-y$, plus la solution constante.`, L`Utilise $g(0)=0$ pour trouver la constante.`],
        solution: L`Les solutions sont $y=Ce^{-x}+1$, $C\in\mathbb R$. $g(0)=C+1=0$ donne $C=-1$ : $g(x)=1-e^{-x}$.`,
      }),
      q('A.3', 0.5, ['ana.3'], L`Étudier le signe de $g(x)$.`, {
        answer: choix([L`$g(x)\ge0\iff x\ge0$`, L`$g(x)\ge0\iff x\le0$`, L`$g(x)>0$ pour tout $x$`], 0),
        hints: [L`$1-e^{-x}\ge0\iff e^{-x}\le1$.`],
        solution: L`$g(x)\ge0\iff e^{-x}\le1\iff-x\le0\iff x\ge0$.`,
      }),
      q('B.1', 0.25, ['ana.2'], L`Vérifier que $f'(x)=g(x)$ pour tout réel $x$.`, {
        solution: L`$f'(x)=1-e^{-x}=g(x)$.`,
      }),
      q('B.2', 1, ['ana.6'], L`En déduire les variations de $f$ et son minimum.`, {
        answer: nb(0),
        hints: [L`Le signe de $f'$ est celui de $g$ (question A.3).`],
        solution: L`$f'=g$ : $f$ est décroissante sur $]-\infty\,;0]$ et croissante sur $[0\,;+\infty[$. Son minimum est $f(0)=0-1+1=0$.`,
      }),
      q('B.3', 0.5, ['ana.3', 'ana.6'], L`En déduire que, pour tout réel $x$, $e^{-x}\ge1-x$.`, {
        solution: L`$f(x)\ge f(0)=0$, soit $x-1+e^{-x}\ge0$, c'est-à-dire $e^{-x}\ge1-x$.`,
      }),
      q('B.4', 1, ['ana.1', 'ana.6'], L`Déterminer la limite de $f$ en $+\infty$ et montrer que $\Delta$ est asymptote à $\mathcal C$ en $+\infty$.`, {
        solution: L`$x-1\to+\infty$ et $e^{-x}\to0$ : $\lim_{+\infty}f=+\infty$. De plus $f(x)-(x-1)=e^{-x}\to0$ : $\Delta$ est asymptote oblique en $+\infty$.`,
      }),
      q('B.5', 0.25, ['ana.6'], L`Étudier la position de $\mathcal C$ par rapport à $\Delta$.`, {
        answer: choix([L`$\mathcal C$ est au-dessus de $\Delta$`, L`$\mathcal C$ est au-dessous de $\Delta$`, L`elles se coupent en $x=0$`], 0),
        hints: [L`Quel est le signe de $f(x)-(x-1)$ ?`],
        solution: L`$f(x)-(x-1)=e^{-x}>0$ : $\mathcal C$ est strictement au-dessus de $\Delta$.`,
      }),
      q('B.6', 1, ['ana.1', 'ana.3'], L`Déterminer les limites en $-\infty$ de $f(x)$ et de $\dfrac{f(x)}{x}$, puis interpréter graphiquement.`, {
        answer: choix([L`branche parabolique de direction $(Oy)$`, L`asymptote $y=x-1$`, L`asymptote horizontale`], 0),
        hints: [L`Écris $f(x)=e^{-x}\left(1+(x-1)e^{x}\right)$ ; en $-\infty$, $xe^x\to0$.`],
        solution: L`$f(x)=e^{-x}\left(1+(x-1)e^x\right)$ ; en $-\infty$, $(x-1)e^x\to0$ et $e^{-x}\to+\infty$ : $f\to+\infty$. $\dfrac{f(x)}{x}=1-\dfrac1x+\dfrac{e^{-x}}{x}\to-\infty$ : branche parabolique de direction $(Oy)$.`,
      }),
      q('B.7', 0.5, ['ana.2'], L`Déterminer une équation de la tangente à $\mathcal C$ au point d'abscisse 1. Donner $y=\ldots$`, {
        answer: expr('(1-1/e)*(x-1)+1/e', { label: '$y=$' }),
        hints: [L`$f(1)=e^{-1}$ et $f'(1)=g(1)$.`],
        solution: L`$f(1)=\frac1e$ et $f'(1)=1-\frac1e$ : $y=\left(1-\frac1e\right)(x-1)+\frac1e$.`,
      }),
      q('B.8', 0.5, ['ana.6'], L`Tracer $\Delta$ et $\mathcal C$ dans un même repère.`, {
        solution: L`Minimum $f(0)=0$ (tangente horizontale à l'origine) ; $\mathcal C$ est au-dessus de $\Delta$ et s'en rapproche en $+\infty$ ; en $-\infty$, branche parabolique de direction $(Oy)$. Tangente au point d'abscisse 1 tracée à l'aide de B.7.`,
      }),
      q('C.1', 1, ['ana.4'], L`Pour $t>0$, on note $\mathcal A(t)$ l'aire du domaine limité par $\mathcal C$, $\Delta$ et les droites $x=0$ et $x=t$. Exprimer $\mathcal A(t)$ en fonction de $t$.`, {
        answer: expr('1-e^(-t)', { variable: 't', domain: [0.2, 4], label: '$\\mathcal A(t)=$' }),
        hints: [L`$\mathcal A(t)=\displaystyle\int_0^t\left(f(x)-(x-1)\right)dx$.`],
        solution: L`$\mathcal A(t)=\displaystyle\int_0^te^{-x}\,dx=\left[-e^{-x}\right]_0^t=1-e^{-t}$.`,
      }),
      q('C.2', 0.5, ['ana.1'], L`Déterminer la limite de $\mathcal A(t)$ quand $t$ tend vers $+\infty$.`, {
        answer: nb(1),
        hints: [L`$e^{-t}\to0$.`],
        solution: L`$\lim_{t\to+\infty}\mathcal A(t)=1$ : le domaine infini a une aire finie, égale à 1.`,
      }),
      q('C.3', 0.5, ['ana.3'], L`Pour quelle valeur de $t$ a-t-on $\mathcal A(t)=\frac12$ ?`, {
        answer: nb('ln(2)'),
        hints: [L`Résous $e^{-t}=\frac12$ en appliquant $\ln$.`],
        solution: L`$1-e^{-t}=\frac12\iff e^{-t}=\frac12\iff t=\ln2$.`,
      }),
      q('C.4', 0.5, ['ana.4'], L`Calculer $\displaystyle\int_0^1f(x)\,dx$.`, {
        answer: nb('1/2-1/e'),
        hints: [L`Une primitive de $f$ est $\frac{x^2}2-x-e^{-x}$.`],
        solution: L`$\displaystyle\int_0^1f(x)\,dx=\left[\frac{x^2}2-x-e^{-x}\right]_0^1=\frac12-1-\frac1e+1=\frac12-\frac1e\approx0{,}132$.`,
      }),
      q('C.5', 0.75, ['alg.4', 'ana.4'], L`Pour tout entier naturel $n$, on pose $u_n=\mathcal A(n+1)-\mathcal A(n)$ (avec $\mathcal A(0)=0$). Exprimer $u_n$ en fonction de $n$, montrer que $(u_n)$ est géométrique, puis retrouver la limite de $u_0+u_1+\dots+u_n$.`, {
        answer: expr('e^(-n)(1-1/e)', { variable: 'n', domain: [0, 5], label: '$u_n=$' }),
        hints: [L`Utilise l'expression de $\mathcal A(t)$ obtenue en C.1.`],
        solution: L`$u_n=\left(1-e^{-(n+1)}\right)-\left(1-e^{-n}\right)=e^{-n}\left(1-\frac1e\right)$ : géométrique de raison $\frac1e$. La somme vaut $\mathcal A(n+1)=1-e^{-(n+1)}\to1$, ce qui confirme C.2.`,
      }),
    ],
    { 0: 'Partie A : équation différentielle', 3: 'Partie B : étude de f', 11: 'Partie C : une aire infinie' },
  ),
])
