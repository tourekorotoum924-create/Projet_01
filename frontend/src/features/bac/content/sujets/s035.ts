import { L, cx, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S035 = sujet(35, 'Bac blanc : suites couplées et matrice diagonale, réflexion suivie d’une homothétie, base deux et suite homographique', 2, [
  partie('Exercice 1', 4, L`On considère les suites $(u_n)$ et $(v_n)$ définies par $u_0=2$, $v_0=0$ et, pour tout $n$, $u_{n+1}=2u_n+v_n$, $v_{n+1}=u_n+2v_n$. On pose $X_n=\begin{pmatrix}u_n\\v_n\end{pmatrix}$, $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, $P=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ et $D=\begin{pmatrix}3&0\\0&1\end{pmatrix}$.`, [
    q('1', 0.5, ['alg.5', 'alg.4'], L`Vérifier que $X_{n+1}=AX_n$ et calculer $X_2$.`, {
      answer: nbs(['$u_2=$', '$v_2=$'], [10, 8]),
      hints: [L`$X_1=\begin{pmatrix}4\\2\end{pmatrix}$.`],
      solution: L`$AX_n=\begin{pmatrix}2u_n+v_n\\u_n+2v_n\end{pmatrix}=X_{n+1}$. $X_1=\begin{pmatrix}4\\2\end{pmatrix}$, $X_2=\begin{pmatrix}10\\8\end{pmatrix}$.`,
    }),
    q('2', 0.75, ['alg.5'], L`Montrer que $P$ est inversible, calculer $P^{-1}$ et vérifier que $A=PDP^{-1}$.`, {
      solution: L`$\det P=-1-1=-2\ne0$ ; $P^{-1}=\frac1{-2}\begin{pmatrix}-1&-1\\-1&1\end{pmatrix}=\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}$. $PD=\begin{pmatrix}3&1\\3&-1\end{pmatrix}$ et $PDP^{-1}=\frac12\begin{pmatrix}4&2\\2&4\end{pmatrix}=A$.`,
    }),
    q('3', 0.75, ['alg.5', 'alg.4'], L`Démontrer par récurrence que, pour tout $n\ge1$, $A^n=PD^nP^{-1}$.`, {
      solution: L`Vrai pour $n=1$. Si $A^n=PD^nP^{-1}$, alors $A^{n+1}=A^nA=PD^nP^{-1}PDP^{-1}=PD^{n+1}P^{-1}$.`,
    }),
    q('4', 0.75, ['alg.5', 'alg.4'], L`En déduire $u_n$ et $v_n$ en fonction de $n$. Donner $u_n$.`, {
      answer: expr('3^n+1', { variable: 'n', domain: [0, 6], label: '$u_n=$' }),
      hints: [L`$X_n=A^nX_0=PD^nP^{-1}X_0$ ; commence par $P^{-1}X_0$.`],
      solution: L`$P^{-1}X_0=\begin{pmatrix}1\\1\end{pmatrix}$, $D^n\begin{pmatrix}1\\1\end{pmatrix}=\begin{pmatrix}3^n\\1\end{pmatrix}$, puis $X_n=P\begin{pmatrix}3^n\\1\end{pmatrix}=\begin{pmatrix}3^n+1\\3^n-1\end{pmatrix}$.`,
    }),
    q('5', 0.5, ['alg.4'], L`Déterminer la limite de $\dfrac{u_n}{v_n}$ ($n\ge1$) et la valeur de $u_n-v_n$.`, {
      answer: nbs(['$\\lim\\frac{u_n}{v_n}=$', '$u_n-v_n=$'], [1, 2]),
      hints: [L`Divise numérateur et dénominateur par $3^n$.`],
      solution: L`$\dfrac{u_n}{v_n}=\dfrac{1+3^{-n}}{1-3^{-n}}\to1$, alors que $u_n-v_n=2$ pour tout $n$ : les deux suites tendent vers $+\infty$ en restant à distance 2.`,
    }),
    q('6', 0.75, ['arith.2', 'alg.4'], L`Démontrer que, pour tout $n$, $\operatorname{PGCD}(u_n\,;v_n)=2$.`, {
      solution: L`$u_n-v_n=2$, donc tout diviseur commun divise 2. Or $3^n$ est impair, donc $u_n=3^n+1$ et $v_n=3^n-1$ sont pairs : 2 est un diviseur commun. Le PGCD vaut 2.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Le plan complexe est rapporté à un repère orthonormé direct. On note $\sigma$ la réflexion d'axe la droite $d$ d'équation $y=1$, et $h$ l'homothétie de centre $O$ et de rapport 3. On pose $s=h\circ\sigma$.`, [
    q('1', 0.5, ['geo.2', 'geo.7'], L`Démontrer que $\sigma$ a pour écriture complexe $z'=\bar z+2i$.`, {
      solution: L`Le symétrique de $M(x\,;y)$ par rapport à $y=1$ est $M'(x\,;2-y)$ : $z'=x+i(2-y)=\overline{x+iy}+2i$.`,
    }),
    q('2', 0.5, ['geo.7'], L`Écrire $s$ sous la forme $z'=a\bar z+b$ et en déduire sa nature et son rapport.`, {
      answer: nb(3),
      hints: [L`Applique $h$ : $z\mapsto3z$ à $\bar z+2i$.`],
      solution: L`$s$ : $z'=3\bar z+6i$, similitude indirecte de rapport $|3|=3$.`,
    }),
    q('3', 0.75, ['geo.7', 'alg.2'], L`Déterminer l'affixe du centre $\Omega$ de $s$.`, {
      answer: cx(0, '3/2'),
      hints: [L`Pose $z=x+iy$ et résous $z=3\bar z+6i$.`],
      solution: L`$x+iy=3x-3iy+6i$ : $x=3x$ et $y=-3y+6$, donc $x=0$, $y=\frac32$ : $\omega=\frac32i$.`,
    }),
    q('4', 0.75, ['geo.7'], L`Démontrer que la droite $\Delta$ horizontale passant par $\Omega$ est globalement invariante par $s$ (c'est l'axe de $s$). Donner son équation $y=\ldots$`, {
      answer: nb('3/2'),
      hints: [L`Un point de $\Delta$ a pour affixe $t+\frac32i$.`],
      solution: L`$s\left(t+\frac32i\right)=3\left(t-\frac32i\right)+6i=3t+\frac32i\in\Delta$, et tout point de $\Delta$ est atteint. Axe : $y=\frac32$.`,
    }),
    q('5', 0.5, ['geo.7', 'geo.2'], L`Déterminer la nature de $s\circ s$.`, {
      solution: L`$s\circ s(z)=3\,\overline{3\bar z+6i}+6i=9z-18i+6i=9z-12i$ : homothétie de rapport 9, de centre le point invariant $\frac{12i}8=\frac32i=\omega$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Écriture des entiers en base 2 et en base 4.`, [
    q('1', 0.5, ['arith.7'], L`Écrire 100 en base 2.`, {
      answer: nb(1100100),
      hints: [L`$100=64+32+4$.`],
      solution: L`$100=2^6+2^5+2^2=\overline{1100100}_2$.`,
    }),
    q('2', 0.75, ['arith.7', 'arith.1'], L`Démontrer qu'un entier naturel non nul $N$ s'écrit en base 2 avec exactement $k$ zéros à droite si et seulement si $2^k$ divise $N$ et $2^{k+1}$ ne le divise pas.`, {
      solution: L`$N=\sum_{j\ge0}a_j2^j$. Si $a_0=\dots=a_{k-1}=0$ et $a_k=1$, alors $N=2^k(1+2m)$ : $2^k\mid N$ et $2^{k+1}\nmid N$. Réciproquement, si $N=2^k(2m+1)$, l'écriture de $N$ est celle de $2m+1$ (qui se termine par 1) suivie de $k$ zéros.`,
    }),
    q('3', 0.5, ['arith.7', 'alg.4'], L`Démontrer que $1+2+2^2+\dots+2^{n-1}=2^n-1$. Combien de chiffres 1 l'écriture en base 2 de $2^{20}-1$ comporte-t-elle ?`, {
      answer: nb(20),
      hints: [L`Somme des termes d'une suite géométrique de raison 2.`],
      solution: L`$\sum_{j=0}^{n-1}2^j=\frac{2^n-1}{2-1}$. Donc $2^{20}-1=\overline{11\dots1}_2$ avec vingt chiffres 1.`,
    }),
    q('4', 0.75, ['arith.7'], L`En regroupant les chiffres binaires deux par deux à partir de la droite, écrire 100 en base 4. Justifier la méthode.`, {
      answer: nb(1210),
      hints: [L`$4=2^2$ : chaque paire $\overline{a_{2j+1}a_{2j}}_2$ donne un chiffre de base 4.`],
      solution: L`$N=\sum(2a_{2j+1}+a_{2j})4^j$, et $2a_{2j+1}+a_{2j}\in\{0,1,2,3\}$. $\overline{1100100}_2=01\ 10\ 01\ 00$, d'où $\overline{1210}_4$ ; vérification : $64+2\times16+4+0=100$.`,
    }),
    q('5', 0.5, ['arith.7', 'arith.5'], L`Démontrer qu'un entier est divisible par 3 si et seulement si la somme alternée de ses chiffres en base 2 (à partir des unités) l'est. Vérifier sur 100.`, {
      solution: L`$2\equiv-1\ [3]$, donc $2^j\equiv(-1)^j$ et $N\equiv\sum(-1)^ja_j\ [3]$. Pour $\overline{1100100}_2$ : $0-0+1-0+0-1+1=1$, et $100=3\times33+1$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $g$ définie sur $[0\,;+\infty[$ par $g(x)=\dfrac{2x+1}{x+2}$, de courbe $\mathcal C$, et la suite $(u_n)$ définie par $u_0=0$ et $u_{n+1}=g(u_n)$.`,
    [
      q('A.1', 0.5, ['alg.1'], L`Vérifier que $g(x)=2-\dfrac3{x+2}$.`, {
        solution: L`$2-\frac3{x+2}=\frac{2x+4-3}{x+2}=\frac{2x+1}{x+2}$.`,
      }),
      q('A.2', 0.75, ['ana.2'], L`Calculer $g'(x)$ et en déduire le sens de variation de $g$.`, {
        answer: expr('3/(x+2)^2', { domain: [0, 5], label: "$g'(x)=$" }),
        hints: [L`Dérive la forme de la question A.1.`],
        solution: L`$g'(x)=\dfrac3{(x+2)^2}>0$ : $g$ est strictement croissante.`,
      }),
      q('A.3', 0.5, ['ana.1'], L`Déterminer la limite de $g$ en $+\infty$.`, {
        answer: nb(2),
        hints: [L`$\frac3{x+2}\to0$.`],
        solution: L`$\lim_{+\infty}g=2$ : asymptote $y=2$.`,
      }),
      q('A.4', 0.75, ['ana.6', 'alg.1'], L`Résoudre l'équation $g(x)=x$ sur $[0\,;+\infty[$ et étudier le signe de $g(x)-x$.`, {
        answer: nb(1),
        hints: [L`$g(x)-x=\dfrac{1-x^2}{x+2}$.`],
        solution: L`$g(x)-x=\dfrac{2x+1-x^2-2x}{x+2}=\dfrac{1-x^2}{x+2}$ : nul pour $x=1$, positif sur $[0\,;1]$, négatif ensuite.`,
      }),
      q('A.5', 0.5, ['ana.6', 'alg.4'], L`Tracer $\mathcal C$ et la droite $y=x$, puis construire $u_0$, $u_1$, $u_2$, $u_3$ sur l'axe des abscisses. Conjecturer.`, {
        solution: L`$\mathcal C$ part de $\left(0\,;\frac12\right)$, croît vers l'asymptote $y=2$ et coupe $y=x$ en $(1\,;1)$. La construction en escalier donne $u_1=0{,}5$, $u_2=0{,}8$, $u_3\approx0{,}93$ : la suite semble croissante, de limite 1.`,
      }),
      q('A.6', 0.5, ['ana.6'], L`Démontrer que, si $0\le x\le1$, alors $0\le g(x)\le1$.`, {
        solution: L`$g$ est croissante : $g(0)=\frac12\le g(x)\le g(1)=1$.`,
      }),
      q('B.1', 0.5, ['alg.4'], L`Calculer $u_1$ et $u_2$.`, {
        answer: nbs(['$u_1=$', '$u_2=$'], ['1/2', '4/5']),
        hints: [L`$u_1=g(0)$.`],
        solution: L`$u_1=\frac12$ et $u_2=g\left(\frac12\right)=\frac2{2{,}5}=\frac45$.`,
      }),
      q('B.2', 0.75, ['alg.4'], L`Démontrer par récurrence que $0\le u_n\le1$ et que $(u_n)$ est croissante.`, {
        solution: L`$u_0=0\in[0\,;1]$ et, par A.6, $u_n\in[0\,;1]\Rightarrow u_{n+1}\in[0\,;1]$. Puis $u_{n+1}-u_n=g(u_n)-u_n\ge0$ d'après A.4, puisque $u_n\in[0\,;1]$.`,
      }),
      q('B.3', 1, ['alg.4'], L`On pose $v_n=\dfrac{u_n-1}{u_n+1}$. Démontrer que $(v_n)$ est géométrique ; donner sa raison.`, {
        answer: nb('1/3'),
        hints: [L`Calcule $u_{n+1}-1$ et $u_{n+1}+1$ en fonction de $u_n$.`],
        solution: L`$u_{n+1}-1=\dfrac{u_n-1}{u_n+2}$ et $u_{n+1}+1=\dfrac{3(u_n+1)}{u_n+2}$, donc $v_{n+1}=\frac13v_n$ : raison $\frac13$, premier terme $v_0=-1$.`,
      }),
      q('B.4', 0.5, ['alg.4'], L`En déduire $u_n$ en fonction de $n$.`, {
        answer: expr('(3^n-1)/(3^n+1)', { variable: 'n', domain: [0, 6], label: '$u_n=$' }),
        hints: [L`$v_n=-\left(\frac13\right)^n$ et $u_n=\dfrac{1+v_n}{1-v_n}$.`],
        solution: L`De $v_n(u_n+1)=u_n-1$ : $u_n=\dfrac{1+v_n}{1-v_n}=\dfrac{1-3^{-n}}{1+3^{-n}}=\dfrac{3^n-1}{3^n+1}$.`,
      }),
      q('B.5', 0.25, ['alg.4', 'ana.1'], L`Déterminer la limite de $(u_n)$.`, {
        answer: nb(1),
        hints: [L`$3^{-n}\to0$.`],
        solution: L`$u_n=\dfrac{1-3^{-n}}{1+3^{-n}}\to1$.`,
      }),
      q('B.6', 0.75, ['alg.4', 'ana.3'], L`Déterminer le plus petit entier $n$ tel que $1-u_n<10^{-4}$.`, {
        answer: nb(10),
        hints: [L`$1-u_n=\dfrac2{3^n+1}$.`],
        solution: L`$\frac2{3^n+1}<10^{-4}\iff3^n>19\,999$ ; $3^9=19\,683$ et $3^{10}=59\,049$ : $n=10$.`,
      }),
      q('C.1', 0.75, ['ana.4', 'ana.3'], L`Déterminer une primitive $G$ de $g$ sur $[0\,;+\infty[$, puis calculer $\displaystyle\int_0^1g(x)\,dx$.`, {
        answer: nb('2-3ln(3/2)'),
        hints: [L`Utilise la forme $2-\frac3{x+2}$.`],
        solution: L`$G(x)=2x-3\ln(x+2)$. $\displaystyle\int_0^1g=2-3\ln3+3\ln2=2-3\ln\frac32\approx0{,}784$.`,
      }),
      q('C.2', 0.75, ['ana.4'], L`Calculer l'aire du domaine compris entre $\mathcal C$, la droite $y=x$ et les droites $x=0$ et $x=1$.`, {
        answer: nb('3/2-3ln(3/2)'),
        hints: [L`Sur $[0\,;1]$, $\mathcal C$ est au-dessus de la droite (A.4).`],
        solution: L`$\displaystyle\int_0^1(g(x)-x)\,dx=2-3\ln\frac32-\frac12=\frac32-3\ln\frac32\approx0{,}284$ u.a.`,
      }),
      q('C.3', 0.25, ['ana.4', 'ana.1'], L`Pour $\lambda>0$, on note $\mu(\lambda)$ la valeur moyenne de $g$ sur $[0\,;\lambda]$. Déterminer la limite de $\mu(\lambda)$ quand $\lambda\to+\infty$.`, {
        answer: nb(2),
        hints: [L`Exprime $\mu(\lambda)$ à l'aide de $G$, puis utilise les croissances comparées.`],
        solution: L`$\dfrac{\ln(\lambda+2)}{\lambda}\to0$ (croissances comparées), donc $\mu(\lambda)\to2$, la limite de $g$.`,
      }),
      q('C.4', 1, ['alg.4'], L`Sans utiliser la formule de B.4, démontrer que $0\le1-u_{n+1}\le\frac12(1-u_n)$, puis que $1-u_n\le\left(\frac12\right)^n$.`, {
        solution: L`$1-g(u)=\frac{(u+2)-(2u+1)}{u+2}=\frac{1-u}{u+2}$. Pour $u_n\in[0\,;1]$ : $1-u_n\ge0$ et $u_n+2\ge2$, d'où $0\le1-u_{n+1}\le\frac12(1-u_n)$. Par récurrence, $1-u_n\le\left(\frac12\right)^n(1-u_0)=\left(\frac12\right)^n$ : on retrouve la convergence vers 1 (moins précisément qu'avec B.4).`,
      }),
    ],
    { 0: 'Partie A : étude de g', 6: 'Partie B : la suite (uₙ)', 12: 'Partie C : intégrales et suite' },
  ),
])
