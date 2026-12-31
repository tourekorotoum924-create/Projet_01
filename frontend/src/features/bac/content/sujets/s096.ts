import { L, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S096 = sujet(96, 'Bac blanc : cercles orthogonaux, fractions (2n + 3)/(5n + 7), matrice de permutation P telle que P³ = I et équation y′ − 2y = 2(x − 1)eˣ', 2, [
  partie('Exercice 1', 4, L`Dans un repère orthonormé d'origine $O$, on note $\mathcal C_1$ le cercle de centre $O$ et de rayon 2. On dit que deux cercles sécants sont orthogonaux si, en un point commun, leurs tangentes sont perpendiculaires.`, [
    q('1', 0.75, ['geo.5', 'geo.1'], L`Soient deux cercles sécants de centres $\Omega_1$, $\Omega_2$ et de rayons $r_1$, $r_2$, et $M$ un point commun. Démontrer qu'ils sont orthogonaux si et seulement si $\Omega_1\Omega_2^2=r_1^2+r_2^2$.`, {
      hints: [L`La tangente en $M$ à un cercle est perpendiculaire au rayon ; les tangentes sont perpendiculaires si et seulement si les rayons $[\Omega_1M]$ et $[\Omega_2M]$ le sont.`],
      solution: L`Les tangentes en $M$ sont perpendiculaires à $(\Omega_1M)$ et à $(\Omega_2M)$ : elles sont perpendiculaires entre elles si et seulement si $(\Omega_1M)\perp(\Omega_2M)$, c'est-à-dire, par le théorème de Pythagore et sa réciproque, $\Omega_1\Omega_2^2=\Omega_1M^2+\Omega_2M^2=r_1^2+r_2^2$.`,
    }),
    q('2', 0.5, ['geo.5'], L`Déterminer le rayon $r$ du cercle $\mathcal C_2$ de centre $\Omega(5\,;0)$ orthogonal à $\mathcal C_1$.`, {
      answer: nb('sqrt(21)'),
      hints: [L`Applique la question 1.`],
      solution: L`$25=4+r^2$ : $r=\sqrt{21}$ (et $|2-\sqrt{21}|<5<2+\sqrt{21}$, donc les cercles sont bien sécants).`,
    }),
    q('3', 0.75, ['geo.5'], L`Déterminer les points communs à $\mathcal C_1$ et $\mathcal C_2$ ; donner celui d'ordonnée positive.`, {
      answer: nbs(['$x$', '$y$'], ['4/5', '2*sqrt(21)/5']),
      hints: [L`Soustrais les équations $x^2+y^2=4$ et $(x-5)^2+y^2=21$.`],
      solution: L`On obtient $10x-25=-17$, soit $x=\frac45$, puis $y^2=4-\frac{16}{25}=\frac{84}{25}$ : $M\left(\frac45\,;\frac{2\sqrt{21}}5\right)$ et son symétrique par rapport à $(Ox)$.`,
    }),
    q('4', 0.75, ['geo.5', 'geo.1'], L`On admet que la tangente à $\mathcal C_1$ en $M(x_0\,;y_0)$ a pour équation $xx_0+yy_0=4$. Vérifier que la tangente à $\mathcal C_1$ en $M$ passe par $\Omega$. Interpréter.`, {
      hints: [L`Remplace $(x\,;y)$ par $(5\,;0)$.`],
      solution: L`$5\times\frac45+0=4$ : la tangente à $\mathcal C_1$ en $M$ passe par le centre de $\mathcal C_2$, c'est-à-dire qu'elle porte un rayon de $\mathcal C_2$, perpendiculaire à la tangente à $\mathcal C_2$ en $M$.`,
    }),
    q('5', 0.75, ['geo.5'], L`Plus généralement, démontrer que pour $a>2$, le cercle de centre $(a\,;0)$ orthogonal à $\mathcal C_1$ a pour équation $x^2+y^2-2ax+4=0$. Donner son rayon pour $a=\frac52$.`, {
      answer: nb('3/2'),
      hints: [L`Son rayon vérifie $\rho^2=a^2-4$.`],
      solution: L`$\rho^2=a^2-4$ ; $(x-a)^2+y^2=a^2-4\iff x^2+y^2-2ax+4=0$. Ils sont sécants car $(\rho-2)^2<a^2=\rho^2+4<(\rho+2)^2$. Pour $a=\frac52$ : $\rho=\sqrt{\frac{25}4-4}=\frac32$.`,
    }),
    q('6', 0.5, ['geo.5'], L`Déterminer le rayon du cercle de centre $(0\,;4)$ orthogonal à $\mathcal C_1$.`, {
      answer: nb('2*sqrt(3)'),
      hints: [L`Applique la question 1.`],
      solution: L`$\rho^2=4^2-2^2=12$ : $\rho=2\sqrt3$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Pour tout entier relatif $n$, on pose $a=2n+3$ et $b=5n+7$.`, [
    q('1', 0.75, ['arith.3', 'arith.2'], L`Calculer $5a-2b$. En déduire que $a$ et $b$ sont premiers entre eux, et que la fraction $\dfrac{2n+3}{5n+7}$ est irréductible.`, {
      answer: nb(1),
      hints: [L`Théorème de Bézout.`],
      solution: L`$5a-2b=10n+15-10n-14=1$ : par Bézout, $\operatorname{PGCD}(a,b)=1$, donc la fraction est irréductible.`,
    }),
    q('2', 0.75, ['arith.3', 'arith.1'], L`Déterminer les entiers relatifs $n$ tels que $2n+3$ divise $5n+7$.`, {
      answer: nbs(['$n_1$', '$n_2$'], [-2, -1], true),
      hints: [L`Un diviseur commun de $a$ et $b$ divise 1.`],
      solution: L`Si $a$ divise $b$, $a$ divise $5a-2b=1$, donc $a=\pm1$ : $n=-1$ ou $n=-2$. Réciproquement $1\mid2$ et $-1\mid-3$.`,
    }),
    q('3', 0.75, ['arith.4', 'arith.5'], L`Démontrer que $7$ divise le produit $ab$ si et seulement si $n\equiv0\ [7]$ ou $n\equiv2\ [7]$.`, {
      hints: [L`7 est premier : s'il divise un produit, il divise l'un des facteurs.`],
      solution: L`7 premier divise $ab$ si et seulement s'il divise $a$ ou $b$. $2n+3\equiv0\iff2n\equiv4\iff n\equiv2\ [7]$ (on multiplie par 4, inverse de 2 modulo 7). $5n+7\equiv0\iff5n\equiv0\iff n\equiv0\ [7]$ (7 est premier avec 5, Gauss).`,
    }),
    q('4', 0.75, ['arith.5', 'arith.1'], L`Combien d'entiers $n$ compris entre 0 et 100 vérifient cette condition ?`, {
      answer: nb(30),
      hints: [L`Compte séparément les $n=7k$ et les $n=7k+2$.`],
      solution: L`$n=7k$ avec $0\le k\le14$ : 15 valeurs ; $n=7k+2$ avec $0\le k\le14$ : 15 valeurs (jusqu'à 100). Total : 30.`,
    }),
  ]),

  partie('Exercice 3', 3, L`On considère les matrices $P=\begin{pmatrix}0&1&0\\0&0&1\\1&0&0\end{pmatrix}$ et $I=\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}$.`, [
    q('1', 0.5, ['alg.8'], L`Calculer $P^2$ et $P^3$. Que vaut $P^3$ ?`, {
      hints: [L`Le produit $PX$ fait « tourner » les coordonnées de $X$.`],
      solution: L`$P^2=\begin{pmatrix}0&0&1\\1&0&0\\0&1&0\end{pmatrix}$ et $P^3=I$.`,
    }),
    q('2', 0.5, ['alg.8', 'arith.5'], L`En déduire que $P$ est inversible et donner $P^{-1}$, puis calculer $P^{2\,026}$. Donner le coefficient de la première ligne et deuxième colonne de $P^{2\,026}$.`, {
      answer: nb(1),
      hints: [L`$P\times P^2=I$ ; $2\,026=3\times675+1$.`],
      solution: L`$P\times P^2=I$ : $P^{-1}=P^2$. $P^{2026}=\left(P^3\right)^{675}P=P$, de coefficient $(1,2)$ égal à 1.`,
    }),
    q('3', 0.75, ['alg.8'], L`Déterminer les matrices colonnes $X$ telles que $PX=X$, puis celles telles que $P^2X=X$.`, {
      hints: [L`$PX$ a pour coefficients $y$, $z$, $x$.`],
      solution: L`$PX=X\iff(y\,;z\,;x)=(x\,;y\,;z)\iff x=y=z$ : les $X=t\begin{pmatrix}1\\1\\1\end{pmatrix}$. Si $P^2X=X$, alors $X=P^3X=P(P^2X)=PX$ ; réciproquement, si $PX=X$, alors $P^2X=P(PX)=X$ : ce sont les mêmes matrices.`,
    }),
    q('4', 0.75, ['alg.8'], L`Soit $A=2I+P$. Démontrer que $A^3=9I+12P+6P^2$, puis que $A$ est inversible en vérifiant que $A\left(4I-2P+P^2\right)=9I$. Donner le coefficient de la première ligne et première colonne de $A^{-1}$.`, {
      answer: nb('4/9'),
      hints: [L`$I$ et $P$ commutent ; développe le produit avec $P^3=I$.`],
      solution: L`Binôme ($I$ et $P$ commutent) : $A^3=8I+12P+6P^2+P^3=9I+12P+6P^2$. Puis $(2I+P)(4I-2P+P^2)=8I+P^3=9I$, donc $A^{-1}=\frac19\left(4I-2P+P^2\right)$, de premier coefficient $\frac49$.`,
    }),
    q('5', 0.5, ['alg.8', 'alg.4'], L`On écrit $A^n=a_nI+b_nP+c_nP^2$. Démontrer que $a_{n+1}=2a_n+c_n$, $b_{n+1}=2b_n+a_n$, $c_{n+1}=2c_n+b_n$, puis calculer $A^4$ ; donner $b_4$.`, {
      answer: nb(33),
      hints: [L`$A^{n+1}=(2I+P)A^n$ et $P^3=I$ ; pars de $A^3$.`],
      solution: L`$(2I+P)(a_nI+b_nP+c_nP^2)=2a_nI+2b_nP+2c_nP^2+a_nP+b_nP^2+c_nI$, d'où les relations. Avec $(a_3,b_3,c_3)=(9,12,6)$ : $a_4=24$, $b_4=33$, $c_4=24$ (et $24+33+24=81=3^4$).`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère l'équation différentielle $(E)$ : $y'-2y=2(x-1)e^x$, où $y$ est une fonction dérivable sur $\mathbb R$.`,
    [
      q('A.1', 0.75, ['ana.5'], L`Déterminer les réels $a$ et $b$ tels que $p(x)=(ax+b)e^x$ soit solution de $(E)$.`, {
        answer: nbs(['$a=$', '$b=$'], [-2, 0]),
        hints: [L`$p'(x)=(ax+a+b)e^x$ ; identifie les coefficients.`],
        solution: L`$p'-2p=(-ax+a-b)e^x=(2x-2)e^x$ : $a=-2$ et $a-b=-2$, d'où $b=0$ : $p(x)=-2xe^x$.`,
      }),
      q('A.2', 0.75, ['ana.5'], L`Résoudre $(E)$, puis déterminer la solution $f$ telle que $f(0)=1$.`, {
        answer: expr('e^(2*x)-2*x*e^x', { label: '$f(x)=$' }),
        hints: [L`$y$ est solution si et seulement si $y-p$ est solution de $y'-2y=0$.`],
        solution: L`$y=Ce^{2x}-2xe^x$, $C\in\mathbb R$. $f(0)=C=1$ : $f(x)=e^{2x}-2xe^x$.`,
      }),
      q('B.1', 0.75, ['ana.1', 'ana.3'], L`Déterminer les limites de $f$ en $-\infty$ et en $+\infty$. Interpréter.`, {
        hints: [L`En $+\infty$, écris $f(x)=e^{2x}\left(1-2xe^{-x}\right)$.`],
        solution: L`En $-\infty$ : $e^{2x}\to0$ et $xe^x\to0$ : $f\to0$, asymptote $y=0$. En $+\infty$ : $xe^{-x}\to0$, donc $f\to+\infty$.`,
      }),
      q('B.2', 0.75, ['ana.6', 'ana.3'], L`Démontrer que $e^x>2x$ pour tout réel $x$, et en déduire que $f(x)>0$ sur $\mathbb R$.`, {
        hints: [L`Étudie $x\mapsto e^x-2x$ : minimum en $\ln2$.`],
        solution: L`$k(x)=e^x-2x$ a pour dérivée $e^x-2$ : minimum $k(\ln2)=2-2\ln2>0$. Donc $f(x)=e^x\left(e^x-2x\right)>0$.`,
      }),
      q('B.3', 0.75, ['ana.2', 'ana.6'], L`Démontrer que $f'(x)=2e^x\left(e^x-1-x\right)$, puis étudier le sens de variation de $f$.`, {
        hints: [L`Utilise l'inégalité $e^x\ge1+x$, avec égalité seulement en 0 (à justifier).`],
        solution: L`$f'(x)=2e^{2x}-2e^x-2xe^x=2e^x(e^x-1-x)$. $\varphi(x)=e^x-1-x$ a pour minimum $\varphi(0)=0$ : $f'\ge0$, nulle seulement en 0. $f$ est strictement croissante sur $\mathbb R$, avec une tangente horizontale en $(0\,;1)$.`,
      }),
      q('B.4', 0.75, ['ana.6'], L`Démontrer que $f''(x)=2e^x\left(2e^x-2-x\right)$. Démontrer que $g(x)=2e^x-2-x$ s'annule en 0 et en un unique autre réel $\gamma<0$ ; donner $\gamma$ arrondi à $10^{-2}$. Conclure sur les points d'inflexion de la courbe $\mathcal C$ de $f$.`, {
        answer: nb('-1.59'),
        hints: [L`$g'(x)=2e^x-1$ s'annule en $-\ln2$ ; calcule $g(-\ln2)$.`],
        solution: L`$f''(x)=4e^{2x}-4e^x-2xe^x$. $g$ décroît sur $]-\infty\,;-\ln2]$ de $+\infty$ à $\ln2-1<0$, puis croît : une racine $\gamma<-\ln2$ et la racine 0. $g(-1{,}595)>0>g(-1{,}59)$ : $\gamma\approx-1{,}59$. $f''$ change de signe en $\gamma$ et en 0 : deux points d'inflexion, dont $(0\,;1)$ à tangente horizontale.`,
      }),
      q('B.5', 0.5, ['ana.6'], L`Tracer $\mathcal C$ et son asymptote.`, {
        solution: L`$\mathcal C$ sort de l'asymptote $y=0$ par-dessus, s'infléchit vers $x\approx-1{,}59$, traverse sa tangente horizontale en $(0\,;1)$, puis monte très vite ($f(1)=e^2-2e\approx1{,}95$).`,
      }),
      q('B.6', 0.75, ['ana.1'], L`Démontrer que l'équation $f(x)=2$ admet une unique solution, et en donner une valeur arrondie à $10^{-2}$.`, {
        answer: nb('1.01'),
        hints: [L`$f$ est une bijection de $\mathbb R$ sur $]0\,;+\infty[$ ; procède par balayage à partir de $f(1)$.`],
        solution: L`$f$ continue, strictement croissante de 0 à $+\infty$ : une unique solution. $f(1{,}01)<2<f(1{,}015)$ : environ $1{,}01$.`,
      }),
      q('C.1', 0.75, ['ana.4'], L`Pour $\lambda<0$, calculer $\mathcal A(\lambda)=\displaystyle\int_\lambda^0f(x)\,dx$ (on pourra intégrer $xe^x$ par parties), puis donner la valeur exacte de $\mathcal A(-1)$.`, {
        answer: nbs(['$\\mathcal A(-1)=$'], ['5/2-e^(-2)/2-4/e']),
        hints: [L`Une primitive de $xe^x$ est $(x-1)e^x$.`],
        solution: L`$\int_\lambda^0e^{2x}dx=\frac12-\frac{e^{2\lambda}}2$ et $\int_\lambda^0-2xe^xdx=-2\left[(x-1)e^x\right]_\lambda^0=2+2(\lambda-1)e^\lambda$. Donc $\mathcal A(\lambda)=\frac52-\frac{e^{2\lambda}}2+2(\lambda-1)e^\lambda$, et $\mathcal A(-1)=\frac52-\frac{e^{-2}}2-\frac4e\approx0{,}96$.`,
      }),
      q('C.2', 0.5, ['ana.1', 'ana.4'], L`Déterminer la limite de $\mathcal A(\lambda)$ quand $\lambda\to-\infty$ et interpréter.`, {
        answer: nb('5/2'),
        hints: [L`$\lambda e^\lambda\to0$ en $-\infty$.`],
        solution: L`$e^{2\lambda}\to0$, $(\lambda-1)e^\lambda\to0$ : la limite vaut $\frac52$. L'aire du domaine illimité entre $\mathcal C$, l'asymptote et l'axe $(Oy)$ est finie, égale à $\frac52$ u.a.`,
      }),
      q('C.3', 0.5, ['ana.4'], L`Calculer $\displaystyle\int_0^1f(x)\,dx$.`, {
        answer: nb('(e^2-5)/2'),
        hints: [L`Même méthode qu'en C.1, entre 0 et 1.`],
        solution: L`$\left[\frac{e^{2x}}2-2(x-1)e^x\right]_0^1=\frac{e^2}2-\left(\frac12+2\right)=\frac{e^2-5}2\approx1{,}19$.`,
      }),
      q('C.4', 0.75, ['ana.2', 'ana.1'], L`Justifier que $f$ admet une bijection réciproque $f^{-1}$ définie sur $]0\,;+\infty[$. La fonction $f^{-1}$ est-elle dérivable en 1 ? Interpréter graphiquement.`, {
        hints: [L`$f(0)=1$ et $f'(0)=0$.`],
        solution: L`$f$ est continue et strictement croissante de $\mathbb R$ sur $]0\,;+\infty[$. Comme $f'(0)=0$, $f^{-1}$ n'est pas dérivable en $f(0)=1$ : la courbe de $f^{-1}$ (symétrique de $\mathcal C$ par rapport à $y=x$) a une tangente verticale au point $(1\,;0)$.`,
      }),
      q('C.5', 1, ['ana.4', 'ana.6'], L`En utilisant la symétrie par rapport à la droite $y=x$, démontrer que $\displaystyle\int_1^{e^2-2e}f^{-1}(x)\,dx=(e^2-2e)-\int_0^1f(x)\,dx$, et en déduire sa valeur exacte.`, {
        answer: nb('(e^2-4*e+5)/2'),
        hints: [L`Dans le rectangle $[0\,;1]\times[0\,;f(1)]$, considère le domaine situé au-dessus de $\mathcal C$ et son symétrique par rapport à $y=x$.`],
        solution: L`Pour $x\in[0\,;1]$, $1\le f(x)\le f(1)$. Le rectangle $[0\,;1]\times[0\,;f(1)]$, d'aire $f(1)$, est formé du domaine sous $\mathcal C$, d'aire $\int_0^1f(x)\,dx$, et du domaine $\mathcal D$ compris entre $\mathcal C$, l'axe $(Oy)$ et la droite $y=f(1)$. Le symétrique de $\mathcal D$ par rapport à $y=x$ est le domaine $\{1\le x\le f(1),\ 0\le y\le f^{-1}(x)\}$, d'aire $\int_1^{f(1)}f^{-1}(x)\,dx$ car $f^{-1}\ge0$ sur $[1\,;f(1)]$ ; la symétrie conserve les aires. D'où l'égalité, et la valeur $e^2-2e-\frac{e^2-5}2=\frac{e^2-4e+5}2\approx0{,}76$.`,
      }),
      q('C.6', 0.75, ['ana.4'], L`À l'aide d'intégrations par parties, calculer $\displaystyle\int_0^1x\,f(x)\,dx$ (valeur exacte, puis arrondi à $10^{-2}$).`, {
        answer: nb('e^2/4-2*e+17/4'),
        hints: [L`Traite séparément $\int_0^1xe^{2x}dx$ (une IPP) et $\int_0^12x^2e^xdx$ (deux IPP).`],
        solution: L`$\int_0^1xe^{2x}dx=\left[\left(\frac x2-\frac14\right)e^{2x}\right]_0^1=\frac{e^2}4+\frac14$. $\int_0^12x^2e^xdx=2\left[\left(x^2-2x+2\right)e^x\right]_0^1=2(e-2)$. Total : $\frac{e^2}4+\frac14-2e+4=\frac{e^2}4-2e+\frac{17}4\approx0{,}66$.`,
      }),
    ],
    { 0: 'Partie A : équation différentielle', 2: 'Partie B : étude de f', 8: 'Partie C : aires et réciproque' },
  ),
])
