import { L, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S018 = sujet(18, 'Bac blanc : PGCD et PPCM, hyperbole, système 3 × 3 et suite des radicaux emboîtés', 2, [
  partie('Exercice 1', 4, L`Les questions sont indépendantes.`, [
    q('1', 0.75, ['arith.2'], L`À l'aide de l'algorithme d'Euclide, calculer $\operatorname{PGCD}(1\,078\,;462)$.`, {
      answer: nb(154),
      hints: [L`Écris $1\,078=2\times462+r$, puis recommence avec le couple $(462\,;r)$ jusqu'à obtenir un reste nul.`],
      solution: L`$1\,078=2\times462+154$ et $462=3\times154+0$ : le PGCD est le dernier reste non nul, 154.`,
    }),
    q('2', 0.5, ['arith.2'], L`En déduire $\operatorname{PPCM}(1\,078\,;462)$.`, {
      answer: nb(3234),
      hints: [L`$\operatorname{PGCD}(a,b)\times\operatorname{PPCM}(a,b)=ab$.`],
      solution: L`$\operatorname{PPCM}=\dfrac{1\,078\times462}{154}=7\times462=3\,234$.`,
    }),
    q('3', 1, ['arith.2', 'arith.3'], L`Déterminer le nombre de couples d'entiers naturels $(a,b)$ avec $a<b$, tels que $\operatorname{PGCD}(a,b)=12$ et $\operatorname{PPCM}(a,b)=360$.`, {
      answer: nb(4),
      hints: [L`Écris $a=12a'$, $b=12b'$ avec $a'$ et $b'$ premiers entre eux : que vaut alors $a'b'$ ?`],
      solution: L`$\operatorname{PPCM}=12a'b'=360$, donc $a'b'=30$ avec $\operatorname{PGCD}(a',b')=1$ et $a'<b'$ : $(1,30)$, $(2,15)$, $(3,10)$, $(5,6)$. D'où 4 couples : $(12,360)$, $(24,180)$, $(36,120)$, $(60,72)$.`,
    }),
    q('4', 0.75, ['arith.2', 'arith.1'], L`Pour tout entier naturel $n$, calculer $\operatorname{PGCD}(2n+3\,;n+2)$.`, {
      answer: nb(1),
      hints: [L`Un diviseur commun à $2n+3$ et $n+2$ divise toute combinaison $(2n+3)-2(n+2)$.`],
      solution: L`Si $d$ divise $2n+3$ et $n+2$, il divise $(2n+3)-2(n+2)=-1$. Donc $\operatorname{PGCD}=1$.`,
    }),
    q('5', 1, ['arith.1'], L`Déterminer l'entier naturel $n$ tel que $n+2$ divise $n^2+5n+11$.`, {
      answer: nb(3),
      hints: [L`Effectue la division euclidienne de $n^2+5n+11$ par $n+2$ (en tant que polynômes).`],
      solution: L`$n^2+5n+11=(n+2)(n+3)+5$, donc $n+2$ divise $n^2+5n+11$ si et seulement si $n+2$ divise 5. Comme $n+2\ge2$, $n+2=5$ : $n=3$ (vérification : $9+15+11=35=5\times7$).`,
    }),
  ]),

  partie('Exercice 2', 3, L`Dans un repère orthonormé, on considère la courbe $\mathcal H$ d'équation $\dfrac{x^2}9-\dfrac{y^2}{16}=1$.`, [
    q('1', 0.75, ['geo.6'], L`Préciser la nature de $\mathcal H$ et l'abscisse positive $c$ de son foyer $F$.`, {
      answer: nb(5),
      hints: [L`Pour une hyperbole, $c^2=a^2+b^2$.`],
      solution: L`$\mathcal H$ est une hyperbole de centre $O$, d'axe focal $(Ox)$, avec $a=3$, $b=4$ et $c=\sqrt{9+16}=5$ : foyers $F(5\,;0)$ et $F'(-5\,;0)$.`,
    }),
    q('2', 0.25, ['geo.6'], L`Calculer son excentricité.`, {
      answer: nb('5/3'),
      hints: [L`$e=\frac ca$.`],
      solution: L`$e=\frac53$ (supérieure à 1, comme pour toute hyperbole).`,
    }),
    q('3', 0.75, ['geo.6'], L`Donner le coefficient directeur positif d'une asymptote de $\mathcal H$.`, {
      answer: nb('4/3'),
      hints: [L`Les asymptotes ont pour équations $y=\pm\frac bax$.`],
      solution: L`Asymptotes : $y=\frac43x$ et $y=-\frac43x$.`,
    }),
    q('4', 0.25, ['geo.6'], L`Déterminer l'ordonnée positive du point de $\mathcal H$ d'abscisse 5.`, {
      answer: nb('16/3'),
      hints: [L`Remplace $x$ par 5 dans l'équation de $\mathcal H$.`],
      solution: L`$\frac{y^2}{16}=\frac{25}9-1=\frac{16}9$, donc $y^2=\frac{256}9$ et $y=\frac{16}3$.`,
    }),
    q('5', 0.5, ['geo.6'], L`Donner une équation de la directrice associée au foyer $F$. Donner $x=\ldots$`, {
      answer: nb('9/5'),
      hints: [L`La directrice associée à $F(c\,;0)$ a pour équation $x=\frac{a^2}c$.`],
      solution: L`$x=\frac95$.`,
    }),
    q('6', 0.5, ['geo.6'], L`Vérifier, pour le point $M\left(5\,;\frac{16}3\right)$ de la question 4, que $MF=e\times d(M,\Delta)$, où $\Delta$ est la directrice de la question 5.`, {
      solution: L`$MF=\left|\frac{16}3\right|=\frac{16}3$ (car $M$ et $F$ ont la même abscisse 5). $d(M,\Delta)=5-\frac95=\frac{16}5$ et $e\times\frac{16}5=\frac53\times\frac{16}5=\frac{16}3$. L'égalité est vérifiée.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Pour tout réel $m$, on considère la matrice $M_m=\begin{pmatrix}1&1&1\\1&2&3\\1&3&m\end{pmatrix}$.`, [
    q('1', 0.75, ['alg.8'], L`Calculer le déterminant de $M_m$ en fonction de $m$.`, {
      answer: expr('m-5', { variable: 'm', domain: [0, 10], label: '$\\det M_m=$' }),
      hints: [L`Développe selon la première ligne.`],
      solution: L`$\det M_m=1\times(2m-9)-1\times(m-3)+1\times(3-2)=m-5$.`,
    }),
    q('2', 0.25, ['alg.8'], L`Pour quelle valeur de $m$ la matrice $M_m$ n'est-elle pas inversible ?`, {
      answer: nb(5),
      hints: [L`Une matrice carrée est inversible si et seulement si son déterminant est non nul.`],
      solution: L`$M_m$ est inversible si et seulement si $m\ne5$.`,
    }),
    q('3', 1, ['alg.8'], L`On prend $m=6$. Résoudre le système $\begin{cases}x+y+z=6\\x+2y+3z=14\\x+3y+6z=25\end{cases}$ par la méthode du pivot de Gauss.`, {
      answer: nbs(['$x=$', '$y=$', '$z=$'], [1, 2, 3]),
      hints: [L`Remplace $L_2$ par $L_2-L_1$ et $L_3$ par $L_3-L_1$, puis élimine $y$ dans la troisième équation.`],
      solution: L`$L_2-L_1$ : $y+2z=8$ ; $L_3-L_1$ : $2y+5z=19$. Puis $(2y+5z)-2(y+2z)=19-16$ : $z=3$, $y=2$, $x=1$.`,
    }),
    q('4', 1, ['alg.8'], L`On prend $m=5$. Montrer que le système $\begin{cases}x+y+z=6\\x+2y+3z=14\\x+3y+5z=22\end{cases}$ admet une infinité de solutions, et exprimer $x$ en fonction de $z$.`, {
      answer: expr('z-2', { variable: 'z', domain: [-5, 5], label: '$x=$' }),
      hints: [L`Élimine $x$ dans $L_2$ et dans $L_3$ : que remarques-tu ?`],
      solution: L`$L_2-L_1$ et $L_3-L_2$ donnent la même équation $y+2z=8$ : le système équivaut à $\begin{cases}x+y+z=6\\y=8-2z\end{cases}$, avec $z$ quelconque. Alors $x=6-(8-2z)-z=z-2$. Solutions : $(z-2\,;8-2z\,;z)$, $z\in\mathbb R$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $g$ définie sur $[-2\,;+\infty[$ par $g(x)=\sqrt{2+x}$ et la suite $(u_n)$ définie par $u_0=0$ et $u_{n+1}=g(u_n)$.`,
    [
      q('A.1', 0.75, ['ana.2'], L`Calculer $g'(x)$ pour $x>-2$ et en déduire le sens de variation de $g$.`, {
        answer: expr('1/(2sqrt(2+x))', { domain: [-1, 5], label: "$g'(x)=$" }),
        hints: [L`$(\sqrt u)'=\dfrac{u'}{2\sqrt u}$.`],
        solution: L`$g'(x)=\dfrac1{2\sqrt{2+x}}>0$ : $g$ est strictement croissante sur $[-2\,;+\infty[$.`,
      }),
      q('A.2', 1, ['alg.1'], L`Résoudre l'équation $g(x)=x$.`, {
        answer: nb(2),
        hints: [L`Une solution est positive ; élève au carré : $x^2-x-2=0$.`],
        solution: L`$g(x)=x$ impose $x\ge0$ et $2+x=x^2$, soit $x^2-x-2=0$ : $x=2$ ou $x=-1$. Seul $x=2$ convient.`,
      }),
      q('A.3', 0.75, ['ana.4'], L`Calculer l'aire, en unités d'aire, du domaine limité par la courbe de $g$, l'axe des abscisses et les droites $x=-2$ et $x=2$.`, {
        answer: nb('16/3'),
        hints: [L`Une primitive de $(2+x)^{1/2}$ est $\frac23(2+x)^{3/2}$.`],
        solution: L`$\displaystyle\int_{-2}^2\sqrt{2+x}\,dx=\left[\frac23(2+x)^{3/2}\right]_{-2}^2=\frac23\times8=\frac{16}3$ u.a.`,
      }),
      q('A.4', 0.75, ['ana.6', 'alg.4'], L`Tracer la courbe de $g$ et la droite $y=x$ sur $[-2\,;3]$, puis construire sur l'axe des abscisses les termes $u_0$, $u_1$, $u_2$, $u_3$. Quelle conjecture peut-on faire ?`, {
        solution: L`$g$ part de $(-2\,;0)$, croît et coupe la droite $y=x$ au point $(2\,;2)$. En partant de $u_0=0$, on monte à la courbe, on revient à la droite, on redescend sur l'axe : on obtient $u_1=\sqrt2\approx1{,}41$, $u_2\approx1{,}85$, $u_3\approx1{,}96$, en « escalier » vers 2. Conjecture : $(u_n)$ est croissante et converge vers 2.`,
      }),
      q('B.1', 0.5, ['alg.4'], L`Calculer $u_1$ et $u_2$ (valeurs exactes).`, {
        answer: nbs(['$u_1=$', '$u_2=$'], ['sqrt(2)', 'sqrt(2+sqrt(2))']),
        hints: [L`$u_1=\sqrt{2+u_0}$.`],
        solution: L`$u_1=\sqrt2$ et $u_2=\sqrt{2+\sqrt2}\approx1{,}848$.`,
      }),
      q('B.2', 1, ['alg.4'], L`Démontrer par récurrence que, pour tout $n$, $0\le u_n\le2$.`, {
        solution: L`Initialisation : $u_0=0\in[0\,;2]$. Hérédité : si $0\le u_n\le2$, comme $g$ est croissante, $g(0)\le u_{n+1}\le g(2)$, soit $\sqrt2\le u_{n+1}\le2$, donc $0\le u_{n+1}\le2$.`,
      }),
      q('B.3', 0.75, ['alg.4'], L`Démontrer que la suite $(u_n)$ est croissante.`, {
        solution: L`Par récurrence : $u_0=0\le u_1=\sqrt2$. Si $u_n\le u_{n+1}$, alors, $g$ étant croissante, $g(u_n)\le g(u_{n+1})$, soit $u_{n+1}\le u_{n+2}$.`,
      }),
      q('B.4', 0.75, ['alg.4', 'ana.1'], L`En déduire que $(u_n)$ converge et déterminer sa limite.`, {
        answer: nb(2),
        hints: [L`Croissante et majorée ; la limite $\ell$ vérifie $g(\ell)=\ell$ car $g$ est continue.`],
        solution: L`$(u_n)$ est croissante et majorée par 2 : elle converge vers $\ell\in[0\,;2]$. $g$ est continue, donc $g(\ell)=\ell$ et, d'après A.2, $\ell=2$.`,
      }),
      q('B.5', 1.25, ['alg.4'], L`Montrer que $2-u_{n+1}=\dfrac{2-u_n}{2+u_{n+1}}$, puis que $2-u_{n+1}\le\dfrac12(2-u_n)$. En déduire que $2-u_n\le\dfrac2{2^n}$.`, {
        solution: L`$(2-u_{n+1})(2+u_{n+1})=4-u_{n+1}^2=4-(2+u_n)=2-u_n$. Comme $u_{n+1}\ge0$, $2+u_{n+1}\ge2$, d'où, puisque $2-u_n\ge0$ (B.2), $2-u_{n+1}\le\frac12(2-u_n)$. Par récurrence, $2-u_n\le\left(\frac12\right)^n(2-u_0)=\frac2{2^n}$.`,
      }),
      q('B.6', 0.75, ['alg.4'], L`Déterminer le plus petit entier $n$ tel que $\dfrac2{2^n}<10^{-3}$. Que peut-on dire de $u_n$ pour cette valeur ?`, {
        answer: nb(11),
        hints: [L`$\frac2{2^n}<10^{-3}\iff2^n>2\,000$.`],
        solution: L`$2^{10}=1\,024$ et $2^{11}=2\,048$ : $n=11$. Alors $0\le2-u_{11}<10^{-3}$ : $u_{11}$ est une valeur approchée de 2 à $10^{-3}$ près.`,
      }),
      q('C.1', 1, ['alg.4'], L`Démontrer par récurrence que, pour tout $n$, $u_n=2\cos\left(\dfrac{\pi}{2^{n+1}}\right)$. On rappelle que $1+\cos2\theta=2\cos^2\theta$.`, {
        solution: L`Initialisation : $2\cos\frac\pi2=0=u_0$. Hérédité : si $u_n=2\cos\theta$ avec $\theta=\frac\pi{2^{n+1}}$, alors $u_{n+1}=\sqrt{2+2\cos\theta}=\sqrt{4\cos^2\frac\theta2}=2\cos\frac\theta2$ (car $\cos\frac\theta2>0$), et $\frac\theta2=\frac\pi{2^{n+2}}$.`,
      }),
      q('C.2', 0.25, ['alg.4'], L`En déduire la valeur exacte de $\cos\dfrac\pi8$.`, {
        answer: nb('sqrt(2+sqrt(2))/2'),
        hints: [L`$u_2=2\cos\frac\pi8$ ; utilise la valeur de $u_2$ trouvée en B.1.`],
        solution: L`$2\cos\frac\pi8=u_2=\sqrt{2+\sqrt2}$, donc $\cos\frac\pi8=\dfrac{\sqrt{2+\sqrt2}}2$.`,
      }),
      q('C.3', 0.5, ['ana.1'], L`Retrouver la limite de $(u_n)$ à l'aide de cette expression.`, {
        solution: L`$\frac\pi{2^{n+1}}\to0$ et $\cos$ est continue en 0 : $u_n\to2\cos0=2$.`,
      }),
    ],
    { 0: 'Partie A : la fonction g', 4: 'Partie B : la suite (uₙ)', 10: 'Partie C : une expression trigonométrique' },
  ),
])
