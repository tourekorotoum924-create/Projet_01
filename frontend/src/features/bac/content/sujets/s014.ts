import { L, choix, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S014 = sujet(14, 'Bac blanc : restes simultanés, lignes de niveau, suites matricielles et fonction gaussienne', 2, [
  partie('Exercice 1', 4, L`On considère l'équation $(E)$ : $11x-7y=5$, où $x$ et $y$ sont des entiers relatifs.`, [
    q('1', 0.5, ['arith.6'], L`Vérifier que le couple $(3\,;4)$ est solution de $(E)$ : calculer $11\times3-7\times4$.`, {
      answer: nb(5),
      hints: [L`Calcule les deux produits séparément.`],
      solution: L`$33-28=5$ : $(3\,;4)$ est solution de $(E)$.`,
    }),
    q('2', 1.25, ['arith.6', 'arith.3'], L`Résoudre $(E)$. On écrira les solutions avec $x=3+7k$, $k\in\mathbb Z$ : exprimer $y$ en fonction de $k$.`, {
      answer: expr('4+11k', { variable: 'k', domain: [-5, 5], label: '$y=$' }),
      hints: [L`Soustrais $11\times3-7\times4=5$ à l'équation : $11(x-3)=7(y-4)$.`, L`Applique le théorème de Gauss avec $\operatorname{PGCD}(7,11)=1$.`],
      solution: L`$11(x-3)=7(y-4)$. 7 divise $11(x-3)$ et $\operatorname{PGCD}(7,11)=1$ : d'après Gauss, 7 divise $x-3$, soit $x=3+7k$. Alors $77k=7(y-4)$, $y=4+11k$. Réciproquement, $11(3+7k)-7(4+11k)=33-28=5$. Solutions : $(3+7k\,;4+11k)$, $k\in\mathbb Z$.`,
    }),
    q('3', 1, ['arith.5', 'arith.6'], L`On cherche les entiers $N$ tels que $N\equiv1\ [11]$ et $N\equiv6\ [7]$. Montrer qu'en écrivant $N=11x+1=7y+6$, le couple $(x,y)$ est solution de $(E)$, puis montrer que $N\equiv a\ [77]$ avec $0\le a<77$. Donner $a$.`, {
      answer: nb(34),
      hints: [L`Remplace $x$ par $3+7k$ dans $N=11x+1$.`],
      solution: L`$11x+1=7y+6\iff11x-7y=5$ : $(x,y)$ est solution de $(E)$, donc $x=3+7k$ et $N=11(3+7k)+1=34+77k$. Réciproquement, ces entiers conviennent. Donc $N\equiv34\ [77]$.`,
    }),
    q('4', 0.75, ['arith.5'], L`Quel est le plus petit de ces entiers $N$ supérieur à 500 ?`, {
      answer: nb(573),
      hints: [L`Cherche le plus petit $k$ tel que $34+77k>500$.`],
      solution: L`$34+77k>500\iff k>6{,}05$ : $k=7$ et $N=34+539=573$. Vérification : $573=11\times52+1=7\times81+6$.`,
    }),
    q('5', 0.5, ['arith.5'], L`Combien d'entiers $N$ compris entre 1 et 1 000 vérifient les deux conditions ?`, {
      answer: nb(13),
      hints: [L`Compte les valeurs de $k\ge0$ telles que $34+77k\le1\,000$.`],
      solution: L`$34+77k\le1\,000\iff k\le12{,}54\ldots$ : $k\in\{0,1,\dots,12\}$, soit 13 entiers.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Dans un repère orthonormé, on considère les points $A(-1\,;0)$ et $B(3\,;0)$.`, [
    q('1', 0.5, ['geo.4'], L`Déterminer les coordonnées du barycentre $G$ de $(A,3)$ et $(B,1)$.`, {
      answer: nbs(['$x_G=$', '$y_G=$'], [0, 0]),
      hints: [L`$x_G=\dfrac{3x_A+x_B}{4}$.`],
      solution: L`$x_G=\frac{-3+3}4=0$ et $y_G=0$ : $G=O$.`,
    }),
    q('2', 1, ['geo.4', 'geo.1'], L`Montrer que, pour tout point $M$, $3MA^2+MB^2=4MG^2+12$. En déduire l'ensemble $\Gamma_1$ des points $M$ tels que $3MA^2+MB^2=28$ ; donner son rayon.`, {
      answer: nb(2),
      hints: [L`Écris $\overrightarrow{MA}=\overrightarrow{MG}+\overrightarrow{GA}$, de même pour $B$, et développe : $3\overrightarrow{GA}+\overrightarrow{GB}=\vec0$.`],
      solution: L`$3MA^2+MB^2=4MG^2+2\overrightarrow{MG}\cdot(3\overrightarrow{GA}+\overrightarrow{GB})+3GA^2+GB^2=4MG^2+3\times1+9=4MG^2+12$. Alors $3MA^2+MB^2=28\iff MG^2=4$ : $\Gamma_1$ est le cercle de centre $O$ et de rayon 2.`,
    }),
    q('3', 1, ['geo.4', 'geo.1', 'geo.5'], L`Soit $H$ le barycentre de $(A,3)$ et $(B,-1)$. On admet que $3MA^2-MB^2=2MH^2-24$. Déterminer l'ensemble $\Gamma_2$ des points $M$ tels que $3MA^2-MB^2=26$ : donner l'abscisse de son centre et son rayon.`, {
      answer: nbs(['$x_H=$', 'rayon'], [-3, 5]),
      hints: [L`$x_H=\dfrac{3x_A-x_B}{3-1}$.`, L`Isole $MH^2$ dans $2MH^2-24=26$.`],
      solution: L`$x_H=\frac{-3-3}{2}=-3$ : $H(-3\,;0)$. $2MH^2-24=26\iff MH^2=25$ : $\Gamma_2$ est le cercle de centre $H$ et de rayon 5.`,
    }),
    q('4', 0.5, ['geo.5'], L`Montrer que les cercles $\Gamma_1$ et $\Gamma_2$ sont tangents et donner les coordonnées de leur point de contact $K$.`, {
      answer: nbs(['$x_K=$', '$y_K=$'], [2, 0]),
      hints: [L`Compare la distance des centres à la différence des rayons.`],
      solution: L`$OH=3=5-2$ : les cercles sont tangents intérieurement. Le point de contact est sur la droite des centres $(Ox)$, du côté opposé à $H$ par rapport à $O$, à la distance 2 de $O$ : $K(2\,;0)$ (et $HK=5$).`,
    }),
  ]),

  partie('Exercice 3', 3, L`On considère la matrice $M=\begin{pmatrix}2&1\\1&1\end{pmatrix}$ et, pour tout $n$, $X_n=\begin{pmatrix}u_n\\v_n\end{pmatrix}$ avec $X_0=\begin{pmatrix}1\\0\end{pmatrix}$ et $X_{n+1}=MX_n$.`, [
    q('1', 0.75, ['alg.5'], L`Calculer le déterminant de $M$ et donner la première ligne de $M^{-1}$.`, {
      answer: nbs(['1er coefficient', '2e coefficient'], [1, -1]),
      hints: [L`$M^{-1}=\dfrac1{\det M}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.`],
      solution: L`$\det M=2-1=1$ et $M^{-1}=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$ : première ligne $(1\,;-1)$.`,
    }),
    q('2', 0.5, ['alg.5'], L`Résoudre le système $\begin{cases}2x+y=7\\x+y=4\end{cases}$.`, {
      answer: nbs(['$x=$', '$y=$'], [3, 1]),
      hints: [L`$X=M^{-1}\begin{pmatrix}7\\4\end{pmatrix}$, ou soustrais les deux équations.`],
      solution: L`En soustrayant : $x=3$, puis $y=1$. (Ou $M^{-1}\begin{pmatrix}7\\4\end{pmatrix}=\begin{pmatrix}3\\1\end{pmatrix}$.)`,
    }),
    q('3', 0.5, ['alg.5', 'alg.4'], L`Calculer $X_3$.`, {
      answer: nbs(['$u_3=$', '$v_3=$'], [13, 8]),
      hints: [L`Calcule $X_1=MX_0$, puis $X_2$, puis $X_3$.`],
      solution: L`$X_1=\begin{pmatrix}2\\1\end{pmatrix}$, $X_2=\begin{pmatrix}5\\3\end{pmatrix}$, $X_3=\begin{pmatrix}13\\8\end{pmatrix}$ (on reconnaît des termes de la suite de Fibonacci).`,
    }),
    q('4', 0.5, ['alg.5'], L`Pour une autre suite vérifiant $Y_{n+1}=MY_n$, on sait que $Y_1=\begin{pmatrix}8\\5\end{pmatrix}$. Déterminer $Y_0$.`, {
      answer: nbs(['$u_0=$', '$v_0=$'], [3, 2]),
      hints: [L`$Y_0=M^{-1}Y_1$.`],
      solution: L`$Y_0=M^{-1}Y_1=\begin{pmatrix}8-5\\-8+10\end{pmatrix}=\begin{pmatrix}3\\2\end{pmatrix}$.`,
    }),
    q('5', 0.75, ['alg.4', 'alg.5'], L`Démontrer par récurrence que, pour tout entier naturel $n$, $u_n\ge v_n\ge0$.`, {
      solution: L`$X_{n+1}=MX_n$ s'écrit $u_{n+1}=2u_n+v_n$ et $v_{n+1}=u_n+v_n$. Initialisation : $u_0=1\ge v_0=0\ge0$. Hérédité : si $u_n\ge v_n\ge0$, alors $v_{n+1}=u_n+v_n\ge0$ et $u_{n+1}-v_{n+1}=u_n\ge0$. Donc $u_{n+1}\ge v_{n+1}\ge0$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $\mathbb R$ par $f(x)=2xe^{-x^2}$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.75, ['ana.6'], L`Montrer que $f$ est impaire. Que peut-on en déduire pour $\mathcal C$ ?`, {
        solution: L`Pour tout $x$, $f(-x)=-2xe^{-x^2}=-f(x)$ : $f$ est impaire et $\mathcal C$ est symétrique par rapport à l'origine $O$. On peut donc l'étudier sur $[0\,;+\infty[$.`,
      }),
      q('A.2', 0.25, ['ana.1', 'ana.3'], L`Déterminer la limite de $f$ en $+\infty$ (on pourra écrire $f(x)=\dfrac2x\times\dfrac{x^2}{e^{x^2}}$).`, {
        answer: nb(0),
        hints: [L`Avec $X=x^2\to+\infty$, $\frac{X}{e^X}\to0$ (croissances comparées).`],
        solution: L`$\frac2x\to0$ et, avec $X=x^2$, $\frac{X}{e^X}\to0$ : $\lim_{+\infty}f=0$. L'axe des abscisses est asymptote.`,
      }),
      q('A.3', 1, ['ana.2', 'ana.3'], L`Calculer $f'(x)$.`, {
        answer: expr('2(1-2x^2)e^(-x^2)', { label: "$f'(x)=$" }),
        hints: [L`Produit $uv$ avec $u=2x$ et $v=e^{-x^2}$ ; $(e^{u})'=u'e^u$.`],
        solution: L`$f'(x)=2e^{-x^2}+2x\times(-2x)e^{-x^2}=2(1-2x^2)e^{-x^2}$.`,
      }),
      q('A.4', 1, ['ana.6', 'ana.3'], L`Dresser le tableau de variations de $f$ sur $[0\,;+\infty[$. Donner l'abscisse et la valeur de son maximum.`, {
        answer: nbs(['abscisse', 'maximum'], ['sqrt(2)/2', 'sqrt(2)e^(-1/2)']),
        hints: [L`$e^{-x^2}>0$ : $f'(x)$ a le signe de $1-2x^2$.`],
        solution: L`$1-2x^2\ge0\iff x\le\frac{\sqrt2}{2}$ (sur $[0\,;+\infty[$). $f$ croît sur $\left[0\,;\frac{\sqrt2}2\right]$, décroît ensuite. Maximum : $f\left(\frac{\sqrt2}2\right)=\sqrt2\,e^{-1/2}\approx0{,}858$.`,
      }),
      q('A.5', 0.75, ['ana.2'], L`Déterminer une équation de la tangente $T$ à $\mathcal C$ en $O$. Donner $y=\ldots$`, {
        answer: expr('2x', { label: '$y=$' }),
        hints: [L`$f(0)=0$ ; calcule $f'(0)$.`],
        solution: L`$f'(0)=2$ : $T$ : $y=2x$.`,
      }),
      q('A.6', 0.5, ['ana.6', 'ana.3'], L`Étudier la position de $\mathcal C$ par rapport à $T$ sur $[0\,;+\infty[$.`, {
        answer: choix([L`$\mathcal C$ est au-dessous de $T$`, L`$\mathcal C$ est au-dessus de $T$`, L`$\mathcal C$ coupe $T$ en $x=1$`], 0),
        hints: [L`Signe de $f(x)-2x=2x\left(e^{-x^2}-1\right)$.`],
        solution: L`Pour $x\ge0$, $e^{-x^2}\le1$, donc $f(x)-2x=2x(e^{-x^2}-1)\le0$ : $\mathcal C$ est au-dessous de $T$ (elles se touchent en $O$).`,
      }),
      q('A.7', 0.5, ['ana.6'], L`Tracer $T$ et $\mathcal C$ sur $[-2\,;2]$ (on utilisera la symétrie de la question A.1).`, {
        solution: L`On trace la partie $x\ge0$ (croissante jusqu'au maximum $\left(\frac{\sqrt2}2\,;\sqrt2e^{-1/2}\right)$, puis décroissante vers 0), sous la tangente $T$ : $y=2x$, puis on complète par symétrie de centre $O$.`,
      }),
      q('A.8', 0.5, ['ana.1', 'ana.6'], L`Montrer que l'équation $f(x)=\frac12$ admet exactement deux solutions sur $[0\,;+\infty[$, et encadrer la plus grande entre deux décimaux consécutifs d'ordre 1.`, {
        answer: choix([L`entre $1{,}2$ et $1{,}3$`, L`entre $1{,}3$ et $1{,}4$`, L`entre $0{,}2$ et $0{,}3$`], 0),
        hints: [L`Utilise le tableau de variations et le théorème de la bijection sur chaque intervalle de monotonie ; calcule $f(1{,}2)$ et $f(1{,}3)$.`],
        solution: L`Sur $\left[0\,;\frac{\sqrt2}2\right]$, $f$ croît de 0 à $\sqrt2e^{-1/2}\approx0{,}86>\frac12$ : une solution. Sur $\left[\frac{\sqrt2}2\,;+\infty\right[$, $f$ décroît de $0{,}86$ vers 0 : une solution. $f(1{,}2)\approx0{,}57>\frac12$ et $f(1{,}3)\approx0{,}48<\frac12$ : la plus grande est entre $1{,}2$ et $1{,}3$ (la plus petite entre $0{,}2$ et $0{,}3$).`,
      }),
      q('B.1', 0.25, ['ana.4'], L`Vérifier que $F(x)=-e^{-x^2}$ est une primitive de $f$.`, {
        solution: L`$F'(x)=-(-2x)e^{-x^2}=2xe^{-x^2}=f(x)$.`,
      }),
      q('B.2', 0.75, ['ana.4'], L`Pour $t\ge0$, calculer $I(t)=\displaystyle\int_0^tf(x)\,dx$.`, {
        answer: expr('1-e^(-t^2)', { variable: 't', domain: [0, 2], label: '$I(t)=$' }),
        hints: [L`$I(t)=F(t)-F(0)$.`],
        solution: L`$I(t)=-e^{-t^2}-(-1)=1-e^{-t^2}$.`,
      }),
      q('B.3', 0.25, ['ana.1'], L`Déterminer la limite de $I(t)$ quand $t\to+\infty$.`, {
        answer: nb(1),
        hints: [L`$e^{-t^2}\to0$.`],
        solution: L`$\lim_{t\to+\infty}I(t)=1$.`,
      }),
      q('B.4', 1, ['ana.4'], L`Calculer l'aire, en unités d'aire, du domaine limité par $\mathcal C$, la tangente $T$ et la droite $x=1$.`, {
        answer: nb('1/e'),
        hints: [L`L'aire vaut $\displaystyle\int_0^1\left(2x-f(x)\right)dx$.`],
        solution: L`$\mathcal A=\displaystyle\int_0^12x\,dx-I(1)=1-\left(1-e^{-1}\right)=\frac1e\approx0{,}368$ u.a.`,
      }),
      q('C.1', 0.75, ['ana.4', 'alg.4'], L`Pour tout entier naturel $n$, on pose $u_n=\displaystyle\int_n^{n+1}f(x)\,dx$. Exprimer $u_n$ en fonction de $n$.`, {
        answer: expr('e^(-n^2)-e^(-(n+1)^2)', { variable: 'n', domain: [0, 2], label: '$u_n=$' }),
        hints: [L`$u_n=F(n+1)-F(n)$.`],
        solution: L`$u_n=F(n+1)-F(n)=e^{-n^2}-e^{-(n+1)^2}$.`,
      }),
      q('C.2', 0.25, ['alg.4', 'ana.1'], L`Déterminer la limite de $(u_n)$.`, {
        answer: nb(0),
        hints: [L`Chacun des deux termes tend vers 0.`],
        solution: L`$e^{-n^2}\to0$ et $e^{-(n+1)^2}\to0$ : $\lim u_n=0$.`,
      }),
      q('C.3', 1, ['alg.4', 'ana.4'], L`On pose $S_n=u_0+u_1+\dots+u_n$. Montrer que $S_n=1-e^{-(n+1)^2}$ et calculer $S_2$.`, {
        answer: nb('1-e^(-9)'),
        hints: [L`Les termes se simplifient deux à deux (somme télescopique) ; c'est aussi $I(n+1)$.`],
        solution: L`$S_n=\displaystyle\int_0^{n+1}f(x)\,dx=I(n+1)=1-e^{-(n+1)^2}$ (relation de Chasles, ou somme télescopique). $S_2=1-e^{-9}\approx0{,}99988$.`,
      }),
      q('C.4', 0.5, ['alg.4', 'ana.3'], L`Montrer que, pour tout $n$, $0\le u_n\le e^{-n^2}$, et retrouver la limite de $(u_n)$.`, {
        solution: L`$u_n=e^{-n^2}-e^{-(n+1)^2}$ : c'est positif car $n^2\le(n+1)^2$ donne $e^{-(n+1)^2}\le e^{-n^2}$, et c'est au plus $e^{-n^2}$ car $e^{-(n+1)^2}\ge0$. Comme $e^{-n^2}\to0$, les gendarmes redonnent $\lim u_n=0$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 8: 'Partie B : intégrales', 12: 'Partie C : une suite d’intégrales' },
  ),
])
