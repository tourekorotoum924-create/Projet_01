import { L, choix, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S072 = sujet(72, 'Bac blanc : hyperbole définie par |MF − MF′| = 4, matrices de la forme (a −b ; b a), équation 1/x + 1/y = 1/6 et équation y′ + 2y = e⁻ˣ', 2, [
  partie('Exercice 1', 4, L`Dans un repère orthonormé, on considère les points $F(-3\,;0)$ et $F'(3\,;0)$, et l'ensemble $\mathcal H$ des points $M(x\,;y)$ tels que $|MF-MF'|=4$.`, [
    q('1', 1, ['geo.6'], L`Soit $M\in\mathcal H$. Calculer $MF^2-MF'^2$ en fonction de $x$. En écrivant $MF-MF'=4\varepsilon$ avec $\varepsilon=\pm1$, démontrer que $MF=\dfrac{\varepsilon(3x+4)}2$, puis que $\dfrac{x^2}4-\dfrac{y^2}5=1$. (On admet la réciproque.)`, {
      hints: [L`$MF^2-MF'^2=(MF-MF')(MF+MF')$ donne $MF+MF'$ ; additionne ensuite les deux relations.`],
      solution: L`$MF^2-MF'^2=(x+3)^2-(x-3)^2=12x$. Donc $MF+MF'=\frac{12x}{4\varepsilon}=3\varepsilon x$ (car $\frac1\varepsilon=\varepsilon$), et $2MF=4\varepsilon+3\varepsilon x$. En élevant au carré : $(x+3)^2+y^2=\frac{(3x+4)^2}4$, soit $4x^2+24x+36+4y^2=9x^2+24x+16$, c'est-à-dire $5x^2-4y^2=20$.`,
    }),
    q('2', 0.5, ['geo.6'], L`Préciser la nature de $\mathcal H$, ses sommets et son excentricité ; donner l'excentricité.`, {
      answer: nb('1.5'),
      hints: [L`$a^2=4$, $b^2=5$ et $c^2=a^2+b^2$.`],
      solution: L`Hyperbole de centre $O$, d'axe focal $(Ox)$, de sommets $(\pm2\,;0)$ ; $c=3$ (les foyers sont bien $F$ et $F'$) et $e=\frac ca=\frac32$.`,
    }),
    q('3', 0.75, ['geo.6'], L`Donner les équations des asymptotes de $\mathcal H$ ; écrire celle de coefficient directeur positif.`, {
      answer: expr('sqrt(5)*x/2', { label: '$y=$' }),
      hints: [L`Les asymptotes ont pour équations $y=\pm\frac bax$.`],
      solution: L`$y=\frac{\sqrt5}2x$ et $y=-\frac{\sqrt5}2x$.`,
    }),
    q('4', 0.5, ['geo.6'], L`Donner l'équation $x=k$ de la directrice $D'$ associée au foyer $F'$, et vérifier la relation $MF'=e\times d(M,D')$ au sommet $S(2\,;0)$.`, {
      answer: nb('4/3'),
      hints: [L`La directrice associée à $F'(c\,;0)$ est la droite $x=\frac{a^2}c$.`],
      solution: L`$D'$ : $x=\frac43$. En $S$ : $SF'=1$ et $d(S,D')=2-\frac43=\frac23$ ; $\frac32\times\frac23=1$.`,
    }),
    q('5', 0.75, ['geo.6'], L`Soit $M_0$ le point de $\mathcal H$ d'abscisse 4 et d'ordonnée positive. On admet que la tangente en $M_0(x_0\,;y_0)$ a pour équation $\dfrac{xx_0}4-\dfrac{yy_0}5=1$. Déterminer $y_0$, puis écrire cette tangente sous la forme $y=\ldots$`, {
      answer: expr('sqrt(15)*(x-1)/3', { label: '$y=$' }),
      hints: [L`Remplace $x=4$ dans l'équation de $\mathcal H$.`],
      solution: L`$y_0^2=5\left(\frac{16}4-1\right)=15$, $y_0=\sqrt{15}$. Tangente : $x-\frac{\sqrt{15}}5y=1$, soit $y=\frac5{\sqrt{15}}(x-1)=\frac{\sqrt{15}}3(x-1)$.`,
    }),
    q('6', 0.5, ['geo.6'], L`Calculer $M_0F$ et $M_0F'$, et vérifier la définition de $\mathcal H$.`, {
      answer: nbs(["$M_0F=$", "$M_0F'=$"], [8, 4]),
      hints: [L`$M_0F^2=(4+3)^2+15$.`],
      solution: L`$M_0F=\sqrt{49+15}=8$ et $M_0F'=\sqrt{1+15}=4$ : $|8-4|=4$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Pour tous réels $a$ et $b$, on note $M(a,b)=\begin{pmatrix}a&-b\\b&a\end{pmatrix}$, $I=M(1,0)$ et $J=M(0,1)$.`, [
    q('1', 0.75, ['alg.5', 'alg.2'], L`Démontrer que $M(a,b)\times M(c,d)=M(ac-bd,\;ad+bc)$. Quel lien y a-t-il avec le produit des complexes $a+ib$ et $c+id$ ?`, {
      solution: L`Le produit vaut $\begin{pmatrix}ac-bd&-(ad+bc)\\ad+bc&ac-bd\end{pmatrix}=M(ac-bd,ad+bc)$. Or $(a+ib)(c+id)=(ac-bd)+i(ad+bc)$ : au produit des matrices correspond le produit des complexes.`,
    }),
    q('2', 0.75, ['alg.5'], L`Vérifier que $M(a,b)=aI+bJ$ et calculer $J^2$. Quel nombre complexe $J$ représente-t-elle ?`, {
      hints: [L`Utilise la question 1 avec $a=c=0$ et $b=d=1$.`],
      solution: L`$aI+bJ=\begin{pmatrix}a&-b\\b&a\end{pmatrix}$. $J^2=M(-1,0)=-I$ : $J$ joue le rôle de $i$.`,
    }),
    q('3', 0.75, ['alg.5', 'alg.3'], L`Soit $A=M\left(1,\sqrt3\right)$. À l'aide de la forme exponentielle de $1+i\sqrt3$, démontrer que $A^6=kI$ et donner $k$.`, {
      answer: nb(64),
      hints: [L`$1+i\sqrt3=2e^{i\pi/3}$.`],
      solution: L`Par la question 1, $A^6=M(x,y)$ avec $x+iy=\left(1+i\sqrt3\right)^6=2^6e^{2i\pi}=64$. Donc $A^6=M(64,0)=64I$.`,
    }),
    q('4', 0.75, ['alg.5'], L`Calculer le déterminant de $M(a,b)$ et en déduire que $M(a,b)$ est inversible si $(a,b)\ne(0,0)$. Donner l'inverse de $M(3,4)$ : préciser ses coefficients de la première ligne.`, {
      answer: nbs(['ligne 1, colonne 1', 'ligne 1, colonne 2'], ['3/25', '4/25']),
      hints: [L`Utilise la formule du déterminant d'une matrice d'ordre 2, puis la question 1 pour vérifier l'inverse.`],
      solution: L`$\det M(a,b)=a^2+b^2>0$ si $(a,b)\ne(0,0)$. $M(a,b)^{-1}=\frac1{a^2+b^2}M(a,-b)$ (vérification par la question 1). $M(3,4)^{-1}=\frac1{25}\begin{pmatrix}3&4\\-4&3\end{pmatrix}$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`On cherche les couples d'entiers naturels non nuls $(x\,;y)$, avec $x\le y$, tels que $\dfrac1x+\dfrac1y=\dfrac16$.`, [
    q('1', 0.75, ['arith.6', 'arith.1'], L`Démontrer que l'équation équivaut à $(x-6)(y-6)=36$.`, {
      hints: [L`Multiplie par $6xy$, puis ajoute 36 aux deux membres.`],
      solution: L`$\frac1x+\frac1y=\frac16\iff6y+6x=xy\iff xy-6x-6y+36=36\iff(x-6)(y-6)=36$.`,
    }),
    q('2', 0.5, ['arith.6'], L`Démontrer que $x>6$ et $y>6$.`, {
      hints: [L`Compare $\frac1x$ à $\frac16$.`],
      solution: L`$\frac1x=\frac16-\frac1y<\frac16$, donc $x>6$ ; de même $y>6$.`,
    }),
    q('3', 1, ['arith.6', 'arith.1'], L`Déterminer tous les couples solutions. Combien y en a-t-il ?`, {
      answer: nb(5),
      hints: [L`$x-6$ et $y-6$ sont deux diviseurs positifs de 36 de produit 36, avec $x-6\le y-6$.`],
      solution: L`$(x-6\,;y-6)\in\{(1,36),(2,18),(3,12),(4,9),(6,6)\}$, d'où $(7\,;42)$, $(8\,;24)$, $(9\,;18)$, $(10\,;15)$, $(12\,;12)$ : cinq couples.`,
    }),
    q('4', 0.75, ['arith.6'], L`Deux robinets remplissent ensemble un réservoir en 6 heures. Seul, le second met deux fois plus de temps que le premier, et chacun met un nombre entier d'heures. Combien d'heures met chacun ?`, {
      answer: nbs(['premier', 'second'], [9, 18]),
      hints: [L`En une heure, un robinet qui remplit seul en $x$ heures remplit $\frac1x$ du réservoir.`],
      solution: L`$\frac1x+\frac1y=\frac16$ avec $y=2x$ : parmi les couples de la question 3, seul $(9\,;18)$ convient (et $\frac1x+\frac1{2x}=\frac3{2x}=\frac16$ donne bien $x=9$).`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère l'équation différentielle $(E)$ : $y'+2y=e^{-x}$, où $y$ est une fonction dérivable sur $\mathbb R$.`,
    [
      q('A.1', 0.5, ['ana.5'], L`Déterminer le réel $a$ tel que la fonction $x\mapsto ae^{-x}$ soit solution de $(E)$, et donner cette solution.`, {
        answer: expr('e^(-x)', { label: '$y=$' }),
        hints: [L`Remplace dans $(E)$ et identifie.`],
        solution: L`$-ae^{-x}+2ae^{-x}=ae^{-x}=e^{-x}$ : $a=1$.`,
      }),
      q('A.2', 0.75, ['ana.5'], L`Démontrer que $y$ est solution de $(E)$ si et seulement si $y-e^{-x}$ est solution de $y'+2y=0$. En déduire les solutions de $(E)$.`, {
        solution: L`Avec $z=y-e^{-x}$ : $z'+2z=y'+e^{-x}+2y-2e^{-x}=(y'+2y)-e^{-x}$, nul si et seulement si $y$ est solution. Donc $z=Ce^{-2x}$ et $y(x)=e^{-x}+Ce^{-2x}$.`,
      }),
      q('A.3', 0.25, ['ana.5'], L`Déterminer la solution $f$ de $(E)$ telle que $f(0)=0$.`, {
        answer: expr('e^(-x)-e^(-2x)', { label: '$f(x)=$' }),
        hints: [L`$f(0)=1+C$.`],
        solution: L`$C=-1$ : $f(x)=e^{-x}-e^{-2x}$.`,
      }),
      q('B.1', 0.5, ['ana.1', 'ana.3'], L`On note $\mathcal C$ la courbe de $f$. Déterminer les limites de $f$ en $+\infty$ et en $-\infty$.`, {
        hints: [L`En $-\infty$, factorise par $e^{-2x}$.`],
        solution: L`En $+\infty$ : $f\to0$ (asymptote $y=0$). En $-\infty$ : $f(x)=e^{-2x}\left(e^x-1\right)$, avec $e^{-2x}\to+\infty$ et $e^x-1\to-1$ : $f\to-\infty$.`,
      }),
      q('B.2', 0.75, ['ana.2', 'ana.3'], L`Démontrer que $f'(x)=e^{-2x}\left(2-e^x\right)$, dresser le tableau de variations de $f$ et donner son maximum.`, {
        answer: nb('0.25'),
        hints: [L`$f'$ s'annule quand $e^x=2$.`],
        solution: L`$f'(x)=-e^{-x}+2e^{-2x}=e^{-2x}(2-e^x)$ : $f$ croît sur $]-\infty\,;\ln2]$ et décroît ensuite. Maximum $f(\ln2)=\frac12-\frac14=\frac14$.`,
      }),
      q('B.3', 0.25, ['ana.3'], L`Étudier le signe de $f(x)$.`, {
        hints: [L`$f(x)=e^{-2x}(e^x-1)$.`],
        solution: L`$e^{-2x}>0$ : $f(x)$ a le signe de $e^x-1$. $f<0$ sur $]-\infty\,;0[$, $f(0)=0$, $f>0$ sur $]0\,;+\infty[$.`,
      }),
      q('B.4', 0.75, ['ana.6'], L`Calculer $f''(x)$ et démontrer que $\mathcal C$ admet un unique point d'inflexion $I$ ; donner ses coordonnées.`, {
        answer: nbs(['abscisse', 'ordonnée'], ['ln(4)', '3/16']),
        hints: [L`Dérive $f'$, puis factorise par $e^{-2x}$.`],
        solution: L`$f''(x)=e^{-x}-4e^{-2x}=e^{-2x}(e^x-4)$ change de signe en $\ln4$ : $f$ est concave sur $]-\infty\,;\ln4]$, convexe ensuite. $f(\ln4)=\frac14-\frac1{16}=\frac3{16}$ : $I\left(\ln4\,;\frac3{16}\right)$.`,
      }),
      q('B.5', 0.25, ['ana.2'], L`Déterminer la tangente à $\mathcal C$ à l'origine.`, {
        answer: expr('x', { label: '$y=$' }),
        hints: [L`Utilise $y=f'(0)(x-0)+f(0)$.`],
        solution: L`$f'(0)=1$ et $f(0)=0$ : $y=x$.`,
      }),
      q('B.6', 0.25, ['ana.1', 'ana.6'], L`Déterminer la limite de $\dfrac{f(x)}x$ en $-\infty$ et interpréter.`, {
        answer: choix([L`branche parabolique de direction $(Oy)$`, L`asymptote oblique`, L`branche parabolique de direction $(Ox)$`], 0),
        hints: [L`$f(x)$ et $x$ tendent tous deux vers $-\infty$ ; écris $\frac{f(x)}x=\frac{e^{-2x}}x\left(e^x-1\right)$.`],
        solution: L`Avec $X=-x\to+\infty$ : $\frac{e^{-2x}}x=-\frac{e^{2X}}X\to-\infty$, et $e^x-1\to-1$ : $\frac{f(x)}x\to+\infty$. Branche parabolique de direction $(Oy)$.`,
      }),
      q('B.7', 1, ['ana.2', 'ana.6'], L`On pose $g(x)=f(x)-x$. En posant $X=e^{-x}$, démontrer que $g'(x)=(2X+1)(X-1)$, puis étudier la position de $\mathcal C$ par rapport à sa tangente à l'origine.`, {
        hints: [L`$g'(x)=-e^{-x}+2e^{-2x}-1$ ; étudie le signe de $X-1$ selon le signe de $x$.`],
        solution: L`$g'(x)=2X^2-X-1=(2X+1)(X-1)$. $2X+1>0$ et $X-1>0\iff x<0$ : $g$ croît sur $]-\infty\,;0]$ et décroît ensuite ; son maximum est $g(0)=0$. Donc $g\le0$ : $\mathcal C$ est au-dessous de sa tangente $y=x$, qu'elle touche seulement à l'origine.`,
      }),
      q('B.8', 0.5, ['ana.6'], L`Tracer $\mathcal C$ et sa tangente à l'origine.`, {
        solution: L`$\mathcal C$ part de $-\infty$ en $-\infty$ en croissant, passe par l'origine avec la pente 1, atteint $\left(\ln2\,;\frac14\right)\approx(0{,}69\,;0{,}25)$, passe par $I(1{,}39\,;0{,}19)$ puis décroît vers l'axe des abscisses.`,
      }),
      q('C.1', 1, ['ana.3', 'alg.1'], L`Soit $m\in\left]0\,;\frac14\right[$. En posant $X=e^{-x}$, démontrer que l'équation $f(x)=m$ admet exactement deux solutions $x_1<x_2$, et que $x_1+x_2=-\ln m$.`, {
        hints: [L`$f(x)=m\iff X^2-X+m=0$ avec $X>0$ ; pense au produit des racines.`],
        solution: L`$f(x)=X-X^2$, donc $f(x)=m\iff X^2-X+m=0$. Le discriminant $1-4m$ est strictement positif : deux racines $X_1$, $X_2$ de somme 1 et de produit $m>0$, donc toutes deux strictement positives. Chacune donne une unique solution $x=-\ln X$. Et $x_1+x_2=-\ln(X_1X_2)=-\ln m$.`,
      }),
      q('C.2', 0.25, ['ana.3', 'alg.1'], L`Résoudre l'équation $f(x)=\dfrac3{16}$.`, {
        answer: nbs(['$x_1=$', '$x_2=$'], ['ln(4/3)', 'ln(4)'], true),
        hints: [L`Pose $X=e^{-x}$ comme en C.1.`],
        solution: L`$X=\frac14$ ou $X=\frac34$, d'où $x=\ln4$ ou $x=\ln\frac43$ ; on vérifie $\ln4+\ln\frac43=\ln\frac{16}3=-\ln\frac3{16}$.`,
      }),
      q('C.3', 0.5, ['ana.4', 'ana.1'], L`Pour $\lambda>0$, calculer l'aire $\mathcal A(\lambda)$ du domaine compris entre $\mathcal C$, l'axe des abscisses et les droites $x=0$ et $x=\lambda$, puis sa limite quand $\lambda\to+\infty$ ; donner cette limite.`, {
        answer: nb('0.5'),
        hints: [L`$f\ge0$ sur $[0\,;\lambda]$ ; une primitive de $e^{-2x}$ est $-\frac12e^{-2x}$.`],
        solution: L`$\mathcal A(\lambda)=\left[-e^{-x}+\frac12e^{-2x}\right]_0^\lambda=\frac12-e^{-\lambda}+\frac12e^{-2\lambda}\to\frac12$.`,
      }),
      q('C.4', 0.75, ['ana.3', 'ana.6'], L`Démontrer que $1-e^{-x}\le x$ pour tout réel $x$, puis que $f(x)\le xe^{-x}$ pour tout $x\ge0$.`, {
        hints: [L`Étudie $x\mapsto x-1+e^{-x}$.`],
        solution: L`$h(x)=x-1+e^{-x}$ : $h'(x)=1-e^{-x}$ s'annule en 0, $h$ y atteint son minimum $h(0)=0$, donc $h\ge0$. Alors $f(x)=e^{-x}\left(1-e^{-x}\right)\le xe^{-x}$, car $e^{-x}>0$.`,
      }),
      q('C.5', 0.75, ['alg.4', 'ana.1'], L`On pose $u_k=f(k)$ et $S_n=u_0+u_1+\cdots+u_n$. Exprimer $S_n$ à l'aide de deux sommes géométriques et déterminer la limite de $(S_n)$.`, {
        answer: nb('e/(e^2-1)'),
        hints: [L`$u_k=\left(e^{-1}\right)^k-\left(e^{-2}\right)^k$.`],
        solution: L`$S_n=\frac{1-e^{-(n+1)}}{1-e^{-1}}-\frac{1-e^{-2(n+1)}}{1-e^{-2}}\to\frac e{e-1}-\frac{e^2}{e^2-1}=\frac{e(e+1)-e^2}{e^2-1}=\frac e{e^2-1}\approx0{,}43$.`,
      }),
      q('C.6', 1, ['ana.3', 'ana.1'], L`Avec les notations de C.1, démontrer que $x_2-x_1=\ln\dfrac{1+\sqrt{1-4m}}{1-\sqrt{1-4m}}$, puis déterminer la limite de $x_2-x_1$ quand $m\to0$. Interpréter graphiquement.`, {
        hints: [L`$x_1$ correspond à la plus grande racine $X$, car $x=-\ln X$ est décroissante en $X$.`],
        solution: L`$X_1=\frac{1+\sqrt{1-4m}}2$ donne $x_1=-\ln X_1$, et $X_2=\frac{1-\sqrt{1-4m}}2$ donne $x_2$. Donc $x_2-x_1=\ln\frac{X_1}{X_2}$. Quand $m\to0$, $X_2\to0^+$ et $X_1\to1$ : $x_2-x_1\to+\infty$. Les deux points de $\mathcal C$ d'ordonnée $m$ s'écartent : à gauche ils s'approchent de l'origine, à droite ils partent vers $+\infty$ le long de l'asymptote.`,
      }),
    ],
    { 0: 'Partie A : l’équation différentielle', 3: 'Partie B : étude de f', 11: 'Partie C : équations, aire et somme' },
  ),
])
