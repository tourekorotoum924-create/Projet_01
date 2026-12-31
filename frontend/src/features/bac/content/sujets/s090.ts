import { L, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S090 = sujet(90, 'Bac blanc : mélange de trois engrais (système 3 × 3), nombres premiers p tels que p² + 2 soit premier, cercles tangents et parabole, suite uₙ₊₁ = uₙ − uₙ²', 2, [
  partie('Exercice 1', 4, L`Un agriculteur mélange $x$ sacs d'engrais $E_1$, $y$ sacs de $E_2$ et $z$ sacs de $E_3$. Un sac de $E_1$ apporte 2 kg d'azote, 1 kg de phosphore et 1 kg de potassium ; un sac de $E_2$ : 1 kg, 3 kg et 1 kg ; un sac de $E_3$ : 1 kg, 1 kg et 4 kg. Il lui faut 8 kg d'azote, 12 kg de phosphore et 9 kg de potassium.`, [
    q('1', 0.5, ['alg.8'], L`Écrire le système vérifié par $(x,y,z)$ sous la forme $MX=B$.`, {
      hints: [L`Une ligne par élément nutritif.`],
      solution: L`$\begin{cases}2x+y+z=8\\x+3y+z=12\\x+y+4z=9\end{cases}$, $M=\begin{pmatrix}2&1&1\\1&3&1\\1&1&4\end{pmatrix}$, $B=\begin{pmatrix}8\\12\\9\end{pmatrix}$.`,
    }),
    q('2', 0.5, ['alg.8'], L`Calculer $\det M$.`, {
      answer: nb(17),
      hints: [L`Développe selon la première ligne.`],
      solution: L`$2(12-1)-1(4-1)+1(1-3)=22-3-2=17$.`,
    }),
    q('3', 0.75, ['alg.8'], L`Résoudre le système par la méthode du pivot de Gauss.`, {
      answer: nbs(['$x=$', '$y=$', '$z=$'], [2, 3, 1]),
      hints: [L`Prends la deuxième équation comme pivot pour éliminer $x$.`],
      solution: L`$L_1-2L_2$ : $-5y-z=-16$ ; $L_3-L_2$ : $-2y+3z=-3$. De la première, $z=16-5y$ ; alors $-2y+48-15y=-3$, $y=3$, $z=1$, puis $x=12-9-1=2$.`,
    }),
    q('4', 0.5, ['alg.8'], L`Les sacs coûtent 100 F, 150 F et 200 F. Quel est le coût du mélange ?`, {
      answer: nb(850),
      hints: [L`Utilise la solution de la question 3.`],
      solution: L`$2\times100+3\times150+1\times200=850$ F.`,
    }),
    q('5', 0.5, ['alg.8'], L`Si l'engrais $E_3$ apportait $a$ kg de potassium au lieu de 4, pour quelle valeur de $a$ la matrice du système ne serait-elle pas inversible ?`, {
      answer: nb('0.6'),
      hints: [L`Recalcule le déterminant avec $a$ à la place de 4.`],
      solution: L`$2(3a-1)-(a-1)+(1-3)=5a-3$, nul pour $a=\frac35$.`,
    }),
    q('6', 0.75, ['alg.8'], L`Calculer $M^{-1}$ par la méthode du pivot de Gauss, et vérifier que $M^{-1}B$ redonne la solution de la question 3. Donner le coefficient de la première ligne et première colonne de $M^{-1}$.`, {
      answer: nb('11/17'),
      hints: [L`Applique au tableau $(M\,|\,I_3)$ les mêmes opérations que pour résoudre le système.`],
      solution: L`Sur $(M\,|\,I_3)$ : $L_1\leftrightarrow L_2$, puis $L_2\leftarrow L_2-2L_1$, $L_3\leftarrow L_3-L_1$, puis $L_3\leftarrow5L_3-2L_2$, qui donne la ligne $(0\ 0\ 17\,|\,-2\ -1\ 5)$ ; on remonte ensuite. $M^{-1}=\frac1{17}\begin{pmatrix}11&-3&-2\\-3&7&-1\\-2&-1&5\end{pmatrix}$ ; on vérifie $MM^{-1}=I_3$, et $M^{-1}B$ donne $(2\,;3\,;1)$.`,
    }),
    q('7', 0.5, ['alg.8'], L`Pour $a=\frac35$ (valeur de la question 5), le système a-t-il des solutions ? Justifier.`, {
      hints: [L`Applique la méthode du pivot avec la troisième équation $x+y+\frac35z=9$.`],
      solution: L`Avec $L_1-2L_2$ : $-5y-z=-16$ ; avec $L_3-L_2$ : $-2y-\frac25z=-3$, soit, en multipliant par $\frac52$ : $-5y-z=-7{,}5$. Les deux équations sont incompatibles ($-16\ne-7{,}5$) : aucune solution.`,
    }),
  ]),

  partie('Exercice 2', 3, L`On cherche les nombres premiers $p$ tels que $p^2+2$ soit aussi premier.`, [
    q('1', 0.75, ['arith.5', 'arith.4'], L`Démontrer que si $p$ est un nombre premier différent de 3, alors $p^2\equiv1\ [3]$.`, {
      hints: [L`$p$ n'est pas multiple de 3 : $p\equiv1$ ou $p\equiv2\ [3]$.`],
      solution: L`$p\not\equiv0\ [3]$, donc $p\equiv\pm1$ et $p^2\equiv1\ [3]$.`,
    }),
    q('2', 0.75, ['arith.4', 'arith.5'], L`En déduire le seul nombre premier $p$ tel que $p^2+2$ soit premier.`, {
      answer: nb(3),
      hints: [L`Si $p\ne3$, que dire de $p^2+2$ modulo 3 ?`],
      solution: L`Si $p\ne3$, $p^2+2\equiv0\ [3]$ et $p^2+2>3$ : il n'est pas premier. Pour $p=3$, $p^2+2=11$ est premier.`,
    }),
    q('3', 0.75, ['arith.4', 'arith.5'], L`Démontrer que parmi trois entiers $n$, $n+2$, $n+4$, l'un au moins est divisible par 3. En déduire tous les nombres premiers $p$ tels que $p$, $p+2$ et $p+4$ soient premiers.`, {
      hints: [L`Regarde les restes de $n$, $n+2$, $n+4$ modulo 3.`],
      solution: L`Les restes sont $r$, $r+2$, $r+1$ modulo 3 : ce sont 0, 1, 2 dans un certain ordre. L'un est multiple de 3 et premier, donc égal à 3 ; $p+2=3$ ou $p+4=3$ donneraient $p=1$ ou $p=-1$, non premiers : $p=3$ (on obtient 3, 5, 7).`,
    }),
    q('4', 0.75, ['arith.4', 'arith.1'], L`Démontrer que pour tout nombre premier $p\ge5$, $p^2+2$ est divisible par 3, et donner le quotient pour $p=2\,027$ (premier).`, {
      answer: nb(1369577),
      hints: [L`$2\,027^2=4\,108\,729$.`],
      solution: L`Par la question 1. $\frac{4\,108\,729+2}3=1\,369\,577$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Dans un repère orthonormé, on considère le point $F(0\,;1)$ et on cherche les centres $\Omega(a\,;b)$ des cercles qui passent par $F$ et sont tangents à l'axe des abscisses.`, [
    q('1', 0.75, ['geo.6', 'geo.5'], L`Démontrer que $\Omega$ est un tel centre si et seulement si $b>0$ et $b^2=a^2+(b-1)^2$, puis que $b=\dfrac{a^2+1}2$.`, {
      hints: [L`Le rayon est égal à la distance de $\Omega$ à l'axe des abscisses et à $\Omega F$.`],
      solution: L`Le rayon vaut $|b|=\Omega F=\sqrt{a^2+(b-1)^2}$, avec $b>0$ (le cercle passe par $F$, au-dessus de l'axe). $b^2=a^2+b^2-2b+1\iff b=\frac{a^2+1}2$.`,
    }),
    q('2', 0.75, ['geo.6'], L`En déduire que les centres décrivent la parabole $\mathcal P$ d'équation $y=\dfrac{x^2+1}2$. Préciser son sommet, son foyer et sa directrice.`, {
      hints: [L`Écris $x^2=2\left(y-\frac12\right)$.`],
      solution: L`$x^2=2\left(y-\frac12\right)$ : parabole de sommet $\left(0\,;\frac12\right)$, de paramètre $p=1$, de foyer $\left(0\,;\frac12+\frac12\right)=F$ et de directrice $y=0$ : chaque centre est équidistant de $F$ et de l'axe des abscisses.`,
    }),
    q('3', 0.75, ['geo.6', 'geo.5'], L`Déterminer le cercle de cette famille dont le centre a pour abscisse 2 ; donner son rayon.`, {
      answer: nb('2.5'),
      hints: [L`Le rayon est l'ordonnée du centre.`],
      solution: L`Centre $\left(2\,;\frac52\right)$, rayon $\frac52$ : $(x-2)^2+\left(y-\frac52\right)^2=\frac{25}4$.`,
    }),
    q('4', 0.75, ['geo.6', 'ana.2'], L`Déterminer la tangente à $\mathcal P$ au point d'abscisse 2.`, {
      answer: expr('2x-3/2', { label: '$y=$' }),
      hints: [L`La dérivée de $\frac{x^2+1}2$ est $x$.`],
      solution: L`$y=2(x-2)+\frac52=2x-\frac32$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $[0\,;1]$ par $f(x)=x-x^2$, et la suite $(u_n)$ définie par $u_0=\frac12$ et $u_{n+1}=f(u_n)$.`,
    [
      q('A.1', 0.5, ['ana.2'], L`Étudier les variations de $f$ sur $[0\,;1]$ et donner son maximum.`, {
        answer: nb('0.25'),
        hints: [L`$f'(x)=1-2x$.`],
        solution: L`$f$ croît sur $\left[0\,;\frac12\right]$ et décroît sur $\left[\frac12\,;1\right]$ ; maximum $f\left(\frac12\right)=\frac14$.`,
      }),
      q('A.2', 0.5, ['ana.2', 'ana.6'], L`Démontrer que $f\left(\left[0\,;\frac12\right]\right)\subset\left[0\,;\frac12\right]$ et que $f(x)<x$ pour tout $x\in\left]0\,;\frac12\right]$.`, {
        hints: [L`$f(x)-x=-x^2$.`],
        solution: L`$f$ est croissante sur $\left[0\,;\frac12\right]$ : $f(0)=0\le f(x)\le f\left(\frac12\right)=\frac14\le\frac12$. Et $f(x)-x=-x^2<0$ pour $x\ne0$.`,
      }),
      q('A.3', 0.5, ['ana.6', 'alg.4'], L`Tracer la courbe de $f$ et la droite $y=x$, puis représenter $u_0$, $u_1$, $u_2$ sur l'axe des abscisses.`, {
        solution: L`Parabole de sommet $\left(\frac12\,;\frac14\right)$ passant par $O$ et $(1\,;0)$, sous la droite $y=x$. En « escalier » : $u_0=0{,}5$, $u_1=0{,}25$, $u_2=0{,}1875$ ; les points se rapprochent de 0.`,
      }),
      q('A.4', 0.5, ['ana.3', 'ana.6'], L`Démontrer que $\ln(1-x)\le-x$ pour tout $x\in[0\,;1[$.`, {
        hints: [L`Étudie $x\mapsto\ln(1-x)+x$ sur $[0\,;1[$.`],
        solution: L`$h(x)=\ln(1-x)+x$ : $h'(x)=-\frac1{1-x}+1=\frac{-x}{1-x}\le0$, et $h(0)=0$ : $h\le0$.`,
      }),
      q('A.5', 0.75, ['ana.3', 'ana.6'], L`En étudiant $\varphi(x)=\ln(1-x)+x+x^2$, démontrer que $\ln(1-x)\ge-x-x^2$ pour tout $x\in\left[0\,;\frac12\right]$.`, {
        hints: [L`Factorise $\varphi'(x)$ après réduction au même dénominateur.`],
        solution: L`$\varphi'(x)=-\frac1{1-x}+1+2x=\frac{-1+(1+2x)(1-x)}{1-x}=\frac{x(1-2x)}{1-x}\ge0$ sur $\left[0\,;\frac12\right]$. $\varphi$ croît et $\varphi(0)=0$ : $\varphi\ge0$.`,
      }),
      q('A.6', 0.5, ['ana.3', 'ana.6'], L`En étudiant $\psi(x)=\ln(1-x)+x+\dfrac{x^2}2$, démontrer que $\ln(1-x)\le-x-\dfrac{x^2}2$ sur $\left[0\,;\frac12\right]$.`, {
        hints: [L`Calcule $\psi'(x)$ et réduis au même dénominateur.`],
        solution: L`$\psi'(x)=-\frac1{1-x}+1+x=\frac{-1+(1+x)(1-x)}{1-x}=-\frac{x^2}{1-x}\le0$ : $\psi$ décroît et $\psi(0)=0$, donc $\psi\le0$ sur $\left[0\,;\frac12\right]$.`,
      }),
      q('B.1', 0.75, ['alg.4'], L`Démontrer par récurrence que $0<u_{n+1}\le u_n\le\frac12$ pour tout $n$.`, {
        hints: [L`Utilise A.2.`],
        solution: L`$u_1=\frac14$ : $0<u_1\le u_0\le\frac12$. Si $0<u_n\le\frac12$, alors $u_{n+1}=f(u_n)\in\left]0\,;\frac14\right]$ (car $u_n\ne0$ et $u_n<1$) et $u_{n+1}<u_n$ par A.2 ; d'où la propriété au rang suivant.`,
      }),
      q('B.2', 0.5, ['alg.4', 'ana.1'], L`En déduire que $(u_n)$ converge et déterminer sa limite.`, {
        answer: nb(0),
        hints: [L`La limite $\ell$ vérifie $\ell=\ell-\ell^2$.`],
        solution: L`Décroissante et minorée par 0 : elle converge vers $\ell$ avec $\ell=\ell-\ell^2$, soit $\ell=0$.`,
      }),
      q('B.3', 0.75, ['alg.4'], L`Démontrer que $\dfrac1{u_{n+1}}-\dfrac1{u_n}=\dfrac1{1-u_n}$. En déduire que $\dfrac1{u_n}\ge n+2$, puis que $u_n\le\dfrac1{n+2}$.`, {
        hints: [L`$\frac1{u_n(1-u_n)}=\frac1{u_n}+\frac1{1-u_n}$ ; puis $\frac1{1-u_n}\ge1$.`],
        solution: L`$\frac1{u_{n+1}}=\frac1{u_n(1-u_n)}=\frac{(1-u_n)+u_n}{u_n(1-u_n)}=\frac1{u_n}+\frac1{1-u_n}$. Chaque écart est au moins 1 ; en sommant de 0 à $n-1$ : $\frac1{u_n}\ge\frac1{u_0}+n=n+2$.`,
      }),
      q('B.4', 0.75, ['alg.4'], L`Démontrer de même que $\dfrac1{u_n}\le2n+2$. En déduire un encadrement de $u_n$, puis de $nu_n$. Cet encadrement permet-il de déterminer la limite de $nu_n$ ?`, {
        hints: [L`$u_k\le\frac12$ donne $\frac1{1-u_k}\le2$.`],
        solution: L`$\frac1{1-u_k}\le2$, donc $\frac1{u_n}\le2+2n$. Ainsi $\frac1{2n+2}\le u_n\le\frac1{n+2}$, et $\frac n{2n+2}\le nu_n\le\frac n{n+2}$ : $nu_n$ reste entre environ $\frac12$ et 1, mais l'encadrement ne suffit pas à déterminer sa limite (on peut démontrer qu'elle vaut 1).`,
      }),
      q('B.5', 0.75, ['alg.4'], L`À partir de quel rang la majoration de B.3 garantit-elle $u_n\le10^{-3}$ ?`, {
        answer: nb(998),
        hints: [L`$\frac1{n+2}\le10^{-3}\iff n+2\ge1\,000$.`],
        solution: L`$n\ge998$.`,
      }),
      q('C.1', 0.75, ['alg.4'], L`On pose $S_n=u_0^2+u_1^2+\cdots+u_n^2$. Démontrer que $S_n=u_0-u_{n+1}$ et en déduire la limite de $(S_n)$.`, {
        answer: nb('0.5'),
        hints: [L`$u_k^2=u_k-u_{k+1}$ : somme télescopique.`],
        solution: L`$u_{k+1}=u_k-u_k^2$ donne $u_k^2=u_k-u_{k+1}$ ; en sommant, $S_n=u_0-u_{n+1}\to\frac12$.`,
      }),
      q('C.2', 1, ['alg.4'], L`On pose $P_n=(1-u_0)(1-u_1)\cdots(1-u_n)$. Démontrer que $P_n=\dfrac{u_{n+1}}{u_0}$ et déterminer la limite de $(P_n)$.`, {
        answer: nb(0),
        hints: [L`$u_{k+1}=u_k(1-u_k)$ : produit télescopique.`],
        solution: L`$1-u_k=\frac{u_{k+1}}{u_k}$, donc $P_n=\frac{u_1}{u_0}\times\frac{u_2}{u_1}\times\cdots\times\frac{u_{n+1}}{u_n}=\frac{u_{n+1}}{u_0}=2u_{n+1}\to0$.`,
      }),
      q('C.3', 0.75, ['alg.4', 'ana.3'], L`En utilisant A.4, démontrer que $u_0+u_1+\cdots+u_n\le-\ln P_n$. Que peut-on dire de la somme $u_0+\cdots+u_n$ quand $n\to+\infty$, à l'aide de la minoration de B.4 ?`, {
        hints: [L`$\ln P_n=\sum\ln(1-u_k)$ ; pour la seconde partie, $u_k\ge\frac1{2k+2}$.`],
        solution: L`$\ln P_n=\sum_{k=0}^n\ln(1-u_k)\le-\sum_{k=0}^nu_k$. Par ailleurs $\sum u_k\ge\frac12\sum_{k=0}^n\frac1{k+1}$ ; or $\ln(1+t)\le t$ (étude analogue à A.4) donne $\frac1{k+1}\ge\ln(k+2)-\ln(k+1)$, d'où $\sum_{k=0}^n\frac1{k+1}\ge\ln(n+2)\to+\infty$ : la somme des $u_k$ tend vers $+\infty$, comme $-\ln P_n$.`,
      }),
      q('C.4', 0.75, ['alg.4', 'ana.3'], L`À l'aide de A.5, démontrer que $u_0+u_1+\cdots+u_n\ge\ln\dfrac{n+3}2-\dfrac12$. Calculer ce minorant pour $n=97$ (arrondi à $10^{-2}$).`, {
        answer: nb('3.41'),
        hints: [L`Somme les inégalités $\ln(1-u_k)\ge-u_k-u_k^2$, puis utilise $P_n=2u_{n+1}$, $u_{n+1}\le\frac1{n+3}$ et $S_n\le\frac12$.`],
        solution: L`Les $u_k$ sont dans $\left[0\,;\frac12\right]$ : $\ln P_n\ge-\sum u_k-S_n$, donc $\sum u_k\ge-\ln(2u_{n+1})-S_n\ge\ln\frac{n+3}2-\frac12$. Pour $n=97$ : $\ln50-0{,}5\approx3{,}41$.`,
      }),
    ],
    { 0: 'Partie A : la fonction f', 6: 'Partie B : la suite (uₙ)', 11: 'Partie C : une somme et un produit' },
  ),
])
