import { L, nb, nbs, partie, q, sujet } from '../outils'

export const S091 = sujet(91, 'Bac blanc : sphère tangente à deux plans parallèles, PGCD(a + b, a − b), matrice entière d’inverse entière et famille de fonctions xⁿ(1 − x)', 2, [
  partie('Exercice 1', 4, L`L'espace est muni d'un repère orthonormé d'origine $O$. On considère les plans $\mathcal P$ : $x+2y-2z=1$ et $\mathcal Q$ : $x+2y-2z=7$, et la droite $D$ de représentation paramétrique $x=t$, $y=t$, $z=0$ ($t\in\mathbb R$).`, [
    q('1', 0.75, ['geo.3'], L`Justifier que $\mathcal P$ et $\mathcal Q$ sont parallèles et calculer la distance entre ces deux plans.`, {
      answer: nb(2),
      hints: [L`Prends un point de $\mathcal P$ et calcule sa distance à $\mathcal Q$.`],
      solution: L`Même vecteur normal $\vec n(1\,;2\,;-2)$, de norme 3, et équations différentes : plans parallèles distincts. $A(1\,;0\,;0)\in\mathcal P$ et $d(A,\mathcal Q)=\frac{|1-7|}3=2$.`,
    }),
    q('2', 0.75, ['geo.3', 'geo.1'], L`Démontrer que l'ensemble des points équidistants de $\mathcal P$ et de $\mathcal Q$ est un plan $\mathcal M$ d'équation $x+2y-2z=d$. Donner $d$.`, {
      answer: nb(4),
      hints: [L`$|a-1|=|a-7|$ avec $a=x+2y-2z$.`],
      solution: L`$\frac{|a-1|}3=\frac{|a-7|}3\iff a-1=7-a$ (l'autre cas est impossible) $\iff a=4$.`,
    }),
    q('3', 0.75, ['geo.3'], L`Une sphère $\mathcal S$ est tangente à $\mathcal P$ et à $\mathcal Q$, et son centre $\Omega$ est sur $D$. Déterminer $\Omega$ et le rayon de $\mathcal S$.`, {
      answer: nbs(['$x_\\Omega$', '$y_\\Omega$', '$z_\\Omega$'], ['4/3', '4/3', 0]),
      hints: [L`$\Omega$ est équidistant des deux plans.`],
      solution: L`$\Omega\in\mathcal M\cap D$ : $t+2t=4$, $\Omega\left(\frac43\,;\frac43\,;0\right)$. Rayon : $d(\Omega,\mathcal Q)=\frac{|4-7|}3=1$.`,
    }),
    q('4', 0.75, ['geo.3'], L`Déterminer le point de contact $T$ de $\mathcal S$ et de $\mathcal Q$, puis celui $T'$ de $\mathcal S$ et de $\mathcal P$. Vérifier que $\Omega$ est le milieu de $[TT']$.`, {
      answer: nbs(['$x_T$', '$y_T$', '$z_T$'], ['5/3', 2, '-2/3']),
      hints: [L`$T$ est le projeté orthogonal de $\Omega$ sur $\mathcal Q$ : $T=\Omega+k\vec n$.`],
      solution: L`$\Omega+k\vec n\in\mathcal Q$ : $4+9k=7$, $k=\frac13$, $T\left(\frac53\,;2\,;-\frac23\right)$. Pour $\mathcal P$ : $4+9k=1$, $k=-\frac13$, $T'\left(1\,;\frac23\,;\frac23\right)$. Milieu : $\left(\frac43\,;\frac43\,;0\right)=\Omega$.`,
    }),
    q('5', 0.5, ['geo.3'], L`Le point $O$ est-il intérieur à $\mathcal S$ ? Calculer $O\Omega$.`, {
      answer: nb('4*sqrt(2)/3'),
      hints: [L`Compare $O\Omega$ au rayon.`],
      solution: L`$O\Omega=\sqrt{\frac{16}9+\frac{16}9}=\frac{4\sqrt2}3\approx1{,}89>1$ : $O$ est extérieur à $\mathcal S$.`,
    }),
    q('6', 0.5, ['geo.3'], L`Déterminer les points d'intersection de $\mathcal S$ et de la droite $D$ ; donner l'abscisse la plus grande.`, {
      answer: nb('4/3+sqrt(2)/2'),
      hints: [L`Un point de $D$ s'écrit $(t\,;t\,;0)$ ; écris $\Omega M^2=1$.`],
      solution: L`$2\left(t-\frac43\right)^2=1\iff t=\frac43\pm\frac{\sqrt2}2$ : deux points, dont celui d'abscisse $\frac43+\frac{\sqrt2}2\approx2{,}04$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Soit $a$ et $b$ deux entiers naturels non nuls premiers entre eux, avec $a>b$, et $d=\operatorname{PGCD}(a+b,\,a-b)$.`, [
    q('1', 0.75, ['arith.2', 'arith.3'], L`Démontrer que $d$ divise $2a$ et $2b$, puis que $d$ divise 2.`, {
      hints: [L`$\operatorname{PGCD}(2a,2b)=2\operatorname{PGCD}(a,b)$.`],
      solution: L`$d$ divise la somme $2a$ et la différence $2b$ de $a+b$ et $a-b$. Donc $d$ divise $\operatorname{PGCD}(2a,2b)=2$.`,
    }),
    q('2', 0.75, ['arith.2', 'arith.1'], L`Démontrer que $d=2$ si et seulement si $a$ et $b$ sont tous deux impairs.`, {
      hints: [L`$a$ et $b$ ne peuvent pas être tous deux pairs.`],
      solution: L`$d=2\iff a+b$ pair $\iff a$ et $b$ de même parité ; comme ils sont premiers entre eux, ils ne sont pas tous deux pairs : $d=2\iff$ tous deux impairs.`,
    }),
    q('3', 0.75, ['arith.2'], L`Donner $d$ pour $(a\,;b)=(35\,;24)$, puis pour $(a\,;b)=(35\,;27)$.`, {
      answer: nbs(['$(35\\,;24)$', '$(35\\,;27)$'], [1, 2]),
      hints: [L`Vérifie d'abord que les couples sont premiers entre eux.`],
      solution: L`$\operatorname{PGCD}(35,24)=1$, 24 pair : $d=1$ ($59$ et $11$). $\operatorname{PGCD}(35,27)=1$, tous deux impairs : $d=2$ ($62$ et $8$).`,
    }),
    q('4', 0.75, ['arith.2'], L`Calculer $\operatorname{PGCD}(3\,040,\,1\,014)$ sans algorithme, en reconnaissant $a+b$ et $a-b$ pour $a=2\,027$ et $b=1\,013$.`, {
      answer: nb(2),
      hints: [L`Montre d'abord que 2 027 et 1 013 sont premiers entre eux, en écrivant la division de 2 027 par 1 013.`],
      solution: L`$3\,040=a+b$ et $1\,014=a-b$. $2\,027=2\times1\,013+1$ : un diviseur commun de $a$ et $b$ divise 1, donc $a$ et $b$ sont premiers entre eux, et tous deux impairs. D'après ce qui précède, $d=2$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`On considère la matrice $A=\begin{pmatrix}3&1\\5&2\end{pmatrix}$ et $I$ la matrice unité d'ordre 2.`, [
    q('1', 0.75, ['alg.5'], L`Calculer $\det A$ et $A^{-1}$. Que remarque-t-on sur les coefficients de $A^{-1}$ ? Donner le coefficient de la deuxième ligne et de la première colonne.`, {
      answer: nb(-5),
      hints: [L`Formule de l'inverse d'une matrice d'ordre 2.`],
      solution: L`$\det A=6-5=1$, $A^{-1}=\begin{pmatrix}2&-1\\-5&3\end{pmatrix}$ : ses coefficients sont entiers, car le déterminant vaut 1.`,
    }),
    q('2', 0.5, ['alg.5'], L`Résoudre le système $\begin{cases}3x+y=7\\5x+2y=12\end{cases}$.`, {
      answer: nbs(['$x=$', '$y=$'], [2, 1]),
      hints: [L`$X=A^{-1}\begin{pmatrix}7\\12\end{pmatrix}$.`],
      solution: L`$\begin{pmatrix}14-12\\-35+36\end{pmatrix}=\begin{pmatrix}2\\1\end{pmatrix}$.`,
    }),
    q('3', 0.5, ['alg.5'], L`Vérifier que $A^2=5A-I$.`, {
      hints: [L`Calcule $A^2$ ligne par colonne.`],
      solution: L`$A^2=\begin{pmatrix}14&5\\25&9\end{pmatrix}$ et $5A-I=\begin{pmatrix}14&5\\25&9\end{pmatrix}$.`,
    }),
    q('4', 0.75, ['alg.5'], L`En déduire une expression de $A^{-1}$ à l'aide de $A$ et de $I$, et vérifier le résultat de la question 1.`, {
      hints: [L`Écris $A(5I-A)=I$.`],
      solution: L`$A^2=5A-I$ donne $A(5I-A)=I$, donc $A^{-1}=5I-A=\begin{pmatrix}2&-1\\-5&3\end{pmatrix}$.`,
    }),
    q('5', 0.5, ['alg.5', 'alg.4'], L`Démontrer par récurrence que pour tout $n\ge1$, $A^n=a_nA-a_{n-1}I$, où $a_0=0$, $a_1=1$ et $a_{n+1}=5a_n-a_{n-1}$. En déduire $A^4$ ; donner son coefficient de la première ligne et première colonne.`, {
      answer: nb(321),
      hints: [L`$A^{n+1}=A\times A^n$ et $A^2=5A-I$.`],
      solution: L`$n=1$ : $A=1\cdot A-0\cdot I$. Si $A^n=a_nA-a_{n-1}I$ : $A^{n+1}=a_n(5A-I)-a_{n-1}A=(5a_n-a_{n-1})A-a_nI$. $a_2=5$, $a_3=24$, $a_4=115$ : $A^4=115A-24I$, de premier coefficient $345-24=321$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`Pour tout entier $n\ge1$, on considère la fonction $f_n$ définie sur $[0\,;1]$ par $f_n(x)=x^n(1-x)$, et $\mathcal C_n$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.5, ['ana.2'], L`Démontrer que $f_n'(x)=x^{n-1}\left(n-(n+1)x\right)$, et que $f_n$ atteint son maximum $M_n$ en $a_n=\dfrac n{n+1}$. Donner $M_2$.`, {
        answer: nb('4/27'),
        hints: [L`$M_n=f_n(a_n)$.`],
        solution: L`$f_n'(x)=nx^{n-1}(1-x)-x^n=x^{n-1}(n-(n+1)x)$, positive avant $a_n$ et négative après. $M_n=\left(\frac n{n+1}\right)^n\frac1{n+1}$ ; $M_2=\frac49\times\frac13=\frac4{27}$.`,
      }),
      q('A.2', 0.5, ['ana.6'], L`Démontrer que $f_{n+1}(x)\le f_n(x)$ pour tout $x\in[0\,;1]$. Interpréter.`, {
        hints: [L`$x^{n+1}\le x^n$ pour $0\le x\le1$.`],
        solution: L`$f_n(x)-f_{n+1}(x)=x^n(1-x)(1-x)=x^n(1-x)^2\ge0$ : $\mathcal C_{n+1}$ est au-dessous de $\mathcal C_n$ (contact en 0 et en 1).`,
      }),
      q('A.3', 0.75, ['ana.6'], L`Pour $n\ge2$, démontrer que $f_n''(x)=nx^{n-2}\left(n-1-(n+1)x\right)$ et que $\mathcal C_n$ a un point d'inflexion d'abscisse $\dfrac{n-1}{n+1}$. Donner cette abscisse pour $n=2$.`, {
        answer: nb('1/3'),
        hints: [L`Dérive $f_n'(x)=nx^{n-1}-(n+1)x^n$.`],
        solution: L`$f_n''(x)=n(n-1)x^{n-2}-(n+1)nx^{n-1}=nx^{n-2}(n-1-(n+1)x)$, qui change de signe en $\frac{n-1}{n+1}$. Pour $n=2$ : $\frac13$.`,
      }),
      q('A.4', 0.5, ['ana.6'], L`Tracer $\mathcal C_1$ et $\mathcal C_2$ dans le même repère.`, {
        solution: L`$\mathcal C_1$ est l'arc de parabole de sommet $\left(\frac12\,;\frac14\right)$ ; $\mathcal C_2$ est au-dessous, avec une tangente horizontale en 0, un maximum en $\left(\frac23\,;\frac4{27}\right)$ et une inflexion en $x=\frac13$ ; elles se rejoignent en $(1\,;0)$.`,
      }),
      q('A.5', 0.75, ['ana.1', 'ana.3'], L`Démontrer que $\left(\dfrac n{n+1}\right)^n=e^{-n\ln\left(1+\frac1n\right)}$ et en déduire la limite de $(n+1)M_n$ quand $n\to+\infty$.`, {
        answer: nb('1/e'),
        hints: [L`$\frac n{n+1}=\frac1{1+1/n}$ et $\frac{\ln(1+u)}u\to1$ quand $u\to0$.`],
        solution: L`$\ln\left(\frac n{n+1}\right)^n=-n\ln\left(1+\frac1n\right)=-\frac{\ln(1+u)}u\to-1$ avec $u=\frac1n$. Donc $(n+1)M_n=\left(\frac n{n+1}\right)^n\to e^{-1}$.`,
      }),
      q('A.6', 0.75, ['ana.1', 'ana.6'], L`Discuter, suivant le réel $m$, le nombre de solutions dans $[0\,;1]$ de l'équation $f_n(x)=m$.`, {
        hints: [L`Utilise les variations de $f_n$ sur $\left[0\,;\frac n{n+1}\right]$ et sur $\left[\frac n{n+1}\,;1\right]$.`],
        solution: L`$f_n$ est continue, strictement croissante de 0 à $M_n$ sur $\left[0\,;\frac n{n+1}\right]$, puis strictement décroissante de $M_n$ à 0. Si $m<0$ ou $m>M_n$ : aucune solution ; $m=0$ : deux (0 et 1) ; $0<m<M_n$ : deux ; $m=M_n$ : une seule.`,
      }),
      q('B.1', 0.5, ['ana.4'], L`Calculer $I_n=\displaystyle\int_0^1f_n(x)\,dx$. Donner $I_2$.`, {
        answer: nb('1/12'),
        hints: [L`$f_n(x)=x^n-x^{n+1}$.`],
        solution: L`$I_n=\frac1{n+1}-\frac1{n+2}=\frac1{(n+1)(n+2)}$ ; $I_2=\frac1{12}$.`,
      }),
      q('B.2', 0.5, ['alg.4', 'ana.4'], L`On pose $S_N=I_1+I_2+\cdots+I_N$. Démontrer que $S_N=\dfrac12-\dfrac1{N+2}$ et en déduire la limite de $(S_N)$.`, {
        answer: nb('0.5'),
        hints: [L`Somme télescopique.`],
        solution: L`$S_N=\sum_{n=1}^N\left(\frac1{n+1}-\frac1{n+2}\right)=\frac12-\frac1{N+2}\to\frac12$.`,
      }),
      q('B.3', 0.75, ['ana.4'], L`Calculer l'aire du domaine compris entre $\mathcal C_1$ et $\mathcal C_2$.`, {
        answer: nb('1/12'),
        hints: [L`Utilise A.2 et B.1.`],
        solution: L`$I_1-I_2=\frac16-\frac1{12}=\frac1{12}$ (ou $\int_0^1x(1-x)^2dx$).`,
      }),
      q('B.4', 0.75, ['alg.4'], L`Déterminer le plus petit entier $n$ tel que $I_n<10^{-4}$.`, {
        answer: nb(99),
        hints: [L`$(n+1)(n+2)$ est croissant ; compare-le à 10 000.`],
        solution: L`$99\times100=9\,900<10\,000<10\,100=100\times101$ : $n=99$.`,
      }),
      q('B.5', 0.75, ['ana.4', 'alg.4'], L`Pour des entiers $n\ge0$ et $k\ge1$, on pose $J(n,k)=\displaystyle\int_0^1x^n(1-x)^k\,dx$. Démontrer par intégration par parties que $J(n,k)=\dfrac k{n+1}J(n+1,k-1)$, puis calculer $J(2,2)$.`, {
        answer: nb('1/30'),
        hints: [L`Pose $u=(1-x)^k$ et $v'=x^n$ ; $J(n,0)=\frac1{n+1}$.`],
        solution: L`$J(n,k)=\left[\frac{x^{n+1}}{n+1}(1-x)^k\right]_0^1+\frac k{n+1}\int_0^1x^{n+1}(1-x)^{k-1}dx=\frac k{n+1}J(n+1,k-1)$. $J(2,2)=\frac23J(3,1)=\frac23\times\frac14J(4,0)=\frac16\times\frac15=\frac1{30}$.`,
      }),
      q('C.1', 0.75, ['alg.9', 'ana.4'], L`Démontrer que $g_n=(n+1)(n+2)f_n$ est une densité de probabilité sur $[0\,;1]$. Pour une variable $X$ de densité $g_n$, calculer $E(X)=\displaystyle\int_0^1xg_n(x)\,dx$ en fonction de $n$ ; donner $E(X)$ pour $n=1$.`, {
        answer: nb('0.5'),
        hints: [L`$xf_n(x)=f_{n+1}(x)$ ; utilise B.1.`],
        solution: L`$g_n\ge0$ et $\int_0^1g_n=(n+1)(n+2)I_n=1$. $E(X)=(n+1)(n+2)I_{n+1}=\frac{(n+1)(n+2)}{(n+2)(n+3)}=\frac{n+1}{n+3}$ ; pour $n=1$ : $\frac12$.`,
      }),
      q('C.2', 0.75, ['alg.9', 'alg.1'], L`Comparer l'espérance $\dfrac{n+1}{n+3}$ et l'abscisse $a_n$ du maximum de la densité.`, {
        hints: [L`Réduis $a_n-\frac{n+1}{n+3}$ au même dénominateur.`],
        solution: L`$\frac n{n+1}-\frac{n+1}{n+3}=\frac{n(n+3)-(n+1)^2}{(n+1)(n+3)}=\frac{n-1}{(n+1)(n+3)}\ge0$ : le maximum est atteint à droite de l'espérance (égalité pour $n=1$, cas symétrique).`,
      }),
      q('C.3', 0.75, ['ana.1'], L`Démontrer que l'équation $f_2(x)=0{,}1$ a deux solutions dans $[0\,;1]$, et donner la plus grande arrondie à $10^{-2}$.`, {
        answer: nb('0.87'),
        hints: [L`Compare $0{,}1$ à $M_2=\frac4{27}$ ; sur $\left[\frac23\,;1\right]$, $f_2$ décroît. Procède par balayage.`],
        solution: L`$f_2$ croît de 0 à $\frac4{27}\approx0{,}148$ sur $\left[0\,;\frac23\right]$ puis décroît jusqu'à 0 : deux solutions. $f_2$ est continue et strictement monotone sur chacun de ces intervalles. $f_2(0{,}865)\approx0{,}1010>0{,}1>0{,}0984\approx f_2(0{,}87)$ : environ 0,87.`,
      }),
      q('C.4', 0.75, ['ana.1', 'ana.6'], L`Démontrer que l'équation $f_3(x)=0{,}1$ a exactement deux solutions dans $[0\,;1]$, et donner la plus grande, arrondie à $10^{-2}$.`, {
        answer: nb('0.82'),
        hints: [L`Le maximum de $f_3$ est $M_3=\frac{27}{256}$ (A.1) ; applique A.6, puis procède par balayage sur $\left[\frac34\,;1\right]$.`],
        solution: L`$M_3=\frac{27}{256}\approx0{,}105>0{,}1$ : d'après A.6, deux solutions, une de chaque côté de $\frac34$. Sur $\left[\frac34\,;1\right]$, $f_3$ est continue et strictement décroissante ; $f_3(0{,}815)\approx0{,}1001>0{,}1>0{,}0992\approx f_3(0{,}82)$ : environ 0,82.`,
      }),
    ],
    { 0: 'Partie A : la famille fₙ', 6: 'Partie B : intégrales', 11: 'Partie C : une loi de probabilité et une équation' },
  ),
])
