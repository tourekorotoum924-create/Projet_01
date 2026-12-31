import { L, choix, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S076 = sujet(76, 'Bac blanc : coniques x² + my² = 4 selon m, PGCD(5n + 2, 3n + 1) et PGCD(n² + 1, n + 1), roue de loterie et équation y″ − 4y′ + 4y = 0', 2, [
  partie('Exercice 1', 4, L`Dans un repère orthonormé, pour tout réel $m$, on note $\Gamma_m$ l'ensemble des points $M(x\,;y)$ tels que $x^2+my^2=4$.`, [
    q('1', 1, ['geo.6'], L`Déterminer, suivant les valeurs de $m$, la nature de $\Gamma_m$.`, {
      hints: [L`Distingue $m>0$ (avec le cas $m=1$), $m=0$ et $m<0$, en divisant par 4.`],
      solution: L`$m>0$ : $\frac{x^2}4+\frac{y^2}{4/m}=1$, ellipse de centre $O$ (cercle de rayon 2 si $m=1$). $m=0$ : $x^2=4$, réunion des droites $x=2$ et $x=-2$. $m<0$ : $\frac{x^2}4-\frac{y^2}{4/|m|}=1$, hyperbole de centre $O$ et d'axe focal $(Ox)$.`,
    }),
    q('2', 0.75, ['geo.6'], L`On prend $m=4$. Préciser les sommets, les foyers et l'excentricité de $\Gamma_4$ ; donner l'excentricité.`, {
      answer: nb('sqrt(3)/2'),
      hints: [L`$\frac{x^2}4+y^2=1$ et $c^2=a^2-b^2$.`],
      solution: L`$a=2$, $b=1$, sommets $(\pm2\,;0)$ et $(0\,;\pm1)$ ; $c=\sqrt3$, foyers $(\pm\sqrt3\,;0)$ ; $e=\frac{\sqrt3}2$.`,
    }),
    q('3', 0.75, ['geo.6'], L`On prend $m=-4$. Préciser les foyers, l'excentricité et les asymptotes de $\Gamma_{-4}$ ; donner l'excentricité.`, {
      answer: nb('sqrt(5)/2'),
      hints: [L`$\frac{x^2}4-y^2=1$ et $c^2=a^2+b^2$.`],
      solution: L`$a=2$, $b=1$, $c=\sqrt5$ : foyers $(\pm\sqrt5\,;0)$, $e=\frac{\sqrt5}2$, asymptotes $y=\pm\frac x2$.`,
    }),
    q('4', 0.75, ['geo.6'], L`Déterminer $m$ pour que $\Gamma_m$ passe par $P(1\,;1)$, et donner l'excentricité de la conique obtenue.`, {
      answer: nbs(['$m=$', '$e=$'], [3, 'sqrt(6)/3']),
      hints: [L`Remplace les coordonnées de $P$.`],
      solution: L`$1+m=4$ : $m=3$. $\frac{x^2}4+\frac{y^2}{4/3}=1$ : $c^2=4-\frac43=\frac83$, $e=\frac{\sqrt{8/3}}2=\sqrt{\frac23}=\frac{\sqrt6}3$.`,
    }),
    q('5', 0.75, ['geo.6'], L`Pour $m>1$, démontrer que l'excentricité de $\Gamma_m$ vaut $\sqrt{1-\frac1m}$. Pour quelle valeur de $m$ vaut-elle $\frac12$ ?`, {
      answer: nb('4/3'),
      hints: [L`Pour $m>1$, le grand axe est porté par $(Ox)$ : $a^2=4$ et $b^2=\frac4m$.`],
      solution: L`$c^2=4-\frac4m$, $e=\frac ca=\sqrt{1-\frac1m}$. $1-\frac1m=\frac14\iff m=\frac43$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`$n$ désigne un entier naturel.`, [
    q('1', 0.75, ['arith.2', 'arith.3'], L`Calculer $3(5n+2)-5(3n+1)$. En déduire $\operatorname{PGCD}(5n+2,\;3n+1)$.`, {
      answer: nb(1),
      hints: [L`Un diviseur commun divise toute combinaison des deux nombres.`],
      solution: L`$15n+6-15n-5=1$. Un diviseur commun divise 1 : le PGCD vaut 1.`,
    }),
    q('2', 0.75, ['arith.2', 'alg.1'], L`Vérifier que $n^2+1=(n+1)(n-1)+2$. En déduire que $\operatorname{PGCD}(n^2+1,\;n+1)$ divise 2.`, {
      solution: L`$(n+1)(n-1)+2=n^2-1+2=n^2+1$. Un diviseur commun $d$ de $n^2+1$ et $n+1$ divise $(n^2+1)-(n-1)(n+1)=2$.`,
    }),
    q('3', 0.75, ['arith.2', 'arith.1'], L`Démontrer que $\operatorname{PGCD}(n^2+1,\;n+1)=2$ si et seulement si $n$ est impair.`, {
      hints: [L`Étudie la parité de $n+1$ et de $n^2+1$.`],
      solution: L`Si $n$ est impair, $n+1$ et $n^2+1$ sont pairs : le PGCD vaut 2. Si $n$ est pair, $n+1$ est impair : le PGCD, diviseur de 2 et d'un impair, vaut 1.`,
    }),
    q('4', 0.75, ['arith.2'], L`Pour $n=2\,026$, donner $\operatorname{PGCD}(5n+2,\;3n+1)$ et $\operatorname{PGCD}(n^2+1,\;n+1)$, puis $\operatorname{PGCD}(2\,027^2+1,\;2\,028)$.`, {
      answer: nbs(['premier', 'deuxième', 'troisième'], [1, 1, 2]),
      hints: [L`Utilise les questions 1 et 3.`],
      solution: L`1 (question 1) ; 2 026 est pair, donc 1 ; 2 027 est impair, donc 2.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Une roue est partagée en 8 secteurs de même taille : 1 rouge, 3 bleus et 4 blancs. Une partie consiste à lancer la roue : on gagne 10 F si elle s'arrête sur le rouge, 2 F sur un bleu, et on perd $a$ F sur un blanc ($a>0$). On note $X$ le gain algébrique.`, [
    q('1', 0.75, ['alg.7'], L`Calculer $E(X)$ en fonction de $a$. Pour quelle valeur de $a$ le jeu est-il équitable ?`, {
      answer: nb(4),
      hints: [L`Les secteurs sont équiprobables.`],
      solution: L`$E(X)=\frac{10+3\times2-4a}8=\frac{16-4a}8$, nul si et seulement si $a=4$.`,
    }),
    q('2', 0.75, ['alg.7'], L`On prend $a=4$. Calculer la variance de $X$.`, {
      answer: nb(22),
      hints: [L`$E(X)=0$, donc $V(X)=E(X^2)$.`],
      solution: L`$E(X^2)=\frac{100+3\times4+4\times16}8=\frac{176}8=22$, et $V(X)=22-0^2=22$.`,
    }),
    q('3', 0.75, ['alg.7'], L`Fanta joue trois parties indépendantes. Calculer la probabilité qu'elle obtienne au moins une fois le rouge.`, {
      answer: nb('169/512'),
      hints: [L`Passe à l'événement contraire.`],
      solution: L`$1-\left(\frac78\right)^3=1-\frac{343}{512}=\frac{169}{512}\approx0{,}330$.`,
    }),
    q('4', 0.75, ['alg.7'], L`Elle joue maintenant 10 parties indépendantes ; $Y$ est le nombre de rouges obtenus. Calculer $P(Y=2)$, arrondie à $10^{-3}$.`, {
      answer: nb('0.242'),
      hints: [L`$Y$ suit une loi binomiale ; précise ses paramètres.`],
      solution: L`$Y\sim\mathcal B\left(10\,;\frac18\right)$ : $P(Y=2)=\binom{10}2\left(\frac18\right)^2\left(\frac78\right)^8=45\times\frac1{64}\times\left(\frac78\right)^8\approx0{,}242$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère l'équation différentielle $(E)$ : $y''-4y'+4y=0$, où $y$ est une fonction deux fois dérivable sur $\mathbb R$.`,
    [
      q('A.1', 1, ['ana.5', 'ana.2'], L`Pour $y$ deux fois dérivable, on pose $z(x)=y(x)e^{-2x}$, de sorte que $y=ze^{2x}$. Démontrer que $y''-4y'+4y=z''e^{2x}$. En déduire les solutions de $(E)$.`, {
        hints: [L`Calcule $y'$ et $y''$ en fonction de $z$, $z'$, $z''$.`],
        solution: L`$y'=(z'+2z)e^{2x}$ et $y''=(z''+4z'+4z)e^{2x}$, d'où $y''-4y'+4y=(z''+4z'+4z-4z'-8z+4z)e^{2x}=z''e^{2x}$. Donc $y$ est solution si et seulement si $z''=0$, soit $z=Ax+B$ : $y(x)=(Ax+B)e^{2x}$.`,
      }),
      q('A.2', 0.5, ['ana.5'], L`Déterminer la solution $f$ de $(E)$ telle que $f(0)=1$ et $f'(0)=1$.`, {
        answer: expr('(1-x)*e^(2x)', { label: '$f(x)=$' }),
        hints: [L`$f'(x)=(A+2Ax+2B)e^{2x}$.`],
        solution: L`$B=1$ et $A+2B=1$ : $A=-1$, $f(x)=(1-x)e^{2x}$.`,
      }),
      q('B.1', 0.25, ['ana.1', 'ana.3'], L`On note $\mathcal C$ la courbe de $f$. Déterminer les limites de $f$ en $-\infty$ et en $+\infty$.`, {
        hints: [L`En $-\infty$, développe : $f(x)=e^{2x}-xe^{2x}$.`],
        solution: L`En $-\infty$ : $e^{2x}\to0$ et $xe^{2x}=\frac12(2x)e^{2x}\to0$ : $f\to0$ (asymptote $y=0$). En $+\infty$ : $1-x\to-\infty$, $e^{2x}\to+\infty$ : $f\to-\infty$.`,
      }),
      q('B.2', 0.75, ['ana.2', 'ana.3'], L`Démontrer que $f'(x)=(1-2x)e^{2x}$, dresser le tableau de variations de $f$ et donner son maximum.`, {
        answer: nb('e/2'),
        hints: [L`$f'$ s'annule en $\frac12$.`],
        solution: L`$f'(x)=-e^{2x}+2(1-x)e^{2x}=(1-2x)e^{2x}$ : $f$ croît sur $]-\infty\,;\frac12]$, décroît ensuite. Maximum $f\left(\frac12\right)=\frac12e$.`,
      }),
      q('B.3', 1, ['ana.6'], L`Démontrer que $f''(x)=-4xe^{2x}$. Étudier la convexité de $f$ et donner le point d'inflexion de $\mathcal C$.`, {
        hints: [L`Dérive $f'$ comme en B.2.`],
        solution: L`$f''(x)=-2e^{2x}+2(1-2x)e^{2x}=-4xe^{2x}$ : $f$ est convexe sur $]-\infty\,;0]$ et concave sur $[0\,;+\infty[$. Point d'inflexion $(0\,;1)$.`,
      }),
      q('B.4', 0.25, ['ana.2'], L`Déterminer la tangente $T$ à $\mathcal C$ au point d'abscisse 0.`, {
        answer: expr('x+1', { label: '$y=$' }),
        hints: [L`$f(0)=1$, $f'(0)=1$.`],
        solution: L`$y=x+1$.`,
      }),
      q('B.5', 0.25, ['ana.1', 'ana.6'], L`Déterminer la limite de $\dfrac{f(x)}x$ en $+\infty$ et interpréter.`, {
        answer: choix([L`branche parabolique de direction $(Oy)$`, L`asymptote oblique`, L`branche parabolique de direction $(Ox)$`], 0),
        hints: [L`$\frac{f(x)}x=\left(\frac1x-1\right)e^{2x}$.`],
        solution: L`$\frac1x-1\to-1$ et $e^{2x}\to+\infty$ : la limite est $-\infty$, branche parabolique de direction $(Oy)$.`,
      }),
      q('B.6', 0.5, ['ana.6'], L`Tracer $T$ et $\mathcal C$.`, {
        solution: L`$\mathcal C$ part de l'axe des abscisses en $-\infty$, traverse $T$ en $(0\,;1)$ (inflexion), atteint $\left(\frac12\,;\frac e2\right)\approx(0{,}5\,;1{,}36)$, coupe l'axe en $(1\,;0)$ puis plonge vers $-\infty$.`,
      }),
      q('B.7', 1, ['ana.1', 'ana.6'], L`Discuter suivant les valeurs du réel $m$ le nombre de solutions de l'équation $f(x)=m$. Donner ce nombre pour $m=\frac12$.`, {
        answer: nb(2),
        hints: [L`Utilise les variations de $f$ sur $]-\infty\,;\frac12]$ et sur $[\frac12\,;+\infty[$, et la limite 0 en $-\infty$.`],
        solution: L`Sur $]-\infty\,;\frac12]$, $f$ croît strictement de 0 (exclu) à $\frac e2$ ; sur $[\frac12\,;+\infty[$, elle décroît strictement de $\frac e2$ à $-\infty$. $m\le0$ : une solution (dans $[1\,;+\infty[$) ; $0<m<\frac e2$ : deux ; $m=\frac e2$ : une ; $m>\frac e2$ : aucune. Pour $m=\frac12$ : deux.`,
      }),
      q('C.1', 1, ['ana.6', 'ana.2'], L`On pose $k(x)=f(x)-(x+1)$. Calculer $k'(x)$ et $k''(x)$, et démontrer que $k(x)$ a le signe de $-x$. Interpréter.`, {
        hints: [L`$k''=f''$ ; étudie le signe de $k'$ à partir de $k'(0)$, puis celui de $k$ à partir de $k(0)$.`],
        solution: L`$k'(x)=f'(x)-1$, $k''=f''$, de signe opposé à $x$ : $k'$ croît sur $]-\infty\,;0]$ et décroît ensuite, maximum $k'(0)=0$, donc $k'\le0$ et $k$ décroît sur $\mathbb R$, avec $k(0)=0$. Ainsi $k>0$ pour $x<0$ et $k<0$ pour $x>0$ : $\mathcal C$ est au-dessus de $T$ à gauche de 0 et au-dessous à droite.`,
      }),
      q('C.2', 0.5, ['ana.4'], L`Déterminer les réels $\alpha$ et $\beta$ tels que $F(x)=(\alpha x+\beta)e^{2x}$ soit une primitive de $f$. Calculer $\displaystyle\int_0^1f(x)\,dx$.`, {
        answer: nb('(e^2-3)/4'),
        hints: [L`$F'(x)=(\alpha+2\alpha x+2\beta)e^{2x}$ ; identifie avec $(1-x)e^{2x}$.`],
        solution: L`$2\alpha=-1$ et $\alpha+2\beta=1$ : $\alpha=-\frac12$, $\beta=\frac34$. $\int_0^1f=F(1)-F(0)=\frac14e^2-\frac34=\frac{e^2-3}4\approx1{,}10$.`,
      }),
      q('C.3', 0.5, ['ana.4', 'ana.1'], L`Pour $\lambda<0$, calculer l'aire du domaine compris entre $\mathcal C$, l'axe des abscisses et les droites $x=\lambda$ et $x=0$, puis sa limite quand $\lambda\to-\infty$.`, {
        answer: nb('0.75'),
        hints: [L`$f>0$ sur $]-\infty\,;1[$.`],
        solution: L`$F(0)-F(\lambda)=\frac34-\frac{3-2\lambda}4e^{2\lambda}\to\frac34$ car $\lambda e^{2\lambda}\to0$.`,
      }),
      q('C.4', 1, ['ana.1', 'ana.2'], L`Démontrer que l'équation $f(x)=1$ admet exactement deux solutions : 0 et un réel $\gamma\in\left]\frac12\,;1\right[$. Donner $\gamma$ arrondi à $10^{-2}$.`, {
        answer: nb('0.8'),
        hints: [L`Sur $]-\infty\,;0[$, $f<1$ ; sur $\left[\frac12\,;1\right]$, applique le théorème des valeurs intermédiaires.`],
        solution: L`Sur $]-\infty\,;\frac12]$, $f$ est strictement croissante : seule solution 0 ($f(0)=1$). Sur $\left[\frac12\,;+\infty\right[$, $f$ décroît strictement de $\frac e2>1$ à $-\infty$, avec $f(1)=0<1$ : une unique solution $\gamma\in\left]\frac12\,;1\right[$. $f(0{,}795)>1>f(0{,}8)$ : $\gamma\approx0{,}80$.`,
      }),
      q('C.5', 0.5, ['ana.3'], L`Démontrer que $\gamma=-\dfrac12\ln(1-\gamma)$.`, {
        hints: [L`Écris $(1-\gamma)e^{2\gamma}=1$ et prends le logarithme.`],
        solution: L`$e^{2\gamma}=\frac1{1-\gamma}$ ($1-\gamma>0$), d'où $2\gamma=-\ln(1-\gamma)$.`,
      }),
      q('C.6', 1, ['ana.4', 'ana.3'], L`À l'aide de C.2 et de l'égalité $e^{2\gamma}=\dfrac1{1-\gamma}$, démontrer que $\displaystyle\int_0^\gamma f(x)\,dx=\dfrac\gamma{4(1-\gamma)}$, et en donner une valeur arrondie à $10^{-2}$ (avec $\gamma\approx0{,}797$).`, {
        answer: nb('0.98'),
        hints: [L`Calcule $F(\gamma)-F(0)$ et remplace $e^{2\gamma}$, puis réduis au même dénominateur.`],
        solution: L`$F(\gamma)-F(0)=\frac{3-2\gamma}4e^{2\gamma}-\frac34=\frac{3-2\gamma}{4(1-\gamma)}-\frac34=\frac{3-2\gamma-3+3\gamma}{4(1-\gamma)}=\frac\gamma{4(1-\gamma)}$. Avec $\gamma\approx0{,}797$ : environ $0{,}98$.`,
      }),
    ],
    { 0: 'Partie A : l’équation différentielle', 2: 'Partie B : étude de f', 9: 'Partie C : position, aires et équation' },
  ),
])
