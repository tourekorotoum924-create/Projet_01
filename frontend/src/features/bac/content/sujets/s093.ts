import { L, cx, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S093 = sujet(93, 'Bac blanc : triangle formé par z, z² et z³, carré magique et matrice 3 × 3, carrés se terminant par 444 et fonction eˣ/(1 + x)', 2, [
  partie('Exercice 1', 4, L`Le plan complexe est rapporté à un repère orthonormé direct. Pour $z\notin\{0\,;1\,;-1\}$, on note $M$, $M'$, $M''$ les points d'affixes $z$, $z^2$, $z^3$ (ils sont alors distincts).`, [
    q('1', 0.75, ['alg.2'], L`Démontrer que $\dfrac{z^3-z}{z^2-z}=z+1$.`, {
      hints: [L`Factorise le numérateur et le dénominateur par $z$.`],
      solution: L`$\frac{z(z^2-1)}{z(z-1)}=\frac{(z-1)(z+1)}{z-1}=z+1$.`,
    }),
    q('2', 1, ['alg.3', 'geo.2'], L`En déduire l'ensemble des points $M$ tels que le triangle $MM'M''$ soit rectangle en $M$.`, {
      hints: [L`L'angle en $M$ est droit si et seulement si $\frac{z^3-z}{z^2-z}$ est imaginaire pur non nul.`],
      solution: L`L'angle $\left(\overrightarrow{MM'},\overrightarrow{MM''}\right)$ est droit si et seulement si $z+1$ est imaginaire pur non nul, soit $\operatorname{Re}z=-1$ et $z\ne-1$ : la droite d'équation $x=-1$ privée du point $(-1\,;0)$.`,
    }),
    q('3', 0.75, ['alg.2'], L`On prend $z=-1+i$. Calculer $z^2$ et $z^3$ ; donner $z^3$.`, {
      answer: cx(2, 2),
      hints: [L`$z^2=1-2i+i^2$.`],
      solution: L`$z^2=-2i$ et $z^3=(-1+i)(-2i)=2i+2$.`,
    }),
    q('4', 0.75, ['alg.3', 'geo.2'], L`Pour quels points $M$ le triangle $MM'M''$ est-il rectangle isocèle en $M$ ?`, {
      hints: [L`Il faut de plus $|z+1|=1$.`],
      solution: L`$z+1=\pm i$ : $z=-1+i$ ou $z=-1-i$.`,
    }),
    q('5', 0.75, ['alg.2', 'geo.1'], L`Pour $z=-1+i$, calculer l'aire du triangle $MM'M''$.`, {
      answer: nb(5),
      hints: [L`Le triangle est rectangle isocèle en $M$ ; calcule $MM'$.`],
      solution: L`$MM'=|-2i+1-i|=|1-3i|=\sqrt{10}=MM''$ : aire $\frac12\times10=5$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`On considère la matrice $A=\begin{pmatrix}2&7&6\\9&5&1\\4&3&8\end{pmatrix}$ et $U=\begin{pmatrix}1\\1\\1\end{pmatrix}$.`, [
    q('1', 0.5, ['alg.8'], L`Vérifier que les sommes des lignes, des colonnes et des deux diagonales de $A$ sont égales (carré magique). Calculer $AU$.`, {
      hints: [L`Chaque somme vaut 15.`],
      solution: L`Lignes : $15$, $15$, $15$ ; colonnes : $15$, $15$, $15$ ; diagonales : $2+5+8=15$ et $6+5+4=15$. $AU=15U$.`,
    }),
    q('2', 0.5, ['alg.8'], L`Calculer $\det A$.`, {
      answer: nb(-360),
      hints: [L`Développe selon la première ligne.`],
      solution: L`$2(40-3)-7(72-4)+6(27-20)=74-476+42=-360$.`,
    }),
    q('3', 0.75, ['alg.8'], L`Justifier que $A$ est inversible, et démontrer, sans calculer $A^{-1}$, que $A^{-1}U=\frac1{15}U$. Donner la valeur commune des coordonnées de $A^{-1}U$.`, {
      answer: nb('1/15'),
      hints: [L`Multiplie l'égalité $AU=15U$ à gauche par $A^{-1}$.`],
      solution: L`$\det A\ne0$. $AU=15U$ donne $U=15A^{-1}U$, d'où $A^{-1}U=\frac1{15}U$.`,
    }),
    q('4', 0.75, ['alg.8'], L`Résoudre le système $\begin{cases}2x+7y+6z=30\\9x+5y+z=30\\4x+3y+8z=30\end{cases}$.`, {
      answer: nbs(['$x=$', '$y=$', '$z=$'], [2, 2, 2]),
      hints: [L`Le second membre est $30U$.`],
      solution: L`$X=A^{-1}(30U)=\frac{30}{15}U=2U$ : $x=y=z=2$, unique solution.`,
    }),
    q('5', 0.5, ['alg.8'], L`Calculer le coefficient de la première ligne et première colonne de $A^{-1}$.`, {
      answer: nb('-37/360'),
      hints: [L`Utilise le cofacteur de ce coefficient et $\det A$.`],
      solution: L`Cofacteur : $5\times8-1\times3=37$ ; coefficient $\frac{37}{\det A}=-\frac{37}{360}$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Fanta remarque que $38^2=1\,444$ se termine par trois chiffres 4. Elle se demande quels carrés se terminent ainsi.`, [
    q('1', 0.5, ['arith.5'], L`Quels sont les chiffres des unités possibles d'un carré ? Pour quels chiffres des unités de $x$ le carré $x^2$ se termine-t-il par 4 ?`, {
      hints: [L`Travaille modulo 10 en dressant un tableau des restes.`],
      solution: L`Modulo 10, $x^2$ vaut 0, 1, 4, 9, 6, 5, 6, 9, 4, 1 pour $x\equiv0,\dots,9$ : chiffres possibles 0, 1, 4, 5, 6, 9. $x^2\equiv4\ [10]\iff x\equiv2$ ou $x\equiv8\ [10]$.`,
    }),
    q('2', 1, ['arith.5'], L`Dresser la liste des restes des carrés modulo 16. En déduire qu'aucun carré ne se termine par 4 444.`, {
      hints: [L`$10\,000$ est divisible par 16 ; calcule le reste de 4 444 modulo 16.`],
      solution: L`Pour $x\equiv0,\dots,15$, $x^2\equiv0$, 1, 4 ou 9 $[16]$. Si $x^2$ se termine par 4 444, $x^2=10\,000q+4\,444\equiv4\,444=16\times277+12\equiv12\ [16]$ : impossible.`,
    }),
    q('3', 0.75, ['arith.5', 'arith.1'], L`Déterminer tous les entiers $x$ compris entre 0 et 99 tels que $x^2$ se termine par 444.`, {
      answer: nb(38),
      hints: [L`Cherche d'abord les $x$ dont le carré se termine par 44, en écrivant $x=10a+2$ ou $x=10a+8$.`],
      solution: L`Il faut déjà $x^2\equiv44\ [100]$. Si $x=10a+2$ : $x^2\equiv40a+4\ [100]$, d'où $40a\equiv40$, $a\equiv1\ [5]$ : $x=12$ ou $62$. Si $x=10a+8$ : $x^2\equiv60a+64$, d'où $60a\equiv80\ [100]$, $3a\equiv4\ [5]$, $a\equiv3\ [5]$ : $x=38$ ou $88$. Or $12^2=144$, $62^2=3\,844$, $38^2=1\,444$, $88^2=7\,744$ : seul $x=38$ convient.`,
    }),
    q('4', 0.75, ['arith.5', 'alg.1'], L`Démontrer que si $x^2$ se termine par 444, alors $(500-x)^2$ et $(500+x)^2$ aussi. En déduire un entier compris entre 400 et 500 dont le carré se termine par 444.`, {
      answer: nb(462),
      hints: [L`Développe $(500\pm x)^2$ modulo 1 000.`],
      solution: L`$(500\pm x)^2=250\,000\pm1\,000x+x^2\equiv x^2\ [1\,000]$, car $250\,000\equiv0$. Avec $x=38$ : $462^2=213\,444$ (puis $538^2=289\,444$). C'est le seul entre 400 et 500 : comme en question 3, il faudrait $x\in\{412\,;438\,;462\,;488\}$, et $412^2$, $438^2$, $488^2$ se terminent par 744, 844, 144.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $]-1\,;+\infty[$ par $f(x)=\dfrac{e^x}{1+x}$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.5, ['ana.1', 'ana.3'], L`Déterminer les limites de $f$ en $-1$ et en $+\infty$, ainsi que celle de $\dfrac{f(x)}x$ en $+\infty$. Interpréter.`, {
        hints: [L`$\frac{f(x)}x=\frac{e^x}{x^2}\times\frac x{1+x}$.`],
        solution: L`En $-1^+$ : $e^x\to e^{-1}$, $1+x\to0^+$ : $f\to+\infty$ (asymptote $x=-1$). En $+\infty$ : $f(x)=\frac{e^x}x\times\frac x{1+x}\to+\infty$, et $\frac{f(x)}x\to+\infty$ : branche parabolique de direction $(Oy)$.`,
      }),
      q('A.2', 0.75, ['ana.2'], L`Démontrer que $f'(x)=\dfrac{xe^x}{(1+x)^2}$ et dresser le tableau de variations de $f$. Donner son minimum.`, {
        answer: nb(1),
        hints: [L`Dérivée d'un quotient.`],
        solution: L`$f'(x)=\frac{e^x(1+x)-e^x}{(1+x)^2}=\frac{xe^x}{(1+x)^2}$ : $f$ décroît sur $]-1\,;0]$, croît ensuite. Minimum $f(0)=1$.`,
      }),
      q('A.3', 0.5, ['ana.3', 'ana.6'], L`En déduire que $e^x\ge1+x$ pour tout $x>-1$.`, {
        hints: [L`$f(x)\ge1$ et $1+x>0$.`],
        solution: L`$\frac{e^x}{1+x}\ge1$ et $1+x>0$.`,
      }),
      q('A.4', 0.75, ['ana.6'], L`Démontrer que $f''(x)=\dfrac{(x^2+1)e^x}{(1+x)^3}$ et en déduire la convexité de $f$.`, {
        hints: [L`Dérive $xe^x(1+x)^{-2}$ comme un produit.`],
        solution: L`$f''(x)=\frac{(1+x)e^x(1+x)^2-xe^x\times2(1+x)}{(1+x)^4}=\frac{e^x\left[(1+x)^2-2x\right]}{(1+x)^3}=\frac{(x^2+1)e^x}{(1+x)^3}>0$ : $f$ est convexe sur $]-1\,;+\infty[$.`,
      }),
      q('A.5', 0.5, ['ana.2'], L`Déterminer la tangente à $\mathcal C$ au point d'abscisse 1.`, {
        answer: expr('e*x/4+e/4', { label: '$y=$' }),
        hints: [L`$f(1)=\frac e2$ et $f'(1)=\frac e4$.`],
        solution: L`$y=\frac e4(x-1)+\frac e2=\frac e4x+\frac e4$.`,
      }),
      q('A.6', 0.5, ['ana.6'], L`Tracer $\mathcal C$, son asymptote et cette tangente.`, {
        solution: L`$\mathcal C$ descend depuis $+\infty$ le long de $x=-1$ jusqu'à $(0\,;1)$ (tangente horizontale), puis remonte de plus en plus vite, au-dessus de ses tangentes ; $f(1)\approx1{,}36$, $f(2)\approx2{,}46$.`,
      }),
      q('B.1', 1, ['ana.1'], L`Démontrer que l'équation $f(x)=3$ admet exactement deux solutions $\alpha$ et $\beta$, avec $-0{,}9<\alpha<-0{,}8$ et $2<\beta<3$.`, {
        hints: [L`Théorème des valeurs intermédiaires sur chaque intervalle de monotonie ; calcule $f(-0{,}9)$, $f(-0{,}8)$, $f(2)$, $f(3)$.`],
        solution: L`Sur $]-1\,;0]$, $f$ est continue et décroît strictement de $+\infty$ à 1 : une solution $\alpha$ ; $f(-0{,}9)\approx4{,}07>3>2{,}25\approx f(-0{,}8)$. Sur $[0\,;+\infty[$, $f$ est continue et croît strictement de 1 à $+\infty$ : une solution $\beta$ ; $f(2)\approx2{,}46<3<5{,}02\approx f(3)$.`,
      }),
      q('B.2', 0.5, ['ana.1'], L`Donner $\beta$ arrondi à $10^{-2}$.`, {
        answer: nb('2.29'),
        hints: [L`Procède par balayage au pas 0,01, puis affine.`],
        solution: L`$f(2{,}285)<3<f(2{,}29)$ : $\beta\approx2{,}29$.`,
      }),
      q('B.3', 0.5, ['ana.1'], L`Donner $\alpha$ arrondi à $10^{-2}$.`, {
        answer: nb('-0.86'),
        hints: [L`$f$ est décroissante sur $]-1\,;0]$ ; procède par balayage.`],
        solution: L`$f(-0{,}86)>3>f(-0{,}855)$ : $\alpha\approx-0{,}86$.`,
      }),
      q('B.4', 0.75, ['ana.3'], L`Démontrer que $e^{\beta-\alpha}=\dfrac{1+\beta}{1+\alpha}$, et en déduire que $\beta-\alpha=\ln(1+\beta)-\ln(1+\alpha)$.`, {
        hints: [L`Écris $e^\alpha=3(1+\alpha)$ et $e^\beta=3(1+\beta)$.`],
        solution: L`$e^\beta=3(1+\beta)$ et $e^\alpha=3(1+\alpha)$ ; en divisant, $e^{\beta-\alpha}=\frac{1+\beta}{1+\alpha}$, puis on prend le logarithme ($1+\alpha>0$).`,
      }),
      q('B.5', 0.75, ['ana.1', 'ana.6'], L`Discuter, suivant le réel $m$, le nombre de solutions de l'équation $f(x)=m$ sur $]-1\,;+\infty[$.`, {
        hints: [L`Utilise les limites (A.1) et le tableau de variations (A.2).`],
        solution: L`$f$ est continue, strictement décroissante de $+\infty$ à 1 sur $]-1\,;0]$, strictement croissante de 1 à $+\infty$ sur $[0\,;+\infty[$. Si $m<1$ : aucune solution ; $m=1$ : une seule ($x=0$) ; $m>1$ : deux solutions, une dans chaque intervalle.`,
      }),
      q('C.1', 0.75, ['ana.4', 'ana.6'], L`Sur $[0\,;1]$, la courbe d'une fonction convexe est au-dessous de sa corde. En déduire que $1\le f(x)\le1+\left(\frac e2-1\right)x$ pour $x\in[0\,;1]$, puis un encadrement de $I=\displaystyle\int_0^1f(x)\,dx$.`, {
        answer: nbs(['minorant', 'majorant'], [1, '1/2+e/4']),
        hints: [L`La corde joint $(0\,;1)$ à $\left(1\,;\frac e2\right)$.`],
        solution: L`$f\ge f(0)=1$ (minimum) et $f$ est sous la corde. En intégrant : $1\le I\le1+\frac12\left(\frac e2-1\right)=\frac12+\frac e4\approx1{,}18$.`,
      }),
      q('C.2', 0.75, ['ana.4', 'ana.6'], L`On admet que la courbe d'une fonction convexe est au-dessus de ses tangentes. En utilisant la tangente au point d'abscisse $\frac12$, démontrer que $I\ge f\left(\tfrac12\right)$, et donner cette valeur exacte.`, {
        answer: nb('2*sqrt(e)/3'),
        hints: [L`L'intégrale sur $[0\,;1]$ d'une fonction affine est sa valeur au milieu.`],
        solution: L`$f$ convexe est au-dessus de sa tangente en $\frac12$ ; l'intégrale de cette tangente sur $[0\,;1]$ vaut $f\left(\frac12\right)=\frac{e^{1/2}}{3/2}=\frac{2\sqrt e}3\approx1{,}099$. Donc $1{,}099\le I\le1{,}18$.`,
      }),
      q('C.3', 0.75, ['ana.4', 'alg.4'], L`Pour $n\ge0$, on pose $J_n=\displaystyle\int_0^1x^nf(x)\,dx$. Démontrer que $0\le J_n\le\dfrac e{2(n+1)}$ et en déduire la limite de $(J_n)$.`, {
        answer: nb(0),
        hints: [L`Sur $[0\,;1]$, $f(x)\le f(1)$.`],
        solution: L`$f$ croît sur $[0\,;1]$ : $0\le x^nf(x)\le\frac e2x^n$, et $\int_0^1x^ndx=\frac1{n+1}$. Par les gendarmes, $J_n\to0$.`,
      }),
      q('C.4', 0.75, ['ana.4', 'alg.4'], L`À l'aide d'une intégration par parties, démontrer que $(n+1)J_n=\dfrac e2-\displaystyle\int_0^1x^{n+1}f'(x)\,dx$, puis que $0\le\displaystyle\int_0^1x^{n+1}f'(x)\,dx\le\dfrac e{4(n+2)}$. En déduire la limite de $(n+1)J_n$.`, {
        answer: nb('e/2'),
        hints: [L`Pose $u=f(x)$, $v'=x^n$ ; sur $[0\,;1]$, $0\le f'(x)\le\frac e4$.`],
        solution: L`$J_n=\left[\frac{x^{n+1}}{n+1}f(x)\right]_0^1-\frac1{n+1}\int_0^1x^{n+1}f'(x)dx$, avec $f(1)=\frac e2$. Sur $[0\,;1]$, $f'(x)=\frac x{(1+x)^2}e^x$ avec $0\le e^x\le e$ et $0\le\frac x{(1+x)^2}\le\frac14$ (car $(1+x)^2-4x=(1-x)^2\ge0$), donc $0\le f'(x)\le\frac e4$ : l'intégrale est entre 0 et $\frac e4\times\frac1{n+2}$. Donc $(n+1)J_n\to\frac e2$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 6: 'Partie B : l’équation f(x) = 3', 11: 'Partie C : intégrales' },
  ),
])
