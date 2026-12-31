import { L, choix, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S056 = sujet(56, 'Bac blanc : restes chinois par Bézout, barycentre dans l’espace, loi de Laplace et fonction x e^(1/x)', 2, [
  partie('Exercice 1', 4, L`Kamissa range ses mangues. Par paquets de 5, il en reste 2 ; par paquets de 7, il en reste 3. On note $N$ le nombre de mangues.`, [
    q('1', 0.5, ['arith.5'], L`Traduire l'énoncé par deux congruences vérifiées par $N$.`, {
      solution: L`$N\equiv2\ [5]$ et $N\equiv3\ [7]$.`,
    }),
    q('2', 0.75, ['arith.3'], L`Justifier que 5 et 7 sont premiers entre eux et trouver des entiers $u$ et $v$ tels que $5u+7v=1$ avec $u=3$.`, {
      answer: nbs(['$u=$', '$v=$'], [3, -2]),
      hints: [L`Remplace $u$ par 3 et résous en $v$.`],
      solution: L`5 et 7 sont premiers distincts. $15+7v=1$ donne $v=-2$ (théorème de Bézout).`,
    }),
    q('3', 0.75, ['arith.3', 'arith.5'], L`On pose $N_0=2\times7v+3\times5u$. Calculer $N_0$ et vérifier qu'il convient.`, {
      answer: nb(17),
      hints: [L`$7v\equiv1\ [5]$ et $5u\equiv1\ [7]$.`],
      solution: L`$N_0=2\times(-14)+3\times15=17$. $17=3\times5+2$ et $17=2\times7+3$ : il convient. (En effet $7v=1-5u\equiv1\ [5]$ et $7v\equiv0\ [7]$, de même pour $5u$.)`,
    }),
    q('4', 1, ['arith.3', 'arith.5'], L`Démontrer que $N$ convient si et seulement si $N\equiv17\ [35]$.`, {
      solution: L`Si $N$ convient, $N-17$ est divisible par 5 et par 7. Comme $N-17=5a$ et 7 divise $5a$ avec 7 premier avec 5, 7 divise $a$ (Gauss) : 35 divise $N-17$. Réciproquement, si $N=17+35k$, alors $N\equiv17\equiv2\ [5]$ et $N\equiv17\equiv3\ [7]$.`,
    }),
    q('5', 0.5, ['arith.1'], L`Kamissa a entre 100 et 200 mangues. Combien de valeurs sont possibles ?`, {
      answer: nb(3),
      hints: [L`$100\le17+35k\le200$.`],
      solution: L`$k\in\{3\,;4\,;5\}$ : $122$, $157$, $192$, soit trois valeurs.`,
    }),
    q('6', 0.5, ['arith.5'], L`Par paquets de 3, il lui reste une mangue. Combien a-t-elle de mangues ?`, {
      answer: nb(157),
      hints: [L`Teste les trois valeurs modulo 3.`],
      solution: L`$122\equiv2$, $157\equiv1$, $192\equiv0\ [3]$ : elle a 157 mangues.`,
    }),
  ]),

  partie('Exercice 2', 3, L`L'espace est muni d'un repère orthonormé. On considère $A(3\,;0\,;0)$, $B(0\,;3\,;0)$, $C(0\,;0\,;3)$ et $G$ le barycentre de $(A,1)$, $(B,1)$, $(C,2)$.`, [
    q('1', 0.5, ['geo.4', 'geo.3'], L`Calculer les coordonnées de $G$.`, {
      answer: nbs(['$x_G=$', '$y_G=$', '$z_G=$'], ['3/4', '3/4', '3/2']),
      hints: [L`$G=\frac{A+B+2C}4$ coordonnée par coordonnée.`],
      solution: L`$G\left(\frac34\,;\frac34\,;\frac32\right)$.`,
    }),
    q('2', 0.75, ['geo.4', 'geo.3'], L`Démontrer que, pour tout point $M$ de l'espace, $MA^2+MB^2+2MC^2=4MG^2+22{,}5$. En déduire l'ensemble $\mathcal S$ des points $M$ tels que $MA^2+MB^2+2MC^2=31{,}5$ et donner son rayon.`, {
      answer: nb('1.5'),
      hints: [L`Écris $\overrightarrow{MA}=\overrightarrow{MG}+\overrightarrow{GA}$, développe, et utilise $\overrightarrow{GA}+\overrightarrow{GB}+2\overrightarrow{GC}=\vec0$.`],
      solution: L`$MA^2+MB^2+2MC^2=4MG^2+2\overrightarrow{MG}\cdot\left(\overrightarrow{GA}+\overrightarrow{GB}+2\overrightarrow{GC}\right)+GA^2+GB^2+2GC^2=4MG^2+7{,}875+7{,}875+2\times3{,}375=4MG^2+22{,}5$. Donc $4MG^2=9$ : $\mathcal S$ est la sphère de centre $G$ et de rayon $\frac32$.`,
    }),
    q('3', 0.5, ['geo.3'], L`Vérifier que le plan $(ABC)$ a pour équation $x+y+z=3$ et calculer la distance de $O$ à ce plan.`, {
      answer: nb('sqrt(3)'),
      hints: [L`Formule de la distance d'un point à un plan.`],
      solution: L`$A$, $B$, $C$ vérifient l'équation. $d=\frac3{\sqrt3}=\sqrt3$.`,
    }),
    q('4', 0.75, ['geo.4'], L`Soit $I$ le milieu de $[AB]$. Démontrer que $G$ est le milieu de $[IC]$, et en déduire que $G$ appartient au plan $(ABC)$.`, {
      solution: L`$I$ est le barycentre de $(A,1)$, $(B,1)$ ; par associativité, $G$ est celui de $(I,2)$, $(C,2)$ : le milieu de $[IC]$. $I$ et $C$ sont dans $(ABC)$, donc $G$ aussi : $\frac34+\frac34+\frac32=3$.`,
    }),
    q('5', 0.5, ['geo.3'], L`Quelle est l'intersection de $\mathcal S$ avec le plan $(ABC)$ ? Le point $O$ est-il intérieur ou extérieur à $\mathcal S$ ? Justifier.`, {
      answer: choix(['extérieur', 'intérieur', 'sur la sphère'], 0),
      hints: [L`Où se trouve le centre de $\mathcal S$ ? Compare ensuite $OG$ au rayon.`],
      solution: L`Le centre $G$ est dans le plan : c'est le cercle de centre $G$ et de rayon $\frac32$ tracé dans $(ABC)$. $OG^2=\frac9{16}+\frac9{16}+\frac94=\frac{27}8>\frac94$ : $O$ est extérieur à $\mathcal S$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Une variable aléatoire $X$ (une erreur de mesure, en mm) suit la loi de densité $f(x)=ke^{-|x|}$ sur $\mathbb R$.`, [
    q('1', 0.75, ['alg.9', 'ana.4'], L`Calculer $\displaystyle\int_{-a}^ae^{-|x|}dx$ pour $a>0$, puis déterminer $k$.`, {
      answer: nb('0.5'),
      hints: [L`La fonction est paire : intègre sur $[0\,;a]$ et double.`],
      solution: L`$\int_{-a}^a=2\int_0^ae^{-x}dx=2(1-e^{-a})\to2$ quand $a\to+\infty$. Donc $2k=1$, $k=\frac12$.`,
    }),
    q('2', 0.5, ['alg.9'], L`Calculer $P(|X|\le1)$.`, {
      answer: nb('1-e^(-1)'),
      hints: [L`Utilise le calcul de la question 1 avec $a=1$.`],
      solution: L`$\frac12\times2(1-e^{-1})=1-\frac1e\approx0{,}632$.`,
    }),
    q('3', 0.75, ['alg.9', 'alg.7'], L`Calculer $P(X>2\mid X>1)$ et comparer avec $P(X>1\mid X>0)$.`, {
      answer: nb('e^(-1)'),
      hints: [L`Pour $t\ge0$, $P(X>t)=\frac12e^{-t}$.`],
      solution: L`$\frac{\frac12e^{-2}}{\frac12e^{-1}}=e^{-1}$, et $P(X>1\mid X>0)=\frac{\frac12e^{-1}}{\frac12}=e^{-1}$ : même valeur (absence de mémoire sur les valeurs positives).`,
    }),
    q('4', 0.5, ['alg.9', 'ana.3'], L`Déterminer le réel $a>0$ tel que $P(|X|\le a)=0{,}9$.`, {
      answer: nb('ln(10)'),
      hints: [L`$1-e^{-a}=0{,}9$.`],
      solution: L`$e^{-a}=0{,}1$, $a=\ln10\approx2{,}30$ mm.`,
    }),
    q('5', 0.5, ['alg.9'], L`Justifier que $E(X)=0$.`, {
      solution: L`$x\mapsto xf(x)$ est impaire, et $\int_0^ax\times\frac12e^{-x}dx=\frac12\left(1-(a+1)e^{-a}\right)\to\frac12$ : l'espérance existe, et par imparité $E(X)=\frac12-\frac12=0$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $]0\,;+\infty[$ par $f(x)=xe^{1/x}$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.75, ['ana.1', 'ana.3'], L`En posant $X=\frac1x$, déterminer la limite de $f$ en $0$. Interpréter.`, {
        answer: choix([L`$+\infty$`, '0', '1'], 0),
        hints: [L`$f(x)=\dfrac{e^X}X$.`],
        solution: L`Quand $x\to0^+$, $X\to+\infty$ et $\frac{e^X}X\to+\infty$ (croissances comparées) : asymptote verticale $x=0$.`,
      }),
      q('A.2', 0.25, ['ana.1'], L`Déterminer la limite de $f$ en $+\infty$.`, {
        solution: L`$e^{1/x}\to1$ et $x\to+\infty$ : $f\to+\infty$.`,
      }),
      q('A.3', 0.75, ['ana.2', 'ana.3'], L`Démontrer que $f'(x)=\dfrac{x-1}xe^{1/x}$ et dresser le tableau de variations. Donner le minimum de $f$.`, {
        answer: nb('e'),
        hints: [L`La dérivée de $e^{1/x}$ est $-\frac1{x^2}e^{1/x}$.`],
        solution: L`$f'(x)=e^{1/x}+x\times\left(-\frac1{x^2}\right)e^{1/x}=\left(1-\frac1x\right)e^{1/x}$. Décroissante sur $]0\,;1]$, croissante sur $[1\,;+\infty[$ ; minimum $f(1)=e$.`,
      }),
      q('A.4', 1, ['ana.6', 'ana.3'], L`Démontrer que $e^h\ge1+h$ pour tout réel $h$, puis que $f(x)\ge x+1$ pour tout $x>0$.`, {
        hints: [L`Étudie $k(h)=e^h-1-h$ ; puis prends $h=\frac1x$ et multiplie par $x>0$.`],
        solution: L`$k'(h)=e^h-1$ s'annule en 0 : $k$ a un minimum $k(0)=0$, donc $k\ge0$. Avec $h=\frac1x$ : $e^{1/x}\ge1+\frac1x$, et en multipliant par $x>0$ : $f(x)\ge x+1$.`,
      }),
      q('A.5', 1, ['ana.1', 'ana.6'], L`En admettant que $\dfrac{e^h-1}h\to1$ quand $h\to0$, démontrer que la droite $\Delta$ : $y=x+1$ est asymptote à $\mathcal C$ en $+\infty$. Préciser la position de $\mathcal C$ par rapport à $\Delta$.`, {
        answer: expr('x+1', { label: '$\\Delta$ : $y=$' }),
        hints: [L`Écris l'écart entre $f(x)$ et la droite avec $h=\frac1x$.`],
        solution: L`$f(x)-(x+1)=x\left(e^{1/x}-1\right)-1=\frac{e^h-1}h-1\to0$ quand $x\to+\infty$ ($h\to0^+$). D'après A.4, $\mathcal C$ est au-dessus de $\Delta$.`,
      }),
      q('A.6', 0.75, ['ana.6'], L`Démontrer que $f''(x)=\dfrac{e^{1/x}}{x^3}$ et en déduire la convexité de $f$.`, {
        answer: choix(['convexe', 'concave', 'change de convexité en 1'], 0),
        hints: [L`Dérive le produit $\left(1-\frac1x\right)e^{1/x}$.`],
        solution: L`$f''(x)=\frac1{x^2}e^{1/x}+\left(1-\frac1x\right)\left(-\frac1{x^2}\right)e^{1/x}=\frac{e^{1/x}}{x^3}>0$ : $f$ est convexe.`,
      }),
      q('A.7', 0.5, ['ana.2'], L`Déterminer la tangente à $\mathcal C$ au point d'abscisse 2.`, {
        answer: expr('sqrt(e)/2*x+sqrt(e)', { label: '$y=$' }),
        hints: [L`Calcule $f(2)$ et $f'(2)$.`],
        solution: L`$y=\frac{\sqrt e}2(x-2)+2\sqrt e=\frac{\sqrt e}2x+\sqrt e$.`,
      }),
      q('A.8', 0.5, ['ana.6'], L`Tracer $\Delta$ et $\mathcal C$.`, {
        solution: L`$\mathcal C$ descend de $+\infty$ (asymptote $x=0$) jusqu'à $(1\,;e)$, puis remonte en restant au-dessus de $\Delta$, dont elle se rapproche ; elle est convexe.`,
      }),
      q('B.1', 1, ['ana.1', 'ana.6'], L`Discuter, suivant le réel $m$, le nombre de solutions de l'équation $f(x)=m$. Donner ce nombre pour $m=4$.`, {
        answer: nb(2),
        hints: [L`Compare $m$ au minimum $e$ et applique le théorème des valeurs intermédiaires sur chaque intervalle de monotonie.`],
        solution: L`$m<e$ : aucune ; $m=e$ : une ($x=1$) ; $m>e$ : deux, une dans $]0\,;1[$ et une dans $]1\,;+\infty[$. Pour $m=4>e$ : deux solutions $\alpha<1<\beta$.`,
      }),
      q('B.2', 0.5, ['ana.1'], L`Donner $\beta$ arrondi à $10^{-2}$.`, {
        answer: nb('2.80'),
        hints: [L`Calcule $f(2{,}79)$ et $f(2{,}80)$.`],
        solution: L`$f(2{,}79)\approx3{,}993<4<f(2{,}80)\approx4{,}002$ : $\beta\approx2{,}80$.`,
      }),
      q('B.3', 0.5, ['ana.1'], L`Donner $\alpha$ à $10^{-3}$ près.`, {
        answer: nb('0.464'),
        hints: [L`$f$ est décroissante sur $]0\,;1]$ : commence par $f(0{,}4)$ et $f(0{,}5)$.`],
        solution: L`$f(0{,}4)\approx4{,}87>4>f(0{,}5)\approx3{,}69$ ; en affinant, $f(0{,}464)>4>f(0{,}465)$ : $\alpha\approx0{,}464$.`,
      }),
      q('C.1', 1, ['ana.6', 'ana.3'], L`Démontrer que $e^h\le1+h+h^2$ pour tout $h\in[0\,;1]$.`, {
        hints: [L`Étudie $g(h)=1+h+h^2-e^h$ : $g''(h)=2-e^h$ ; regarde le signe de $g'$ sur $[0\,;1]$.`],
        solution: L`$g'(h)=1+2h-e^h$, $g''(h)=2-e^h$ : $g'$ croît sur $[0\,;\ln2]$ puis décroît. $g'(0)=0$ et $g'(1)=3-e>0$, donc $g'\ge0$ sur $[0\,;1]$ ; $g$ croît depuis $g(0)=0$ : $g\ge0$.`,
      }),
      q('C.2', 0.75, ['alg.4', 'ana.1'], L`On pose $u_n=f(n)-(n+1)$ pour $n\ge1$. Démontrer que $0\le u_n\le\dfrac1n$ et en déduire la limite de $(u_n)$.`, {
        answer: nb(0),
        hints: [L`Applique A.4 et C.1 avec $h=\frac1n$.`],
        solution: L`$u_n=n\left(e^{1/n}-1\right)-1$. Avec $1+\frac1n\le e^{1/n}\le1+\frac1n+\frac1{n^2}$ : $0\le u_n\le\frac1n$. Par les gendarmes, $u_n\to0$.`,
      }),
      q('C.3', 0.25, ['alg.4'], L`À partir de quel rang l'encadrement de C.2 garantit-il $u_n\le0{,}01$ ?`, {
        answer: nb(100),
        hints: [L`$\frac1n\le0{,}01$.`],
        solution: L`$\frac1n\le0{,}01\iff n\ge100$.`,
      }),
      q('C.4', 0.5, ['alg.4', 'ana.6'], L`En étudiant $k(t)=\dfrac{e^t-1}t$ sur $]0\,;1]$ (on admet que $k$ est croissante), démontrer que la suite $n\left(e^{1/n}-1\right)$ est décroissante.`, {
        hints: [L`$n\left(e^{1/n}-1\right)=k\left(\frac1n\right)$.`],
        solution: L`$\frac1{n+1}<\frac1n$ et $k$ croissante : $k\left(\frac1{n+1}\right)\le k\left(\frac1n\right)$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 8: 'Partie B : l’équation f(x) = m', 11: 'Partie C : écart à l’asymptote' },
  ),
])
