import { L, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S086 = sujet(86, 'Bac blanc : zéros terminaux de 100! en bases dix et douze, inégalité de Cauchy-Schwarz, méthode de Mayer et équation y′ − y = −2x eˣ', 2, [
  partie('Exercice 1', 4, L`Pour un nombre premier $p$ et un entier $n\ge1$, on note $v_p(n!)$ l'exposant de $p$ dans la décomposition en facteurs premiers de $n!=1\times2\times\cdots\times n$. On admet que $v_p(n!)$ est la somme des parties entières $\left[\frac n{p}\right]+\left[\frac n{p^2}\right]+\left[\frac n{p^3}\right]+\cdots$.`, [
    q('1', 0.5, ['arith.4'], L`Calculer $v_5(100!)$.`, {
      answer: nb(24),
      hints: [L`Compte les multiples de 5, puis ceux de 25, jusqu'à 100.`],
      solution: L`$\left[\frac{100}5\right]+\left[\frac{100}{25}\right]=20+4=24$.`,
    }),
    q('2', 0.5, ['arith.4'], L`Calculer $v_2(100!)$ et $v_3(100!)$.`, {
      answer: nbs(['$v_2=$', '$v_3=$'], [97, 48]),
      hints: [L`Continue jusqu'à la plus grande puissance inférieure à 100 : 64 et 81.`],
      solution: L`$v_2=50+25+12+6+3+1=97$ et $v_3=33+11+3+1=48$.`,
    }),
    q('3', 0.75, ['arith.7', 'arith.4'], L`Justifier qu'un entier se termine par exactement $k$ zéros en base dix si et seulement si $10^k$ le divise et $10^{k+1}$ ne le divise pas. En déduire le nombre de zéros par lesquels se termine l'écriture décimale de $100!$.`, {
      hints: [L`$10^k=2^k5^k$ : compare $v_2$ et $v_5$.`],
      solution: L`Écrire $N=\overline{\cdots a00\cdots0}$ avec $k$ zéros et $a\ne0$ revient à $N=10^km$ avec $m$ non divisible par 10. $10^k$ divise $100!$ si et seulement si $k\le v_2$ et $k\le v_5$ : le plus grand $k$ est $\min(97,24)=24$. $100!$ se termine par 24 zéros.`,
    }),
    q('4', 0.75, ['arith.7', 'arith.4'], L`Par combien de zéros se termine l'écriture de $100!$ en base douze ?`, {
      answer: nb(48),
      hints: [L`$12=2^2\times3$ : $12^k$ divise $100!$ si et seulement si $2k\le v_2$ et $k\le v_3$.`],
      solution: L`Comme en base dix, le nombre de zéros est le plus grand $k$ tel que $12^k=2^{2k}3^k$ divise $100!$ : $2k\le97$ et $k\le48$, soit $k=48$.`,
    }),
    q('5', 0.5, ['arith.4'], L`Démontrer que pour tout entier $n\ge2$, $v_5(n!)\le v_2(n!)$, et en déduire que le nombre de zéros terminaux de $n!$ en base dix est $v_5(n!)$.`, {
      hints: [L`Compare, terme à terme, les sommes $\sum\left[\frac n{5^k}\right]$ et $\sum\left[\frac n{2^k}\right]$.`],
      solution: L`$v_p(n!)=\sum_{k\ge1}\left[\frac n{p^k}\right]$ (formule rappelée dans l'énoncé). Comme $5^k\ge2^k$, chaque terme $\left[\frac n{5^k}\right]$ est inférieur ou égal à $\left[\frac n{2^k}\right]$ : $v_5(n!)\le v_2(n!)$. Le nombre de zéros est $\min(v_2,v_5)=v_5(n!)$.`,
    }),
    q('6', 0.5, ['arith.4'], L`Déterminer le plus petit entier $n$ tel que $n!$ se termine par au moins six zéros en base dix.`, {
      answer: nb(25),
      hints: [L`D'après la question 5, le nombre de zéros est $v_5(n!)$ ; cherche quand $v_5$ atteint 6.`],
      solution: L`Le nombre de zéros est $v_5(n!)$. Pour $n\le24$, $v_5\le4$ ; $v_5(25!)=5+1=6$. Donc $n=25$.`,
    }),
    q('7', 0.5, ['arith.4', 'arith.7'], L`Par combien de zéros se termine $2\,026!$ en base dix ?`, {
      answer: nb(505),
      hints: [L`Les puissances de 5 jusqu'à 2 026 sont 5, 25, 125 et 625.`],
      solution: L`$405+81+16+3=505$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Dans le plan muni d'un repère orthonormé, on note $\vec u\cdot\vec v$ le produit scalaire de deux vecteurs.`, [
    q('1', 0.5, ['geo.1'], L`Démontrer que pour tous vecteurs $\vec u$ et $\vec v$, $|\vec u\cdot\vec v|\le\|\vec u\|\,\|\vec v\|$ (inégalité de Cauchy-Schwarz), avec égalité si et seulement si $\vec u$ et $\vec v$ sont colinéaires.`, {
      hints: [L`Pour des vecteurs non nuls, $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos\theta$.`],
      solution: L`Si l'un est nul, c'est clair. Sinon $|\vec u\cdot\vec v|=\|\vec u\|\,\|\vec v\|\,|\cos\theta|\le\|\vec u\|\,\|\vec v\|$, avec égalité si et seulement si $|\cos\theta|=1$, c'est-à-dire $\theta\equiv0\ [\pi]$ : vecteurs colinéaires.`,
    }),
    q('2', 0.75, ['geo.1'], L`Soient $x$ et $y$ deux réels tels que $x^2+y^2=1$. En prenant $\vec u(3\,;4)$ et $\vec v(x\,;y)$, démontrer que $3x+4y\le5$, et déterminer le couple $(x\,;y)$ pour lequel il y a égalité.`, {
      answer: nbs(['$x=$', '$y=$'], ['3/5', '4/5']),
      hints: [L`Le cas d'égalité impose $\vec v=k\vec u$ avec $k>0$.`],
      solution: L`$3x+4y=\vec u\cdot\vec v\le\|\vec u\|\,\|\vec v\|=5\times1=5$. Égalité si $\vec v=k\vec u$ avec $k>0$ et $\|\vec v\|=1$ : $k=\frac15$, $(x\,;y)=\left(\frac35\,;\frac45\right)$.`,
    }),
    q('3', 0.5, ['geo.1', 'alg.3'], L`En déduire la valeur maximale de $2\cos t+\sin t$ lorsque $t$ décrit $\mathbb R$.`, {
      answer: nb('sqrt(5)'),
      hints: [L`Prends $\vec u(2\,;1)$ et $\vec v(\cos t\,;\sin t)$.`],
      solution: L`$2\cos t+\sin t\le\sqrt5\times1$, avec égalité lorsque $(\cos t\,;\sin t)=\frac1{\sqrt5}(2\,;1)$, ce qui est possible : le maximum vaut $\sqrt5$.`,
    }),
    q('4', 0.75, ['geo.1', 'ana.3'], L`Soient $a$ et $b$ deux réels strictement positifs. En choisissant deux vecteurs convenables, démontrer que $(a+b)\left(\dfrac1a+\dfrac1b\right)\ge4$. Dans quel cas a-t-on l'égalité ?`, {
      hints: [L`Prends $\vec u\left(\sqrt a\,;\sqrt b\right)$ et un vecteur $\vec v$ tel que $\vec u\cdot\vec v=2$.`],
      solution: L`Avec $\vec u\left(\sqrt a\,;\sqrt b\right)$ et $\vec v\left(\frac1{\sqrt a}\,;\frac1{\sqrt b}\right)$ : $\vec u\cdot\vec v=2$, donc $4\le\|\vec u\|^2\|\vec v\|^2=(a+b)\left(\frac1a+\frac1b\right)$. Égalité si les vecteurs sont colinéaires : $\frac{\sqrt a}{1/\sqrt a}=\frac{\sqrt b}{1/\sqrt b}$, soit $a=b$.`,
    }),
    q('5', 0.5, ['geo.1'], L`On admet que l'inégalité de la question 1 reste vraie pour les vecteurs de l'espace. Démontrer que pour tous réels $x$, $y$, $z$ : $(x+y+z)^2\le3\left(x^2+y^2+z^2\right)$. Quand y a-t-il égalité ?`, {
      hints: [L`Prends $\vec u(1\,;1\,;1)$ et $\vec v(x\,;y\,;z)$.`],
      solution: L`$(\vec u\cdot\vec v)^2\le\|\vec u\|^2\|\vec v\|^2$ donne $(x+y+z)^2\le3(x^2+y^2+z^2)$, avec égalité si $\vec v$ est colinéaire à $\vec u$, c'est-à-dire $x=y=z$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Un éleveur relève la masse moyenne $y$ (en kg) de ses poussins selon leur âge $x$ (en semaines) :

Âge $x_i$ : 1, 2, 3, 4, 5, 6
Masse $y_i$ : 3,2 ; 4,1 ; 5,3 ; 5,9 ; 7,2 ; 7,9

On compare deux ajustements affines : la méthode de Mayer et la méthode des moindres carrés.`, [
    q('1', 0.75, ['alg.6'], L`Méthode de Mayer : on partage le nuage en deux groupes de trois points (les trois premiers, les trois derniers). Calculer les coordonnées des points moyens $G_1$ et $G_2$ de ces deux groupes.`, {
      answer: nbs(['$x_{G_1}=$', '$y_{G_1}=$', '$x_{G_2}=$', '$y_{G_2}=$'], [2, '4.2', 5, 7]),
      hints: [L`Calcule les moyennes des abscisses et des ordonnées de chaque groupe.`],
      solution: L`$G_1\left(2\,;\frac{3{,}2+4{,}1+5{,}3}3\right)=(2\,;4{,}2)$ et $G_2\left(5\,;\frac{5{,}9+7{,}2+7{,}9}3\right)=(5\,;7)$.`,
    }),
    q('2', 0.75, ['alg.6'], L`La droite de Mayer est la droite $(G_1G_2)$. En déterminer une équation.`, {
      answer: expr('14*x/15+7/3', { label: '$y=$' }),
      hints: [L`Le coefficient directeur vaut $\frac{y_{G_2}-y_{G_1}}{x_{G_2}-x_{G_1}}$.`],
      solution: L`$a=\frac{7-4{,}2}{3}=\frac{14}{15}\approx0{,}933$ et $b=4{,}2-\frac{14}{15}\times2=\frac73$ : $y=\frac{14}{15}x+\frac73$.`,
    }),
    q('3', 0.75, ['alg.6'], L`Sachant que $\sum x_iy_i=134{,}3$ et $\sum y_i=33{,}6$, déterminer la droite des moindres carrés de $y$ en $x$ ; donner ses coefficients arrondis à $10^{-3}$ et $10^{-2}$.`, {
      answer: nbs(['$a=$', '$b=$'], ['0.954', '2.26']),
      hints: [L`$\bar x=3{,}5$, $V(x)=\frac{35}{12}$ et $\operatorname{cov}(x,y)=\frac{\sum x_iy_i}6-\bar x\bar y$.`],
      solution: L`$\bar y=5{,}6$ ; $\operatorname{cov}=\frac{134{,}3}6-3{,}5\times5{,}6\approx2{,}783$ ; $a=\frac{2{,}783}{35/12}\approx0{,}954$ et $b=5{,}6-0{,}954\times3{,}5\approx2{,}26$.`,
    }),
    q('4', 0.75, ['alg.6'], L`Estimer la masse à 8 semaines avec chacune des deux droites (arrondir à $10^{-2}$), puis comparer. Les deux droites passent-elles par le point moyen $G$ du nuage ?`, {
      answer: nbs(['Mayer', 'moindres carrés'], ['9.8', '9.89']),
      hints: [L`$G$ est le milieu de $[G_1G_2]$.`],
      solution: L`Mayer : $\frac{14}{15}\times8+\frac73=9{,}80$ ; moindres carrés : $0{,}954\times8+2{,}26\approx9{,}89$, estimations très proches. $G(3{,}5\,;5{,}6)$ est le milieu de $[G_1G_2]$, donc sur la droite de Mayer ; la droite des moindres carrés passe toujours par $G$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère l'équation différentielle $(E)$ : $y'-y=-2xe^x$, où $y$ est une fonction dérivable sur $\mathbb R$.`,
    [
      q('A.1', 0.75, ['ana.5'], L`Déterminer le réel $a$ tel que $p(x)=ax^2e^x$ soit solution de $(E)$, et donner $p$.`, {
        answer: expr('-x^2*e^x', { label: '$p(x)=$' }),
        hints: [L`$p'(x)=a(2x+x^2)e^x$.`],
        solution: L`$p'-p=2axe^x=-2xe^x$ : $a=-1$, $p(x)=-x^2e^x$.`,
      }),
      q('A.2', 0.75, ['ana.5'], L`Démontrer que $y$ est solution de $(E)$ si et seulement si $y-p$ est solution de $y'=y$. En déduire les solutions de $(E)$.`, {
        solution: L`$(y-p)'-(y-p)=(y'-y)-(p'-p)=(y'-y)+2xe^x$, nul si et seulement si $y$ est solution. Donc $y-p=Ce^x$ et $y(x)=(C-x^2)e^x$.`,
      }),
      q('A.3', 0.5, ['ana.5'], L`Déterminer la solution $f$ de $(E)$ telle que $f(0)=1$.`, {
        answer: expr('(1-x^2)*e^x', { label: '$f(x)=$' }),
        hints: [L`$f(0)=C$.`],
        solution: L`$C=1$ : $f(x)=(1-x^2)e^x$.`,
      }),
      q('B.1', 0.5, ['ana.1', 'ana.3'], L`On note $\mathcal C$ la courbe de $f$. Déterminer les limites de $f$ en $-\infty$ et en $+\infty$.`, {
        hints: [L`En $-\infty$, développe et utilise $x^ne^x\to0$.`],
        solution: L`En $-\infty$ : $e^x\to0$ et $x^2e^x\to0$, donc $f\to0$ (asymptote $y=0$). En $+\infty$ : $1-x^2\to-\infty$, $e^x\to+\infty$, $f\to-\infty$.`,
      }),
      q('B.2', 0.75, ['ana.2', 'ana.3'], L`Démontrer que $f'(x)=(1-2x-x^2)e^x$ et dresser le tableau de variations de $f$. Donner le maximum local de $f$.`, {
        answer: nb('(2*sqrt(2)-2)*e^(sqrt(2)-1)'),
        hints: [L`Les racines de $-x^2-2x+1$ sont $-1\pm\sqrt2$ ; calcule $1-x^2$ en ces points.`],
        solution: L`$f'(x)=-2xe^x+(1-x^2)e^x$. $f$ décroît sur $]-\infty\,;-1-\sqrt2]$, croît sur $[-1-\sqrt2\,;-1+\sqrt2]$, décroît ensuite. $\left(-1+\sqrt2\right)^2=3-2\sqrt2$, d'où le maximum local $f\left(\sqrt2-1\right)=\left(2\sqrt2-2\right)e^{\sqrt2-1}\approx1{,}25$ ; minimum local $f\left(-1-\sqrt2\right)=-\left(2+2\sqrt2\right)e^{-1-\sqrt2}\approx-0{,}43$.`,
      }),
      q('B.3', 0.5, ['ana.3'], L`Étudier le signe de $f(x)$.`, {
        hints: [L`$e^x>0$.`],
        solution: L`$f(x)$ a le signe de $1-x^2$ : positif sur $]-1\,;1[$, négatif sur $]-\infty\,;-1[$ et sur $]1\,;+\infty[$.`,
      }),
      q('B.4', 0.5, ['ana.2'], L`Déterminer la tangente $T$ à $\mathcal C$ au point d'abscisse 0.`, {
        answer: expr('x+1', { label: '$y=$' }),
        hints: [L`Utilise $y=f'(0)x+f(0)$.`],
        solution: L`$f(0)=1$, $f'(0)=1$ : $y=x+1$.`,
      }),
      q('B.5', 0.75, ['ana.6', 'ana.2'], L`Démontrer que $(1-x)e^x\le1$ pour tout réel $x$. En écrivant $f(x)-(x+1)=(1+x)\left[(1-x)e^x-1\right]$, étudier la position de $\mathcal C$ par rapport à $T$.`, {
        hints: [L`La dérivée de $x\mapsto(1-x)e^x$ est $-xe^x$.`],
        solution: L`$x\mapsto(1-x)e^x$ croît sur $]-\infty\,;0]$, décroît ensuite : son maximum est 1. La factorisation se vérifie en développant. Le crochet est négatif ou nul : $f(x)-(x+1)$ a le signe opposé à $1+x$. $\mathcal C$ est au-dessus de $T$ pour $x<-1$ et au-dessous pour $x>-1$ (contact en $-1$ et en 0).`,
      }),
      q('B.6', 0.5, ['ana.6'], L`Tracer $T$ et $\mathcal C$.`, {
        solution: L`$\mathcal C$ part de l'axe des abscisses en $-\infty$, descend jusqu'à $(-2{,}41\,;-0{,}43)$, remonte en coupant l'axe en $-1$, passe par $(0\,;1)$ où elle est tangente à $T$ (en restant au-dessous de $T$), atteint $(0{,}41\,;1{,}25)$, recoupe l'axe en 1 et plonge vers $-\infty$.`,
      }),
      q('C.1', 0.75, ['ana.4'], L`Déterminer les réels $\alpha$, $\beta$, $\gamma$ tels que $F(x)=(\alpha x^2+\beta x+\gamma)e^x$ soit une primitive de $f$. Écrire $F$ sous une forme factorisée.`, {
        answer: expr('-(x-1)^2*e^x', { label: '$F(x)=$', upToConstant: true }),
        hints: [L`$F'(x)=\left(\alpha x^2+(2\alpha+\beta)x+\beta+\gamma\right)e^x$ ; identifie avec $(-x^2+1)e^x$.`],
        solution: L`$\alpha=-1$, $2\alpha+\beta=0$ donne $\beta=2$, $\beta+\gamma=1$ donne $\gamma=-1$ : $F(x)=(-x^2+2x-1)e^x=-(x-1)^2e^x$.`,
      }),
      q('C.2', 0.75, ['ana.4'], L`Calculer l'aire du domaine compris entre $\mathcal C$ et l'axe des abscisses sur $[-1\,;1]$.`, {
        answer: nb('4/e'),
        hints: [L`$f\ge0$ sur $[-1\,;1]$.`],
        solution: L`$F(1)-F(-1)=0-\left(-4e^{-1}\right)=\frac4e\approx1{,}47$ u.a.`,
      }),
      q('C.3', 0.5, ['ana.4', 'ana.1'], L`Pour $\lambda<-1$, calculer l'aire du domaine compris entre $\mathcal C$ et l'axe des abscisses sur $[\lambda\,;-1]$, puis sa limite quand $\lambda\to-\infty$. Comparer avec C.2.`, {
        answer: nb('4/e'),
        hints: [L`$f\le0$ sur $]-\infty\,;-1]$ ; $(\lambda-1)^2e^\lambda\to0$.`],
        solution: L`L'aire vaut $-\left(F(-1)-F(\lambda)\right)=\frac4e-(\lambda-1)^2e^\lambda\to\frac4e$ : la même aire que sur $[-1\,;1]$.`,
      }),
      q('C.4', 0.75, ['ana.1', 'ana.6'], L`Discuter suivant les valeurs du réel $m$ le nombre de solutions de l'équation $f(x)=m$. Donner ce nombre pour $m=-0{,}2$.`, {
        answer: nb(3),
        hints: [L`Utilise les trois intervalles de monotonie, la limite 0 en $-\infty$, et les extremums environ $-0{,}43$ et $1{,}25$.`],
        solution: L`Notons $m_1\approx-0{,}43$ le minimum local et $M\approx1{,}25$ le maximum local. $m<m_1$ : une solution (dans $]1\,;+\infty[$) ; $m=m_1$ : deux ; $m_1<m<0$ : trois (deux dans $]-\infty\,;-1[$, une dans $]1\,;+\infty[$) ; $m=0$ : deux ($\pm1$) ; $0<m<M$ : deux ; $m=M$ : une ; $m>M$ : aucune. Pour $m=-0{,}2$ : trois.`,
      }),
      q('C.5', 0.5, ['ana.1'], L`Donner, arrondie à $10^{-2}$, la plus grande solution de $f(x)=-0{,}2$.`, {
        answer: nb('1.03'),
        hints: [L`Elle est dans $]1\,;+\infty[$ où $f$ décroît ; procède par balayage.`],
        solution: L`$f(1{,}03)\approx-0{,}171>-0{,}2>-0{,}2005\approx f(1{,}035)$ : environ 1,03.`,
      }),
      q('C.6', 0.5, ['ana.2', 'alg.4'], L`Démontrer par récurrence que pour tout entier $n\ge1$, la dérivée $n$-ième de $f$ est $f^{(n)}(x)=\left(1-n(n-1)-2nx-x^2\right)e^x$. Calculer $f^{(10)}(0)$.`, {
        answer: nb(-89),
        hints: [L`Pour l'hérédité, dérive le produit d'un polynôme par $e^x$.`],
        solution: L`Pour $n=1$, on retrouve $f'(x)=(1-2x-x^2)e^x$. Si $f^{(n)}(x)=P_n(x)e^x$ avec $P_n=1-n(n-1)-2nx-x^2$, alors $f^{(n+1)}=(P_n+P_n')e^x$ et $P_n+P_n'=1-n(n-1)-2n-2(n+1)x-x^2=1-(n+1)n-2(n+1)x-x^2=P_{n+1}$. $f^{(10)}(0)=1-90=-89$.`,
      }),
      q('C.7', 0.75, ['ana.4'], L`À l'aide de deux intégrations par parties, calculer $\displaystyle\int_{-1}^1x\,f(x)\,dx$ (valeur exacte, puis arrondi à $10^{-2}$).`, {
        answer: nb('2*e-14/e'),
        hints: [L`Écris $xf(x)=(x-x^3)e^x$ ; ou utilise la primitive $F$ de C.1 avec $u=x$, $v'=f$.`],
        solution: L`Avec $u=x$, $v=F$ (C.1) : $\int_{-1}^1xf=\left[xF(x)\right]_{-1}^1-\int_{-1}^1F(x)\,dx$. Or $F(x)=-(x-1)^2e^x$, et une nouvelle intégration par parties (deux fois) donne $\int_{-1}^1(x-1)^2e^xdx=\left[\left((x-1)^2-2(x-1)+2\right)e^x\right]_{-1}^1=2e-\frac{10}e$. Comme $\left[xF(x)\right]_{-1}^1=0-(-1)\times\left(-\frac4e\right)=-\frac4e$ : $\int_{-1}^1xf=-\frac4e+2e-\frac{10}e=2e-\frac{14}e\approx0{,}29$.`,
      }),
    ],
    { 0: 'Partie A : l’équation différentielle', 3: 'Partie B : étude de f', 9: 'Partie C : primitive, aires, équation et dérivées successives' },
  ),
])
