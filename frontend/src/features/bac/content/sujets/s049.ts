import { L, choix, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S049 = sujet(49, 'Bac blanc : population de jeunes et d’adultes (matrice), famille de cercles, tirs au but et fonction x + ln(x/(x + 1))', 2, [
  partie('Exercice 1', 4, L`Dans une réserve, on compte chaque année les jeunes antilopes $J_n$ et les adultes $A_n$ (en individus). Chaque adulte donne en moyenne 3 jeunes par an ; la moitié des jeunes survit et devient adulte ; la moitié des adultes survit. Ainsi $J_{n+1}=3A_n$ et $A_{n+1}=\frac12J_n+\frac12A_n$, avec $J_0=A_0=100$. On note $X_n=\begin{pmatrix}J_n\\A_n\end{pmatrix}$.`, [
    q('1', 0.5, ['alg.5'], L`Écrire la matrice $M$ telle que $X_{n+1}=MX_n$, puis calculer $X_1$ et $X_2$. Donner $A_2$.`, {
      answer: nbs(['$A_2=$'], [200]),
      hints: [L`Lis les coefficients de $J_n$ et $A_n$ dans les deux relations.`],
      solution: L`$X_1=\begin{pmatrix}300\\100\end{pmatrix}$, $X_2=\begin{pmatrix}300\\200\end{pmatrix}$.`,
    }),
    q('2', 0.75, ['alg.5'], L`On pose $P=\begin{pmatrix}2&3\\1&-1\end{pmatrix}$. Calculer $P^{-1}$ et vérifier que $P^{-1}MP=D$ avec $D=\begin{pmatrix}3/2&0\\0&-1\end{pmatrix}$.`, {
      solution: L`$\det P=-5$, $P^{-1}=\frac15\begin{pmatrix}1&3\\1&-2\end{pmatrix}$. $MP=\begin{pmatrix}3&-3\\3/2&1\end{pmatrix}$ et $P^{-1}MP=\frac15\begin{pmatrix}15/2&0\\0&-5\end{pmatrix}=D$.`,
    }),
    q('3', 0.75, ['alg.5', 'alg.4'], L`Démontrer par récurrence que $M^n=PD^nP^{-1}$ pour tout entier $n\ge1$.`, {
      solution: L`$M=PDP^{-1}$. Si $M^n=PD^nP^{-1}$, alors $M^{n+1}=PD^nP^{-1}PDP^{-1}=PD^{n+1}P^{-1}$.`,
    }),
    q('4', 0.75, ['alg.5'], L`En écrivant $X_0=80\begin{pmatrix}2\\1\end{pmatrix}-20\begin{pmatrix}3\\-1\end{pmatrix}$, démontrer que $A_n=80\left(\frac32\right)^n+20(-1)^n$, puis calculer $A_6$.`, {
      answer: nbs(['$A_6=$'], ['931.25']),
      hints: [L`$\begin{pmatrix}2\\1\end{pmatrix}$ et $\begin{pmatrix}3\\-1\end{pmatrix}$ sont les colonnes de $P$ : $M$ les multiplie par $\frac32$ et par $-1$.`],
      solution: L`$X_n=80\left(\frac32\right)^n\begin{pmatrix}2\\1\end{pmatrix}-20(-1)^n\begin{pmatrix}3\\-1\end{pmatrix}$. Donc $A_n=80\left(\frac32\right)^n+20(-1)^n$ et $A_6=80\times\frac{729}{64}+20=931{,}25$ (environ 931 adultes).`,
    }),
    q('5', 0.75, ['alg.5', 'ana.1'], L`On a de même $J_n=160\left(\frac32\right)^n-60(-1)^n$. Déterminer la limite de $\dfrac{J_n}{A_n}$ et interpréter.`, {
      answer: nb(2),
      hints: [L`Divise numérateur et dénominateur par $\left(\frac32\right)^n$.`],
      solution: L`$\frac{J_n}{A_n}=\frac{160-60(-2/3)^n}{80+20(-2/3)^n}\to\frac{160}{80}=2$ : à long terme, il y a deux jeunes pour un adulte, et la population croît de 50 % par an.`,
    }),
    q('6', 0.5, ['alg.5'], L`Un garde a perdu le comptage initial mais connaît $X_1=\begin{pmatrix}300\\100\end{pmatrix}$. Résoudre $MX_0=\begin{pmatrix}300\\100\end{pmatrix}$ et donner $J_0$.`, {
      answer: nb(100),
      hints: [L`La première ligne donne directement $A_0$.`],
      solution: L`$3A_0=300$ donc $A_0=100$, puis $\frac12J_0+50=100$, $J_0=100$ : on retrouve $X_0$ ($M$ est inversible, $\det M=-\frac32$).`,
    }),
  ]),

  partie('Exercice 2', 3, L`Dans un repère orthonormé, pour tout réel $m$, on note $\mathcal C_m$ l'ensemble des points $M(x\,;y)$ tels que $x^2+y^2-2mx+2(m-1)y-4=0$.`, [
    q('1', 0.5, ['geo.5'], L`Démontrer que $\mathcal C_m$ est un cercle ; donner son centre et son rayon pour $m=0$.`, {
      answer: nbs(['$x$ du centre', '$y$ du centre', 'rayon'], [0, 1, 'sqrt(5)']),
      hints: [L`Forme canonique : $(x-m)^2+(y+m-1)^2=\ldots$`],
      solution: L`$(x-m)^2+(y-(1-m))^2=m^2+(1-m)^2+4>0$ : cercle de centre $(m\,;1-m)$. Pour $m=0$ : centre $(0\,;1)$, rayon $\sqrt5$.`,
    }),
    q('2', 0.75, ['geo.5', 'alg.1'], L`En écrivant l'équation sous la forme $(x^2+y^2-2y-4)+2m(y-x)=0$, démontrer que tous les cercles $\mathcal C_m$ passent par deux points fixes $P$ et $Q$. Donner leurs abscisses.`, {
      answer: nbs(['', ''], [-1, 2], true),
      hints: [L`Un point fixe vérifie l'équation pour toutes les valeurs de $m$.`],
      solution: L`Il faut $y=x$ et $x^2+y^2-2y-4=0$, soit $2x^2-2x-4=0$ : $x=2$ ou $x=-1$. $P(2\,;2)$ et $Q(-1\,;-1)$.`,
    }),
    q('3', 0.5, ['geo.5'], L`Déterminer l'ensemble des centres des cercles $\mathcal C_m$, et vérifier que c'est la médiatrice de $[PQ]$.`, {
      answer: expr('1-x', { label: '$y=$' }),
      hints: [L`Le centre est $(m\,;1-m)$.`],
      solution: L`Droite $y=1-x$. Elle passe par le milieu $\left(\frac12\,;\frac12\right)$ de $[PQ]$ et est orthogonale à $\overrightarrow{PQ}(-3\,;-3)$.`,
    }),
    q('4', 0.75, ['geo.5', 'alg.1'], L`Déterminer le cercle de la famille de plus petit rayon. Donner ce rayon et justifier qu'il s'agit du cercle de diamètre $[PQ]$.`, {
      answer: nb('3/sqrt(2)'),
      hints: [L`Minimise $m^2+(1-m)^2+4$.`],
      solution: L`$2m^2-2m+5$ est minimal pour $m=\frac12$ : $r^2=\frac92$, $r=\frac3{\sqrt2}$. Son centre est le milieu de $[PQ]$ et $PQ=3\sqrt2=2r$.`,
    }),
    q('5', 0.5, ['geo.5'], L`Démontrer qu'aucun cercle $\mathcal C_m$ ne passe par l'origine $O$.`, {
      solution: L`En $O$, le premier membre vaut $-4\ne0$, quel que soit $m$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Fanta réussit chaque tir au but avec la probabilité 0,8, indépendamment des autres. Elle tire 10 fois ; $X$ est le nombre de tirs réussis.`, [
    q('1', 0.25, ['alg.7'], L`Justifier que $X$ suit une loi binomiale dont on donnera les paramètres.`, {
      solution: L`Dix répétitions indépendantes d'une épreuve à deux issues (succès de probabilité 0,8) : $X\sim\mathcal B(10\,;0{,}8)$.`,
    }),
    q('2', 0.75, ['alg.7'], L`Calculer $P(X=8)$ à $10^{-3}$ près.`, {
      answer: nb('0.302'),
      hints: [L`$\binom{10}8=45$.`],
      solution: L`$45\times0{,}8^8\times0{,}2^2\approx0{,}302$.`,
    }),
    q('3', 0.5, ['alg.7'], L`Calculer $P(X\ge9)$ à $10^{-3}$ près.`, {
      answer: nb('0.376'),
      hints: [L`$P(X=9)+P(X=10)$.`],
      solution: L`$10\times0{,}8^9\times0{,}2+0{,}8^{10}\approx0{,}268+0{,}107=0{,}376$.`,
    }),
    q('4', 0.75, ['alg.7'], L`Démontrer que $\dfrac{P(X=k+1)}{P(X=k)}=\dfrac{4(10-k)}{k+1}$ pour $0\le k\le9$, et en déduire la valeur de $k$ la plus probable.`, {
      answer: nb(8),
      hints: [L`Simplifie le quotient des coefficients binomiaux ; compare le rapport à 1.`],
      solution: L`$\frac{\binom{10}{k+1}}{\binom{10}k}=\frac{10-k}{k+1}$ et $\frac{0{,}8}{0{,}2}=4$. Le rapport est $\ge1\iff40-4k\ge k+1\iff k\le7{,}8$ : les probabilités croissent jusqu'à $k=8$, puis décroissent. Valeur la plus probable : 8.`,
    }),
    q('5', 0.75, ['alg.7', 'ana.3'], L`Fanta tire maintenant jusqu'à son premier échec. Démontrer que la probabilité que ses $n$ premiers tirs soient tous réussis est $0{,}8^n$, puis déterminer le plus petit $n$ pour lequel cette probabilité est inférieure à 0,1.`, {
      answer: nb(11),
      hints: [L`Indépendance des tirs, puis logarithme (attention au signe de $\ln0{,}8$).`],
      solution: L`Les $n$ succès sont indépendants : probabilité $0{,}8^n$. $0{,}8^n<0{,}1\iff n>\frac{\ln0{,}1}{\ln0{,}8}\approx10{,}3$ : $n=11$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $]0\,;+\infty[$ par $f(x)=x+\ln\left(\dfrac x{x+1}\right)$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.5, ['ana.1', 'ana.3'], L`Déterminer les limites de $f$ en $0$ et en $+\infty$.`, {
        solution: L`En $0^+$ : $\frac x{x+1}\to0^+$, donc $f\to-\infty$. En $+\infty$ : $\frac x{x+1}\to1$, $\ln\to0$, donc $f\to+\infty$.`,
      }),
      q('A.2', 0.75, ['ana.2', 'ana.3'], L`Démontrer que $f'(x)=1+\dfrac1{x(x+1)}$ et dresser le tableau de variations de $f$.`, {
        solution: L`$\ln\frac x{x+1}=\ln x-\ln(x+1)$, donc $f'(x)=1+\frac1x-\frac1{x+1}=1+\frac1{x(x+1)}>0$ : $f$ est strictement croissante de $-\infty$ à $+\infty$.`,
      }),
      q('A.3', 1, ['ana.1', 'ana.6'], L`Démontrer que la droite $\Delta$ : $y=x$ est asymptote à $\mathcal C$ en $+\infty$ et étudier la position relative.`, {
        answer: choix([L`$\mathcal C$ est au-dessous de $\Delta$`, L`$\mathcal C$ est au-dessus de $\Delta$`, L`elles se coupent une fois`], 0),
        hints: [L`Étudie le signe de $f(x)-x$ : compare $\frac x{x+1}$ à 1.`],
        solution: L`$f(x)-x=\ln\frac x{x+1}\to0$ ; et $0<\frac x{x+1}<1$ donne $f(x)-x<0$ : $\mathcal C$ est au-dessous de $\Delta$.`,
      }),
      q('A.4', 0.75, ['ana.6'], L`Calculer $f''(x)$ et en déduire la convexité de $f$.`, {
        answer: choix(['concave', 'convexe', 'change de convexité'], 0),
        hints: [L`Dérive $\frac1{x(x+1)}=\frac1{x^2+x}$.`],
        solution: L`$f''(x)=-\frac{2x+1}{(x^2+x)^2}<0$ : $f$ est concave.`,
      }),
      q('A.5', 1, ['ana.1'], L`Démontrer que l'équation $f(x)=0$ a une unique solution $\alpha$, et que $\alpha=\ln\left(1+\frac1\alpha\right)$. Donner $\alpha$ à $10^{-3}$ près.`, {
        answer: nb('0.806'),
        hints: [L`Bijection ; puis balaie avec un pas de $10^{-3}$ à partir de $0{,}80$.`],
        solution: L`$f$ continue strictement croissante de $]0\,;+\infty[$ sur $\mathbb R$ : unique $\alpha$. $f(\alpha)=0\iff\alpha=\ln\frac{\alpha+1}\alpha$. $f(0{,}80)\approx-0{,}011<0<f(0{,}81)\approx0{,}006$ : en affinant, $f(0{,}806)<0<f(0{,}807)$, donc $\alpha\approx0{,}806$.`,
      }),
      q('A.6', 0.5, ['ana.2'], L`Déterminer la tangente $T$ à $\mathcal C$ au point d'abscisse 1.`, {
        answer: expr('1.5x-0.5-ln(2)', { label: '$y=$' }),
        hints: [L`$f(1)=1-\ln2$, $f'(1)=\frac32$.`],
        solution: L`$y=\frac32(x-1)+1-\ln2=\frac32x-\frac12-\ln2$.`,
      }),
      q('A.7', 0.5, ['ana.6'], L`Tracer $\Delta$, $T$ et $\mathcal C$.`, {
        solution: L`$\mathcal C$ monte depuis $-\infty$ (asymptote verticale $x=0$), coupe l'axe en $\alpha\approx0{,}81$, reste sous $T$ (concavité) et sous $\Delta$, dont elle se rapproche.`,
      }),
      q('B.1', 0.5, ['ana.3'], L`On admet que, pour tout $t>0$, $\dfrac t{1+t}\le\ln(1+t)\le t$. En déduire que, pour $x>0$, $\dfrac1{x+1}\le\ln\left(1+\dfrac1x\right)\le\dfrac1x$.`, {
        solution: L`Avec $t=\frac1x>0$ : $\frac{1/x}{1+1/x}=\frac1{x+1}$.`,
      }),
      q('B.2', 0.75, ['ana.4'], L`Pour $n\ge1$, on note $\mathcal A_n=\displaystyle\int_1^n\bigl(x-f(x)\bigr)dx$ l'aire entre $\Delta$ et $\mathcal C$. Vérifier que $H(x)=(x+1)\ln(x+1)-x\ln x$ est une primitive de $x-f(x)$, puis calculer $\mathcal A_2$.`, {
        answer: nb('3*ln(3)-4*ln(2)'),
        hints: [L`$x-f(x)=\ln(x+1)-\ln x$.`],
        solution: L`$H'(x)=\ln(x+1)+1-\ln x-1=\ln(x+1)-\ln x$. $\mathcal A_2=H(2)-H(1)=3\ln3-2\ln2-2\ln2=3\ln3-4\ln2\approx0{,}52$ u.a.`,
      }),
      q('B.3', 1, ['ana.4', 'ana.1'], L`Démontrer que $\ln\dfrac{n+1}2\le\mathcal A_n\le\ln n$. En déduire la limite de $\mathcal A_n$.`, {
        answer: choix([L`$+\infty$`, '0', L`$\ln2$`], 0),
        hints: [L`Intègre l'encadrement de B.1 entre 1 et $n$.`],
        solution: L`$x-f(x)=\ln\left(1+\frac1x\right)$. Par croissance de l'intégrale : $\left[\ln(x+1)\right]_1^n\le\mathcal A_n\le\left[\ln x\right]_1^n$, d'où l'encadrement ; comme $\ln\frac{n+1}2\to+\infty$, $\mathcal A_n\to+\infty$ : l'aire totale est infinie bien que $\mathcal C$ s'approche de $\Delta$.`,
      }),
      q('C.1', 0.5, ['ana.1'], L`Justifier que $f$ admet une bijection réciproque $g$ définie sur $\mathbb R$. Que vaut $g(0)$ ?`, {
        solution: L`$f$ est continue et strictement croissante de $]0\,;+\infty[$ sur $\mathbb R$ ; $g(0)=\alpha$.`,
      }),
      q('C.2', 0.75, ['ana.2'], L`Calculer $g(1-\ln2)$ et $g'(1-\ln2)$.`, {
        answer: nbs(['$g(1-\\ln2)=$', '$g\'(1-\\ln2)=$'], [1, '2/3']),
        hints: [L`$g'(f(a))=\dfrac1{f'(a)}$.`],
        solution: L`$f(1)=1-\ln2$ donc $g(1-\ln2)=1$ et $g'(1-\ln2)=\frac1{f'(1)}=\frac23$.`,
      }),
      q('C.3', 0.5, ['alg.4', 'ana.3'], L`Exprimer $S_n=f(1)+f(2)+\cdots+f(n)$ en fonction de $n$.`, {
        answer: expr('n(n+1)/2-ln(n+1)', { variable: 'n', domain: [1, 20], label: '$S_n=$' }),
        hints: [L`La somme des logarithmes se télescope.`],
        solution: L`$\sum\ln\frac k{k+1}=\ln\frac1{n+1}$ (produit télescopique) : $S_n=\frac{n(n+1)}2-\ln(n+1)$.`,
      }),
      q('C.4', 1, ['ana.3', 'alg.1'], L`À l'aide de B.1, démontrer que $x-\dfrac1x\le f(x)\le x-\dfrac1{x+1}$ pour $x>0$. En déduire que $\dfrac{\sqrt5-1}2\le\alpha\le1$.`, {
                hints: [L`$f(x)=x-\ln\left(1+\frac1x\right)$ ; applique l'encadrement en $x=\alpha$.`],
        solution: L`$f(x)=x-\ln\left(1+\frac1x\right)$, d'où l'encadrement. En $\alpha$ : $\alpha-\frac1\alpha\le0$ donne $\alpha\le1$, et $0\le\alpha-\frac1{\alpha+1}$ donne $\alpha^2+\alpha-1\ge0$, soit $\alpha\ge\frac{\sqrt5-1}2\approx0{,}618$. (On a bien $\alpha\approx0{,}806$.)`,
      }),
    ],
    { 0: 'Partie A : étude de f', 7: 'Partie B : aire entre la courbe et son asymptote', 10: 'Partie C : réciproque et somme' },
  ),
])
