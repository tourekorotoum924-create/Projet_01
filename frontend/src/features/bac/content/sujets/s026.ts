import { L, choix, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S026 = sujet(26, 'Bac blanc : payer avec deux pièces, droite et plan de l’espace, densité en 1/t² et fonction x(2 − ln x)', 2, [
  partie('Exercice 1', 4, L`Binta doit payer des sommes en francs CFA avec deux sortes de jetons : des jetons de 75 F et des jetons de 120 F. On note $x$ et $y$ les nombres de jetons de chaque sorte.`, [
    q('1', 0.5, ['arith.2'], L`Calculer $\operatorname{PGCD}(75\,;120)$.`, {
      answer: nb(15),
      hints: [L`Décompose 75 et 120 en produits de facteurs premiers, ou applique l'algorithme d'Euclide.`],
      solution: L`$75=3\times5^2$ et $120=2^3\times3\times5$ : $\operatorname{PGCD}=3\times5=15$.`,
    }),
    q('2', 0.5, ['arith.1', 'arith.6'], L`Démontrer que l'équation $75x+120y=1\,000$ n'a aucune solution entière. Binta peut-elle payer exactement 1 000 F ?`, {
      solution: L`Pour tous entiers $x$ et $y$, 15 divise $75x+120y$. Or 15 ne divise pas $1\,000$ ($1\,000=15\times66+10$) : il n'y a pas de solution, Binta ne peut pas payer exactement 1 000 F.`,
    }),
    q('3', 1.25, ['arith.6', 'arith.3'], L`On veut payer 1 050 F. Montrer que l'équation $75x+120y=1\,050$ équivaut à $5x+8y=70$, puis la résoudre dans $\mathbb Z^2$. On écrira $x=14-8k$ ($k\in\mathbb Z$) : exprimer $y$ en fonction de $k$.`, {
      answer: expr('5k', { variable: 'k', domain: [-5, 5], label: '$y=$' }),
      hints: [L`Divise par 15. Le couple $(14\,;0)$ est une solution particulière.`, L`Par différence : $5(x-14)=-8y$ ; applique le théorème de Gauss.`],
      solution: L`On divise par 15 : $5x+8y=70$. Avec $(14\,;0)$ : $5(x-14)=-8y$. 5 divise $8y$ et $\operatorname{PGCD}(5,8)=1$, donc 5 divise $y$ : $y=5k$, puis $x=14-8k$. Réciproquement, $5(14-8k)+8\times5k=70$. Solutions : $(14-8k\,;5k)$, $k\in\mathbb Z$.`,
    }),
    q('4', 0.75, ['arith.6'], L`Déterminer toutes les façons de payer 1 050 F (avec $x\ge0$ et $y\ge0$). Donner celle qui utilise le moins de jetons.`, {
      answer: nbs(['$x=$', '$y=$'], [6, 5]),
      hints: [L`Écris les conditions $14-8k\ge0$ et $5k\ge0$.`],
      solution: L`$5k\ge0$ et $14-8k\ge0$ donnent $0\le k\le1{,}75$ : $k=0$ ou $k=1$. Deux façons : $(14\,;0)$ (14 jetons) et $(6\,;5)$ (11 jetons). La seconde utilise le moins de jetons.`,
    }),
    q('5', 1, ['arith.6', 'arith.5'], L`Parmi les solutions entières de $5x+8y=70$, déterminer celles pour lesquelles $x\equiv y\ [3]$. On écrira $k=2+3j$ ($j\in\mathbb Z$) : exprimer $x$ en fonction de $j$.`, {
      answer: expr('-2-24j', { variable: 'j', domain: [-5, 5], label: '$x=$' }),
      hints: [L`Calcule $x-y=14-13k$ et réduis modulo 3.`],
      solution: L`$x-y=14-13k\equiv2-k\ [3]$ (car $14\equiv2$ et $13\equiv1$). Donc $x\equiv y\ [3]\iff k\equiv2\ [3]$, soit $k=2+3j$. Alors $x=14-8(2+3j)=-2-24j$ et $y=10+15j$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`L'espace est muni d'un repère orthonormé. On considère le point $A(2\,;1\,;3)$, le plan $\mathcal P$ d'équation $2x-y+2z+1=0$ et la droite $\mathcal D$ passant par $A$ et dirigée par $\vec u(1\,;1\,;0)$.`, [
    q('1', 0.75, ['geo.3'], L`Vérifier que $A\notin\mathcal P$ et calculer la distance de $A$ au plan $\mathcal P$.`, {
      answer: nb('10/3'),
      hints: [L`$d=\dfrac{|2x_A-y_A+2z_A+1|}{\sqrt{2^2+1^2+2^2}}$.`],
      solution: L`$2\times2-1+2\times3+1=10\ne0$ : $A\notin\mathcal P$. $d=\dfrac{10}{3}$.`,
    }),
    q('2', 1, ['geo.3', 'geo.1'], L`Déterminer les coordonnées du projeté orthogonal $H$ de $A$ sur $\mathcal P$.`, {
      answer: nbs(['$x_H=$', '$y_H=$', '$z_H=$'], ['-2/9', '19/9', '7/9']),
      hints: [L`$H$ est sur la droite passant par $A$ et dirigée par le vecteur normal $\vec n(2\,;-1\,;2)$ : $H(2+2t\,;1-t\,;3+2t)$.`],
      solution: L`$2(2+2t)-(1-t)+2(3+2t)+1=0\iff10+9t=0\iff t=-\frac{10}9$. $H\left(-\frac29\,;\frac{19}9\,;\frac79\right)$. Vérification : $AH=|t|\times\|\vec n\|=\frac{10}9\times3=\frac{10}3$.`,
    }),
    q('3', 0.75, ['geo.3'], L`Démontrer que $\mathcal D$ coupe $\mathcal P$ et déterminer les coordonnées de leur point d'intersection $I$.`, {
      answer: nbs(['$x_I=$', '$y_I=$', '$z_I=$'], [-8, -9, 3]),
      hints: [L`Une représentation paramétrique de $\mathcal D$ est $(2+t\,;1+t\,;3)$.`],
      solution: L`$\vec u\cdot\vec n=2-1+0=1\ne0$ : $\mathcal D$ n'est pas parallèle à $\mathcal P$, elle le coupe. $2(2+t)-(1+t)+6+1=0\iff t=-10$ : $I(-8\,;-9\,;3)$.`,
    }),
    q('4', 0.5, ['geo.3'], L`Déterminer une équation du plan $\mathcal Q$ parallèle à $\mathcal P$ passant par $A$, sous la forme $2x-y+2z=d$. Donner $d$.`, {
      answer: nb(9),
      hints: [L`Deux plans parallèles ont le même vecteur normal.`],
      solution: L`$\mathcal Q$ : $2x-y+2z=d$ avec $d=4-1+6=9$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`La durée $X$ (en heures) d'une réparation suit la loi de densité $f(t)=\dfrac{a}{t^2}$ sur $[1\,;2]$ (et nulle ailleurs), où $a$ est un réel strictement positif.`, [
    q('1', 0.5, ['alg.9', 'ana.4'], L`Déterminer $a$.`, {
      answer: nb(2),
      hints: [L`Une primitive de $\frac1{t^2}$ est $-\frac1t$.`],
      solution: L`$\displaystyle\int_1^2\frac a{t^2}dt=a\left(1-\frac12\right)=\frac a2=1$, donc $a=2$.`,
    }),
    q('2', 0.5, ['alg.9'], L`Montrer que, pour $t\in[1\,;2]$, $P(X\le t)=2-\dfrac2t$, puis calculer $P(X\le1{,}5)$.`, {
      answer: nb('2/3'),
      hints: [L`$P(X\le t)=\displaystyle\int_1^t\frac2{s^2}ds$.`],
      solution: L`$P(X\le t)=\left[-\frac2s\right]_1^t=2-\frac2t$. $P(X\le1{,}5)=2-\frac43=\frac23$.`,
    }),
    q('3', 0.75, ['alg.9', 'ana.4'], L`Calculer la durée moyenne $E(X)$ (valeur exacte).`, {
      answer: nb('2ln(2)'),
      hints: [L`$E(X)=\displaystyle\int_1^2t\times\frac2{t^2}dt$.`],
      solution: L`$E(X)=\displaystyle\int_1^2\frac2tdt=2\ln2\approx1{,}39$ h.`,
    }),
    q('4', 0.5, ['alg.9'], L`Déterminer la durée $m$ telle que $P(X\le m)=\frac12$.`, {
      answer: nb('4/3'),
      hints: [L`Résous $2-\frac2m=\frac12$.`],
      solution: L`$\frac2m=\frac32\iff m=\frac43$, soit 1 h 20 min.`,
    }),
    q('5', 0.75, ['alg.9', 'alg.7'], L`La réparation dure déjà depuis 1 h 12 min. Calculer la probabilité qu'elle dure encore plus de 18 minutes. Cette loi est-elle « sans mémoire » ?`, {
      answer: nb('1/2'),
      hints: [L`Calcule $P_{X>1{,}2}(X>1{,}5)=\dfrac{P(X>1{,}5)}{P(X>1{,}2)}$.`],
      solution: L`$P(X>1{,}5)=\frac2{1{,}5}-1=\frac13$ et $P(X>1{,}2)=\frac2{1{,}2}-1=\frac23$ : la probabilité vaut $\frac12$. Une loi « sans mémoire » vérifierait $P_{X>s}(X>s+h)=P(X>1+h)$ (probabilité de durer encore $h$ heures au-delà du minimum 1) ; ici $P(X>1{,}3)=\frac2{1{,}3}-1\approx0{,}54\ne\frac12$ : la durée déjà écoulée change la probabilité, la loi n'est pas sans mémoire.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $]0\,;+\infty[$ par $f(x)=x(2-\ln x)$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.5, ['ana.1', 'ana.3'], L`Déterminer la limite de $f$ en 0. Comment peut-on prolonger $f$ par continuité en 0 ?`, {
        answer: nb(0),
        hints: [L`$f(x)=2x-x\ln x$ et $\lim_{x\to0}x\ln x=0$.`],
        solution: L`$2x\to0$ et $x\ln x\to0$ : $\lim_0f=0$ ; on pose $f(0)=0$.`,
      }),
      q('A.2', 0.25, ['ana.1', 'ana.3'], L`Déterminer la limite de $f$ en $+\infty$.`, {
        answer: choix([L`$-\infty$`, L`$+\infty$`, '0'], 0),
        hints: [L`Étudie la limite de chacun des deux facteurs.`],
        solution: L`$x\to+\infty$ et $2-\ln x\to-\infty$ : $\lim_{+\infty}f=-\infty$.`,
      }),
      q('A.3', 0.75, ['ana.2', 'ana.3'], L`Calculer $f'(x)$.`, {
        answer: expr('1-ln(x)', { domain: [0.3, 8], label: "$f'(x)=$" }),
        hints: [L`Dérive le produit $x\times(2-\ln x)$.`],
        solution: L`$f'(x)=(2-\ln x)+x\times\left(-\frac1x\right)=1-\ln x$.`,
      }),
      q('A.4', 0.75, ['ana.6'], L`Dresser le tableau de variations de $f$ et donner les coordonnées de son maximum.`, {
        answer: nbs(['abscisse', 'maximum'], ['e', 'e']),
        hints: [L`$1-\ln x\ge0\iff x\le e$.`],
        solution: L`$f$ croît sur $]0\,;e]$, décroît sur $[e\,;+\infty[$. Maximum $f(e)=e(2-1)=e$.`,
      }),
      q('A.5', 0.5, ['ana.3'], L`Résoudre l'équation $f(x)=0$ sur $]0\,;+\infty[$.`, {
        answer: nb('e^2'),
        hints: [L`Un produit est nul si l'un des facteurs l'est ; $x\ne0$.`],
        solution: L`$x>0$, donc $f(x)=0\iff\ln x=2\iff x=e^2$.`,
      }),
      q('A.6', 0.5, ['ana.2'], L`Déterminer une équation de la tangente $T$ à $\mathcal C$ au point d'abscisse $e^2$. Donner $y=\ldots$`, {
        answer: expr('e^2-x', { label: '$y=$' }),
        hints: [L`Tangente en $a$ : $y=f'(a)(x-a)+f(a)$.`],
        solution: L`$f(e^2)=0$ et $f'(e^2)=1-2=-1$ : $T$ : $y=-(x-e^2)=e^2-x$.`,
      }),
      q('A.7', 1, ['ana.6', 'ana.2'], L`Démontrer que $f$ est concave. En déduire que, pour tout $x>0$, $f(x)\le e^2-x$ et $f(x)\le e$.`, {
        solution: L`$f''(x)=-\frac1x<0$ : $f'$ est décroissante, $f$ est concave et $\mathcal C$ est au-dessous de toutes ses tangentes, en particulier de $T$ : $f(x)\le e^2-x$. De plus, $e$ est le maximum de $f$ (A.4), donc $f(x)\le e$ ; c'est aussi la tangente horizontale en $(e\,;e)$.`,
      }),
      q('A.8', 0.5, ['ana.6'], L`Tracer $T$ et $\mathcal C$.`, {
        solution: L`$\mathcal C$ part de l'origine (avec une demi-tangente verticale, car $f'(x)\to+\infty$ en 0), monte jusqu'au maximum $(e\,;e)$ avec tangente horizontale, coupe l'axe en $e^2\approx7{,}39$ où elle touche $T$, puis descend vers $-\infty$ en restant sous $T$.`,
      }),
      q('B.1', 1.25, ['ana.1', 'ana.6'], L`Démontrer que l'équation $f(x)=1$ admet exactement deux solutions $\alpha<e<\beta$, puis encadrer $\beta$ entre deux décimaux consécutifs d'ordre 1.`, {
        answer: choix([L`$6{,}3<\beta<6{,}4$`, L`$6{,}2<\beta<6{,}3$`, L`$6{,}4<\beta<6{,}5$`], 0),
        hints: [L`Théorème de la bijection sur $]0\,;e]$ puis sur $[e\,;+\infty[$ ; calcule $f(6{,}3)$ et $f(6{,}4)$.`],
        solution: L`Sur $]0\,;e]$, $f$ est continue et strictement croissante de 0 (limite) à $e>1$ : une seule solution $\alpha$. Sur $[e\,;+\infty[$, continue, strictement décroissante de $e$ à $-\infty$ : une seule solution $\beta$. $f(6{,}3)\approx1{,}005>1$ et $f(6{,}4)\approx0{,}92<1$ : $6{,}3<\beta<6{,}4$.`,
      }),
      q('B.2', 0.5, ['ana.6'], L`Combien de solutions l'équation $f(x)=e$ admet-elle ? Justifier.`, {
        answer: nb(1),
        hints: [L`Utilise le tableau de variations.`],
        solution: L`$e$ est le maximum de $f$, atteint uniquement en $x=e$ (stricte monotonie de part et d'autre) : une seule solution.`,
      }),
      q('C.1', 0.75, ['ana.4', 'ana.3'], L`Vérifier que $F(x)=\dfrac54x^2-\dfrac{x^2}2\ln x$ est une primitive de $f$ sur $]0\,;+\infty[$.`, {
        solution: L`$F'(x)=\frac52x-x\ln x-\frac{x^2}2\times\frac1x=2x-x\ln x=f(x)$.`,
      }),
      q('C.2', 1, ['ana.4'], L`Calculer l'aire, en unités d'aire, du domaine limité par $\mathcal C$, l'axe des abscisses et les droites $x=1$ et $x=e^2$.`, {
        answer: nb('e^4/4-5/4'),
        hints: [L`$f\ge0$ sur $[1\,;e^2]$ ; calcule $F(e^2)-F(1)$.`],
        solution: L`$F(e^2)=\frac54e^4-e^4=\frac{e^4}4$ et $F(1)=\frac54$ : aire $\frac{e^4-5}4\approx12{,}4$ u.a.`,
      }),
      q('C.3', 0.75, ['ana.4', 'ana.1'], L`Pour $0<\lambda<1$, calculer $\displaystyle\int_\lambda^1f(x)\,dx$ et sa limite quand $\lambda\to0$.`, {
        answer: nb('5/4'),
        hints: [L`$\lambda^2\ln\lambda\to0$.`],
        solution: L`$F(1)-F(\lambda)=\frac54-\frac54\lambda^2+\frac{\lambda^2}2\ln\lambda\to\frac54$.`,
      }),
      q('C.4', 1, ['alg.4', 'ana.3'], L`On pose $u_n=f\left(e^{-n}\right)$ pour $n\ge0$. Démontrer que $u_n=(n+2)e^{-n}$, puis que $(u_n)$ est décroissante et déterminer sa limite.`, {
        answer: nb(0),
        hints: [L`$\dfrac{u_{n+1}}{u_n}=\dfrac{n+3}{(n+2)e}$.`],
        solution: L`$\ln e^{-n}=-n$, donc $u_n=e^{-n}(2+n)$. $\dfrac{u_{n+1}}{u_n}=\dfrac{n+3}{n+2}\times\dfrac1e\le\dfrac32\times\dfrac1e<1$ : $(u_n)$ est décroissante. Par croissances comparées, $ne^{-n}\to0$, donc $u_n\to0$ (cohérent avec $\lim_0f=0$).`,
      }),
    ],
    { 0: 'Partie A : étude de f', 8: 'Partie B : équations', 10: 'Partie C : aires et suite' },
  ),
])
