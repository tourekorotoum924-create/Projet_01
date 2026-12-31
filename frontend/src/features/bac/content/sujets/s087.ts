import { L, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S087 = sujet(87, 'Bac blanc : population à trois classes d’âge (matrice de Leslie), nombres de Fermat premiers entre eux, deux droites sécantes de l’espace et fonction (ln x)²/x', 2, [
  partie('Exercice 1', 4, L`Une population d'insectes comporte trois classes d'âge : jeunes, adultes, vieux. On note $X_n=\begin{pmatrix}j_n\\a_n\\v_n\end{pmatrix}$ les effectifs l'année $n$, et on admet que $X_{n+1}=LX_n$ avec $L=\begin{pmatrix}0&1&2\\\frac12&0&0\\0&\frac12&0\end{pmatrix}$ (chaque adulte a un petit, chaque vieux en a deux ; la moitié des jeunes et des adultes survivent et passent dans la classe suivante).`, [
    q('1', 0.75, ['alg.8'], L`On part de $X_0=\begin{pmatrix}100\\0\\0\end{pmatrix}$. Calculer $X_1$ et $X_2$ ; donner $X_2$.`, {
      answer: nbs(['$j_2=$', '$a_2=$', '$v_2=$'], [50, 0, 25]),
      hints: [L`Effectue le produit ligne par colonne.`],
      solution: L`$X_1=\begin{pmatrix}0\\50\\0\end{pmatrix}$ et $X_2=LX_1=\begin{pmatrix}50\\0\\25\end{pmatrix}$.`,
    }),
    q('2', 0.75, ['alg.8'], L`Calculer le déterminant de $L$. La matrice $L$ est-elle inversible ?`, {
      answer: nb('0.5'),
      hints: [L`Développe selon la première colonne.`],
      solution: L`$\det L=-\frac12\times\begin{vmatrix}1&2\\\frac12&0\end{vmatrix}=-\frac12\times(-1)=\frac12\ne0$ : $L$ est inversible.`,
    }),
    q('3', 1, ['alg.8'], L`Déterminer tous les vecteurs $X$ tels que $LX=X$ (populations stables). Pour un tel $X$ de première coordonnée 4, donner les deux autres.`, {
      answer: nbs(['$a=$', '$v=$'], [2, 1]),
      hints: [L`Écris le système $(L-I_3)X=0$ et exprime $a$ et $v$ en fonction de $j$.`],
      solution: L`$\begin{cases}-j+a+2v=0\\\frac j2-a=0\\\frac a2-v=0\end{cases}$ donne $a=\frac j2$, $v=\frac j4$, et la première équation est alors vérifiée : $X=t\begin{pmatrix}4\\2\\1\end{pmatrix}$, $t\in\mathbb R$.`,
    }),
    q('4', 0.75, ['alg.8'], L`Quelle population stable compte 700 individus ? Donner le nombre de jeunes.`, {
      answer: nb(400),
      hints: [L`$4t+2t+t=700$.`],
      solution: L`$7t=700$, $t=100$ : $(400\,;200\,;100)$.`,
    }),
    q('5', 0.75, ['alg.8'], L`Vérifier que $L^3=\frac12\left(L+I_3\right)$. En déduire $L^{-1}$ en fonction de $L$ et de $I_3$.`, {
      hints: [L`Calcule $L^2$, puis $L^3$ ; écris ensuite $L\times\left(2L^2-I_3\right)=I_3$.`],
      solution: L`$L^2=\begin{pmatrix}\frac12&1&0\\0&\frac12&1\\\frac14&0&0\end{pmatrix}$ et $L^3=\begin{pmatrix}\frac12&\frac12&1\\\frac14&\frac12&0\\0&\frac14&\frac12\end{pmatrix}=\frac12(L+I_3)$. Donc $2L^3-L=I_3$, soit $L\left(2L^2-I_3\right)=I_3$ et $L^{-1}=2L^2-I_3$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Pour tout entier naturel $n$, on note $F_n=2^{2^n}+1$ (nombres de Fermat) : $F_0=3$, $F_1=5$, $F_2=17$, …`, [
    q('1', 0.5, ['arith.1'], L`Calculer $F_3$ et $F_4$, puis vérifier que $F_0F_1F_2=F_3-2$.`, {
      answer: nbs(['$F_3$', '$F_4$'], [257, 65537]),
      hints: [L`$2^{2^3}=2^8$.`],
      solution: L`$F_3=257$, $F_4=65\,537$ ; $3\times5\times17=255=257-2$.`,
    }),
    q('2', 1, ['arith.1', 'alg.4'], L`Démontrer par récurrence que pour tout $n\ge1$, $F_0F_1\cdots F_{n-1}=F_n-2$.`, {
      hints: [L`$(F_n-2)F_n=\left(2^{2^n}-1\right)\left(2^{2^n}+1\right)$.`],
      solution: L`Pour $n=1$ : $F_0=3=F_1-2$. Si $F_0\cdots F_{n-1}=F_n-2$, alors $F_0\cdots F_n=(F_n-2)F_n=\left(2^{2^n}-1\right)\left(2^{2^n}+1\right)=2^{2^{n+1}}-1=F_{n+1}-2$.`,
    }),
    q('3', 0.75, ['arith.2', 'arith.1'], L`En déduire que deux nombres de Fermat distincts sont premiers entre eux.`, {
      hints: [L`Si $m<n$, un diviseur commun de $F_m$ et $F_n$ divise $F_n-F_0\cdots F_{n-1}$.`],
      solution: L`Soit $m<n$ et $d$ un diviseur commun positif. $d$ divise $F_m$, donc le produit $F_0\cdots F_{n-1}=F_n-2$, et $F_n$ : il divise 2. Or $F_n$ est impair : $d=1$.`,
    }),
    q('4', 0.75, ['arith.4', 'arith.1'], L`Fermat pensait que tous les $F_n$ sont premiers. Vérifier que $F_5=641\times6\,700\,417$. Que peut-on en conclure ? Donner le facteur à trois chiffres de cette décomposition.`, {
      answer: nb(641),
      hints: [L`$F_5=2^{32}+1$ ; effectue le produit.`],
      solution: L`$2^{32}+1=4\,294\,967\,297=641\times6\,700\,417$ : $F_5$ n'est pas premier, il admet le diviseur 641 (Euler, 1732). La conjecture de Fermat est fausse.`,
    }),
  ]),

  partie('Exercice 3', 3, L`L'espace est muni d'un repère orthonormé. On considère la droite $D_1$ passant par $A(1\,;0\,;-1)$ et dirigée par $\vec u(1\,;2\,;1)$, et la droite $D_2$ passant par $B(0\,;4\,;0)$ et dirigée par $\vec v(1\,;-1\,;0)$.`, [
    q('1', 0.75, ['geo.3'], L`Donner une représentation paramétrique de chacune des deux droites, et justifier qu'elles ne sont pas parallèles.`, {
      hints: [L`Deux droites sont parallèles si leurs vecteurs directeurs sont colinéaires.`],
      solution: L`$D_1$ : $(1+t\,;2t\,;-1+t)$, $D_2$ : $(s\,;4-s\,;0)$, $t,s\in\mathbb R$. $\vec u$ et $\vec v$ ne sont pas colinéaires (troisièmes coordonnées 1 et 0, alors que les premières sont égales).`,
    }),
    q('2', 0.75, ['geo.3'], L`Démontrer que $D_1$ et $D_2$ sont sécantes et déterminer les coordonnées de leur point commun $I$.`, {
      answer: nbs(['$x_I=$', '$y_I=$', '$z_I=$'], [2, 2, 0]),
      hints: [L`La troisième coordonnée donne $t$.`],
      solution: L`$-1+t=0$ donne $t=1$, puis $1+t=s$ donne $s=2$ et $2t=4-s$ est vérifiée : $I(2\,;2\,;0)$.`,
    }),
    q('3', 0.75, ['geo.3', 'geo.1'], L`Déterminer un vecteur normal au plan $\mathcal P$ contenant $D_1$ et $D_2$, puis une équation de $\mathcal P$ sous la forme $x+y-3z=d$. Donner $d$.`, {
      answer: nb(4),
      hints: [L`Cherche $\vec n(a\,;b\,;c)$ orthogonal à $\vec u$ et à $\vec v$.`],
      solution: L`$\vec n\cdot\vec v=a-b=0$ et $\vec n\cdot\vec u=a+2b+c=0$ : $\vec n(1\,;1\,;-3)$ convient. $I\in\mathcal P$ : $d=2+2-0=4$.`,
    }),
    q('4', 0.75, ['geo.3'], L`Calculer la distance de l'origine $O$ au plan $\mathcal P$.`, {
      answer: nb('4/sqrt(11)'),
      hints: [L`Formule $\frac{|ax_0+by_0+cz_0-d|}{\sqrt{a^2+b^2+c^2}}$.`],
      solution: L`$\frac{|0+0-0-4|}{\sqrt{1+1+9}}=\frac4{\sqrt{11}}\approx1{,}21$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $]0\,;+\infty[$ par $f(x)=\dfrac{(\ln x)^2}x$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.75, ['ana.1', 'ana.3'], L`Déterminer la limite de $f$ en 0. En écrivant $f(x)=4\left(\dfrac{\ln\sqrt x}{\sqrt x}\right)^2$, déterminer la limite de $f$ en $+\infty$. Interpréter.`, {
        hints: [L`$\ln x=2\ln\sqrt x$ ; pose $X=\sqrt x$.`],
        solution: L`En $0^+$ : $(\ln x)^2\to+\infty$ et $\frac1x\to+\infty$ : $f\to+\infty$ (asymptote $x=0$). $\frac{(2\ln X)^2}{X^2}=4\left(\frac{\ln X}X\right)^2\to0$ : asymptote $y=0$ en $+\infty$.`,
      }),
      q('A.2', 0.75, ['ana.2', 'ana.3'], L`Démontrer que $f'(x)=\dfrac{\ln x\,(2-\ln x)}{x^2}$ et dresser le tableau de variations de $f$. Donner son maximum local.`, {
        answer: nb('4/e^2'),
        hints: [L`$f'$ s'annule en 1 et en $e^2$ ; étudie le signe du produit.`],
        solution: L`$f'(x)=\frac{2\ln x\times\frac1x\times x-(\ln x)^2}{x^2}=\frac{\ln x(2-\ln x)}{x^2}$ : $f$ décroît sur $]0\,;1]$, croît sur $[1\,;e^2]$, décroît ensuite. Minimum $f(1)=0$, maximum local $f(e^2)=\frac4{e^2}\approx0{,}54$.`,
      }),
      q('A.3', 0.75, ['ana.2'], L`Déterminer la tangente $T$ à $\mathcal C$ au point d'abscisse $e$. Que remarque-t-on ?`, {
        answer: expr('x/e^2', { label: '$y=$' }),
        hints: [L`Utilise $y=f'(e)(x-e)+f(e)$.`],
        solution: L`$f(e)=\frac1e$, $f'(e)=\frac{1\times1}{e^2}$ : $y=\frac{x-e}{e^2}+\frac1e=\frac x{e^2}$. $T$ passe par l'origine.`,
      }),
      q('A.4', 0.75, ['ana.6'], L`On admet que $f''(x)=\dfrac{2\left((\ln x)^2-3\ln x+1\right)}{x^3}$. Démontrer que $\mathcal C$ a deux points d'inflexion et donner leurs abscisses.`, {
        answer: nbs(['$x_1=$', '$x_2=$'], ['e^((3-sqrt(5))/2)', 'e^((3+sqrt(5))/2)'], true),
        hints: [L`Pose $X=\ln x$ et résous $X^2-3X+1=0$.`],
        solution: L`$X^2-3X+1=0$ : $X=\frac{3\pm\sqrt5}2$, deux racines simples où $f''$ change de signe : $x=e^{\frac{3-\sqrt5}2}\approx1{,}47$ et $x=e^{\frac{3+\sqrt5}2}\approx13{,}7$.`,
      }),
      q('A.5', 0.5, ['ana.6'], L`Tracer $T$ et $\mathcal C$.`, {
        solution: L`$\mathcal C$ descend depuis $+\infty$ jusqu'à $(1\,;0)$ où elle touche l'axe, remonte jusqu'à $(e^2\,;0{,}54)$ en touchant $T$ en $\left(e\,;\frac1e\right)$, puis redescend lentement vers l'axe des abscisses.`,
      }),
      q('B.1', 0.75, ['ana.4'], L`Calculer $\displaystyle\int_1^ef(x)\,dx$.`, {
        answer: nb('1/3'),
        hints: [L`$f=u'u^2$ avec $u=\ln x$.`],
        solution: L`$\left[\frac{(\ln x)^3}3\right]_1^e=\frac13$.`,
      }),
      q('B.2', 0.75, ['ana.4', 'ana.3'], L`Pour $\lambda>1$, exprimer l'aire $\mathcal A(\lambda)$ du domaine compris entre $\mathcal C$, l'axe des abscisses et les droites $x=1$ et $x=\lambda$. Pour quelle valeur de $\lambda$ vaut-elle 9 ? Quelle est la limite de $\mathcal A(\lambda)$ en $+\infty$ ?`, {
        answer: nb('e^3'),
        hints: [L`Même primitive qu'en B.1.`],
        solution: L`$\mathcal A(\lambda)=\frac{(\ln\lambda)^3}3$. $(\ln\lambda)^3=27\iff\lambda=e^3$. La limite est $+\infty$ : l'aire n'est pas finie, bien que $f$ tende vers 0.`,
      }),
      q('B.3', 0.75, ['ana.1', 'ana.6'], L`Discuter suivant les valeurs du réel $m\ge0$ le nombre de solutions de l'équation $f(x)=m$. Donner ce nombre pour $m=0{,}5$.`, {
        answer: nb(3),
        hints: [L`Compare $m$ au maximum local $\frac4{e^2}\approx0{,}54$, sur chacun des trois intervalles de monotonie.`],
        solution: L`Sur $]0\,;1]$ : de $+\infty$ à 0 ; sur $[1\,;e^2]$ : de 0 à $\frac4{e^2}$ ; sur $[e^2\,;+\infty[$ : de $\frac4{e^2}$ à 0 (exclu). $m=0$ : une ; $0<m<\frac4{e^2}$ : trois ; $m=\frac4{e^2}$ : deux ; $m>\frac4{e^2}$ : une. Pour $m=0{,}5$ : trois.`,
      }),
      q('B.4', 0.75, ['ana.1'], L`Donner, arrondie à $10^{-2}$, la solution de $f(x)=0{,}5$ située dans $]0\,;1[$.`, {
        answer: nb('0.58'),
        hints: [L`$f$ décroît sur $]0\,;1]$ ; procède par balayage.`],
        solution: L`$f(0{,}58)\approx0{,}512>0{,}5>0{,}491\approx f(0{,}585)$ : environ 0,58.`,
      }),
      q('C.1', 0.75, ['ana.3', 'ana.6'], L`En étudiant $h(x)=2\sqrt x-2-\ln x$ sur $[1\,;+\infty[$, démontrer que $0\le\ln x\le2\left(\sqrt x-1\right)$ pour $x\ge1$. En déduire que $f(x)\le4\left(1-\dfrac1{\sqrt x}\right)^2$ pour $x\ge1$.`, {
        hints: [L`$h'(x)=\frac{\sqrt x-1}x$ ; élève ensuite au carré des nombres positifs.`],
        solution: L`$h'(x)=\frac1{\sqrt x}-\frac1x=\frac{\sqrt x-1}x\ge0$ et $h(1)=0$ : $h\ge0$. Donc $(\ln x)^2\le4\left(\sqrt x-1\right)^2$, et en divisant par $x$ : $f(x)\le\frac{4(\sqrt x-1)^2}x=4\left(1-\frac1{\sqrt x}\right)^2$.`,
      }),
      q('C.2', 0.5, ['alg.4'], L`On pose, pour $n\ge1$, $u_n=f(e^n)=n^2e^{-n}$. Démontrer que $\dfrac{u_{n+1}}{u_n}=\dfrac1e\left(1+\dfrac1n\right)^2$, puis que $(u_n)$ est décroissante à partir du rang 2.`, {
        hints: [L`Compare $\left(1+\frac1n\right)^2$ à $e$ selon $n$.`],
        solution: L`$\frac{u_{n+1}}{u_n}=\frac{(n+1)^2}{n^2}e^{-1}$. Pour $n\ge2$, $\left(1+\frac1n\right)^2\le\frac94<e$ : le quotient est inférieur à 1. (Pour $n=1$, $4>e$ : $u_2>u_1$.)`,
      }),
      q('C.3', 0.75, ['ana.3'], L`Déterminer les abscisses des points d'intersection de $\mathcal C$ avec la courbe de $x\mapsto\dfrac1x$.`, {
        answer: nbs(['$x_1=$', '$x_2=$'], ['1/e', 'e'], true),
        hints: [L`$f(x)=\frac1x\iff(\ln x)^2=1$.`],
        solution: L`$\ln x=1$ ou $\ln x=-1$ : $x=e$ ou $x=\frac1e$.`,
      }),
      q('C.4', 0.75, ['ana.4'], L`À l'aide de deux intégrations par parties, calculer $\displaystyle\int_1^e(\ln x)^2\,dx$.`, {
        answer: nb('e-2'),
        hints: [L`Pose $u=(\ln x)^2$ et $v'=1$, puis intègre $\ln x$ de la même façon.`],
        solution: L`$\int_1^e(\ln x)^2dx=\left[x(\ln x)^2\right]_1^e-2\int_1^e\ln x\,dx=e-2\left[x\ln x-x\right]_1^e=e-2(0+1)=e-2$.`,
      }),
      q('C.5', 0.75, ['alg.4', 'ana.1'], L`Démontrer par récurrence que $n^2\le2^{n+2}$ pour tout $n\ge1$. En déduire que $u_n\le4\left(\dfrac2e\right)^n$ et retrouver la limite de $(u_n)$.`, {
        hints: [L`Vérifie $n=1$, 2, 3, puis montre que $(n+1)^2\le2n^2$ pour $n\ge3$.`],
        solution: L`$1\le8$, $4\le16$, $9\le32$. Pour $n\ge3$, $(n+1)^2\le2n^2\iff n^2-2n-1\ge0$, vrai car $n\ge1+\sqrt2$ ; donc si $n^2\le2^{n+2}$, $(n+1)^2\le2^{n+3}$. Alors $u_n=n^2e^{-n}\le4\left(\frac2e\right)^n\to0$ car $0<\frac2e<1$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 5: 'Partie B : aires et équation', 9: 'Partie C : encadrement, suite et intersection' },
  ),
])
