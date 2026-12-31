import { L, choix, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S045 = sujet(45, 'Bac blanc : suite uₙ₊₂ = uₙ₊₁ + 2uₙ par les matrices, hyperbole équilatère, carrés modulo 8 et fonction ln(1 + x)/x', 2, [
  partie('Exercice 1', 4, L`On considère la suite $(u_n)$ définie par $u_0=0$, $u_1=1$ et, pour tout $n$, $u_{n+2}=u_{n+1}+2u_n$. On pose $X_n=\begin{pmatrix}u_{n+1}\\u_n\end{pmatrix}$.`, [
    q('1', 0.25, ['alg.4'], L`Calculer $u_2$, $u_3$, $u_4$, $u_5$. Donner $u_5$.`, {
      answer: nb(11),
      hints: [L`$u_2=u_1+2u_0$.`],
      solution: L`$u_2=1$, $u_3=3$, $u_4=5$, $u_5=11$.`,
    }),
    q('2', 0.5, ['alg.5', 'alg.4'], L`Déterminer la matrice $M$ telle que $X_{n+1}=MX_n$, et justifier que $X_n=M^nX_0$.`, {
      solution: L`$X_{n+1}=\begin{pmatrix}u_{n+2}\\u_{n+1}\end{pmatrix}=\begin{pmatrix}u_{n+1}+2u_n\\u_{n+1}\end{pmatrix}=\begin{pmatrix}1&2\\1&0\end{pmatrix}X_n$. Par récurrence immédiate, $X_n=M^nX_0$.`,
    }),
    q('3', 1, ['alg.5'], L`On pose $P=\begin{pmatrix}2&-1\\1&1\end{pmatrix}$ et $D=\begin{pmatrix}2&0\\0&-1\end{pmatrix}$. Vérifier que $MP=PD$, puis que $M=PDP^{-1}$ et $M^n=PD^nP^{-1}$.`, {
      solution: L`$MP=\begin{pmatrix}4&1\\2&-1\end{pmatrix}=PD$. $\det P=3\ne0$, donc $M=PDP^{-1}$ ; par récurrence, $M^{n+1}=PD^nP^{-1}PDP^{-1}=PD^{n+1}P^{-1}$.`,
    }),
    q('4', 1, ['alg.5', 'alg.4'], L`En déduire $u_n$ en fonction de $n$, puis calculer $u_{10}$.`, {
      answer: nb(341),
      hints: [L`$P^{-1}=\frac13\begin{pmatrix}1&1\\-1&2\end{pmatrix}$ et $X_0=\begin{pmatrix}1\\0\end{pmatrix}$.`],
      solution: L`$P^{-1}X_0=\frac13\begin{pmatrix}1\\-1\end{pmatrix}$, $D^nP^{-1}X_0=\frac13\begin{pmatrix}2^n\\-(-1)^n\end{pmatrix}$, puis $X_n=\frac13\begin{pmatrix}2^{n+1}+(-1)^n\\2^n-(-1)^n\end{pmatrix}$ : $u_n=\dfrac{2^n-(-1)^n}3$, et $u_{10}=\frac{1\,024-1}3=341$.`,
    }),
    q('5', 0.5, ['arith.1', 'alg.4'], L`Démontrer par récurrence que, pour tout $n\ge1$, $u_n$ est un entier impair.`, {
      solution: L`$u_1=1$ et $u_2=1$ sont impairs. Si $u_n$ et $u_{n+1}$ sont impairs, $u_{n+2}=u_{n+1}+2u_n$ est impair (impair + pair). On en déduit aussi que $2^n-(-1)^n$ est un multiple impair de 3.`,
    }),
    q('6', 0.75, ['arith.2', 'arith.3', 'alg.4'], L`D'après la question 5, $u_n$ est impair pour $n\ge1$. Démontrer que $\operatorname{PGCD}(u_{n+1},u_{n+2})=\operatorname{PGCD}(u_n,u_{n+1})$. En déduire que deux termes consécutifs sont premiers entre eux.`, {
      hints: [L`Un diviseur commun de $u_{n+1}$ et $u_{n+2}$ divise $2u_n$.`],
      solution: L`Un diviseur commun $d$ de $u_{n+1}$ et $u_{n+2}$ divise $2u_n$ ; $d$ est impair, donc premier avec 2, et divise $u_n$ (Gauss). Réciproquement un diviseur commun de $u_n$ et $u_{n+1}$ divise $u_{n+2}$. Les PGCD sont égaux, donc tous égaux à $\operatorname{PGCD}(u_0,u_1)=1$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Dans un repère orthonormé, on considère l'hyperbole $\mathcal H$ d'équation $x^2-y^2=4$.`, [
    q('1', 0.5, ['geo.6'], L`Préciser $a$, $b$, l'abscisse positive $c$ des foyers et l'excentricité $e$. Donner $c$ et $e$.`, {
      answer: nbs(['$c=$', '$e=$'], ['2sqrt(2)', 'sqrt(2)']),
      hints: [L`$\frac{x^2}4-\frac{y^2}4=1$ et $c^2=a^2+b^2$.`],
      solution: L`$a=b=2$, $c=\sqrt8=2\sqrt2$, $e=\frac ca=\sqrt2$.`,
    }),
    q('2', 0.5, ['geo.6'], L`Démontrer que les asymptotes de $\mathcal H$ sont perpendiculaires (hyperbole équilatère).`, {
      solution: L`Asymptotes $y=x$ et $y=-x$ : le produit des coefficients directeurs vaut $-1$.`,
    }),
    q('3', 0.75, ['geo.6', 'ana.2'], L`Vérifier que $M_0\left(3\,;\sqrt5\right)\in\mathcal H$ et déterminer la tangente à $\mathcal H$ en $M_0$. Donner $y=\ldots$`, {
      answer: expr('(3x-4)/sqrt(5)', { label: '$y=$' }),
      hints: [L`Près de $M_0$, $y=\sqrt{x^2-4}$.`],
      solution: L`$9-5=4$. $y'=\frac x{\sqrt{x^2-4}}$ vaut $\frac3{\sqrt5}$ en 3 : $y=\frac3{\sqrt5}(x-3)+\sqrt5=\frac{3x-4}{\sqrt5}$.`,
    }),
    q('4', 0.75, ['geo.6'], L`On admet que la tangente en un point $M_0(x_0\,;y_0)$ de $\mathcal H$ a pour équation $x_0x-y_0y=4$. Démontrer qu'elle coupe les asymptotes en deux points $P$ et $Q$ dont $M_0$ est le milieu.`, {
      solution: L`Avec $y=x$ : $x=\frac4{x_0-y_0}$ ; avec $y=-x$ : $x=\frac4{x_0+y_0}$. Le milieu a pour abscisse $\frac12\left(\frac4{x_0-y_0}+\frac4{x_0+y_0}\right)=\frac{4x_0}{x_0^2-y_0^2}=x_0$ et pour ordonnée $\frac12\left(\frac4{x_0-y_0}-\frac4{x_0+y_0}\right)=\frac{4y_0}4=y_0$.`,
    }),
    q('5', 0.5, ['geo.6', 'arith.1'], L`Déterminer les points de $\mathcal H$ dont les deux coordonnées sont entières.`, {
      answer: nb(2),
      hints: [L`$(x-y)(x+y)=4$, et $x-y$, $x+y$ ont la même parité.`],
      solution: L`$x-y$ et $x+y$ sont de même parité et de produit 4 : tous deux égaux à 2 ou à $-2$. D'où $(2\,;0)$ et $(-2\,;0)$ : deux points.`,
    }),
  ]),

  partie('Exercice 3', 3, L`On étudie les entiers qui sont somme de deux ou de trois carrés d'entiers.`, [
    q('1', 0.75, ['arith.5'], L`Démontrer que le carré d'un entier est congru à 0, 1 ou 4 modulo 8.`, {
      solution: L`Les carrés de $0,1,\dots,7$ sont congrus à $0,1,4,1,0,1,4,1$ modulo 8.`,
    }),
    q('2', 0.75, ['arith.5'], L`En déduire qu'un entier congru à 7 modulo 8 n'est pas somme de trois carrés.`, {
      solution: L`Une somme de trois éléments de $\{0,1,4\}$ prend les valeurs $0,1,2,3,4,5,6$ modulo 8 (par exemple $4+4+4=12\equiv4$) mais jamais 7.`,
    }),
    q('3', 0.25, ['arith.5'], L`Calculer le reste de 2 023 modulo 8. Est-il somme de trois carrés ?`, {
      answer: nb(7),
      hints: [L`$2\,023=8\times252+7$.`],
      solution: L`$2\,023\equiv7\ [8]$ : il n'est pas somme de trois carrés.`,
    }),
    q('4', 0.75, ['arith.5'], L`Démontrer qu'un entier congru à 3 modulo 4 n'est pas somme de deux carrés. Le nombre 2 027 l'est-il ?`, {
      solution: L`Un carré est congru à 0 ou 1 modulo 4, donc une somme de deux carrés est congrue à 0, 1 ou 2. Or $2\,027\equiv3\ [4]$ : ce n'est pas une somme de deux carrés.`,
    }),
    q('5', 0.5, ['arith.5'], L`Démontrer qu'un carré est congru à 0 ou 1 modulo 3. En déduire que si 3 divise $a^2+b^2$, alors 3 divise $a$ et $b$.`, {
      solution: L`$a\equiv0,1,2$ donne $a^2\equiv0,1,1\ [3]$. Si $a^2+b^2\equiv0$, les seules possibilités sont $0+0$ : $a^2\equiv b^2\equiv0$, donc $a\equiv b\equiv0\ [3]$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $]0\,;+\infty[$ par $f(x)=\dfrac{\ln(1+x)}{x}$, et $\mathcal C$ sa courbe.`,
    [
      q('A.1', 0.5, ['ana.1', 'ana.2'], L`En reconnaissant un taux d'accroissement, déterminer la limite de $f$ en 0.`, {
        answer: nb(1),
        hints: [L`$\frac{\ln(1+x)-\ln1}{x-0}$ tend vers la dérivée de $\ln(1+x)$ en 0.`],
        solution: L`$f(x)=\frac{\ln(1+x)-\ln(1+0)}{x-0}\to\frac1{1+0}=1$. On prolonge $f$ par $f(0)=1$.`,
      }),
      q('A.2', 0.5, ['ana.1', 'ana.3'], L`Déterminer la limite de $f$ en $+\infty$.`, {
        answer: nb(0),
        hints: [L`$f(x)=\frac{\ln(1+x)}{1+x}\times\frac{1+x}x$.`],
        solution: L`$\frac{\ln(1+x)}{1+x}\to0$ (croissances comparées) et $\frac{1+x}x\to1$ : $\lim f=0$.`,
      }),
      q('A.3', 1, ['ana.6', 'ana.3'], L`On pose $g(x)=\dfrac x{1+x}-\ln(1+x)$ pour $x\ge0$. Étudier les variations de $g$ et en déduire son signe.`, {
        solution: L`$g'(x)=\frac1{(1+x)^2}-\frac1{1+x}=\frac{-x}{(1+x)^2}\le0$ : $g$ décroît et $g(0)=0$, donc $g(x)<0$ pour $x>0$.`,
      }),
      q('A.4', 0.75, ['ana.2', 'ana.6'], L`Démontrer que $f'(x)=\dfrac{g(x)}{x^2}$ et en déduire le sens de variation de $f$.`, {
        solution: L`$f'(x)=\dfrac{\frac x{1+x}-\ln(1+x)}{x^2}=\dfrac{g(x)}{x^2}<0$ : $f$ est strictement décroissante sur $]0\,;+\infty[$.`,
      }),
      q('A.5', 0.5, ['ana.6'], L`Tracer $\mathcal C$.`, {
        solution: L`Courbe décroissante, partant du point $(0\,;1)$ (point de la courbe de $f$ prolongée), asymptote $y=0$ en $+\infty$ ; par exemple $f(1)=\ln2\approx0{,}69$, $f(e-1)=\frac1{e-1}\approx0{,}58$.`,
      }),
      q('B.1', 1, ['ana.3', 'ana.6'], L`Démontrer que, pour tout $x>0$, $\dfrac x{1+x}\le\ln(1+x)\le x$, et en déduire $\dfrac1{1+x}\le f(x)\le1$.`, {
        solution: L`La première inégalité est $g(x)\le0$ (A.3). Pour la seconde, $h(x)=x-\ln(1+x)$ a pour dérivée $\frac x{1+x}\ge0$ et $h(0)=0$. On divise par $x>0$.`,
      }),
      q('B.2', 0.75, ['ana.1', 'ana.6'], L`Démontrer que l'équation $f(x)=\frac12$ a une unique solution $\beta$, et encadrer $\beta$ entre deux décimaux consécutifs d'ordre 1.`, {
        answer: choix([L`$2{,}5<\beta<2{,}6$`, L`$2{,}4<\beta<2{,}5$`, L`$2{,}6<\beta<2{,}7$`], 0),
        hints: [L`$f$ est une bijection de $]0\,;+\infty[$ sur $]0\,;1[$ ; calcule $f(2{,}5)$ et $f(2{,}6)$.`],
        solution: L`$f$ est continue, strictement décroissante, de limites 1 et 0 : bijection sur $]0\,;1[$, qui contient $\frac12$. $f(2{,}5)\approx0{,}501>0{,}5$ et $f(2{,}6)\approx0{,}493<0{,}5$.`,
      }),
      q('B.3', 0.75, ['ana.4', 'ana.3'], L`À l'aide de B.1, encadrer $\displaystyle\int_0^1f(x)\,dx$ par deux nombres simples (on admet que cette intégrale existe, $f$ étant prolongée en 0).`, {
        answer: choix([L`$\ln2\le I\le1$`, L`$0\le I\le\ln2$`, L`$1\le I\le2$`], 0),
        hints: [L`Intègre $\frac1{1+x}\le f(x)\le1$ sur $[0\,;1]$.`],
        solution: L`$\displaystyle\int_0^1\frac{dx}{1+x}=\ln2\le\int_0^1f\le1$.`,
      }),
      q('B.4', 1, ['ana.6', 'ana.4'], L`En étudiant $k(x)=\ln(1+x)-x+\dfrac{x^2}2$, démontrer que $\ln(1+x)\ge x-\dfrac{x^2}2$ pour $x\ge0$. En déduire que $f(x)\ge1-\dfrac x2$, puis un minorant de $\displaystyle\int_0^1f(x)\,dx$ meilleur que celui de B.3.`, {
        answer: nb('0.75'),
        hints: [L`$k'(x)=\dfrac{x^2}{1+x}$.`],
        solution: L`$k'(x)=\frac1{1+x}-1+x=\frac{x^2}{1+x}\ge0$ et $k(0)=0$. On divise par $x>0$ : $f(x)\ge1-\frac x2$, puis $\int_0^1f\ge\left[x-\frac{x^2}4\right]_0^1=\frac34$ (contre $\ln2\approx0{,}69$).`,
      }),
      q('C.1', 1, ['ana.1', 'ana.6'], L`Soit $m\in\,]0\,;1[$. Démontrer que l'équation $\ln(1+x)=mx$ admet une unique solution $x_m>0$.`, {
        solution: L`Pour $x>0$, $\ln(1+x)=mx\iff f(x)=m$, et $f$ est une bijection de $]0\,;+\infty[$ sur $]0\,;1[$ : une unique solution.`,
      }),
      q('C.2', 0.5, ['ana.6', 'ana.1'], L`Comment varie $x_m$ quand $m$ augmente ? Justifier.`, {
        answer: choix(['il diminue', 'il augmente', 'il reste constant'], 0),
        hints: [L`$x_m=f^{-1}(m)$ et $f$ est décroissante.`],
        solution: L`$x_m=f^{-1}(m)$ et la réciproque d'une fonction strictement décroissante est strictement décroissante : $x_m$ diminue quand $m$ augmente.`,
      }),
      q('C.3', 1, ['ana.6'], L`À l'aide de B.1, démontrer que $x_m\ge\dfrac1m-1$. Que vaut la limite de $x_m$ quand $m\to0$ ?`, {
        answer: choix([L`$+\infty$`, '0', '1'], 0),
        hints: [L`$m=f(x_m)\ge\frac1{1+x_m}$.`],
        solution: L`$m\ge\frac1{1+x_m}$ donne $1+x_m\ge\frac1m$. Quand $m\to0$, $\frac1m-1\to+\infty$, donc $x_m\to+\infty$.`,
      }),
      q('C.4', 0.75, ['ana.4', 'ana.3'], L`À l'aide d'une intégration par parties, calculer $\displaystyle\int_0^1\ln(1+x)\,dx$.`, {
        answer: nb('2ln(2)-1'),
        hints: [L`Pose $u=\ln(1+x)$, $v'=1$ et choisis $v=1+x$.`],
        solution: L`$\left[(1+x)\ln(1+x)\right]_0^1-\displaystyle\int_0^1dx=2\ln2-1\approx0{,}386$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 5: 'Partie B : encadrements', 9: 'Partie C : l’équation ln(1 + x) = mx' },
  ),
])
