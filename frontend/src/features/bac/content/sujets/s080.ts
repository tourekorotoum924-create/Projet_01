import { L, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S080 = sujet(80, 'Bac blanc : matrices X telles que X² = I, PGCD(1 517, 1 073) et relation de Bézout, sphère et droite de l’espace, fonction (x − 1)²eˣ', 2, [
  partie('Exercice 1', 4, L`On cherche les matrices $X=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ à coefficients réels telles que $X^2=I$, où $I$ est la matrice unité d'ordre 2.`, [
    q('1', 0.75, ['alg.5'], L`Calculer $X^2$ et démontrer que $X^2=\begin{pmatrix}a^2+bc&b(a+d)\\c(a+d)&d^2+bc\end{pmatrix}$.`, {
      solution: L`Ligne par colonne : $a\times a+b\times c$, $a\times b+b\times d$, $c\times a+d\times c$, $c\times b+d\times d$.`,
    }),
    q('2', 1, ['alg.5'], L`On suppose $X^2=I$ et $X\ne I$, $X\ne-I$. Démontrer que $a+d=0$ et $a^2+bc=1$.`, {
      hints: [L`Raisonne par l'absurde : si $a+d\ne0$, que valent $b$ et $c$ ? puis $a$ et $d$ ?`],
      solution: L`Si $a+d\ne0$, les égalités $b(a+d)=0$ et $c(a+d)=0$ donnent $b=c=0$, puis $a^2=d^2=1$. Avec $a+d\ne0$, $a=d=1$ ou $a=d=-1$ : $X=\pm I$, exclu. Donc $a+d=0$, et le coefficient $(1,1)$ donne $a^2+bc=1$.`,
    }),
    q('3', 0.75, ['alg.5'], L`Réciproquement, vérifier que si $d=-a$ et $a^2+bc=1$, alors $X^2=I$. Déterminer $b$ pour que $X=\begin{pmatrix}3&b\\2&-3\end{pmatrix}$ vérifie $X^2=I$.`, {
      answer: nb(-4),
      hints: [L`Écris la condition $a^2+bc=1$.`],
      solution: L`Avec $d=-a$, les coefficients hors diagonale sont nuls et les diagonaux valent $a^2+bc=1$. Pour $a=3$, $c=2$ : $9+2b=1$, $b=-4$.`,
    }),
    q('4', 0.75, ['alg.5'], L`Démontrer que toute matrice $X\ne\pm I$ telle que $X^2=I$ a pour déterminant $-1$.`, {
      hints: [L`$\det X=ad-bc$ ; utilise la question 2.`],
      solution: L`$\det X=ad-bc=-a^2-bc=-(a^2+bc)=-1$.`,
    }),
    q('5', 0.75, ['alg.5'], L`Pour $X=\begin{pmatrix}3&-4\\2&-3\end{pmatrix}$, calculer $X^{2\,027}$, puis résoudre le système $\begin{cases}3x-4y=1\\2x-3y=1\end{cases}$ sans calcul de déterminant.`, {
      answer: nbs(['$x=$', '$y=$'], [-1, -1]),
      hints: [L`$X^2=I$ : $X$ est sa propre inverse.`],
      solution: L`$X^{2\,027}=\left(X^2\right)^{1\,013}X=X$. Le système s'écrit $X\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}1\\1\end{pmatrix}$, d'où $\begin{pmatrix}x\\y\end{pmatrix}=X\begin{pmatrix}1\\1\end{pmatrix}=\begin{pmatrix}-1\\-1\end{pmatrix}$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`On considère les entiers $a=1\,517$ et $b=1\,073$.`, [
    q('1', 0.75, ['arith.2'], L`À l'aide de l'algorithme d'Euclide, calculer $\operatorname{PGCD}(a,b)$.`, {
      answer: nb(37),
      hints: [L`$1\,517=1\times1\,073+444$.`],
      solution: L`$1\,517=1\times1\,073+444$ ; $1\,073=2\times444+185$ ; $444=2\times185+74$ ; $185=2\times74+37$ ; $74=2\times37+0$ : le PGCD est 37.`,
    }),
    q('2', 1, ['arith.3', 'arith.2'], L`En remontant l'algorithme, déterminer deux entiers $u$ et $v$ tels que $1\,517u+1\,073v=37$, avec $-29<u<0$.`, {
      answer: nbs(['$u=$', '$v=$'], [-12, 17]),
      hints: [L`Pars de $37=185-2\times74$ et remplace successivement 74, 185 et 444.`],
      solution: L`$37=185-2(444-2\times185)=5\times185-2\times444=5(1\,073-2\times444)-2\times444=5\times1\,073-12\times444=5\times1\,073-12(1\,517-1\,073)=17\times1\,073-12\times1\,517$.`,
    }),
    q('3', 0.75, ['arith.2', 'arith.4'], L`Écrire la fraction $\dfrac{1\,073}{1\,517}$ sous forme irréductible, et décomposer $a$ et $b$ en facteurs premiers.`, {
      answer: nbs(['numérateur', 'dénominateur'], [29, 41]),
      hints: [L`Divise par le PGCD.`],
      solution: L`$1\,073=37\times29$ et $1\,517=37\times41$ (29, 37 et 41 sont premiers) : $\frac{1\,073}{1\,517}=\frac{29}{41}$.`,
    }),
    q('4', 0.5, ['arith.6', 'arith.3'], L`Déterminer tous les couples d'entiers $(u\,;v)$ tels que $1\,517u+1\,073v=37$.`, {
      hints: [L`Divise par 37 et utilise le théorème de Gauss.`],
      solution: L`L'équation équivaut à $41u+29v=1$. Avec $41\times(-12)+29\times17=1$ : $41(u+12)=29(17-v)$, et 29 est premier avec 41, donc $u=-12+29k$ et $v=17-41k$, $k\in\mathbb Z$ (réciproque immédiate).`,
    }),
  ]),

  partie('Exercice 3', 3, L`L'espace est muni d'un repère orthonormé. On considère la sphère $\mathcal S$ de centre $\Omega(1\,;2\,;-1)$ et de rayon 3, et la droite $D$ de représentation paramétrique $x=t$, $y=t$, $z=1$ ($t\in\mathbb R$).`, [
    q('1', 0.75, ['geo.3'], L`Écrire une équation cartésienne de $\mathcal S$ sous forme développée.`, {
      hints: [L`$(x-1)^2+(y-2)^2+(z+1)^2=9$.`],
      solution: L`$x^2+y^2+z^2-2x-4y+2z+1+4+1-9=0$, soit $x^2+y^2+z^2-2x-4y+2z-3=0$.`,
    }),
    q('2', 0.75, ['geo.3', 'alg.1'], L`Déterminer les points d'intersection de $D$ et de $\mathcal S$ ; donner leurs abscisses.`, {
      answer: nbs(['$x=$', '$x=$'], [0, 3], true),
      hints: [L`Remplace $x$, $y$, $z$ par leurs expressions en $t$ dans l'équation de $\mathcal S$.`],
      solution: L`$(t-1)^2+(t-2)^2+4=9\iff2t^2-6t=0\iff t=0$ ou $t=3$ : les points $(0\,;0\,;1)$ et $(3\,;3\,;1)$.`,
    }),
    q('3', 0.75, ['geo.3'], L`Calculer la distance de $\Omega$ à la droite $D$, et vérifier qu'elle est cohérente avec la longueur de la corde trouvée en question 2.`, {
      answer: nb('3*sqrt(2)/2'),
      hints: [L`Minimise $\Omega M^2=(t-1)^2+(t-2)^2+4$ en fonction de $t$.`],
      solution: L`$\Omega M^2=2t^2-6t+9$ est minimal pour $t=\frac32$ : $\Omega M^2=\frac92$, distance $\frac3{\sqrt2}=\frac{3\sqrt2}2$. La corde mesure $\sqrt{9+9}=3\sqrt2=2\sqrt{9-\frac92}$ (Pythagore).`,
    }),
    q('4', 0.75, ['geo.3'], L`Le plan d'équation $z=1$ coupe $\mathcal S$ suivant un cercle : préciser son centre et son rayon ; donner le rayon.`, {
      answer: nb('sqrt(5)'),
      hints: [L`La distance de $\Omega$ à ce plan vaut 2.`],
      solution: L`Centre : projeté $(1\,;2\,;1)$ de $\Omega$ ; rayon $\sqrt{9-2^2}=\sqrt5$. On remarque que $D$ est dans ce plan.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $\mathbb R$ par $f(x)=(x-1)^2e^x$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.25, ['ana.1', 'ana.3'], L`Déterminer les limites de $f$ en $-\infty$ et en $+\infty$.`, {
        hints: [L`En $-\infty$, développe et utilise $x^ne^x\to0$.`],
        solution: L`En $-\infty$ : $f(x)=x^2e^x-2xe^x+e^x\to0$ (croissances comparées) : asymptote $y=0$. En $+\infty$ : $f\to+\infty$.`,
      }),
      q('A.2', 1, ['ana.2', 'ana.3'], L`Démontrer que $f'(x)=(x-1)(x+1)e^x$ et dresser le tableau de variations de $f$. Donner son maximum local.`, {
        answer: nb('4/e'),
        hints: [L`$f'(x)=2(x-1)e^x+(x-1)^2e^x$ ; factorise par $(x-1)e^x$.`],
        solution: L`$f'(x)=(x-1)e^x(2+x-1)=(x-1)(x+1)e^x$ : $f$ croît sur $]-\infty\,;-1]$, décroît sur $[-1\,;1]$, croît sur $[1\,;+\infty[$. Maximum local $f(-1)=\frac4e\approx1{,}47$, minimum $f(1)=0$.`,
      }),
      q('A.3', 1, ['ana.6'], L`Démontrer que $f''(x)=(x^2+2x-1)e^x$ et en déduire les abscisses des points d'inflexion de $\mathcal C$.`, {
        answer: nbs(['abscisse', 'abscisse'], ['-1+sqrt(2)', '-1-sqrt(2)'], true),
        hints: [L`Dérive $(x^2-1)e^x$.`],
        solution: L`$f''(x)=2xe^x+(x^2-1)e^x=(x^2+2x-1)e^x$, qui change de signe en $-1\pm\sqrt2$.`,
      }),
      q('A.4', 0.25, ['ana.2'], L`Déterminer la tangente à $\mathcal C$ au point d'abscisse 0.`, {
        answer: expr('1-x', { label: '$y=$' }),
        hints: [L`Utilise $y=f'(0)(x-0)+f(0)$.`],
        solution: L`$y=-x+1$.`,
      }),
      q('A.5', 0.5, ['ana.6'], L`Tracer $\mathcal C$ et cette tangente.`, {
        solution: L`$\mathcal C$ part de l'axe des abscisses en $-\infty$, monte jusqu'à $\left(-1\,;\frac4e\right)$, redescend en passant par $(0\,;1)$ jusqu'à toucher l'axe en $(1\,;0)$, puis remonte rapidement ; inflexions en $x\approx-2{,}41$ et $x\approx0{,}41$.`,
      }),
      q('B.1', 1, ['ana.1', 'ana.6'], L`Discuter suivant les valeurs du réel $m$ le nombre de solutions de l'équation $f(x)=m$. Que vaut ce nombre pour $m=1$ ?`, {
        hints: [L`Compare $m$ à 0 et au maximum local $\frac4e\approx1{,}47$.`],
        solution: L`$m<0$ : aucune ; $m=0$ : une ($x=1$) ; $0<m<\frac4e$ : trois (une sur chaque intervalle de monotonie) ; $m=\frac4e$ : deux ; $m>\frac4e$ : une. Pour $m=1$ : trois.`,
      }),
      q('B.2', 0.75, ['ana.1'], L`L'équation $f(x)=1$ a pour solution évidente 0. Démontrer que ses deux autres solutions $\gamma_1$ et $\gamma_2$ vérifient $-3<\gamma_1<-2$ et $1<\gamma_2<2$.`, {
        hints: [L`Calcule $f(-3)$, $f(-2)$, $f(1)$ et $f(2)$.`],
        solution: L`Sur $]-\infty\,;-1]$, $f$ croît strictement : $f(-3)=16e^{-3}\approx0{,}80<1<1{,}22\approx9e^{-2}=f(-2)$. Sur $[1\,;+\infty[$, $f$ croît strictement : $f(1)=0<1<e^2=f(2)$.`,
      }),
      q('B.3', 0.5, ['ana.1'], L`Donner $\gamma_2$ arrondi à $10^{-2}$.`, {
        answer: nb('1.48'),
        hints: [L`Calcule $f(1{,}475)$ et $f(1{,}48)$.`],
        solution: L`$f(1{,}475)\approx0{,}986<1<1{,}012\approx f(1{,}48)$ : $\gamma_2\approx1{,}48$.`,
      }),
      q('B.4', 0.25, ['ana.3'], L`Démontrer que $\gamma_2=1+e^{-\gamma_2/2}$.`, {
        hints: [L`$(\gamma_2-1)^2=e^{-\gamma_2}$ et $\gamma_2-1>0$.`],
        solution: L`$f(\gamma_2)=1$ donne $(\gamma_2-1)^2=e^{-\gamma_2}$ ; comme $\gamma_2-1>0$, $\gamma_2-1=\sqrt{e^{-\gamma_2}}=e^{-\gamma_2/2}$.`,
      }),
      q('B.5', 1, ['ana.1'], L`Donner $\gamma_1$ arrondi à $10^{-2}$.`, {
        answer: nb('-2.51'),
        hints: [L`$f$ est croissante sur $]-\infty\,;-1]$ ; calcule $f(-2{,}515)$ et $f(-2{,}51)$.`],
        solution: L`$f(-2{,}515)\approx0{,}999<1<1{,}001\approx f(-2{,}51)$ : $\gamma_1\approx-2{,}51$.`,
      }),
      q('C.1', 1, ['ana.4'], L`Déterminer les réels $\alpha$, $\beta$, $\gamma$ tels que $F(x)=(\alpha x^2+\beta x+\gamma)e^x$ soit une primitive de $f$.`, {
        answer: nbs(['$\\alpha=$', '$\\beta=$', '$\\gamma=$'], [1, -4, 5]),
        hints: [L`$F'(x)=\left(\alpha x^2+(2\alpha+\beta)x+\beta+\gamma\right)e^x$ ; identifie avec $(x^2-2x+1)e^x$.`],
        solution: L`$\alpha=1$, $2\alpha+\beta=-2$ donne $\beta=-4$, $\beta+\gamma=1$ donne $\gamma=5$ : $F(x)=(x^2-4x+5)e^x$.`,
      }),
      q('C.2', 0.5, ['ana.4'], L`Calculer l'aire du domaine compris entre $\mathcal C$, l'axe des abscisses et les droites $x=0$ et $x=1$.`, {
        answer: nb('2*e-5'),
        hints: [L`$f\ge0$.`],
        solution: L`$F(1)-F(0)=2e-5\approx0{,}44$ u.a.`,
      }),
      q('C.3', 0.5, ['ana.4', 'ana.1'], L`Pour $\lambda<0$, calculer $\displaystyle\int_\lambda^0f(x)\,dx$ et sa limite quand $\lambda\to-\infty$.`, {
        answer: nb(5),
        hints: [L`$\lambda^2e^\lambda\to0$ et $\lambda e^\lambda\to0$.`],
        solution: L`$F(0)-F(\lambda)=5-(\lambda^2-4\lambda+5)e^\lambda\to5$.`,
      }),
      q('C.4', 0.5, ['ana.4', 'ana.6'], L`Sans utiliser C.2, démontrer que $\dfrac13\le\displaystyle\int_0^1f(x)\,dx\le\dfrac e3$.`, {
        hints: [L`Sur $[0\,;1]$, $1\le e^x\le e$.`],
        solution: L`Sur $[0\,;1]$, $(x-1)^2\le f(x)\le e(x-1)^2$ ; or $\int_0^1(x-1)^2dx=\frac13$. On retrouve $\frac13\le2e-5\approx0{,}44\le\frac e3\approx0{,}91$.`,
      }),
      q('C.5', 1, ['ana.6', 'ana.4'], L`En étudiant $x\mapsto(1-x)e^x$, démontrer que $(1-x)e^x\le1$ pour tout réel $x$. En déduire que, sur $[0\,;1]$, $\mathcal C$ est au-dessous de sa tangente $T$ en 0, puis calculer l'aire du domaine compris entre $\mathcal C$ et $T$ sur $[0\,;1]$.`, {
        answer: nb('11/2-2*e'),
        hints: [L`$f(x)-(1-x)=(1-x)\left[(1-x)e^x-1\right]$ ; utilise C.2 pour l'aire.`],
        solution: L`La dérivée de $(1-x)e^x$ est $-xe^x$ : maximum en 0, égal à 1. Sur $[0\,;1]$, $1-x\ge0$, donc $f(x)-(1-x)\le0$. Aire : $\int_0^1(1-x)dx-\int_0^1f=\frac12-(2e-5)=\frac{11}2-2e\approx0{,}063$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 5: 'Partie B : l’équation f(x) = m', 10: 'Partie C : intégrales' },
  ),
])
