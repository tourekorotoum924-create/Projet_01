import { L, choix, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S021 = sujet(21, 'Bac blanc : équation 13x − 8y = 1, sphère et plan, densité linéaire et logarithme de 1 + e⁻ˣ', 2, [
  partie('Exercice 1', 4, L`On considère l'équation $(E)$ : $13x-8y=1$, où $x$ et $y$ sont des entiers relatifs.`, [
    q('1', 0.75, ['arith.6', 'arith.3'], L`Justifier que $(E)$ admet des solutions, puis vérifier que $(5\,;8)$ en est une : calculer $13\times5-8\times8$.`, {
      answer: nb(1),
      hints: [L`13 et 8 sont premiers entre eux : pense au théorème de Bézout.`],
      solution: L`$\operatorname{PGCD}(13,8)=1$ : d'après Bézout, $(E)$ a des solutions. $65-64=1$ : $(5\,;8)$ en est une.`,
    }),
    q('2', 1.25, ['arith.6', 'arith.3'], L`Résoudre $(E)$. On écrira $x=5+8k$, $k\in\mathbb Z$ : exprimer $y$ en fonction de $k$.`, {
      answer: expr('8+13k', { variable: 'k', domain: [-5, 5], label: '$y=$' }),
      hints: [L`Par différence avec la solution particulière : $13(x-5)=8(y-8)$.`, L`Applique le théorème de Gauss.`],
      solution: L`$13(x-5)=8(y-8)$ ; 8 divise $13(x-5)$ et $\operatorname{PGCD}(8,13)=1$, donc 8 divise $x-5$ : $x=5+8k$. Alors $104k=8(y-8)$, $y=8+13k$. Réciproquement, ces couples conviennent.`,
    }),
    q('3', 1, ['arith.6'], L`Déterminer la solution de $13x-8y=7$ telle que $x$ soit le plus petit entier naturel possible.`, {
      answer: nbs(['$x=$', '$y=$'], [3, 4]),
      hints: [L`$(35\,;56)=7\times(5\,;8)$ est une solution particulière ; les solutions sont $x=35+8k$.`],
      solution: L`Les solutions sont $(35+8k\,;56+13k)$. Le plus petit $x\ge0$ s'obtient pour $k=-4$ : $(3\,;4)$. Vérification : $39-32=7$.`,
    }),
    q('4', 1, ['arith.6', 'arith.5'], L`Namaké cherche un entier $N$ compris entre 100 et 200, multiple de 13, dont le reste dans la division par 8 vaut 1. Déterminer $N$.`, {
      answer: nb(169),
      hints: [L`Écris $N=13x=8y+1$ : le couple $(x,y)$ est solution de $(E)$.`],
      solution: L`$N=13x$ avec $x=5+8k$, soit $N=65+104k$. Entre 100 et 200 : $k=1$, $N=169$ ($169=13\times13=8\times21+1$).`,
    }),
  ]),

  partie('Exercice 2', 3, L`L'espace est muni d'un repère orthonormé. On considère les points $A(1\,;0\,;2)$, $B(3\,;2\,;0)$, $C(-1\,;4\,;2)$ et le plan $\mathcal P$ d'équation $x+y+z=0$.`, [
    q('1', 0.75, ['geo.4', 'geo.3'], L`Déterminer les coordonnées du barycentre $G$ de $(A,1)$, $(B,2)$, $(C,1)$.`, {
      answer: nbs(['$x_G=$', '$y_G=$', '$z_G=$'], ['1.5', 2, 1]),
      hints: [L`$x_G=\dfrac{x_A+2x_B+x_C}{4}$, de même pour $y$ et $z$.`],
      solution: L`$G\left(\frac{1+6-1}4\,;\frac{0+4+4}4\,;\frac{2+0+2}4\right)=(1{,}5\,;2\,;1)$.`,
    }),
    q('2', 1, ['geo.4', 'geo.3'], L`Déterminer l'ensemble $\mathcal S$ des points $M$ tels que $\left\|\overrightarrow{MA}+2\overrightarrow{MB}+\overrightarrow{MC}\right\|=8$. Donner son rayon.`, {
      answer: nb(2),
      hints: [L`$\overrightarrow{MA}+2\overrightarrow{MB}+\overrightarrow{MC}=4\overrightarrow{MG}$.`],
      solution: L`Par la relation de Chasles, $\overrightarrow{MA}+2\overrightarrow{MB}+\overrightarrow{MC}=4\overrightarrow{MG}+\left(\overrightarrow{GA}+2\overrightarrow{GB}+\overrightarrow{GC}\right)=4\overrightarrow{MG}$ (définition de $G$). Donc $4MG=8\iff MG=2$ : $\mathcal S$ est la sphère de centre $G$ et de rayon 2.`,
    }),
    q('3', 0.75, ['geo.3'], L`Calculer la distance de $G$ au plan $\mathcal P$.`, {
      answer: nb('3sqrt(3)/2'),
      hints: [L`$d=\dfrac{|x_G+y_G+z_G|}{\sqrt3}$.`],
      solution: L`$d=\dfrac{4{,}5}{\sqrt3}=\dfrac{3\sqrt3}2\approx2{,}60$.`,
    }),
    q('4', 0.5, ['geo.3'], L`En déduire la position relative de $\mathcal S$ et $\mathcal P$.`, {
      answer: choix(['ils sont disjoints', 'ils sont tangents', 'leur intersection est un cercle'], 0),
      hints: [L`Compare la distance du centre au plan avec le rayon.`],
      solution: L`$d\approx2{,}60>2$ : la sphère et le plan n'ont aucun point commun.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Le temps d'attente $X$ (en heures) de Fanta à un guichet est une variable aléatoire de densité $f(t)=kt$ sur $[0\,;2]$ (et nulle ailleurs), où $k$ est un réel strictement positif.`, [
    q('1', 0.5, ['alg.9', 'ana.4'], L`Déterminer $k$.`, {
      answer: nb('1/2'),
      hints: [L`L'intégrale d'une densité sur son intervalle vaut 1.`],
      solution: L`$\displaystyle\int_0^2kt\,dt=2k=1$, donc $k=\frac12$.`,
    }),
    q('2', 0.5, ['alg.9'], L`Calculer la probabilité d'attendre moins d'une heure.`, {
      answer: nb('1/4'),
      hints: [L`$P(X\le1)=\displaystyle\int_0^1\frac t2\,dt$.`],
      solution: L`$P(X\le1)=\left[\frac{t^2}4\right]_0^1=\frac14$.`,
    }),
    q('3', 0.75, ['alg.9', 'ana.4'], L`Calculer le temps d'attente moyen $E(X)$.`, {
      answer: nb('4/3'),
      hints: [L`$E(X)=\displaystyle\int_0^2t\,f(t)\,dt$.`],
      solution: L`$E(X)=\displaystyle\int_0^2\frac{t^2}2\,dt=\left[\frac{t^3}6\right]_0^2=\frac43$ h, soit 1 h 20 min.`,
    }),
    q('4', 0.75, ['alg.9'], L`Déterminer le réel $m$ tel que $P(X\le m)=\frac12$.`, {
      answer: nb('sqrt(2)'),
      hints: [L`$P(X\le m)=\frac{m^2}4$.`],
      solution: L`$\frac{m^2}4=\frac12\iff m^2=2$, et $m\in[0\,;2]$ : $m=\sqrt2\approx1{,}41$ h.`,
    }),
    q('5', 0.5, ['alg.9', 'ana.4'], L`Calculer la variance $V(X)$.`, {
      answer: nb('2/9'),
      hints: [L`$V(X)=E(X^2)-E(X)^2$ avec $E(X^2)=\displaystyle\int_0^2t^2f(t)\,dt$.`],
      solution: L`$E(X^2)=\displaystyle\int_0^2\frac{t^3}2\,dt=\left[\frac{t^4}8\right]_0^2=2$, donc $V(X)=2-\frac{16}9=\frac29$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $\mathbb R$ par $f(x)=\ln\left(1+e^{-x}\right)$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.25, ['ana.1', 'ana.3'], L`Déterminer la limite de $f$ en $+\infty$.`, {
        answer: nb(0),
        hints: [L`$e^{-x}\to0$ et $\ln1=0$.`],
        solution: L`$1+e^{-x}\to1$, donc $\lim_{+\infty}f=0$ : l'axe des abscisses est asymptote en $+\infty$.`,
      }),
      q('A.2', 0.25, ['ana.3', 'ana.1'], L`Montrer que $f(x)=-x+\ln(1+e^x)$ et en déduire la limite de $f$ en $-\infty$.`, {
        answer: choix([L`$+\infty$`, '0', L`$-\infty$`], 0),
        hints: [L`$1+e^{-x}=e^{-x}(e^x+1)$.`],
        solution: L`$f(x)=\ln\left(e^{-x}(1+e^x)\right)=-x+\ln(1+e^x)$. En $-\infty$, $-x\to+\infty$ et $\ln(1+e^x)\to0$ : $\lim_{-\infty}f=+\infty$.`,
      }),
      q('A.3', 0.75, ['ana.6', 'ana.1'], L`Montrer que la droite $\Delta$ d'équation $y=-x$ est asymptote à $\mathcal C$ en $-\infty$ et préciser leur position relative.`, {
        answer: choix([L`$\mathcal C$ est au-dessus de $\Delta$`, L`$\mathcal C$ est au-dessous de $\Delta$`, L`$\mathcal C$ coupe $\Delta$ en $x=0$`], 0),
        hints: [L`$f(x)-(-x)=\ln(1+e^x)$.`],
        solution: L`$f(x)+x=\ln(1+e^x)\to0$ en $-\infty$ : $\Delta$ est asymptote. Et $1+e^x>1$, donc $\ln(1+e^x)>0$ : $\mathcal C$ est au-dessus de $\Delta$.`,
      }),
      q('A.4', 0.75, ['ana.2', 'ana.3'], L`Calculer $f'(x)$ et l'écrire sous la forme $\dfrac{a}{1+e^x}$.`, {
        answer: expr('-1/(1+e^x)', { label: "$f'(x)=$" }),
        hints: [L`$(\ln u)'=\frac{u'}u$ avec $u=1+e^{-x}$ ; multiplie ensuite par $\frac{e^x}{e^x}$.`],
        solution: L`$f'(x)=\dfrac{-e^{-x}}{1+e^{-x}}=\dfrac{-1}{e^x+1}<0$ : $f$ est strictement décroissante sur $\mathbb R$.`,
      }),
      q('A.5', 0.75, ['ana.2'], L`Déterminer une équation de la tangente à $\mathcal C$ au point d'abscisse 0. Donner $y=\ldots$`, {
        answer: expr('-x/2+ln(2)', { label: '$y=$' }),
        hints: [L`$f(0)=\ln2$ et $f'(0)=-\frac12$.`],
        solution: L`$y=-\frac12x+\ln2$.`,
      }),
      q('A.6', 0.5, ['ana.6'], L`Tracer $\Delta$, la tangente de la question A.5 et $\mathcal C$.`, {
        solution: L`$\mathcal C$ est décroissante, au-dessus de $\Delta$ : $y=-x$ dont elle se rapproche en $-\infty$, et au-dessus de l'axe des abscisses dont elle se rapproche en $+\infty$ ; elle passe par $(0\,;\ln2)$ avec la pente $-\frac12$.`,
      }),
      q('B.1', 0.5, ['ana.3'], L`Résoudre l'équation $f(x)=1$.`, {
        answer: nb('-ln(e-1)'),
        hints: [L`$f(x)=1\iff1+e^{-x}=e$.`],
        solution: L`$e^{-x}=e-1\iff x=-\ln(e-1)\approx-0{,}541$.`,
      }),
      q('B.2', 0.75, ['ana.6', 'ana.3'], L`On admet que, pour tout $u>0$, $\ln(1+u)\le u$. En déduire que, pour tout réel $x$, $0<f(x)\le e^{-x}$.`, {
        solution: L`$1+e^{-x}>1$, donc $f(x)>0$. Avec $u=e^{-x}>0$ : $f(x)=\ln(1+e^{-x})\le e^{-x}$.`,
      }),
      q('B.3', 0.75, ['ana.4'], L`En déduire que, pour tout $\lambda>0$, $0<\displaystyle\int_0^\lambda f(x)\,dx\le1$.`, {
        solution: L`Par positivité et croissance de l'intégrale : $0<\displaystyle\int_0^\lambda f\le\int_0^\lambda e^{-x}dx=1-e^{-\lambda}\le1$.`,
      }),
      q('B.4', 1, ['ana.6', 'ana.3'], L`On pose, pour $u\ge0$, $\varphi(u)=\ln(1+u)-u+\dfrac{u^2}2$. Étudier les variations de $\varphi$ et en déduire que, pour tout réel $x$, $f(x)\ge e^{-x}-\dfrac12e^{-2x}$.`, {
        solution: L`$\varphi'(u)=\dfrac1{1+u}-1+u=\dfrac{1-(1+u)+u(1+u)}{1+u}=\dfrac{u^2}{1+u}\ge0$ : $\varphi$ est croissante et $\varphi(u)\ge\varphi(0)=0$, soit $\ln(1+u)\ge u-\frac{u^2}2$. Avec $u=e^{-x}>0$ : $f(x)\ge e^{-x}-\frac12e^{-2x}$.`,
      }),
      q('C.1', 0.75, ['ana.1', 'ana.6'], L`Justifier que $f$ réalise une bijection de $\mathbb R$ sur $]0\,;+\infty[$.`, {
        solution: L`$f$ est continue et strictement décroissante sur $\mathbb R$, de limites $+\infty$ en $-\infty$ et $0$ en $+\infty$ : c'est une bijection de $\mathbb R$ sur $]0\,;+\infty[$.`,
      }),
      q('C.2', 1, ['ana.3'], L`Déterminer l'expression de la bijection réciproque $f^{-1}$ sur $]0\,;+\infty[$.`, {
        answer: expr('-ln(e^x-1)', { domain: [0.2, 3], label: '$f^{-1}(x)=$' }),
        hints: [L`Résous $y=\ln(1+e^{-x})$ en $x$ : $e^y=1+e^{-x}$.`],
        solution: L`$e^y=1+e^{-x}\iff e^{-x}=e^y-1$ (positif car $y>0$) $\iff x=-\ln(e^y-1)$. Donc $f^{-1}(x)=-\ln(e^x-1)$.`,
      }),
      q('C.3', 0.75, ['ana.2'], L`Calculer $\left(f^{-1}\right)'(\ln2)$.`, {
        answer: nb(-2),
        hints: [L`$\left(f^{-1}\right)'(y)=\dfrac1{f'\left(f^{-1}(y)\right)}$ et $f^{-1}(\ln2)=0$.`],
        solution: L`$f^{-1}(\ln2)=0$ et $f'(0)=-\frac12$, donc $\left(f^{-1}\right)'(\ln2)=\dfrac1{-1/2}=-2$.`,
      }),
      q('C.4', 0.75, ['alg.4'], L`Pour tout entier naturel $n$, on pose $v_n=e^{f(n)}-1$. Montrer que $(v_n)$ est géométrique ; donner sa raison.`, {
        answer: nb('1/e'),
        hints: [L`$e^{f(n)}=1+e^{-n}$.`],
        solution: L`$v_n=e^{-n}=\left(\frac1e\right)^n$ : suite géométrique de raison $\frac1e$ et de premier terme 1.`,
      }),
      q('C.5', 0.5, ['alg.4', 'ana.1'], L`On pose $S_n=v_0+v_1+\dots+v_n$. Déterminer la limite de $(S_n)$.`, {
        answer: nb('e/(e-1)'),
        hints: [L`$S_n=\dfrac{1-q^{n+1}}{1-q}$ avec $0<q<1$.`],
        solution: L`$S_n=\dfrac{1-e^{-(n+1)}}{1-\frac1e}\to\dfrac1{1-\frac1e}=\dfrac e{e-1}\approx1{,}582$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 6: 'Partie B : un encadrement', 10: 'Partie C : bijection réciproque et suite' },
  ),
])
