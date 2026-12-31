import { L, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S029 = sujet(29, 'Bac blanc : le temps qu’il fera (matrice 3 × 3), tangentes issues d’un point, loi binomiale et suite uₙ₊₁ = uₙe^(−uₙ)', 2, [
  partie('Exercice 1', 4, L`Dans une ville, chaque jour est classé : beau (B), nuageux (N) ou pluvieux (P). On observe que :
- après un jour B : B avec la probabilité $\frac12$, N avec $\frac14$, P avec $\frac14$ ;
- après un jour N : B avec $\frac12$, N n'arrive jamais, P avec $\frac12$ ;
- après un jour P : B avec $\frac14$, N avec $\frac14$, P avec $\frac12$.

On note $X_n=(b_n\ \ n_n\ \ p_n)$ la matrice ligne des probabilités du jour $n$, avec $X_0=(1\ \ 0\ \ 0)$, et $X_{n+1}=X_nM$.`, [
    q('1', 0.5, ['alg.8', 'alg.7'], L`Écrire la matrice $M$ (lignes et colonnes dans l'ordre B, N, P). Que vaut la somme des coefficients de chaque ligne ?`, {
      answer: nb(1),
      hints: [L`Le coefficient de la ligne $i$, colonne $j$ est la probabilité de passer de l'état $i$ à l'état $j$.`],
      solution: L`$M=\begin{pmatrix}\frac12&\frac14&\frac14\\\frac12&0&\frac12\\\frac14&\frac14&\frac12\end{pmatrix}$ ; chaque ligne a pour somme 1 (on passe forcément dans l'un des trois états).`,
    }),
    q('2', 0.75, ['alg.8'], L`Calculer $X_1$ et $X_2$. Donner les trois coefficients de $X_2$.`, {
      answer: nbs(['$b_2=$', '$n_2=$', '$p_2=$'], ['7/16', '3/16', '3/8']),
      hints: [L`$X_1$ est la première ligne de $M$ ; puis $X_2=X_1M$.`],
      solution: L`$X_1=\left(\frac12\ \ \frac14\ \ \frac14\right)$. $X_2=\left(\frac14+\frac18+\frac1{16}\ \ \ \frac18+0+\frac1{16}\ \ \ \frac18+\frac18+\frac18\right)=\left(\frac7{16}\ \ \frac3{16}\ \ \frac38\right)$.`,
    }),
    q('3', 0.5, ['alg.8'], L`Calculer le déterminant de $M$.`, {
      answer: nb('-1/16'),
      hints: [L`Développe selon la deuxième ligne, qui contient un zéro.`],
      solution: L`$\det M=-\frac12\left(\frac14\times\frac12-\frac14\times\frac14\right)+0-\frac12\left(\frac12\times\frac14-\frac14\times\frac14\right)=-\frac12\times\frac1{16}-\frac12\times\frac1{16}=-\frac1{16}$.`,
    }),
    q('4', 1.25, ['alg.8'], L`Déterminer l'unique matrice ligne $X=(b\ \ n\ \ p)$ telle que $XM=X$ et $b+n+p=1$ (état stable). On résoudra un système linéaire de trois équations.`, {
      answer: nbs(['$b=$', '$n=$', '$p=$'], ['2/5', '1/5', '2/5']),
      hints: [L`La deuxième colonne donne $n=\frac14b+\frac14p$ ; utilise aussi $b+n+p=1$.`],
      solution: L`$XM=X$ s'écrit $\begin{cases}\frac12b+\frac12n+\frac14p=b\\\frac14b+\frac14p=n\\\frac14b+\frac12n+\frac12p=p\end{cases}$. La première donne $2n+p=2b$ et la troisième $b+2n=2p$ ; en soustrayant : $p-b=2b-2p$, donc $b=p$, puis $n=\frac b2$. Avec $b+n+p=1$ : $\frac52b=1$, $b=p=\frac25$, $n=\frac15$.`,
    }),
    q('5', 0.5, ['alg.4', 'alg.8'], L`Démontrer par récurrence que, pour tout $n$, $b_n+n_n+p_n=1$.`, {
      solution: L`Vrai pour $n=0$. Si $b_n+n_n+p_n=1$, la somme des coefficients de $X_{n+1}=X_nM$ vaut $b_n\times1+n_n\times1+p_n\times1=1$, puisque chaque ligne de $M$ a pour somme 1.`,
    }),
    q('6', 0.5, ['alg.8'], L`On admet que $X_n$ converge vers l'état stable. Sur une longue période, quelle proportion des jours est pluvieuse ?`, {
      answer: nb('2/5'),
      hints: [L`Utilise le résultat de la question 4.`],
      solution: L`Environ $\frac25$, soit 40 % des jours (autant que de beaux jours ; 20 % de jours nuageux).`,
    }),
  ]),

  partie('Exercice 2', 3, L`Dans un repère orthonormé, on considère le cercle $\mathcal C$ de centre $O$ et de rayon 5, et le point $P(7\,;1)$.`, [
    q('1', 0.75, ['geo.5', 'geo.1'], L`Vérifier que $P$ est extérieur à $\mathcal C$. Si $T$ est un point de contact d'une tangente à $\mathcal C$ issue de $P$, calculer $PT$.`, {
      answer: nb(5),
      hints: [L`Le triangle $OTP$ est rectangle en $T$.`],
      solution: L`$OP=\sqrt{50}>5$. Pythagore dans $OTP$ rectangle en $T$ : $PT^2=OP^2-OT^2=50-25=25$, $PT=5$.`,
    }),
    q('2', 0.75, ['geo.5', 'geo.1'], L`Justifier que les points de contact sont sur le cercle $\Gamma$ de diamètre $[OP]$, et donner une équation de $\Gamma$ sous la forme $x^2+y^2+\alpha x+\beta y=0$.`, {
      answer: nbs(['$\\alpha=$', '$\\beta=$'], [-7, -1]),
      hints: [L`$M\in\Gamma\iff\overrightarrow{MO}\cdot\overrightarrow{MP}=0$.`],
      solution: L`$\widehat{OTP}$ est droit, donc $T$ est sur le cercle de diamètre $[OP]$. $\overrightarrow{MO}\cdot\overrightarrow{MP}=(-x)(7-x)+(-y)(1-y)=x^2+y^2-7x-y=0$.`,
    }),
    q('3', 1, ['geo.5'], L`Déterminer les deux points de contact. Donner celui d'ordonnée positive.`, {
      answer: nbs(['$x=$', '$y=$'], [3, 4]),
      hints: [L`Soustrais les équations des deux cercles : $7x+y=25$.`],
      solution: L`$\mathcal C$ : $x^2+y^2=25$. En soustrayant : $7x+y=25$, soit $y=25-7x$. Alors $x^2+(25-7x)^2=25\iff50x^2-350x+600=0\iff x^2-7x+12=0$ : $x=3$ ($y=4$) ou $x=4$ ($y=-3$). Points $(3\,;4)$ et $(4\,;-3)$.`,
    }),
    q('4', 0.5, ['geo.5'], L`Déterminer une équation de la tangente en $(3\,;4)$. Donner $y=\ldots$`, {
      answer: expr('-3x/4+25/4', { label: '$y=$' }),
      hints: [L`Elle est perpendiculaire au rayon, de vecteur $(3\,;4)$.`],
      solution: L`$3(x-3)+4(y-4)=0\iff3x+4y=25\iff y=-\frac34x+\frac{25}4$ (elle passe bien par $P$ : $21+4=25$).`,
    }),
  ]),

  partie('Exercice 3', 3, L`À un jeu, Abdoulaye gagne une partie avec la probabilité 0,4, les parties étant indépendantes. Les résultats seront arrondis à $10^{-4}$.`, [
    q('1', 0.5, ['alg.7'], L`Il joue 5 parties ; $X$ est le nombre de parties gagnées. Calculer $P(X\ge1)$.`, {
      answer: nb('1-0.6^5'),
      hints: [L`Événement contraire : aucune partie gagnée.`],
      solution: L`$X\sim\mathcal B(5\,;0{,}4)$ et $P(X\ge1)=1-0{,}6^5\approx0{,}9222$.`,
    }),
    q('2', 0.5, ['alg.7'], L`Calculer $P(X=2)$.`, {
      answer: nb('10*0.4^2*0.6^3'),
      hints: [L`$\binom52=10$.`],
      solution: L`$P(X=2)=10\times0{,}4^2\times0{,}6^3=0{,}3456$.`,
    }),
    q('3', 0.5, ['alg.7'], L`Donner $E(X)$ et $V(X)$.`, {
      answer: nbs(['$E(X)=$', '$V(X)=$'], [2, '1.2']),
      hints: [L`$E=np$ et $V=np(1-p)$.`],
      solution: L`$E(X)=5\times0{,}4=2$ et $V(X)=5\times0{,}4\times0{,}6=1{,}2$.`,
    }),
    q('4', 0.5, ['alg.7'], L`Chaque partie gagnée rapporte 300 F, chaque partie perdue coûte 250 F. Calculer l'espérance du gain $G$ sur 5 parties. Le jeu est-il favorable ?`, {
      answer: nb(-150),
      hints: [L`$G=300X-250(5-X)$.`],
      solution: L`$G=550X-1\,250$, donc $E(G)=550\times2-1\,250=-150$ F : le jeu est défavorable.`,
    }),
    q('5', 1, ['alg.7'], L`Il joue maintenant $n$ parties. Montrer que la probabilité d'en gagner au moins deux vaut $p_n=1-0{,}6^n-0{,}4n\times0{,}6^{n-1}$, puis déterminer le plus petit $n$ tel que $p_n\ge0{,}95$.`, {
      answer: nb(10),
      hints: [L`Événement contraire : 0 ou 1 partie gagnée. Calcule ensuite $p_9$ et $p_{10}$.`],
      solution: L`$1-P(Y=0)-P(Y=1)$ avec $Y\sim\mathcal B(n\,;0{,}4)$ : $p_n=1-0{,}6^n-n\times0{,}4\times0{,}6^{n-1}$. $p_9\approx0{,}9295<0{,}95$ et $p_{10}\approx0{,}9536\ge0{,}95$ ; comme $(p_n)$ est croissante ($p_{n+1}-p_n=n\times0{,}4^2\times0{,}6^{n-1}\ge0$ : c'est la probabilité d'exactement une victoire sur les $n$ premières parties puis d'une victoire à la suivante), $n=10$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $[0\,;+\infty[$ par $f(x)=xe^{-x}$, sa courbe $\mathcal C$, et la suite $(u_n)$ définie par $u_0=1$ et $u_{n+1}=f(u_n)$.`,
    [
      q('A.1', 0.5, ['ana.1', 'ana.3'], L`Déterminer la limite de $f$ en $+\infty$.`, {
        answer: nb(0),
        hints: [L`Croissances comparées.`],
        solution: L`$f(x)=\frac x{e^x}\to0$ : l'axe des abscisses est asymptote.`,
      }),
      q('A.2', 0.75, ['ana.2', 'ana.6'], L`Calculer $f'(x)$, dresser le tableau de variations de $f$ et donner son maximum.`, {
        answer: nb('1/e'),
        hints: [L`$f'(x)=(1-x)e^{-x}$.`],
        solution: L`$f'(x)=e^{-x}-xe^{-x}=(1-x)e^{-x}$ : $f$ croît sur $[0\,;1]$, décroît sur $[1\,;+\infty[$. Maximum $f(1)=\frac1e$.`,
      }),
      q('A.3', 0.5, ['ana.6', 'ana.2'], L`Démontrer que $\mathcal C$ admet un point d'inflexion ; donner son abscisse.`, {
        answer: nb(2),
        hints: [L`$f''(x)=(x-2)e^{-x}$.`],
        solution: L`$f''(x)=-e^{-x}-(1-x)e^{-x}=(x-2)e^{-x}$ change de signe en 2 : inflexion en $\left(2\,;\frac2{e^2}\right)$.`,
      }),
      q('A.4', 0.75, ['ana.2', 'ana.6'], L`Déterminer la tangente $T$ à $\mathcal C$ en $O$ et démontrer que $\mathcal C$ est au-dessous de $T$ sur $[0\,;+\infty[$.`, {
        solution: L`$f(0)=0$, $f'(0)=1$ : $T$ : $y=x$. $x-f(x)=x(1-e^{-x})\ge0$ pour $x\ge0$ : $\mathcal C$ est au-dessous de $T$ (elles se touchent en $O$).`,
      }),
      q('A.5', 0.5, ['ana.6'], L`Tracer $T$ et $\mathcal C$, puis construire $u_0$, $u_1$, $u_2$ sur l'axe des abscisses.`, {
        solution: L`$\mathcal C$ part de $O$ tangente à $y=x$, monte jusqu'à $\left(1\,;\frac1e\right)$, inflexion en 2, puis tend vers 0. L'escalier construit à partir de $u_0=1$ entre $\mathcal C$ et $y=x$ descend vers 0 : $u_1=\frac1e\approx0{,}37$, $u_2\approx0{,}25$.`,
      }),
      q('A.6', 0.5, ['ana.4'], L`Vérifier que $F(x)=-(x+1)e^{-x}$ est une primitive de $f$, puis calculer $\displaystyle\int_0^1f(x)\,dx$.`, {
        answer: nb('1-2/e'),
        hints: [L`$F(1)-F(0)$.`],
        solution: L`$F'(x)=-e^{-x}+(x+1)e^{-x}=xe^{-x}$. $F(1)-F(0)=-\frac2e+1=1-\frac2e\approx0{,}264$.`,
      }),
      q('B.1', 0.5, ['alg.4', 'ana.3'], L`Calculer $u_1$ et $u_2$ (valeurs exactes).`, {
        answer: nbs(['$u_1=$', '$u_2=$'], ['1/e', 'e^(-1)*e^(-1/e)']),
        hints: [L`$u_2=u_1e^{-u_1}$.`],
        solution: L`$u_1=e^{-1}$ et $u_2=e^{-1}e^{-1/e}=e^{-1-1/e}\approx0{,}255$.`,
      }),
      q('B.2', 0.75, ['alg.4'], L`Démontrer par récurrence que, pour tout $n$, $0<u_n\le1$.`, {
        solution: L`$u_0=1$. Si $0<u_n\le1$, alors $u_{n+1}=u_ne^{-u_n}>0$ et $u_{n+1}\le\frac1e\le1$ (maximum de $f$).`,
      }),
      q('B.3', 0.75, ['alg.4'], L`Démontrer que $(u_n)$ est décroissante.`, {
        solution: L`$\dfrac{u_{n+1}}{u_n}=e^{-u_n}<1$ car $u_n>0$, et $u_n>0$ : $u_{n+1}<u_n$.`,
      }),
      q('B.4', 1, ['alg.4', 'ana.1'], L`En déduire que $(u_n)$ converge et déterminer sa limite $\ell$.`, {
        answer: nb(0),
        hints: [L`$\ell=\ell e^{-\ell}$ par continuité de $f$.`],
        solution: L`Décroissante et minorée par 0 : elle converge vers $\ell\in[0\,;1]$. $f$ étant continue, $\ell=\ell e^{-\ell}$, soit $\ell(1-e^{-\ell})=0$, donc $\ell=0$.`,
      }),
      q('C.1', 1, ['ana.3', 'ana.6'], L`Démontrer que, pour tout réel $u>0$, $\dfrac{e^u-1}u\ge1$.`, {
        solution: L`$g(u)=e^u-1-u$ a pour dérivée $e^u-1\ge0$ sur $[0\,;+\infty[$ et $g(0)=0$ : $g(u)\ge0$, soit $e^u-1\ge u$ ; on divise par $u>0$.`,
      }),
      q('C.2', 1.25, ['alg.4'], L`Démontrer que $\dfrac1{u_{n+1}}-\dfrac1{u_n}\ge1$ pour tout $n$, puis que $u_n\le\dfrac1{n+1}$.`, {
        solution: L`$\frac1{u_{n+1}}-\frac1{u_n}=\frac{e^{u_n}}{u_n}-\frac1{u_n}=\frac{e^{u_n}-1}{u_n}\ge1$ (C.1). En sommant de 0 à $n-1$ : $\frac1{u_n}\ge\frac1{u_0}+n=n+1$, donc $u_n\le\frac1{n+1}$ (et on retrouve $\lim u_n=0$).`,
      }),
      q('C.3', 0.5, ['alg.4'], L`Déterminer le plus petit entier $n$ tel que $\frac1{n+1}<10^{-2}$ (on est alors sûr que $u_n<10^{-2}$).`, {
        answer: nb(100),
        hints: [L`Utilise la majoration de C.2.`],
        solution: L`$\frac1{n+1}<10^{-2}\iff n>99$ : à partir de $n=100$ (la convergence est lente).`,
      }),
      q('C.4', 0.75, ['alg.4'], L`On admet que, pour $0<u\le1$, $\dfrac{e^u-1}u\le e-1\le2$. Démontrer que $u_n\ge\dfrac1{2n+1}$ pour tout $n$.`, {
        solution: L`Comme $0<u_k\le1$, $\frac1{u_{k+1}}-\frac1{u_k}\le2$. En sommant de 0 à $n-1$ : $\frac1{u_n}\le1+2n$, d'où $u_n\ge\frac1{2n+1}$. Ainsi $\frac1{2n+1}\le u_n\le\frac1{n+1}$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 6: 'Partie B : la suite (uₙ)', 10: 'Partie C : vitesse de convergence' },
  ),
])
