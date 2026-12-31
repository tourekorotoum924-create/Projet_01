import { L, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S077 = sujet(77, 'Bac blanc : parabole passant par trois points (système 3 × 3), barycentre et aires d’un triangle, deux derniers chiffres de 7ⁿ et suite uₙ₊₁ = uₙ/(1 + uₙ²)', 2, [
  partie('Exercice 1', 4, L`On cherche une fonction polynôme $P(x)=ax^2+bx+c$ dont la courbe passe par les points $A(1\,;2)$, $B(2\,;3)$ et $C(-1\,;6)$.`, [
    q('1', 0.75, ['alg.8'], L`Écrire le système vérifié par $(a,b,c)$ sous la forme $MX=Y$, et calculer $\det M$.`, {
      answer: nb(-6),
      hints: [L`Les lignes de $M$ sont $(x^2\;x\;1)$ pour $x=1$, 2 et $-1$.`],
      solution: L`$\begin{cases}a+b+c=2\\4a+2b+c=3\\a-b+c=6\end{cases}$, $M=\begin{pmatrix}1&1&1\\4&2&1\\1&-1&1\end{pmatrix}$. $\det M=1\times3-1\times3+1\times(-6)=-6$.`,
    }),
    q('2', 1, ['alg.8'], L`Résoudre ce système par la méthode du pivot de Gauss, et donner $P$.`, {
      answer: expr('x^2-2x+3', { label: '$P(x)=$' }),
      hints: [L`Commence par soustraire la première équation à la troisième : $b$ s'obtient directement.`],
      solution: L`$L_3-L_1$ : $-2b=4$, $b=-2$. Alors $a+c=4$ et $4a+c=7$ : $3a=3$, $a=1$, $c=3$. $P(x)=x^2-2x+3$.`,
    }),
    q('3', 0.75, ['alg.8', 'alg.1'], L`Justifier, sans résoudre, que pour tous réels $y_1$, $y_2$, $y_3$ il existe une unique parabole d'équation $y=ax^2+bx+c$ passant par $(1\,;y_1)$, $(2\,;y_2)$ et $(-1\,;y_3)$. Que vaut $P$ si $y_1=y_2=y_3=0$ ?`, {
      hints: [L`La matrice du système ne dépend pas de $y_1$, $y_2$, $y_3$.`],
      solution: L`Le système a toujours la matrice $M$, de déterminant non nul : il a une unique solution. Si $y_1=y_2=y_3=0$, $(0,0,0)$ est solution, donc la seule : $P=0$ (un polynôme de degré au plus 2 ayant trois racines est nul).`,
    }),
    q('4', 0.75, ['alg.1'], L`Déterminer le sommet de la parabole $y=P(x)$.`, {
      answer: nbs(['$x=$', '$y=$'], [1, 2]),
      hints: [L`Mets $P$ sous forme canonique.`],
      solution: L`$P(x)=(x-1)^2+2$ : sommet $(1\,;2)$, c'est le point $A$.`,
    }),
    q('5', 0.75, ['ana.4', 'alg.1'], L`Calculer l'aire du domaine compris entre la parabole et la droite d'équation $y=2x$.`, {
      answer: nb('4/3'),
      hints: [L`Les deux courbes se coupent aux abscisses solutions de $x^2-4x+3=0$.`],
      solution: L`$P(x)=2x\iff x^2-4x+3=0\iff x=1$ ou $x=3$, et $2x-P(x)\ge0$ sur $[1\,;3]$. Aire $=\int_1^3(-x^2+4x-3)dx=\left[-\frac{x^3}3+2x^2-3x\right]_1^3=0-\left(-\frac43\right)=\frac43$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Dans un repère orthonormé, on considère $A(0\,;0)$, $B(8\,;0)$, $C(0\,;4)$ et $G$ le barycentre de $(A,1)$, $(B,1)$, $(C,2)$.`, [
    q('1', 0.75, ['geo.4'], L`Calculer les coordonnées de $G$.`, {
      answer: nbs(['$x_G=$', '$y_G=$'], [2, 2]),
      hints: [L`Utilise la définition du barycentre coordonnée par coordonnée.`],
      solution: L`$x_G=\frac{0+8+0}4=2$, $y_G=\frac{0+0+8}4=2$.`,
    }),
    q('2', 1, ['geo.4', 'geo.5'], L`Calculer les aires des triangles $GBC$, $GCA$ et $GAB$. Que remarque-t-on ?`, {
      answer: nbs(['$GBC$', '$GCA$', '$GAB$'], [4, 4, 8]),
      hints: [L`Pour $GBC$, détermine une équation de $(BC)$ et la distance de $G$ à cette droite.`],
      solution: L`$(BC)$ : $x+2y=8$ ; $d(G,(BC))=\frac{|2+4-8|}{\sqrt5}=\frac2{\sqrt5}$ et $BC=4\sqrt5$ : aire 4. $d(G,(AC))=2$, $AC=4$ : aire 4. $d(G,(AB))=2$, $AB=8$ : aire 8. L'aire de $ABC$ vaut 16 : les trois aires sont $\frac14$, $\frac14$, $\frac24$ de 16, proportionnelles aux poids 1, 1, 2.`,
    }),
    q('3', 0.75, ['geo.4'], L`Quel point $H$ partage le triangle $ABC$ en trois triangles $HBC$, $HCA$, $HAB$ de même aire ? Donner ses coordonnées.`, {
      answer: nbs(['$x_H=$', '$y_H=$'], ['8/3', '4/3']),
      hints: [L`Par analogie avec la question 2, les poids doivent être égaux.`],
      solution: L`L'isobarycentre $H\left(\frac83\,;\frac43\right)$ ; chaque triangle a pour aire $\frac{16}3$ (par exemple $d(H,(AB))=\frac43$ et $\frac12\times8\times\frac43=\frac{16}3$).`,
    }),
    q('4', 0.5, ['geo.4'], L`Déterminer trois entiers $\alpha$, $\beta$, $\gamma$ de somme 4 tels que $K(2\,;1)$ soit le barycentre de $(A,\alpha)$, $(B,\beta)$, $(C,\gamma)$.`, {
      answer: nbs(['$\\alpha=$', '$\\beta=$', '$\\gamma=$'], [2, 1, 1]),
      hints: [L`Écris les deux coordonnées de $K$ en fonction des poids.`],
      solution: L`$x_K=\frac{8\beta}4=2\beta=2$ donne $\beta=1$ ; $y_K=\frac{4\gamma}4=\gamma=1$ ; $\alpha=4-2=2$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`On étudie les deux derniers chiffres de $7^n$, c'est-à-dire son reste dans la division par 100.`, [
    q('1', 0.75, ['arith.5'], L`Démontrer que $7^4\equiv1\ [100]$, puis donner les restes possibles de $7^n$ modulo 100, selon le reste de $n$ modulo 4.`, {
      hints: [L`$7^2=49$.`],
      solution: L`$7^4=2\,401\equiv1\ [100]$. Pour $n=4k+r$ : $7^n\equiv7^r$, soit 1, 7, 49 ou 43 selon que $r=0$, 1, 2 ou 3 ($343\equiv43$).`,
    }),
    q('2', 0.75, ['arith.5'], L`Quels sont les deux derniers chiffres de $7^{2\,026}$ ?`, {
      answer: nb(49),
      hints: [L`Cherche le reste de 2 026 dans la division par 4.`],
      solution: L`$2\,026=4\times506+2$ : $7^{2\,026}\equiv49\ [100]$.`,
    }),
    q('3', 0.75, ['arith.5'], L`Démontrer que, pour tout $n$, $7^n+7^{n+1}+7^{n+2}+7^{n+3}$ est divisible par 100.`, {
      hints: [L`Factorise par $7^n$.`],
      solution: L`$7^n(1+7+49+343)=400\times7^n$, divisible par 100.`,
    }),
    q('4', 0.75, ['arith.5'], L`En déduire les deux derniers chiffres de $S=1+7+7^2+\cdots+7^{2\,026}$.`, {
      answer: nb(57),
      hints: [L`$S$ compte 2 027 termes ; regroupe-les par paquets de quatre consécutifs.`],
      solution: L`$2\,027=4\times506+3$ : les $4\times506$ derniers termes forment 506 paquets divisibles par 100. Il reste $1+7+49=57$ : $S\equiv57\ [100]$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $\mathbb R$ par $f(x)=\dfrac x{1+x^2}$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.25, ['ana.1', 'ana.6'], L`Étudier la parité de $f$ et déterminer ses limites en $-\infty$ et en $+\infty$.`, {
        hints: [L`Pour $x\ne0$, $f(x)=\frac{1}{x+\frac1x}$.`],
        solution: L`$f(-x)=-f(x)$ : $f$ est impaire. Pour $x\ne0$, $f(x)=\frac1{x+1/x}$, et $x+\frac1x\to\pm\infty$ : $f\to0$ en $\pm\infty$ (asymptote $y=0$).`,
      }),
      q('A.2', 0.5, ['ana.2'], L`Démontrer que $f'(x)=\dfrac{1-x^2}{(1+x^2)^2}$ et dresser le tableau de variations de $f$. Donner son maximum.`, {
        answer: nb('0.5'),
        hints: [L`$f'$ s'annule en $-1$ et en 1.`],
        solution: L`$f'(x)=\frac{(1+x^2)-2x^2}{(1+x^2)^2}=\frac{1-x^2}{(1+x^2)^2}$ : $f$ décroît sur $]-\infty\,;-1]$, croît sur $[-1\,;1]$, décroît sur $[1\,;+\infty[$. Maximum $f(1)=\frac12$, minimum $f(-1)=-\frac12$.`,
      }),
      q('A.3', 0.5, ['ana.2', 'ana.6'], L`Déterminer la tangente $T$ à $\mathcal C$ à l'origine et étudier la position de $\mathcal C$ par rapport à $T$.`, {
        answer: expr('x', { label: '$T$ : $y=$' }),
        hints: [L`Calcule $f(x)-x$ et réduis au même dénominateur.`],
        solution: L`$f'(0)=1$ : $T$ : $y=x$. $f(x)-x=\frac{x-x-x^3}{1+x^2}=\frac{-x^3}{1+x^2}$ : $\mathcal C$ est au-dessous de $T$ pour $x>0$ et au-dessus pour $x<0$.`,
      }),
      q('A.4', 0.25, ['ana.6'], L`Démontrer que $f\left(\frac1x\right)=f(x)$ pour tout $x\ne0$. Comment ce résultat éclaire-t-il le tableau de variations ?`, {
        hints: [L`Multiplie numérateur et dénominateur de $f\left(\frac1x\right)$ par $x^2$.`],
        solution: L`$f\left(\frac1x\right)=\frac{1/x}{1+1/x^2}=\frac x{x^2+1}=f(x)$. L'application $x\mapsto\frac1x$ échange $]0\,;1]$ et $[1\,;+\infty[$ : $f$ prend sur ces deux intervalles les mêmes valeurs, et son maximum est atteint au point fixe 1.`,
      }),
      q('A.5', 0.5, ['ana.6'], L`Tracer $T$ et $\mathcal C$.`, {
        solution: L`Courbe symétrique par rapport à l'origine, tangente à $y=x$ en $O$, avec un maximum en $\left(1\,;\frac12\right)$, un minimum en $\left(-1\,;-\frac12\right)$, et l'axe des abscisses pour asymptote.`,
      }),
      q('A.6', 0.5, ['ana.4', 'ana.3'], L`Calculer l'aire du domaine compris entre $\mathcal C$, l'axe des abscisses et les droites $x=0$ et $x=1$.`, {
        answer: nb('ln(2)/2'),
        hints: [L`$f=\frac12\times\frac{u'}u$ avec $u=1+x^2$.`],
        solution: L`$f\ge0$ sur $[0\,;1]$ : $\int_0^1f=\left[\frac12\ln(1+x^2)\right]_0^1=\frac{\ln2}2$.`,
      }),
      q('A.7', 1, ['ana.6', 'ana.2'], L`Démontrer que $f''(x)=\dfrac{2x(x^2-3)}{(1+x^2)^3}$, et déterminer les abscisses des points d'inflexion de $\mathcal C$.`, {
        answer: nbs(['$x=$', '$x=$', '$x=$'], [0, 'sqrt(3)', '-sqrt(3)'], true),
        hints: [L`Dérive le quotient de A.2 et factorise le numérateur par $-2x(1+x^2)$.`],
        solution: L`$f''(x)=\frac{-2x(1+x^2)^2-(1-x^2)\times2(1+x^2)\times2x}{(1+x^2)^4}=\frac{-2x\left[(1+x^2)+2(1-x^2)\right]}{(1+x^2)^3}=\frac{-2x(3-x^2)}{(1+x^2)^3}$. Le signe change en $-\sqrt3$, 0 et $\sqrt3$ : trois points d'inflexion.`,
      }),
      q('B.1', 0.75, ['alg.4', 'ana.6'], L`On définit $u_0=1$ et $u_{n+1}=f(u_n)$. Démontrer par récurrence que $0<u_n\le1$, puis que $(u_n)$ est décroissante.`, {
        hints: [L`Pour $x>0$, $f(x)<x$ (question A.3), et $f$ est croissante sur $[0\,;1]$.`],
        solution: L`$u_0=1$. Si $0<u_n\le1$, $f$ croît sur $[0\,;1]$ : $0=f(0)<f(u_n)\le f(1)=\frac12\le1$. Puis $u_{n+1}-u_n=f(u_n)-u_n=\frac{-u_n^3}{1+u_n^2}<0$.`,
      }),
      q('B.2', 0.25, ['alg.4', 'ana.1'], L`En déduire que $(u_n)$ converge, et déterminer sa limite.`, {
        answer: nb(0),
        hints: [L`La limite $\ell$ vérifie $\ell=f(\ell)$.`],
        solution: L`Décroissante et minorée par 0 : elle converge vers $\ell\in[0\,;1]$ avec $\ell=\frac\ell{1+\ell^2}$, soit $\ell^3=0$ : $\ell=0$.`,
      }),
      q('B.3', 0.75, ['alg.4'], L`Démontrer que $\dfrac1{u_{n+1}^2}-\dfrac1{u_n^2}=2+u_n^2$ pour tout $n$.`, {
        hints: [L`Commence par écrire $\frac1{u_{n+1}}=\frac1{u_n}+u_n$.`],
        solution: L`$\frac1{u_{n+1}}=\frac{1+u_n^2}{u_n}=\frac1{u_n}+u_n$, d'où $\frac1{u_{n+1}^2}=\frac1{u_n^2}+2+u_n^2$.`,
      }),
      q('B.4', 0.5, ['alg.4'], L`En déduire que $u_n\le\dfrac1{\sqrt{2n+1}}$ pour tout $n$.`, {
        hints: [L`Additionne les égalités de B.3 de $k=0$ à $k=n-1$, en minorant $2+u_k^2$ par 2.`],
        solution: L`$\frac1{u_n^2}-\frac1{u_0^2}=\sum_{k=0}^{n-1}\left(2+u_k^2\right)\ge2n$, donc $\frac1{u_n^2}\ge2n+1$ et $u_n\le\frac1{\sqrt{2n+1}}$.`,
      }),
      q('B.5', 0.75, ['alg.4'], L`Démontrer de même que $u_n\ge\dfrac1{\sqrt{3n+1}}$, puis encadrer $\sqrt n\,u_n$.`, {
        hints: [L`Majore cette fois $u_k^2$ par 1.`],
        solution: L`$u_k^2\le1$, donc $\frac1{u_n^2}\le1+3n$ et $u_n\ge\frac1{\sqrt{3n+1}}$. Pour $n\ge1$ : $\sqrt{\frac n{3n+1}}\le\sqrt nu_n\le\sqrt{\frac n{2n+1}}$. Les bornes tendent vers $\frac1{\sqrt3}\approx0{,}58$ et $\frac1{\sqrt2}\approx0{,}71$.`,
      }),
      q('B.6', 0.5, ['alg.4'], L`À partir de quel rang la majoration de B.4 garantit-elle $u_n\le0{,}01$ ?`, {
        answer: nb(5000),
        hints: [L`$\frac1{\sqrt{2n+1}}\le0{,}01\iff2n+1\ge10\,000$.`],
        solution: L`$2n+1\ge10\,000\iff n\ge4\,999{,}5$ : à partir de $n=5\,000$.`,
      }),
      q('C.1', 0.75, ['ana.1', 'alg.1'], L`Soit $m\in\left]0\,;\frac12\right[$. Démontrer que l'équation $f(x)=m$ a exactement deux solutions, de produit égal à 1.`, {
        hints: [L`$f(x)=m\iff mx^2-x+m=0$.`],
        solution: L`$f(x)=m\iff mx^2-x+m=0$, de discriminant $1-4m^2>0$ : deux solutions réelles, de produit $\frac mm=1$ et de somme $\frac1m>0$, donc toutes deux positives (cohérent avec A.4 : si $x$ est solution, $\frac1x$ aussi).`,
      }),
      q('C.2', 0.25, ['alg.1'], L`Résoudre l'équation $f(x)=\dfrac3{10}$.`, {
        answer: nbs(['$x_1=$', '$x_2=$'], ['1/3', 3], true),
        hints: [L`Utilise l'équation du second degré obtenue en C.1.`],
        solution: L`$3x^2-10x+3=0$ : $x=\frac13$ ou $x=3$ (produit 1).`,
      }),
      q('C.3', 0.5, ['ana.4', 'ana.3'], L`Pour $\lambda>0$, calculer l'aire $\mathcal A(\lambda)$ du domaine compris entre $\mathcal C$, l'axe des abscisses et les droites $x=0$ et $x=\lambda$. Pour quelle valeur de $\lambda$ vaut-elle 1 ?`, {
        answer: nb('sqrt(e^2-1)'),
        hints: [L`Même primitive qu'en A.6.`],
        solution: L`$\mathcal A(\lambda)=\frac12\ln(1+\lambda^2)=1\iff\lambda^2=e^2-1\iff\lambda=\sqrt{e^2-1}\approx2{,}53$.`,
      }),
      q('C.4', 0.75, ['ana.6', 'ana.1'], L`Démontrer que, pour tout $x>0$, $\dfrac1x-\dfrac1{x^3}\le f(x)\le\dfrac1x$. En déduire la limite de $xf(x)$ en $+\infty$, et la limite de $\dfrac{\mathcal A(\lambda)}{\ln\lambda}$ quand $\lambda\to+\infty$.`, {
        answer: nbs(['$\\lim xf(x)=$', '$\\lim\\frac{\\mathcal A(\\lambda)}{\\ln\\lambda}=$'], [1, 1]),
        hints: [L`$f(x)=\frac1x\times\frac1{1+t}$ avec $t=\frac1{x^2}$, et $1-t\le\frac1{1+t}\le1$ pour $t\ge0$.`],
        solution: L`$1-t\le\frac1{1+t}$ équivaut à $(1-t)(1+t)=1-t^2\le1$, vrai ; d'où l'encadrement. Alors $1-\frac1{x^2}\le xf(x)\le1$ : $xf(x)\to1$. Et $\frac{\mathcal A(\lambda)}{\ln\lambda}=\frac{\ln(1+\lambda^2)}{2\ln\lambda}=\frac{2\ln\lambda+\ln(1+1/\lambda^2)}{2\ln\lambda}\to1$.`,
      }),
      q('C.5', 0.75, ['ana.1', 'ana.2'], L`Démontrer que l'équation $f(x)=1-x$ équivaut, sur $[0\,;1]$, à $h(x)=x^3-x^2+2x-1=0$, qu'elle y a une unique solution, et donner celle-ci arrondie à $10^{-2}$.`, {
        answer: nb('0.57'),
        hints: [L`$h'(x)=3x^2-2x+2$ a un discriminant négatif ; procède ensuite par balayage au pas 0,01.`],
        solution: L`$x=(1-x)(1+x^2)\iff x^3-x^2+2x-1=0$. $h'>0$ (discriminant $4-24<0$) : $h$ est strictement croissante, $h(0)=-1<0<1=h(1)$ : une unique solution. $h(0{,}565)<0<h(0{,}575)$ : environ 0,57.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 7: 'Partie B : la suite uₙ₊₁ = f(uₙ)', 13: 'Partie C : équation et aires' },
  ),
])
