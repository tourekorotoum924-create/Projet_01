import { L, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S097 = sujet(97, 'Bac blanc : image d’une droite par z ↦ z² (une parabole de foyer O), nombre de diviseurs d’un entier, problème des trois portes et fonction (x − 1)eˣ/(x + 1)', 2, [
  partie('Exercice 1', 4, L`Le plan complexe est rapporté à un repère orthonormé direct d'origine $O$. À tout point $M$ d'affixe $z$, on associe le point $M'$ d'affixe $z'=z^2$. On note $\Delta$ la droite d'équation $x=1$.`, [
    q('1', 0.75, ['alg.2', 'geo.2'], L`Soit $M$ un point de $\Delta$, d'affixe $z=1+iy$. Exprimer les coordonnées $(X\,;Y)$ de $M'$ en fonction de $y$ ; donner $X$ pour $y=3$.`, {
      answer: nb(-8),
      hints: [L`Développe $(1+iy)^2$.`],
      solution: L`$z'=1-y^2+2iy$ : $X=1-y^2$ et $Y=2y$. Pour $y=3$ : $X=-8$ (et $Y=6$).`,
    }),
    q('2', 0.75, ['geo.6', 'geo.2'], L`Démontrer que, lorsque $M$ décrit $\Delta$, le point $M'$ décrit la courbe $\mathcal P$ d'équation $X=1-\dfrac{Y^2}4$. Préciser la nature de $\mathcal P$, son sommet et son foyer.`, {
      answer: nbs(['abscisse du sommet', 'abscisse du foyer'], [1, 0]),
      hints: [L`Élimine $y$ ; écris l'équation sous la forme $Y^2=2p(\ldots)$.`],
      solution: L`$y=\frac Y2$ donne $X=1-\frac{Y^2}4$ ; réciproquement tout point de $\mathcal P$ est l'image de $1+i\frac Y2$. $Y^2=-4(X-1)$ : parabole de sommet $(1\,;0)$, d'axe $(Ox)$, de paramètre $p=2$, tournée vers les $X$ négatifs ; foyer à la distance $\frac p2=1$ du sommet : c'est $O$.`,
    }),
    q('3', 0.75, ['geo.6', 'alg.2'], L`Déterminer la directrice $\mathcal D$ de $\mathcal P$, puis vérifier par le calcul que pour $M$ sur $\Delta$, $OM'=d(M',\mathcal D)=1+y^2$.`, {
      answer: nbs(['abscisse de la directrice'], [2]),
      hints: [L`$OM'=|z^2|=|z|^2$.`],
      solution: L`$\mathcal D$ est symétrique du foyer par rapport au sommet : $X=2$. $OM'=|z|^2=1+y^2$ et $d(M',\mathcal D)=2-X=2-(1-y^2)=1+y^2$.`,
    }),
    q('4', 0.5, ['geo.2', 'alg.3'], L`Déterminer l'image par $z\mapsto z^2$ du cercle de centre $O$ et de rayon 2 ; donner son rayon.`, {
      answer: nb(4),
      hints: [L`Écris $z=2e^{i\theta}$.`],
      solution: L`$z=2e^{i\theta}$ donne $z^2=4e^{2i\theta}$ ; quand $\theta$ décrit $\mathbb R$, $2\theta$ aussi : c'est le cercle de centre $O$ et de rayon 4.`,
    }),
    q('5', 0.75, ['alg.2', 'geo.1'], L`Pour $z\ne0$ et $z\ne1$, démontrer que les points $O$, $M$ et $M'$ sont alignés si et seulement si $z$ est réel.`, {
      hints: [L`$O$, $M$, $M'$ alignés si et seulement si $\frac{z'}z$ est réel.`],
      solution: L`$O$, $M$, $M'$ sont alignés si et seulement si $\frac{z^2}z=z$ est réel : $M$ est sur l'axe des réels.`,
    }),
    q('6', 0.5, ['geo.6', 'alg.2'], L`Soit $a>0$. Démontrer que l'image de la droite d'équation $x=a$ par $z\mapsto z^2$ est la parabole d'équation $Y^2=-4a^2\left(X-a^2\right)$, de foyer $O$. Donner l'abscisse de sa directrice pour $a=2$.`, {
      answer: nb(8),
      hints: [L`Reprends le calcul de la question 1 avec $z=a+iy$.`],
      solution: L`$z^2=a^2-y^2+2iay$ : $Y=2ay$ et $X=a^2-\frac{Y^2}{4a^2}$. Sommet $(a^2\,;0)$, paramètre $p=2a^2$ : le foyer est à la distance $a^2$ du sommet, en $O$ ; directrice $X=2a^2$, soit $X=8$ pour $a=2$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Pour un entier $n\ge1$, on note $\tau(n)$ le nombre de ses diviseurs positifs. On admet que si $n=p_1^{a_1}\cdots p_k^{a_k}$ (décomposition en facteurs premiers), alors $\tau(n)=(a_1+1)\cdots(a_k+1)$.`, [
    q('1', 0.5, ['arith.4', 'arith.1'], L`Justifier la formule lorsque $n=p^aq^b$ ($p$, $q$ premiers distincts), puis calculer $\tau(720)$.`, {
      answer: nb(30),
      hints: [L`Un diviseur de $p^aq^b$ s'écrit $p^\alpha q^\beta$ avec $0\le\alpha\le a$ et $0\le\beta\le b$.`],
      solution: L`Les diviseurs sont les $p^\alpha q^\beta$, $0\le\alpha\le a$, $0\le\beta\le b$ (unicité de la décomposition) : $(a+1)(b+1)$ choix. $720=2^4\times3^2\times5$ : $\tau=5\times3\times2=30$.`,
    }),
    q('2', 0.75, ['arith.4'], L`Démontrer que $\tau(n)$ est impair si et seulement si $n$ est un carré parfait.`, {
      hints: [L`Un produit d'entiers est impair si et seulement si chaque facteur l'est.`],
      solution: L`$\tau(n)$ impair $\iff$ chaque $a_i+1$ est impair $\iff$ chaque $a_i$ est pair $\iff$ $n=\left(p_1^{a_1/2}\cdots p_k^{a_k/2}\right)^2$.`,
    }),
    q('3', 0.75, ['arith.4'], L`Démontrer qu'un entier a exactement 10 diviseurs si et seulement s'il s'écrit $p^9$ ou $p^4q$ ($p$, $q$ premiers distincts). Déterminer le plus petit d'entre eux.`, {
      answer: nb(48),
      hints: [L`Décompose 10 en produit de facteurs supérieurs ou égaux à 2.`],
      solution: L`$10=10$ ou $2\times5$ : $n=p^9$ ou $n=p^4q$. Les plus petits sont $2^9=512$ et $2^4\times3=48$ (contre $3^4\times2=162$) : le plus petit est 48.`,
    }),
    q('4', 0.5, ['arith.4', 'arith.1'], L`Combien d'entiers compris entre 1 et 2 026 ont un nombre impair de diviseurs ?`, {
      answer: nb(45),
      hints: [L`Utilise la question 2 : compte les carrés parfaits inférieurs ou égaux à 2 026.`],
      solution: L`Ce sont les carrés $1^2,\dots,45^2$ ($45^2=2\,025\le2\,026<46^2$) : 45 entiers.`,
    }),
    q('5', 0.5, ['arith.4'], L`Déterminer le plus petit entier ayant exactement 12 diviseurs.`, {
      answer: nb(60),
      hints: [L`$12=12=6\times2=4\times3=3\times2\times2$ : compare les plus petits candidats de chaque forme.`],
      solution: L`Formes possibles : $p^{11}$, $p^5q$, $p^3q^2$, $p^2qr$. Plus petits : $2^{11}$, $2^5\times3=96$, $2^3\times3^2=72$, $2^2\times3\times5=60$ : c'est 60.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Dans un jeu, une voiture est cachée derrière l'une de trois portes, au hasard. Fanta choisit la porte 1. Le présentateur, qui sait où est la voiture, ouvre alors une autre porte derrière laquelle il n'y a pas la voiture ; s'il a le choix entre les portes 2 et 3, il choisit au hasard. On note $V_k$ l'événement « la voiture est derrière la porte $k$ » et $O_3$ l'événement « le présentateur ouvre la porte 3 ».`, [
    q('1', 0.75, ['alg.7'], L`Donner $P_{V_1}(O_3)$, $P_{V_2}(O_3)$ et $P_{V_3}(O_3)$, puis calculer $P(O_3)$.`, {
      answer: nb('1/2'),
      hints: [L`Formule des probabilités totales avec la partition $V_1$, $V_2$, $V_3$.`],
      solution: L`$P_{V_1}(O_3)=\frac12$, $P_{V_2}(O_3)=1$, $P_{V_3}(O_3)=0$. $P(O_3)=\frac13\left(\frac12+1+0\right)=\frac12$.`,
    }),
    q('2', 0.75, ['alg.7'], L`Le présentateur ouvre la porte 3. Calculer la probabilité que la voiture soit derrière la porte 2, puis derrière la porte 1.`, {
      answer: nbs(['$P_{O_3}(V_2)$', '$P_{O_3}(V_1)$'], ['2/3', '1/3']),
      hints: [L`$P_{O_3}(V_2)=\frac{P(V_2\cap O_3)}{P(O_3)}$.`],
      solution: L`$P_{O_3}(V_2)=\frac{\frac13\times1}{\frac12}=\frac23$ et $P_{O_3}(V_1)=\frac{\frac13\times\frac12}{\frac12}=\frac13$.`,
    }),
    q('3', 0.5, ['alg.7'], L`Fanta a-t-elle intérêt à changer de porte ? Justifier.`, {
      hints: [L`Compare les deux probabilités obtenues.`],
      solution: L`Oui : en changeant, elle gagne avec la probabilité $\frac23$, contre $\frac13$ si elle garde la porte 1 (de même si la porte 2 est ouverte, par symétrie).`,
    }),
    q('4', 0.5, ['alg.7'], L`Fanta joue 10 parties indépendantes en changeant toujours de porte. Calculer la probabilité qu'elle gagne au moins 8 fois (arrondie à $10^{-3}$).`, {
      answer: nb('0.299'),
      hints: [L`Le nombre de victoires suit une loi binomiale de paramètres $10$ et $\frac23$.`],
      solution: L`$P(X\ge8)=\binom{10}8\left(\frac23\right)^8\left(\frac13\right)^2+10\left(\frac23\right)^9\frac13+\left(\frac23\right)^{10}=\frac{45\times256+10\times512+1\,024}{3^{10}}=\frac{17\,664}{59\,049}\approx0{,}299$.`,
    }),
    q('5', 0.5, ['alg.7'], L`Avec $n\ge3$ portes, Fanta choisit une porte ; le présentateur ouvre une porte sans voiture parmi les autres ; Fanta change alors pour l'une des $n-2$ portes restantes, au hasard. Démontrer que sa probabilité de gagner vaut $\dfrac{n-1}{n(n-2)}$, et la calculer pour $n=4$.`, {
      answer: nb('3/8'),
      hints: [L`Distingue selon que la voiture est derrière la porte choisie au départ ou non.`],
      solution: L`Si la voiture est derrière la première porte (probabilité $\frac1n$), changer fait perdre. Sinon (probabilité $\frac{n-1}n$), la voiture est parmi les $n-2$ portes restantes et Fanta la trouve avec la probabilité $\frac1{n-2}$. Total : $\frac{n-1}{n(n-2)}$ ; pour $n=4$ : $\frac38$, contre $\frac14$ sans changer.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $\mathbb R\setminus\{-1\}$ par $f(x)=\dfrac{x-1}{x+1}\,e^x$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.75, ['ana.1', 'ana.3'], L`Déterminer les limites de $f$ en $-\infty$, en $+\infty$, et à gauche et à droite de $-1$. Interpréter graphiquement.`, {
        hints: [L`En $-\infty$, $\frac{x-1}{x+1}\to1$ ; en $-1$, étudie le signe de $x+1$.`],
        solution: L`En $-\infty$ : $\frac{x-1}{x+1}\to1$, $e^x\to0$ : $f\to0$ (asymptote $y=0$). En $+\infty$ : $f\to+\infty$. En $-1$ : $x-1\to-2$, $e^x\to e^{-1}$ ; $\lim_{-1^-}f=+\infty$, $\lim_{-1^+}f=-\infty$ : asymptote $x=-1$.`,
      }),
      q('A.2', 0.5, ['ana.2'], L`Démontrer que $f'(x)=\dfrac{(x^2+1)\,e^x}{(x+1)^2}$ et dresser le tableau de variations de $f$.`, {
        hints: [L`$\left(\frac{x-1}{x+1}\right)'=\frac2{(x+1)^2}$.`],
        solution: L`$f'(x)=e^x\left(\frac2{(x+1)^2}+\frac{x-1}{x+1}\right)=e^x\frac{2+x^2-1}{(x+1)^2}=\frac{(x^2+1)e^x}{(x+1)^2}>0$ : $f$ croît de 0 à $+\infty$ sur $]-\infty\,;-1[$, et de $-\infty$ à $+\infty$ sur $]-1\,;+\infty[$, en s'annulant en 1.`,
      }),
      q('A.3', 0.75, ['ana.3'], L`Démontrer que pour tout $x\notin\{-1\,;1\}$, $f(x)\times f(-x)=1$.`, {
        hints: [L`Calcule $f(-x)$ et simplifie les signes.`],
        solution: L`$f(-x)=\frac{-x-1}{-x+1}e^{-x}=\frac{x+1}{x-1}e^{-x}$, donc $f(x)f(-x)=\frac{x-1}{x+1}\cdot\frac{x+1}{x-1}\cdot e^0=1$.`,
      }),
      q('A.4', 0.5, ['ana.2'], L`Déterminer la tangente $T$ à $\mathcal C$ au point d'abscisse 0.`, {
        answer: expr('x-1', { label: '$y=$' }),
        hints: [L`Utilise $y=f'(0)(x-0)+f(0)$.`],
        solution: L`$y=x-1$.`,
      }),
      q('A.5', 0.75, ['ana.1', 'ana.6'], L`Discuter, suivant le réel $m$, le nombre de solutions de l'équation $f(x)=m$.`, {
        hints: [L`Utilise le tableau de variations sur chacun des deux intervalles.`],
        solution: L`Sur $]-\infty\,;-1[$, $f$ est une bijection sur $]0\,;+\infty[$ ; sur $]-1\,;+\infty[$, une bijection sur $\mathbb R$. Si $m\le0$ : une solution (dans $]-1\,;1]$) ; si $m>0$ : deux solutions, une dans chaque intervalle.`,
      }),
      q('A.6', 0.75, ['ana.6', 'ana.3'], L`Démontrer que $f(x)-(x-1)=\dfrac{(x-1)\left(e^x-1-x\right)}{x+1}$, puis étudier la position de $\mathcal C$ par rapport à sa tangente $T$.`, {
        hints: [L`$e^x-1-x\ge0$, nul seulement en 0 ; dresse un tableau de signes avec $x-1$ et $x+1$.`],
        solution: L`$\frac{(x-1)e^x}{x+1}-(x-1)=\frac{(x-1)(e^x-x-1)}{x+1}$. Le facteur $e^x-1-x$ est positif, nul seulement en 0. $\mathcal C$ est au-dessus de $T$ sur $]-\infty\,;-1[$ et sur $]1\,;+\infty[$, au-dessous sur $]-1\,;1[$ (et la touche en $x=0$), et coupe $T$ en $(1\,;0)$.`,
      }),
      q('A.7', 0.5, ['ana.6'], L`Tracer $\mathcal C$, ses asymptotes et $T$.`, {
        solution: L`À gauche de $-1$, la courbe monte de l'asymptote $y=0$ vers $+\infty$ ; à droite, elle monte de $-\infty$, passe par $(0\,;-1)$ (tangente $T$) et $(1\,;0)$, puis croît très vite.`,
      }),
      q('B.1', 1, ['ana.1', 'ana.3'], L`En déduire que l'équation $f(x)=1$ admet exactement deux solutions $\alpha<-1$ et $\beta>1$, et démontrer que $\alpha=-\beta$.`, {
        hints: [L`Si $f(\beta)=1$, calcule $f(-\beta)$ grâce à A.3.`],
        solution: L`D'après A.5 avec $m=1$ : deux solutions, et celle de $]-1\,;+\infty[$ est $>1$ car $f\le0$ sur $]-1\,;1]$. Comme $f(-\beta)=\frac1{f(\beta)}=1$ et $-\beta<-1$, l'unicité sur $]-\infty\,;-1[$ donne $\alpha=-\beta$.`,
      }),
      q('B.2', 0.75, ['ana.3'], L`Démontrer que pour $x>1$ : $f(x)=1\iff x=\psi(x)$, où $\psi(x)=\dfrac{e^x+1}{e^x-1}$.`, {
        hints: [L`$f(x)=1\iff(x-1)e^x=x+1$ ; regroupe les termes en $x$.`],
        solution: L`$(x-1)e^x=x+1\iff x\left(e^x-1\right)=e^x+1\iff x=\frac{e^x+1}{e^x-1}$ (car $e^x-1\ne0$).`,
      }),
      q('B.3', 0.75, ['ana.2', 'ana.6'], L`Démontrer que $\psi'(x)=-\dfrac2{e^x+e^{-x}-2}$, que $\psi$ envoie l'intervalle $J=[1{,}5\,;1{,}6]$ dans lui-même, et que $|\psi'(x)|\le\dfrac34$ sur $J$.`, {
        hints: [L`Divise numérateur et dénominateur de $\frac{-2e^x}{(e^x-1)^2}$ par $e^x$ ; $e^x+e^{-x}$ croît sur $[0\,;+\infty[$.`],
        solution: L`$\psi'(x)=\frac{e^x(e^x-1)-e^x(e^x+1)}{(e^x-1)^2}=\frac{-2e^x}{(e^x-1)^2}=-\frac2{e^x-2+e^{-x}}<0$. $\psi$ décroît : $\psi(J)=[\psi(1{,}6)\,;\psi(1{,}5)]\approx[1{,}506\,;1{,}574]\subset J$. Le dénominateur croît, donc $|\psi'|\le|\psi'(1{,}5)|\approx0{,}74\le\frac34$.`,
      }),
      q('C.1', 0.5, ['alg.4'], L`On pose $u_0=1{,}5$ et $u_{n+1}=\psi(u_n)$. Démontrer que $u_n\in J$ pour tout $n$, et calculer $u_1$ (arrondi à $10^{-3}$).`, {
        answer: nb('1.574'),
        hints: [L`Récurrence, avec B.3.`],
        solution: L`$u_0\in J$ et $\psi(J)\subset J$ : par récurrence, $u_n\in J$. $u_1=\psi(1{,}5)\approx1{,}574$.`,
      }),
      q('C.2', 0.75, ['alg.4', 'ana.2'], L`En utilisant l'inégalité des accroissements finis, démontrer que $|u_{n+1}-\beta|\le\frac34|u_n-\beta|$, puis que $|u_n-\beta|\le0{,}1\times\left(\frac34\right)^n$. En déduire la limite de $(u_n)$.`, {
        hints: [L`$\beta\in J$ et $\psi(\beta)=\beta$.`],
        solution: L`$\beta\in J$ ($f(1{,}5)<1<f(1{,}6)$) et $\psi(\beta)=\beta$ ; $u_n$ et $\beta$ sont dans $J$ où $|\psi'|\le\frac34$ : $|\psi(u_n)-\psi(\beta)|\le\frac34|u_n-\beta|$. Par récurrence, $|u_n-\beta|\le\left(\frac34\right)^n|u_0-\beta|\le0{,}1\left(\frac34\right)^n\to0$ : $u_n\to\beta$.`,
      }),
      q('C.3', 0.5, ['alg.4', 'ana.3'], L`Déterminer le plus petit entier $n$ tel que $0{,}1\times\left(\frac34\right)^n\le10^{-3}$.`, {
        answer: nb(17),
        hints: [L`Passe au logarithme ; attention au signe de $\ln\frac34$.`],
        solution: L`$\left(\frac34\right)^n\le0{,}01\iff n\ge\frac{\ln0{,}01}{\ln0{,}75}\approx16{,}01$ : $n=17$.`,
      }),
      q('C.4', 0.5, ['alg.4'], L`Le calcul donne $u_{17}\approx1{,}5435$. En déduire un encadrement de $\beta$ d'amplitude inférieure à $2\times10^{-3}$, puis des valeurs approchées de $\beta$ et de $\alpha$ arrondies à $10^{-2}$.`, {
        answer: nbs(['$\\beta\\approx$', '$\\alpha\\approx$'], ['1.54', '-1.54']),
        hints: [L`Utilise C.2 avec $n=17$, puis B.1.`],
        solution: L`$|u_{17}-\beta|\le0{,}1\times0{,}75^{17}\approx7{,}5\times10^{-4}<10^{-3}$ donne $1{,}5427\le\beta\le1{,}5443$ : $\beta\approx1{,}54$ et $\alpha=-\beta\approx-1{,}54$ (un calcul plus fin donne $\beta\approx1{,}5434$).`,
      }),
      q('C.5', 0.75, ['ana.4'], L`Démontrer que pour $x\in[0\,;1]$, $(x-1)e^x\le f(x)\le\frac12(x-1)e^x$. Calculer $\displaystyle\int_0^1(x-1)e^x\,dx$ par intégration par parties, et en déduire un encadrement de $\displaystyle\int_0^1f(x)\,dx$.`, {
        answer: nbs(['minorant', 'majorant'], ['2-e', '(2-e)/2']),
        hints: [L`Sur $[0\,;1]$, $x-1\le0$ et $\frac12\le\frac1{x+1}\le1$.`],
        solution: L`$(x-1)e^x\le0$ et $\frac12\le\frac1{x+1}\le1$ donnent l'encadrement. $\int_0^1(x-1)e^x\,dx=\left[(x-1)e^x\right]_0^1-\int_0^1e^x\,dx=1-(e-1)=2-e$. Donc $2-e\le\int_0^1f\le\frac{2-e}2$, soit environ $-0{,}72\le\int_0^1f\le-0{,}36$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 7: 'Partie B : l’équation f(x) = 1', 10: 'Partie C : une suite qui converge vers β' },
  ),
])
