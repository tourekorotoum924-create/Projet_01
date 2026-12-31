import { L, choix, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S016 = sujet(16, 'Bac blanc : puissances modulo 7, tétraèdre, ajustement affine et croissance logistique', 2, [
  partie('Exercice 1', 4, L`On étudie les restes de la division euclidienne des puissances de 3 par 7.`, [
    q('1', 0.75, ['arith.5'], L`Calculer les restes de $3^n$ modulo 7 pour $n$ allant de 0 à 6. Quel est le plus petit entier $k>0$ tel que $3^k\equiv1\ [7]$ ?`, {
      answer: nb(6),
      hints: [L`Calcule de proche en proche : chaque reste se déduit du précédent en le multipliant par 3, puis en réduisant modulo 7.`],
      solution: L`Restes successifs : $1, 3, 2, 6, 4, 5, 1$. Le plus petit $k>0$ tel que $3^k\equiv1\ [7]$ est $k=6$ : les restes se répètent avec une période 6.`,
    }),
    q('2', 1, ['arith.5'], L`Déterminer le reste de la division euclidienne de $3^{2026}$ par 7.`, {
      answer: nb(4),
      hints: [L`Écris $2\,026=6q+r$ avec $0\le r<6$, puis utilise $3^6\equiv1\ [7]$.`],
      solution: L`$2\,026=6\times337+4$, donc $3^{2026}=\left(3^6\right)^{337}\times3^4\equiv1\times81\equiv4\ [7]$.`,
    }),
    q('3', 0.75, ['arith.5'], L`En déduire le reste de la division euclidienne de $2\,026^{2026}$ par 7.`, {
      answer: nb(4),
      hints: [L`Cherche d'abord le reste de $2\,026$ modulo 7.`],
      solution: L`$2\,026=7\times289+3$, donc $2\,026\equiv3\ [7]$ et $2\,026^{2026}\equiv3^{2026}\equiv4\ [7]$.`,
    }),
    q('4', 0.75, ['arith.5'], L`Déterminer les entiers naturels $n$ tels que $3^n\equiv2\ [7]$. Donner le plus petit d'entre eux supérieur à 100.`, {
      answer: nb(104),
      hints: [L`D'après la question 1, un seul reste $r\in\{0,\dots,5\}$ convient pour $n$ modulo 6.`],
      solution: L`$3^n\equiv2\ [7]\iff n\equiv2\ [6]$ (d'après la période 6). Le plus petit de ces entiers supérieur à 100 est $104=6\times17+2$.`,
    }),
    q('5', 0.75, ['arith.5', 'arith.1'], L`Combien d'entiers $n$ compris entre 1 et 100 sont tels que 7 divise $3^n+1$ ?`, {
      answer: nb(17),
      hints: [L`$3^n+1\equiv0\ [7]\iff3^n\equiv6\ [7]$ : quel est le reste de $n$ modulo 6 ?`],
      solution: L`$3^n\equiv6\ [7]\iff n\equiv3\ [6]$ : $n\in\{3,9,\dots,99\}$, soit $\frac{99-3}{6}+1=17$ entiers.`,
    }),
  ]),

  partie('Exercice 2', 3, L`L'espace est muni d'un repère orthonormé $(O\,;\vec\imath,\vec\jmath,\vec k)$. On considère les points $A(1\,;0\,;0)$, $B(0\,;2\,;0)$ et $C(0\,;0\,;3)$.`, [
    q('1', 0.75, ['geo.3'], L`Montrer que le plan $(ABC)$ a une équation de la forme $6x+by+cz=6$ ; donner $b$ et $c$.`, {
      answer: nbs(['$b=$', '$c=$'], [3, 2]),
      hints: [L`Écris que les coordonnées de $B$ puis de $C$ vérifient l'équation.`],
      solution: L`$A$ vérifie $6\times1=6$. $B$ : $2b=6$, $b=3$. $C$ : $3c=6$, $c=2$. Les trois points ne sont pas alignés : $(ABC)$ : $6x+3y+2z=6$.`,
    }),
    q('2', 0.75, ['geo.3'], L`Calculer la distance du point $O$ au plan $(ABC)$.`, {
      answer: nb('6/7'),
      hints: [L`$d=\dfrac{|ax_O+by_O+cz_O+d|}{\sqrt{a^2+b^2+c^2}}$ avec l'équation $6x+3y+2z-6=0$.`],
      solution: L`$d=\dfrac{|-6|}{\sqrt{36+9+4}}=\dfrac67$.`,
    }),
    q('3', 0.25, ['geo.3'], L`Calculer le volume du tétraèdre $OABC$.`, {
      answer: nb(1),
      hints: [L`Prends pour base le triangle rectangle $OAB$ et pour hauteur $OC$.`],
      solution: L`$V=\frac13\times\frac{1\times2}{2}\times3=1$ unité de volume.`,
    }),
    q('4', 0.75, ['geo.3'], L`En déduire l'aire du triangle $ABC$.`, {
      answer: nb('7/2'),
      hints: [L`Écris aussi $V=\frac13\times\mathcal A_{ABC}\times d(O,(ABC))$.`],
      solution: L`$1=\frac13\times\mathcal A\times\frac67$, donc $\mathcal A=\frac72$ unités d'aire.`,
    }),
    q('5', 0.5, ['geo.3'], L`Déterminer les coordonnées du projeté orthogonal $H$ de $O$ sur le plan $(ABC)$.`, {
      answer: nbs(['$x_H=$', '$y_H=$', '$z_H=$'], ['36/49', '18/49', '12/49']),
      hints: [L`$H$ est sur la droite passant par $O$ et dirigée par le vecteur normal $(6\,;3\,;2)$ : $H(6t\,;3t\,;2t)$.`],
      solution: L`$H(6t\,;3t\,;2t)$ appartient au plan : $36t+9t+4t=6$, donc $t=\frac6{49}$ et $H\left(\frac{36}{49}\,;\frac{18}{49}\,;\frac{12}{49}\right)$. Vérification : $OH=7t=\frac67$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Kamissa suit le chiffre d'affaires de sa coopérative (en centaines de milliers de francs CFA) sur six années :

Rang $x_i$ : 1, 2, 3, 4, 5, 6
Chiffre $y_i$ : 12 ; 15 ; 19 ; 22 ; 26 ; 30`, [
    q('1', 0.5, ['alg.6'], L`Calculer les coordonnées du point moyen $G$ (valeurs exactes).`, {
      answer: nbs(['$\\bar x=$', '$\\bar y=$'], ['3.5', '62/3']),
      hints: [L`Fais la moyenne de chaque ligne du tableau.`],
      solution: L`$\bar x=\frac{21}6=3{,}5$ et $\bar y=\frac{124}6=\frac{62}3\approx20{,}67$.`,
    }),
    q('2', 1.25, ['alg.6'], L`Calculer la variance $V(x)$ et la covariance $\operatorname{cov}(x,y)$, puis déterminer l'équation $y=ax+b$ de la droite de régression de $y$ en $x$ (valeur exacte de $a$, $b$ arrondi à $10^{-2}$).`, {
      answer: nbs(['$a=$', '$b=$'], ['3.6', '8.07']),
      hints: [L`$a=\dfrac{\operatorname{cov}(x,y)}{V(x)}$ et la droite passe par $G$.`],
      solution: L`$V(x)=\frac{6{,}25+2{,}25+0{,}25+0{,}25+2{,}25+6{,}25}6=\frac{35}{12}$ et $\operatorname{cov}(x,y)=\frac16\sum(x_i-3{,}5)(y_i-\bar y)=10{,}5$. Donc $a=\dfrac{10{,}5}{35/12}=3{,}6$ et $b=\bar y-a\bar x=\frac{62}3-12{,}6=\frac{121}{15}\approx8{,}07$.`,
    }),
    q('3', 0.5, ['alg.6'], L`Le coefficient de corrélation linéaire vaut $r\approx0{,}999$. Que peut-on en conclure ?`, {
      answer: choix([L`l'ajustement affine est très bien justifié`, L`il n'y a aucun lien entre $x$ et $y$`, L`$y$ décroît quand $x$ croît`], 0),
      hints: [L`Compare $|r|$ à 1.`],
      solution: L`$|r|$ est très proche de 1 : la corrélation linéaire est très forte, l'ajustement affine est justifié.`,
    }),
    q('4', 0.75, ['alg.6'], L`Estimer le chiffre d'affaires de la 9ᵉ année (à $10^{-1}$ près).`, {
      answer: nb('40.5'),
      hints: [L`Remplace $x$ par 9 dans l'équation de la droite.`],
      solution: L`$y\approx3{,}6\times9+\frac{121}{15}\approx40{,}5$, soit environ 4 050 000 F CFA.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`Dans un village, Abdoulaye étudie la propagation d'une information. On note $f(t)$ le nombre de personnes informées (en centaines) au bout de $t$ jours, avec $f(0)=1$. On admet que la fonction $z=\dfrac1f$ est solution de l'équation différentielle $(E)$ : $z'=-z+0{,}1$.`,
    [
      q('A.1', 0.25, ['ana.5'], L`Déterminer la solution constante de $(E)$.`, {
        answer: nb('0.1'),
        hints: [L`Une fonction constante a une dérivée nulle.`],
        solution: L`Si $z=c$, alors $0=-c+0{,}1$, donc $c=0{,}1$.`,
      }),
      q('A.2', 1.25, ['ana.5', 'ana.3'], L`Résoudre $(E)$, puis déterminer la solution $z$ telle que $z(0)=1$.`, {
        answer: expr('0.1+0.9e^(-t)', { variable: 't', domain: [0, 5], label: '$z(t)=$' }),
        hints: [L`$z$ est solution de $(E)$ si et seulement si $z-0{,}1$ est solution de $y'=-y$.`, L`Les solutions de $y'=-y$ sont les fonctions $t\mapsto Ce^{-t}$.`],
        solution: L`$(z-0{,}1)'=-(z-0{,}1)$, donc $z(t)=0{,}1+Ce^{-t}$. $z(0)=0{,}1+C=1$ donne $C=0{,}9$ : $z(t)=0{,}1+0{,}9e^{-t}$.`,
      }),
      q('A.3', 1.25, ['ana.5', 'ana.2'], L`En déduire que $f(t)=\dfrac{10}{1+9e^{-t}}$, puis montrer que $f'=f\left(1-\dfrac f{10}\right)$.`, {
        solution: L`$f=\dfrac1z=\dfrac1{0{,}1(1+9e^{-t})}=\dfrac{10}{1+9e^{-t}}$. Comme $f=\frac1z$, $f'=-\dfrac{z'}{z^2}=\dfrac{z-0{,}1}{z^2}=\dfrac1z-\dfrac{0{,}1}{z^2}=f-0{,}1f^2=f\left(1-\dfrac f{10}\right)$.`,
      }),
      q('B.1', 0.5, ['ana.1', 'ana.3'], L`Déterminer la limite de $f$ en $+\infty$. Interpréter.`, {
        answer: nb(10),
        hints: [L`$e^{-t}\to0$ quand $t\to+\infty$.`],
        solution: L`$\lim_{+\infty}f=\frac{10}1=10$ : à long terme, environ 1 000 personnes seront informées.`,
      }),
      q('B.2', 1, ['ana.2', 'ana.3'], L`Calculer $f'(t)$ et en déduire le sens de variation de $f$ sur $[0\,;+\infty[$.`, {
        answer: expr('90e^(-t)/(1+9e^(-t))^2', { variable: 't', domain: [0, 5], label: "$f'(t)=$" }),
        hints: [L`$\left(\dfrac{10}{v}\right)'=-\dfrac{10v'}{v^2}$ avec $v=1+9e^{-t}$.`],
        solution: L`Avec $v(t)=1+9e^{-t}>0$ : $v'(t)=-9e^{-t}$, donc $f'(t)=\dfrac{90e^{-t}}{(1+9e^{-t})^2}>0$ : $f$ est strictement croissante.`,
      }),
      q('B.3', 1, ['ana.3'], L`Déterminer, en jours, l'instant $t_1$ où la moitié des 1 000 personnes est informée ($f(t_1)=5$). Donner la valeur exacte.`, {
        answer: nb('ln(9)'),
        hints: [L`$f(t)=5\iff1+9e^{-t}=2$.`],
        solution: L`$1+9e^{-t}=2\iff e^{-t}=\frac19\iff t=\ln9\approx2{,}2$ jours.`,
      }),
      q('B.4', 0.5, ['ana.6', 'ana.2'], L`On admet que $f''(t)=\dfrac{90e^{-t}(9e^{-t}-1)}{(1+9e^{-t})^3}$. Déterminer l'abscisse du point d'inflexion de la courbe de $f$.`, {
        answer: nb('ln(9)'),
        hints: [L`Étudie le signe de $9e^{-t}-1$.`],
        solution: L`$f''(t)$ a le signe de $9e^{-t}-1$, positif pour $t<\ln9$ et négatif ensuite : point d'inflexion d'abscisse $\ln9$ (la propagation est la plus rapide à ce moment).`,
      }),
      q('B.5', 0.75, ['ana.4', 'ana.3'], L`Vérifier que $f(t)=\dfrac{10e^t}{e^t+9}$, puis donner une primitive $F$ de $f$ sur $[0\,;+\infty[$.`, {
        answer: expr('10ln(e^t+9)', { variable: 't', domain: [0, 5], label: '$F(t)=$', upToConstant: true }),
        hints: [L`Multiplie numérateur et dénominateur par $e^t$ ; puis reconnais la forme $\frac{u'}{u}$.`],
        solution: L`$f(t)=\dfrac{10e^t}{e^t(1+9e^{-t})}=\dfrac{10e^t}{e^t+9}$, de la forme $10\frac{u'}u$ avec $u=e^t+9>0$ : $F(t)=10\ln(e^t+9)$.`,
      }),
      q('B.6', 0.5, ['ana.4'], L`Calculer la valeur moyenne de $f$ sur $[0\,;\ln9]$ (arrondie à $10^{-2}$).`, {
        answer: nb('10*ln(1.8)/ln(9)'),
        hints: [L`$\mu=\dfrac1{\ln9}\displaystyle\int_0^{\ln9}f(t)\,dt$.`],
        solution: L`$\displaystyle\int_0^{\ln9}f=10\ln18-10\ln10=10\ln1{,}8$, donc $\mu=\dfrac{10\ln1{,}8}{\ln9}\approx2{,}68$ centaines.`,
      }),
      q('B.7', 0.5, ['ana.6'], L`Tracer la courbe de $f$ sur $[0\,;7]$, en faisant apparaître l'asymptote et le point d'inflexion.`, {
        solution: L`$f(0)=1$, $f$ croissante, asymptote $y=10$ en $+\infty$, point d'inflexion $(\ln9\,;5)\approx(2{,}2\,;5)$ où la pente vaut $f'(\ln9)=\frac{10}4=2{,}5$ (maximale) ; la courbe a une forme en S.`,
      }),
      q('C.1', 0.5, ['ana.3'], L`Au bout de combien de jours (valeur exacte) 900 personnes sont-elles informées ?`, {
        answer: nb('ln(81)'),
        hints: [L`Résous $f(t)=9$, c'est-à-dire $1+9e^{-t}=\frac{10}9$.`],
        solution: L`$9e^{-t}=\frac19\iff e^{-t}=\frac1{81}\iff t=\ln81=2\ln9\approx4{,}4$ jours.`,
      }),
      q('C.2', 1.25, ['ana.6'], L`On prolonge $f$ à $\mathbb R$ par la même formule. Montrer que, pour tout réel $t$, $f(t)+f(2\ln9-t)=10$. Que peut-on en déduire pour la courbe de $f$ ?`, {
        solution: L`$e^{-(2\ln9-t)}=\frac{e^t}{81}$, donc $f(2\ln9-t)=\dfrac{10}{1+\frac{e^t}9}=\dfrac{90}{9+e^t}$. Et $f(t)=\dfrac{10e^t}{e^t+9}$. Somme : $\dfrac{10e^t+90}{e^t+9}=10$. La courbe est symétrique par rapport au point $(\ln9\,;5)$, son point d'inflexion.`,
      }),
      q('C.3', 0.75, ['alg.4', 'ana.1'], L`On pose $u_n=f(n)$ pour tout entier naturel $n$. Préciser le sens de variation et la limite de $(u_n)$.`, {
        answer: nb(10),
        hints: [L`Utilise les résultats de la partie B.`],
        solution: L`$f$ est croissante, donc $(u_n)$ est croissante ; $\lim u_n=\lim_{+\infty}f=10$.`,
      }),
    ],
    { 0: 'Partie A : une équation différentielle', 3: 'Partie B : étude de f', 10: 'Partie C : seuils et symétrie' },
  ),
])
