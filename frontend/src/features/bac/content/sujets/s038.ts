import { L, choix, cx, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S038 = sujet(38, 'Bac blanc : plans et sphères de l’espace, inverse modulo 26, équation réciproque et méthode de Héron', 2, [
  partie('Exercice 1', 4, L`L'espace est muni d'un repère orthonormé. On considère les points $A(1\,;1\,;0)$, $B(3\,;-1\,;2)$ et $C(0\,;2\,;4)$ ; $I$ est le milieu de $[AB]$.`, [
    q('1', 0.75, ['geo.4', 'geo.3'], L`Déterminer les coordonnées du barycentre $G$ de $(A,2)$, $(B,1)$, $(C,1)$.`, {
      answer: nbs(['$x_G=$', '$y_G=$', '$z_G=$'], ['5/4', '3/4', '3/2']),
      hints: [L`$x_G=\dfrac{2x_A+x_B+x_C}4$.`],
      solution: L`$G\left(\frac{2+3+0}4\,;\frac{2-1+2}4\,;\frac{0+2+4}4\right)=\left(\frac54\,;\frac34\,;\frac32\right)$.`,
    }),
    q('2', 1, ['geo.3', 'geo.1'], L`Déterminer une équation du plan médiateur $\mathcal P$ de $[AB]$ sous la forme $x-y+z=d$. Donner $d$.`, {
      answer: nb(3),
      hints: [L`$\mathcal P$ passe par $I$ et a pour vecteur normal $\overrightarrow{AB}$.`],
      solution: L`$I(2\,;0\,;1)$ et $\overrightarrow{AB}(2\,;-2\,;2)$, colinéaire à $(1\,;-1\,;1)$ : $x-y+z=2-0+1=3$.`,
    }),
    q('3', 1, ['geo.4', 'geo.3', 'geo.1'], L`Démontrer que, pour tout point $M$, $MA^2+MB^2=2MI^2+\dfrac{AB^2}2$. En déduire l'ensemble des points $M$ tels que $MA^2+MB^2=20$ ; donner son rayon.`, {
      answer: nb('sqrt(7)'),
      hints: [L`Développe avec $\overrightarrow{MA}=\overrightarrow{MI}+\overrightarrow{IA}$ et $\overrightarrow{IB}=-\overrightarrow{IA}$ ; $AB^2=12$.`],
      solution: L`$MA^2+MB^2=2MI^2+2\overrightarrow{MI}\cdot(\overrightarrow{IA}+\overrightarrow{IB})+IA^2+IB^2=2MI^2+\frac{AB^2}2$. Avec $AB^2=12$ : $2MI^2+6=20\iff MI=\sqrt7$ : sphère de centre $I$ et de rayon $\sqrt7$.`,
    }),
    q('4', 1.25, ['geo.3', 'geo.1'], L`Démontrer que $MA^2-MB^2=4(x-y+z)-12$ pour tout point $M(x\,;y\,;z)$, puis déterminer l'ensemble des points $M$ tels que $MA^2-MB^2=12$, sous la forme $x-y+z=d'$. Donner $d'$.`, {
      answer: nb(6),
      hints: [L`Développe $(x-1)^2-(x-3)^2$, $(y-1)^2-(y+1)^2$ et $z^2-(z-2)^2$.`],
      solution: L`$(x-1)^2-(x-3)^2=4x-8$, $(y-1)^2-(y+1)^2=-4y$, $z^2-(z-2)^2=4z-4$ : somme $4(x-y+z)-12$. $4(x-y+z)-12=12\iff x-y+z=6$ : plan parallèle à $\mathcal P$ (et $\mathcal P$ correspond à $MA^2-MB^2=0$).`,
    }),
  ]),

  partie('Exercice 2', 3, L`On considère l'équation $(E)$ : $11x-26y=1$, où $x$ et $y$ sont des entiers relatifs.`, [
    q('1', 1.25, ['arith.6', 'arith.3'], L`Vérifier que $(-7\,;-3)$ est solution de $(E)$, puis résoudre $(E)$. On écrira $x=-7+26k$ : exprimer $y$ en fonction de $k$.`, {
      answer: expr('-3+11k', { variable: 'k', domain: [-5, 5], label: '$y=$' }),
      hints: [L`Par différence : $11(x+7)=26(y+3)$ ; Gauss avec $\operatorname{PGCD}(11,26)=1$.`],
      solution: L`$-77+78=1$. $11(x+7)=26(y+3)$ ; 26 divise $11(x+7)$ et est premier avec 11, donc $x+7=26k$ ; puis $y+3=11k$. Solutions : $(-7+26k\,;-3+11k)$.`,
    }),
    q('2', 0.75, ['arith.5', 'arith.6'], L`En déduire l'entier $u$ de $\{0,\dots,25\}$ tel que $11u\equiv1\ [26]$.`, {
      answer: nb(19),
      hints: [L`Cherche la solution de $(E)$ avec $0\le x\le25$.`],
      solution: L`$x=19$ (pour $k=1$) vérifie $11\times19=209=8\times26+1$ : $u=19$.`,
    }),
    q('3', 0.5, ['arith.5'], L`Un message est chiffré par $y\equiv11x+8\ [26]$ (lettres numérotées de 0 à 25). Montrer que $x\equiv19(y-8)\ [26]$ et déchiffrer la lettre de rang $y=0$ : donner le rang $x$.`, {
      answer: nb(4),
      hints: [L`Multiplie $y-8\equiv11x$ par 19.`],
      solution: L`$19(y-8)\equiv209x\equiv x\ [26]$. Pour $y=0$ : $x\equiv-152\equiv-152+156=4$ (la lettre E). Vérification : $11\times4+8=52\equiv0$.`,
    }),
    q('4', 0.5, ['arith.6'], L`Combien de solutions de $(E)$ vérifient $0\le x\le100$ ?`, {
      answer: nb(4),
      hints: [L`$0\le-7+26k\le100$.`],
      solution: L`$\frac7{26}\le k\le\frac{107}{26}$, soit $k\in\{1,2,3,4\}$ : $x\in\{19,45,71,97\}$, 4 solutions.`,
    }),
  ]),

  partie('Exercice 3', 3, L`On considère l'équation $(R)$ : $x^4-5x^3+6x^2-5x+1=0$, d'inconnue complexe $x$.`, [
    q('1', 0.75, ['alg.1'], L`Vérifier que 0 n'est pas solution, puis démontrer que $(R)$ équivaut à $X^2-5X+4=0$ avec $X=x+\dfrac1x$.`, {
      solution: L`$0^4-0+0-0+1=1\ne0$. On divise par $x^2$ : $x^2+\frac1{x^2}-5\left(x+\frac1x\right)+6=0$. Or $x^2+\frac1{x^2}=X^2-2$, d'où $X^2-5X+4=0$.`,
    }),
    q('2', 0.75, ['alg.1'], L`Résoudre $X^2-5X+4=0$.`, {
      answer: nbs(['', ''], [1, 4], true),
      hints: [L`1 est racine évidente.`],
      solution: L`$X=1$ ou $X=4$ (produit 4, somme 5).`,
    }),
    q('3', 1, ['alg.1'], L`En déduire les solutions réelles de $(R)$.`, {
      answer: nbs(['', ''], ['2-sqrt(3)', '2+sqrt(3)'], true),
      hints: [L`$x+\frac1x=4\iff x^2-4x+1=0$.`],
      solution: L`$x+\frac1x=4$ donne $x=2\pm\sqrt3$ (réelles). $x+\frac1x=1\iff x^2-x+1=0$, de discriminant $-3<0$ : pas de solution réelle.`,
    }),
    q('4', 0.5, ['alg.2', 'alg.3'], L`Donner les solutions non réelles de $(R)$ ; écrire celle de partie imaginaire positive sous forme algébrique.`, {
      answer: cx('1/2', 'sqrt(3)/2'),
      hints: [L`Résous $x^2-x+1=0$ dans $\mathbb C$.`],
      solution: L`$x=\frac{1\pm i\sqrt3}2=e^{\pm i\pi/3}$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $g$ définie sur $]0\,;+\infty[$ par $g(x)=\dfrac12\left(x+\dfrac2x\right)$, de courbe $\mathcal C$, et la suite $(u_n)$ définie par $u_0=2$ et $u_{n+1}=g(u_n)$ (méthode de Héron).`,
    [
      q('A.1', 0.75, ['ana.1', 'ana.6'], L`Déterminer les limites de $g$ en 0 et en $+\infty$. Démontrer que la droite $\Delta$ d'équation $y=\frac x2$ est asymptote à $\mathcal C$ en $+\infty$ et préciser leur position.`, {
        answer: choix([L`$\mathcal C$ est au-dessus de $\Delta$`, L`$\mathcal C$ est au-dessous de $\Delta$`, L`$\mathcal C$ coupe $\Delta$`], 0),
        hints: [L`$g(x)-\frac x2=\frac1x$.`],
        solution: L`$\lim_0g=+\infty$ (asymptote $x=0$), $\lim_{+\infty}g=+\infty$. $g(x)-\frac x2=\frac1x\to0$ et $>0$ : $\Delta$ est asymptote, $\mathcal C$ est au-dessus.`,
      }),
      q('A.2', 0.75, ['ana.2'], L`Calculer $g'(x)$.`, {
        answer: expr('(x^2-2)/(2x^2)', { domain: [0.5, 4], label: "$g'(x)=$" }),
        hints: [L`Dérive $\frac x2$ et $\frac1x$, puis réduis au même dénominateur.`],
        solution: L`$g'(x)=\frac12-\frac1{x^2}=\dfrac{x^2-2}{2x^2}$.`,
      }),
      q('A.3', 0.5, ['ana.6'], L`Dresser le tableau de variations de $g$ et donner son minimum.`, {
        answer: nb('sqrt(2)'),
        hints: [L`$g'(x)$ a le signe de $x^2-2$.`],
        solution: L`$g$ décroît sur $\left]0\,;\sqrt2\right]$, croît sur $\left[\sqrt2\,;+\infty\right[$. Minimum $g(\sqrt2)=\frac12\left(\sqrt2+\frac2{\sqrt2}\right)=\sqrt2$.`,
      }),
      q('A.4', 0.75, ['ana.6'], L`Démontrer que, pour tout $x>0$, $g(x)-\sqrt2=\dfrac{\left(x-\sqrt2\right)^2}{2x}$.`, {
        solution: L`$\frac{(x-\sqrt2)^2}{2x}=\frac{x^2-2\sqrt2x+2}{2x}=\frac x2-\sqrt2+\frac1x=g(x)-\sqrt2$.`,
      }),
      q('A.5', 0.5, ['ana.6'], L`Tracer $\Delta$, la droite $y=x$ et $\mathcal C$.`, {
        solution: L`$\mathcal C$ : asymptote verticale $x=0$, minimum $(\sqrt2\,;\sqrt2)$, qui est aussi le point où $\mathcal C$ coupe la droite $y=x$ ; branche au-dessus de $\Delta$ en $+\infty$.`,
      }),
      q('B.1', 0.5, ['alg.4'], L`Calculer $u_1$ et $u_2$ (fractions).`, {
        answer: nbs(['$u_1=$', '$u_2=$'], ['3/2', '17/12']),
        hints: [L`$u_1=\frac12\left(2+1\right)$.`],
        solution: L`$u_1=\frac32$ et $u_2=\frac12\left(\frac32+\frac43\right)=\frac{17}{12}$.`,
      }),
      q('B.2', 0.5, ['alg.4'], L`Démontrer que, pour tout $n$, $u_n\ge\sqrt2$.`, {
        solution: L`$u_0=2\ge\sqrt2$ et, pour $n\ge0$, $u_{n+1}-\sqrt2=\frac{(u_n-\sqrt2)^2}{2u_n}\ge0$ (A.4, avec $u_n>0$, ce qui se vérifie par récurrence).`,
      }),
      q('B.3', 0.75, ['alg.4'], L`Démontrer que la suite $(u_n)$ est décroissante.`, {
        solution: L`$u_{n+1}-u_n=\frac1{u_n}-\frac{u_n}2=\frac{2-u_n^2}{2u_n}\le0$, car $u_n\ge\sqrt2$.`,
      }),
      q('B.4', 0.75, ['alg.4', 'ana.1'], L`En déduire que $(u_n)$ converge et déterminer sa limite.`, {
        answer: nb('sqrt(2)'),
        hints: [L`La limite $\ell\ge\sqrt2$ vérifie $g(\ell)=\ell$.`],
        solution: L`Décroissante et minorée par $\sqrt2$ : elle converge vers $\ell\ge\sqrt2$, avec $g(\ell)=\ell$ ($g$ continue), soit $\ell^2=2$ : $\ell=\sqrt2$.`,
      }),
      q('B.5', 0.75, ['alg.4'], L`On pose $e_n=u_n-\sqrt2$. Démontrer que $e_{n+1}\le\dfrac{e_n^2}2$.`, {
        solution: L`$e_{n+1}=\frac{e_n^2}{2u_n}$ et $u_n\ge\sqrt2\ge1$, donc $e_{n+1}\le\frac{e_n^2}2$.`,
      }),
      q('B.6', 1, ['alg.4'], L`Sachant que $e_1<0{,}09$, majorer $e_2$ puis $e_3$. Calculer $u_3$ sous forme de fraction : c'est une valeur approchée de $\sqrt2$ à $10^{-5}$ près.`, {
        answer: nb('577/408'),
        hints: [L`$u_3=g\left(\frac{17}{12}\right)$.`],
        solution: L`$e_2\le\frac{0{,}09^2}2\approx0{,}0041$, puis $e_3\le\frac{0{,}0041^2}2<10^{-5}$. $u_3=\frac12\left(\frac{17}{12}+\frac{24}{17}\right)=\frac{577}{408}\approx1{,}414216$ : le nombre de décimales exactes double environ à chaque étape.`,
      }),
      q('B.7', 1, ['alg.4', 'arith.1'], L`Pour $n\ge1$, on écrit $u_n=\dfrac{p_n}{q_n}$ avec $p_1=3$, $q_1=2$, $p_{n+1}=p_n^2+2q_n^2$ et $q_{n+1}=2p_nq_n$. Vérifier que $u_{n+1}=\frac{p_{n+1}}{q_{n+1}}$, puis démontrer par récurrence que $p_n^2-2q_n^2=1$.`, {
        solution: L`$g\left(\frac pq\right)=\frac12\left(\frac pq+\frac{2q}p\right)=\frac{p^2+2q^2}{2pq}$. Pour $n=1$ : $9-8=1$. Si $p_n^2-2q_n^2=1$ : $p_{n+1}^2-2q_{n+1}^2=(p_n^2+2q_n^2)^2-8p_n^2q_n^2=(p_n^2-2q_n^2)^2=1$. (On retrouve $u_3=\frac{577}{408}$ : $577^2-2\times408^2=1$.)`,
      }),
      q('C.1', 0.5, ['ana.4', 'ana.3'], L`Déterminer une primitive de $g$ sur $]0\,;+\infty[$.`, {
        answer: expr('x^2/4+ln(x)', { domain: [0.5, 4], label: '$G(x)=$', upToConstant: true }),
        hints: [L`$g(x)=\frac x2+\frac1x$.`],
        solution: L`$G(x)=\frac{x^2}4+\ln x$.`,
      }),
      q('C.2', 0.5, ['ana.4'], L`Calculer l'aire du domaine compris entre $\mathcal C$, $\Delta$ et les droites $x=1$ et $x=e$.`, {
        answer: nb(1),
        hints: [L`L'écart vertical vaut $\frac1x$.`],
        solution: L`$\displaystyle\int_1^e\frac1x\,dx=1$ u.a.`,
      }),
      q('C.3', 0.5, ['ana.4', 'ana.1'], L`Pour $\lambda>1$, on note $\mathcal A(\lambda)$ l'aire entre $\mathcal C$, $\Delta$ et les droites $x=1$, $x=\lambda$. Déterminer la limite de $\mathcal A(\lambda)$ quand $\lambda\to+\infty$. Comparer avec le résultat de la question C.2.`, {
        answer: choix([L`$+\infty$`, '1', '0'], 0),
        hints: [L`Calcule $\mathcal A(\lambda)$ à l'aide d'une primitive de $\frac1x$.`],
        solution: L`$\mathcal A(\lambda)=\ln\lambda\to+\infty$ : bien que $\mathcal C$ se rapproche de $\Delta$, l'écart $\frac1x$ ne diminue pas assez vite pour que l'aire reste finie (contrairement à un écart en $e^{-x}$). L'aire sur $[1\,;e]$ vaut 1, mais elle augmente de 1 à chaque fois que $\lambda$ est multiplié par $e$.`,
      }),
    ],
    { 0: 'Partie A : étude de g', 5: 'Partie B : la méthode de Héron', 12: 'Partie C : aires' },
  ),
])
