import { L, choix, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S033 = sujet(33, 'Bac blanc : tangentes perpendiculaires à une parabole, contrôle de qualité, nombres de Mersenne et ln(eˣ + e⁻ˣ)', 2, [
  partie('Exercice 1', 4, L`Dans un repère orthonormé, on considère la parabole $\mathcal P$ d'équation $y=\dfrac{x^2}4$. Pour tout réel $a$, on note $M_a$ le point de $\mathcal P$ d'abscisse $a$ et $T_a$ la tangente à $\mathcal P$ en $M_a$.`, [
    q('1', 0.5, ['geo.6'], L`Écrire l'équation de $\mathcal P$ sous la forme $x^2=2py$ ; en déduire l'ordonnée du foyer $F$ et l'équation $y=d$ de la directrice $\mathcal D$.`, {
      answer: nbs(['$y_F=$', '$d=$'], [1, -1]),
      hints: [L`Pour $x^2=2py$, le foyer est $\left(0\,;\frac p2\right)$ et la directrice $y=-\frac p2$.`],
      solution: L`$x^2=4y$ : $2p=4$, $p=2$. $F(0\,;1)$ et $\mathcal D$ : $y=-1$.`,
    }),
    q('2', 0.75, ['geo.6', 'ana.2'], L`Démontrer que $T_a$ a pour équation $y=\dfrac a2x-\dfrac{a^2}4$. Donner l'équation de $T_2$.`, {
      answer: expr('x-1', { label: '$y=$' }),
      hints: [L`La dérivée de $x\mapsto\frac{x^2}4$ est $\frac x2$.`],
      solution: L`$T_a$ : $y=\frac a2(x-a)+\frac{a^2}4=\frac a2x-\frac{a^2}4$. Pour $a=2$ : $y=x-1$.`,
    }),
    q('3', 1, ['geo.6', 'geo.1'], L`Démontrer que $T_a$ et $T_b$ sont perpendiculaires si et seulement si $ab=-4$.`, {
      solution: L`Les coefficients directeurs sont $\frac a2$ et $\frac b2$ ; deux droites non verticales sont perpendiculaires si et seulement si le produit de leurs coefficients directeurs vaut $-1$ : $\frac{ab}4=-1\iff ab=-4$.`,
    }),
    q('4', 1, ['geo.6'], L`On suppose $ab=-4$. Démontrer que $T_a$ et $T_b$ se coupent en un point de la directrice $\mathcal D$.`, {
      solution: L`$\frac a2x-\frac{a^2}4=\frac b2x-\frac{b^2}4\iff\frac{a-b}2x=\frac{a^2-b^2}4\iff x=\frac{a+b}2$ (car $a\ne b$). Alors $y=\frac a2\times\frac{a+b}2-\frac{a^2}4=\frac{ab}4=-1$ : le point est sur $\mathcal D$.`,
    }),
    q('5', 0.75, ['geo.6', 'geo.1'], L`$T_a$ coupe l'axe des ordonnées en $K$. Démontrer que $FK=FM_a$.`, {
      solution: L`$K\left(0\,;-\frac{a^2}4\right)$, donc $FK=1+\frac{a^2}4$. Par définition de la parabole, $FM_a=d(M_a,\mathcal D)=\frac{a^2}4+1$. Donc $FK=FM_a$ : le triangle $FKM_a$ est isocèle.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Dans une usine, 3 % des pièces sont défectueuses, indépendamment les unes des autres. On prélève un lot de 50 pièces et on note $X$ le nombre de pièces défectueuses. Les résultats seront arrondis à $10^{-4}$.`, [
    q('1', 0.5, ['alg.7'], L`Justifier que $X$ suit une loi binomiale et calculer $P(X=0)$.`, {
      answer: nb('0.97^50'),
      hints: [L`50 épreuves indépendantes, succès « défectueuse » de probabilité 0,03.`],
      solution: L`$X\sim\mathcal B(50\,;0{,}03)$ et $P(X=0)=0{,}97^{50}\approx0{,}2181$.`,
    }),
    q('2', 0.75, ['alg.7'], L`Calculer $P(X\le2)$.`, {
      answer: nb('0.97^50+50*0.03*0.97^49+1225*0.03^2*0.97^48'),
      hints: [L`$\binom{50}2=1\,225$.`],
      solution: L`$P(X\le2)=0{,}97^{50}+50\times0{,}03\times0{,}97^{49}+1\,225\times0{,}03^2\times0{,}97^{48}\approx0{,}8108$.`,
    }),
    q('3', 0.25, ['alg.7'], L`Calculer $E(X)$.`, {
      answer: nb('1.5'),
      hints: [L`$E(X)=np$.`],
      solution: L`$E(X)=50\times0{,}03=1{,}5$.`,
    }),
    q('4', 0.5, ['alg.7'], L`Un client refuse le lot s'il contient au moins 3 pièces défectueuses. Quelle est la probabilité que le lot soit refusé ?`, {
      answer: nb('1-0.8108'),
      hints: [L`Événement contraire de la question 2.`],
      solution: L`$P(X\ge3)=1-P(X\le2)\approx0{,}1892$.`,
    }),
    q('5', 1, ['alg.7', 'ana.3'], L`Combien de pièces faut-il prélever au minimum pour que la probabilité d'obtenir au moins une pièce défectueuse dépasse 0,9 ?`, {
      answer: nb(76),
      hints: [L`Résous $1-0{,}97^n\ge0{,}9$ à l'aide du logarithme.`],
      solution: L`$0{,}97^n\le0{,}1\iff n\ln0{,}97\le\ln0{,}1\iff n\ge\dfrac{\ln0{,}1}{\ln0{,}97}\approx75{,}6$ (on divise par $\ln0{,}97<0$). Il faut au moins 76 pièces.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Pour tout entier $n\ge1$, on pose $M_n=2^n-1$ (nombre de Mersenne).`, [
    q('1', 0.75, ['arith.1', 'alg.1'], L`Démontrer que, pour tout entier $a\ge2$ et tout entier $k\ge1$, $a-1$ divise $a^k-1$.`, {
      solution: L`$a^k-1=(a-1)(a^{k-1}+a^{k-2}+\dots+a+1)$, et la seconde parenthèse est un entier. (Ou : $a\equiv1\ [a-1]$, donc $a^k\equiv1\ [a-1]$.)`,
    }),
    q('2', 1, ['arith.4', 'arith.1'], L`En déduire que si $n=pq$ avec $p\ge2$ et $q\ge2$, alors $M_n$ n'est pas premier. Que peut-on dire de $n$ lorsque $M_n$ est premier ?`, {
      solution: L`$M_n=\left(2^p\right)^q-1$ est divisible par $2^p-1$ (question 1 avec $a=2^p$), et $1<2^p-1<2^n-1$ : $M_n$ n'est pas premier. Donc si $M_n$ est premier, $n$ est premier (le cas $n=1$ donnant $M_1=1$, non premier).`,
    }),
    q('3', 0.75, ['arith.4'], L`Montrer que la réciproque est fausse : donner le plus petit facteur premier de $M_{11}=2\,047$.`, {
      answer: nb(23),
      hints: [L`Teste les nombres premiers jusqu'à $\sqrt{2\,047}\approx45$.`],
      solution: L`$2\,047=23\times89$ : 11 est premier mais $M_{11}$ ne l'est pas.`,
    }),
    q('4', 0.5, ['arith.4'], L`Démontrer que $M_7=127$ est premier.`, {
      solution: L`$\sqrt{127}\approx11{,}3$. 127 n'est divisible ni par 2, ni par 3 ($1+2+7=10$), ni par 5, ni par 7 ($127=7\times18+1$), ni par 11 ($127=11\times11+6$) : il est premier.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $\mathbb R$ par $f(x)=\ln\left(e^x+e^{-x}\right)$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.25, ['ana.6'], L`Démontrer que $f$ est paire.`, {
        solution: L`$f(-x)=\ln\left(e^{-x}+e^x\right)=f(x)$ pour tout réel $x$.`,
      }),
      q('A.2', 1, ['ana.1', 'ana.3'], L`Démontrer que $f(x)=x+\ln\left(1+e^{-2x}\right)$. En déduire la limite de $f$ en $+\infty$ et montrer que la droite $\Delta$ d'équation $y=x$ est asymptote à $\mathcal C$ en $+\infty$.`, {
        solution: L`$e^x+e^{-x}=e^x\left(1+e^{-2x}\right)$, d'où $f(x)=x+\ln\left(1+e^{-2x}\right)$. Comme $\ln(1+e^{-2x})\to\ln1=0$, $f(x)\to+\infty$ et $f(x)-x\to0$ : $\Delta$ est asymptote en $+\infty$.`,
      }),
      q('A.3', 0.5, ['ana.6'], L`Étudier la position de $\mathcal C$ par rapport à $\Delta$.`, {
        answer: choix([L`$\mathcal C$ est au-dessus de $\Delta$`, L`$\mathcal C$ est au-dessous de $\Delta$`, L`$\mathcal C$ coupe $\Delta$ en $x=0$`], 0),
        hints: [L`Signe de $\ln\left(1+e^{-2x}\right)$.`],
        solution: L`$1+e^{-2x}>1$, donc $f(x)-x>0$ : $\mathcal C$ est au-dessus de $\Delta$.`,
      }),
      q('A.4', 0.25, ['ana.6'], L`En déduire une asymptote à $\mathcal C$ en $-\infty$.`, {
        solution: L`Par symétrie par rapport à l'axe des ordonnées ($f$ paire), la droite $y=-x$ est asymptote en $-\infty$.`,
      }),
      q('A.5', 1, ['ana.2', 'ana.6'], L`Calculer $f'(x)$ et dresser le tableau de variations de $f$. Donner son minimum.`, {
        answer: expr('(e^x-e^(-x))/(e^x+e^(-x))', { label: "$f'(x)=$" }),
        hints: [L`$(\ln u)'=\frac{u'}u$ ; $e^x-e^{-x}$ a le signe de $x$.`],
        solution: L`$f'(x)=\dfrac{e^x-e^{-x}}{e^x+e^{-x}}$, du signe de $x$ : $f$ décroît sur $]-\infty\,;0]$, croît sur $[0\,;+\infty[$. Minimum $f(0)=\ln2$.`,
      }),
      q('A.6', 0.75, ['ana.6', 'ana.2'], L`Démontrer que $f''(x)=\dfrac4{\left(e^x+e^{-x}\right)^2}$. Que peut-on en déduire pour la position de $\mathcal C$ par rapport à ses tangentes ?`, {
        solution: L`$f''(x)=\dfrac{(e^x+e^{-x})^2-(e^x-e^{-x})^2}{(e^x+e^{-x})^2}=\dfrac4{(e^x+e^{-x})^2}>0$ : $f$ est convexe, $\mathcal C$ est au-dessus de toutes ses tangentes.`,
      }),
      q('A.7', 0.5, ['ana.6'], L`Tracer $\mathcal C$ et ses asymptotes.`, {
        solution: L`Courbe en « V arrondi », symétrique par rapport à l'axe des ordonnées, minimum $(0\,;\ln2)\approx(0\,;0{,}69)$, au-dessus des asymptotes $y=x$ et $y=-x$ dont elle se rapproche très vite.`,
      }),
      q('B.1', 0.5, ['ana.1', 'ana.6'], L`Démontrer que la restriction $g$ de $f$ à $[0\,;+\infty[$ réalise une bijection de $[0\,;+\infty[$ sur $[\ln2\,;+\infty[$.`, {
        solution: L`Sur $[0\,;+\infty[$, $f$ est continue et strictement croissante, $f(0)=\ln2$ et $\lim_{+\infty}f=+\infty$ : c'est une bijection sur $[\ln2\,;+\infty[$.`,
      }),
      q('B.2', 0.75, ['ana.3', 'alg.1'], L`Résoudre dans $\mathbb R$ l'équation $f(x)=\ln\frac52$.`, {
        answer: nbs(['solution 1', 'solution 2'], ['ln(2)', '-ln(2)'], true),
        hints: [L`Pose $X=e^x$ : $X+\frac1X=\frac52$.`],
        solution: L`$2X^2-5X+2=0$ : $X=2$ ou $X=\frac12$, soit $x=\ln2$ ou $x=-\ln2$ (cohérent avec la parité).`,
      }),
      q('B.3', 1.5, ['ana.3', 'alg.1'], L`Déterminer l'expression de la bijection réciproque $g^{-1}$ sur $[\ln2\,;+\infty[$.`, {
        answer: expr('ln((e^x+sqrt(e^(2x)-4))/2)', { domain: [0.8, 3], label: '$g^{-1}(x)=$' }),
        hints: [L`$e^x+e^{-x}=e^y\iff X^2-e^yX+1=0$ avec $X=e^x\ge1$.`],
        solution: L`Pour $y\ge\ln2$, $\Delta=e^{2y}-4\ge0$ et les racines sont $\frac{e^y\pm\sqrt{e^{2y}-4}}2$, de produit 1 : une seule est supérieure ou égale à 1 (celle avec $+$). Donc $g^{-1}(y)=\ln\dfrac{e^y+\sqrt{e^{2y}-4}}2$.`,
      }),
      q('C.1', 1, ['ana.6', 'ana.3'], L`En admettant que $\ln(1+u)\le u$ pour tout $u>0$, démontrer que, pour tout $x\ge0$, $0\le f(x)-x\le e^{-2x}$.`, {
        solution: L`$f(x)-x=\ln\left(1+e^{-2x}\right)$ avec $u=e^{-2x}>0$ : $0<\ln(1+u)\le u=e^{-2x}$.`,
      }),
      q('C.2', 1, ['ana.4'], L`Pour $\lambda>0$, on note $\mathcal A(\lambda)$ l'aire du domaine compris entre $\mathcal C$, $\Delta$ et les droites $x=0$ et $x=\lambda$. Démontrer que $\mathcal A(\lambda)\le\frac12$.`, {
        solution: L`D'après C.1 et la croissance de l'intégrale : $\mathcal A(\lambda)=\displaystyle\int_0^\lambda\left(f(x)-x\right)dx\le\int_0^\lambda e^{-2x}dx=\frac12\left(1-e^{-2\lambda}\right)\le\frac12$.`,
      }),
      q('C.3', 1, ['alg.4', 'ana.1'], L`On pose, pour tout entier $n\ge0$, $u_n=f(n)-n$. Démontrer que $(u_n)$ est décroissante et donner sa limite.`, {
        answer: nb(0),
        hints: [L`$u_n=\ln\left(1+e^{-2n}\right)$.`],
        solution: L`$u_n=\ln\left(1+e^{-2n}\right)$ ; $n\mapsto e^{-2n}$ décroît et $\ln$ est croissante : $(u_n)$ est décroissante. Avec $0\le u_n\le e^{-2n}$ : $\lim u_n=0$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 7: 'Partie B : une bijection réciproque', 10: 'Partie C : écart à l’asymptote' },
  ),
])
