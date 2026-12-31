import { L, cx, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S084 = sujet(84, 'Bac blanc : décomposition de la similitude z ↦ −3z̄ + 4i, le nombre 341 et la réciproque de Fermat, polynôme x³ − 2x² − 5x + 6 et équation en ln x et fonction ln(x + 1/x)', 2, [
  partie('Exercice 1', 4, L`Le plan complexe est rapporté à un repère orthonormé direct. On considère la transformation $s$ d'écriture complexe $z'=-3\bar z+4i$.`, [
    q('1', 0.5, ['geo.7'], L`Préciser la nature de $s$ et son rapport.`, {
      answer: nb(3),
      hints: [L`L'écriture est de la forme $z'=a\bar z+b$.`],
      solution: L`$a=-3\ne0$ : similitude indirecte de rapport $|a|=3$.`,
    }),
    q('2', 0.75, ['geo.7', 'alg.2'], L`Déterminer l'affixe $\omega$ du centre $\Omega$ de $s$.`, {
      answer: cx(0, -2),
      hints: [L`Pose $z=x+iy$ dans $z=-3\bar z+4i$.`],
      solution: L`$x+iy=-3x+3iy+4i$ : $x=-3x$ donne $x=0$, et $y=3y+4$ donne $y=-2$ : $\omega=-2i$.`,
    }),
    q('3', 1, ['geo.7', 'geo.2'], L`On note $\sigma$ la réflexion d'axe $(Oy)$, d'écriture $z'=-\bar z$, et $h$ l'homothétie de centre $\Omega$ et de rapport 3. Écrire $h$ sous forme complexe et démontrer que $s=h\circ\sigma$. Quel est l'axe de $s$ ?`, {
      hints: [L`$h$ : $z'-\omega=3(z-\omega)$.`],
      solution: L`$h(z)=\omega+3(z-\omega)=3z+4i$. $h(\sigma(z))=3(-\bar z)+4i=s(z)$. L'axe de $\sigma$, la droite $(Oy)$, passe par $\Omega$ : c'est l'axe de $s$ (sur cet axe, $s$ agit comme $h$).`,
    }),
    q('4', 0.75, ['geo.7'], L`Déterminer l'image par $s$ de la droite $D$ d'équation $y=x$.`, {
      answer: expr('-x+4', { label: '$y=$' }),
      hints: [L`Un point de $D$ a pour affixe $t+it$.`],
      solution: L`$-3(t-it)+4i=-3t+i(3t+4)$ : les images vérifient $x'=-3t$, $y'=3t+4=-x'+4$. L'image est la droite $y=-x+4$.`,
    }),
    q('5', 1, ['geo.7', 'alg.2'], L`Soit $A$ le point d'affixe $1+i$. Calculer l'affixe de $A'=s(A)$, puis vérifier que $\Omega A'=3\,\Omega A$ et que l'axe de $s$ est une bissectrice de l'angle $\left(\overrightarrow{\Omega A},\overrightarrow{\Omega A'}\right)$.`, {
      answer: cx(-3, 7),
      hints: [L`$\overline{1+i}=1-i$ ; compare les vecteurs $\overrightarrow{\Omega A}$ et $\overrightarrow{\Omega A'}$ à leur symétrique par rapport à $(Oy)$.`],
      solution: L`$-3(1-i)+4i=-3+7i$. $\overrightarrow{\Omega A}(1\,;3)$ et $\overrightarrow{\Omega A'}(-3\,;9)=3\times(-1\,;3)$ : $\Omega A'=3\sqrt{10}=3\,\Omega A$, et $(-1\,;3)$ est le symétrique de $(1\,;3)$ par rapport à $(Oy)$, donc $(Oy)$ est la bissectrice de l'angle.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Le petit théorème de Fermat affirme que si $p$ est premier et ne divise pas $a$, alors $a^{p-1}\equiv1\ [p]$. On étudie sa réciproque avec $n=341$.`, [
    q('1', 0.75, ['arith.4'], L`Démontrer que 341 n'est pas premier en le décomposant en facteurs premiers.`, {
      hints: [L`Essaie la division par 11.`],
      solution: L`$341=11\times31$, avec 11 et 31 premiers.`,
    }),
    q('2', 0.75, ['arith.5', 'arith.4'], L`Démontrer que $2^{10}\equiv1\ [11]$ et $2^5\equiv1\ [31]$.`, {
      hints: [L`$2^{10}=1\,024$ ; $2^5=32$.`],
      solution: L`Fermat avec $p=11$ : $2^{10}\equiv1\ [11]$ (ou $1\,024=93\times11+1$). Et $32=31+1$.`,
    }),
    q('3', 0.75, ['arith.5', 'arith.3'], L`En déduire que $2^{340}\equiv1\ [341]$. La réciproque du petit théorème de Fermat est-elle vraie ?`, {
      hints: [L`$340=10\times34=5\times68$ ; 11 et 31 sont premiers entre eux.`],
      solution: L`$2^{340}=(2^{10})^{34}\equiv1\ [11]$ et $2^{340}=(2^5)^{68}\equiv1\ [31]$. 11 et 31 divisent $2^{340}-1$ et sont premiers entre eux : $341$ le divise (Gauss). Pourtant 341 n'est pas premier : la réciproque est fausse.`,
    }),
    q('4', 0.75, ['arith.5'], L`Calculer le reste de $3^{340}$ dans la division par 31. Que peut-on en conclure pour $3^{340}$ modulo 341 ?`, {
      answer: nb(25),
      hints: [L`Utilise le petit théorème de Fermat modulo 31.`],
      solution: L`$3^{340}\equiv3^{10}\ [31]$ ; $3^5=243=7\times31+26\equiv-5$, donc $3^{10}\equiv25$. Comme $25\ne1$, $3^{340}\not\equiv1\ [31]$, donc $3^{340}\not\equiv1\ [341]$ : la base 3 révèle que 341 n'est pas premier.`,
    }),
  ]),

  partie('Exercice 3', 3, L`On considère le polynôme $P(x)=x^3-2x^2-5x+6$.`, [
    q('1', 0.75, ['alg.1'], L`Calculer $P(1)$ et factoriser $P(x)$ en produit de trois facteurs du premier degré.`, {
      hints: [L`Écris $P(x)=(x-1)(x^2+bx+c)$ et identifie.`],
      solution: L`$1-2-5+6=0$. $P(x)=(x-1)(x^2-x-6)=(x-1)(x+2)(x-3)$.`,
    }),
    q('2', 0.75, ['alg.1'], L`Résoudre l'inéquation $P(x)\le0$.`, {
      hints: [L`Dresse un tableau de signes des trois facteurs.`],
      solution: L`$P(x)\le0\iff x\in\,]-\infty\,;-2]\cup[1\,;3]$.`,
    }),
    q('3', 0.75, ['alg.1', 'ana.3'], L`Résoudre dans $]0\,;+\infty[$ l'équation $(\ln x)^3-2(\ln x)^2-5\ln x+6=0$.`, {
      answer: nbs(['$x_1=$', '$x_2=$', '$x_3=$'], ['e^(-2)', 'e', 'e^3'], true),
      hints: [L`Pose $X=\ln x$.`],
      solution: L`$P(X)=0$ avec $X=\ln x$ : $X\in\{-2\,;1\,;3\}$, d'où $x\in\{e^{-2}\,;e\,;e^3\}$.`,
    }),
    q('4', 0.75, ['alg.1', 'ana.3'], L`Résoudre dans $]0\,;+\infty[$ l'inéquation $(\ln x)^3-2(\ln x)^2-5\ln x+6\le0$.`, {
      hints: [L`Utilise la question 2 et la croissance de la fonction exponentielle.`],
      solution: L`$\ln x\le-2$ ou $1\le\ln x\le3$ : $x\in\,]0\,;e^{-2}]\cup[e\,;e^3]$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $]0\,;+\infty[$ par $f(x)=\ln\left(x+\dfrac1x\right)$, et $\mathcal C$ sa courbe dans un repère orthonormé. On note $\Gamma$ la courbe de $\ln$.`,
    [
      q('A.1', 0.25, ['ana.1', 'ana.3'], L`Déterminer les limites de $f$ en 0 et en $+\infty$.`, {
        hints: [L`$x+\frac1x\to+\infty$ dans les deux cas.`],
        solution: L`En $0^+$ comme en $+\infty$, $x+\frac1x\to+\infty$, donc $f\to+\infty$.`,
      }),
      q('A.2', 0.75, ['ana.2', 'ana.3'], L`Démontrer que $f'(x)=\dfrac{x^2-1}{x(x^2+1)}$ et dresser le tableau de variations de $f$. Donner son minimum.`, {
        answer: nb('ln(2)'),
        hints: [L`Dérivée de $\ln u$ : $\frac{u'}u$.`],
        solution: L`$f'(x)=\frac{1-\frac1{x^2}}{x+\frac1x}=\frac{x^2-1}{x^2}\times\frac x{x^2+1}=\frac{x^2-1}{x(x^2+1)}$ : $f$ décroît sur $]0\,;1]$ et croît ensuite. Minimum $f(1)=\ln2$.`,
      }),
      q('A.3', 0.5, ['ana.6'], L`Démontrer que $f\left(\frac1x\right)=f(x)$ pour tout $x>0$. Que peut-on en déduire pour l'équation $f(x)=f(a)$, $a>0$ ?`, {
        hints: [L`$\frac1x+\frac1{1/x}=\frac1x+x$.`],
        solution: L`$\frac1x+x$ est inchangé quand on remplace $x$ par $\frac1x$. Ainsi, pour $a\ne1$, $a$ et $\frac1a$ sont deux solutions distinctes de $f(x)=f(a)$ ; ce sont les seules (pour $a=1$, la seule solution est 1), $f$ étant strictement monotone sur $]0\,;1]$ et sur $[1\,;+\infty[$.`,
      }),
      q('A.4', 0.75, ['ana.1', 'ana.6'], L`Démontrer que $f(x)-\ln x=\ln\left(1+\dfrac1{x^2}\right)$. En déduire que $\mathcal C$ et $\Gamma$ se rapprochent en $+\infty$, et la position de $\mathcal C$ par rapport à $\Gamma$. Que se passe-t-il en 0 avec la courbe de $x\mapsto-\ln x$ ?`, {
        hints: [L`$x+\frac1x=x\left(1+\frac1{x^2}\right)$.`],
        solution: L`$f(x)=\ln x+\ln\left(1+\frac1{x^2}\right)$ ; ce dernier terme est positif et tend vers 0 en $+\infty$ : $\mathcal C$ est au-dessus de $\Gamma$ et s'en rapproche. De même $f(x)=-\ln x+\ln(1+x^2)$, et $\ln(1+x^2)\to0$ en 0 : $\mathcal C$ se rapproche de la courbe de $-\ln$ en 0, par-dessus.`,
      }),
      q('A.5', 0.75, ['ana.6'], L`On admet que $f''(x)=\dfrac{-x^4+4x^2+1}{(x^3+x)^2}$. Déterminer l'abscisse du point d'inflexion de $\mathcal C$.`, {
        answer: nb('sqrt(2+sqrt(5))'),
        hints: [L`Pose $X=x^2$ et résous $-X^2+4X+1=0$.`],
        solution: L`$-X^2+4X+1=0$ : $X=2\pm\sqrt5$, et seule $2+\sqrt5$ est positive. $f''$ change de signe en $x=\sqrt{2+\sqrt5}\approx2{,}06$ : point d'inflexion.`,
      }),
      q('A.6', 0.5, ['ana.6'], L`Tracer $\Gamma$, la courbe de $x\mapsto-\ln x$ et $\mathcal C$.`, {
        solution: L`$\mathcal C$ descend depuis $+\infty$ en longeant par-dessus la courbe de $-\ln$, atteint son minimum $(1\,;\ln2)$ avec une tangente horizontale, puis remonte en se rapprochant de $\Gamma$ par-dessus.`,
      }),
      q('A.7', 1, ['ana.1', 'alg.1'], L`Démontrer que l'équation $f(x)=1$ a exactement deux solutions et donner la plus grande sous forme exacte.`, {
        answer: nb('(e+sqrt(e^2-4))/2'),
        hints: [L`$f(x)=1\iff x+\frac1x=e$.`],
        solution: L`$f(x)=1\iff x^2-ex+1=0$, de discriminant $e^2-4>0$ : deux racines positives de produit 1, $\frac{e\pm\sqrt{e^2-4}}2$ ; la plus grande vaut environ 2,22. On retrouve le tableau : $1>\ln2$.`,
      }),
      q('B.1', 1, ['ana.3', 'ana.6'], L`En admettant que $t-\dfrac{t^2}2\le\ln(1+t)\le t$ pour tout $t\ge0$, démontrer que $\dfrac1{x^2}-\dfrac1{2x^4}\le f(x)-\ln x\le\dfrac1{x^2}$ pour tout $x>0$.`, {
        hints: [L`Utilise A.4 avec une valeur de $t$ bien choisie.`],
        solution: L`Avec $t=\frac1{x^2}\ge0$ et A.4 : $\frac1{x^2}-\frac1{2x^4}\le\ln\left(1+\frac1{x^2}\right)=f(x)-\ln x\le\frac1{x^2}$.`,
      }),
      q('B.2', 0.5, ['ana.4'], L`Pour $\lambda>1$, on note $\mathcal A(\lambda)$ l'aire du domaine compris entre $\mathcal C$, $\Gamma$ et les droites $x=1$ et $x=\lambda$. Démontrer que $\mathcal A(\lambda)\le1-\dfrac1\lambda$.`, {
        hints: [L`Intègre la majoration de B.1.`],
        solution: L`$\mathcal A(\lambda)=\int_1^\lambda(f(x)-\ln x)dx\le\int_1^\lambda\frac{dx}{x^2}=1-\frac1\lambda$.`,
      }),
      q('B.3', 0.5, ['ana.4', 'ana.1'], L`On admet que $\mathcal A(\lambda)$ a une limite $\ell$ quand $\lambda\to+\infty$. Démontrer que $\dfrac56\le\ell\le1$.`, {
        hints: [L`Intègre la minoration de B.1 : une primitive de $\frac1{x^4}$ est $-\frac1{3x^3}$.`],
        solution: L`$\mathcal A(\lambda)\ge\left(1-\frac1\lambda\right)-\frac16\left(1-\frac1{\lambda^3}\right)$, qui tend vers $\frac56$ ; avec B.2, $\frac56\le\ell\le1$.`,
      }),
      q('B.4', 0.75, ['ana.3', 'ana.6'], L`Démontrer que $f(x)-\ln2=\ln\left(1+\dfrac{(x-1)^2}{2x}\right)$, puis que $\ln2\le f(x)\le\ln2+\dfrac{(x-1)^2}{2x}$ pour tout $x>0$.`, {
        hints: [L`$\frac{x^2+1}{2x}=1+\frac{x^2-2x+1}{2x}$ ; utilise ensuite B.1.`],
        solution: L`$f(x)-\ln2=\ln\frac{x^2+1}{2x}=\ln\left(1+\frac{(x-1)^2}{2x}\right)$. Avec $t=\frac{(x-1)^2}{2x}\ge0$ : $0\le\ln(1+t)\le t$.`,
      }),
      q('C.1', 1, ['ana.3', 'alg.1'], L`Soit $m>\ln2$. Démontrer que l'équation $f(x)=m$ équivaut à $x^2-e^mx+1=0$, puis qu'elle a deux solutions $x_1<1<x_2$ de produit 1.`, {
        hints: [L`$x+\frac1x=e^m$ ; calcule le discriminant et utilise $e^m>2$.`],
        solution: L`$f(x)=m\iff x+\frac1x=e^m\iff x^2-e^mx+1=0$ ($x>0$). Le discriminant $e^{2m}-4$ est positif car $e^m>2$ : deux racines de produit 1 et de somme $e^m>0$, toutes deux positives et distinctes, donc $x_1<1<x_2$.`,
      }),
      q('C.2', 0.25, ['ana.3', 'alg.1'], L`Résoudre l'équation $f(x)=\ln\dfrac{17}4$.`, {
        answer: nbs(['$x_1=$', '$x_2=$'], ['0.25', 4], true),
        hints: [L`Utilise l'équation de C.1.`],
        solution: L`$4x^2-17x+4=0$ : $x=\frac14$ ou $x=4$ (produit 1).`,
      }),
      q('C.3', 0.5, ['ana.1'], L`Avec les notations de C.1, exprimer $x_2$ en fonction de $m$ et déterminer la limite de $\dfrac{x_2}{e^m}$ quand $m\to+\infty$.`, {
        answer: nb(1),
        hints: [L`Résous l'équation de C.1, puis factorise par $e^m$ sous la racine.`],
        solution: L`$\frac{x_2}{e^m}=\frac{1+\sqrt{1-4e^{-2m}}}2\to\frac{1+1}2=1$.`,
      }),
      q('C.4', 0.25, ['ana.1'], L`En déduire la limite de $x_1e^m$ quand $m\to+\infty$.`, {
        answer: nb(1),
        hints: [L`$x_1x_2=1$.`],
        solution: L`$x_1e^m=\frac{e^m}{x_2}\to1$ d'après C.3.`,
      }),
      q('C.5', 0.75, ['ana.1', 'ana.2'], L`Démontrer que l'équation $f(x)=x$ a une unique solution $r$ dans $]0\,;+\infty[$, et donner $r$ arrondi à $10^{-2}$.`, {
        answer: nb('0.74'),
        hints: [L`Étudie $h(x)=f(x)-x$ : compare $f'(x)$ à 1 ; puis calcule $h(0{,}735)$ et $h(0{,}745)$.`],
        solution: L`$f'(x)-1=\frac{x^2-1-x^3-x}{x(x^2+1)}<0$ car $x^3+x>x^2-1$ pour $x>0$ ($x^3-x^2+x+1=x^2(x-1)+x+1>0$ pour $x\ge1$, et $x^2-1<0$ pour $x<1$) : $h$ est strictement décroissante, de $+\infty$ (en 0) à $-\infty$ (en $+\infty$, car $\frac{f(x)}x\to0$). Une unique solution ; $h(0{,}735)>0>h(0{,}745)$ : $r\approx0{,}74$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 7: 'Partie B : aire entre 𝒞 et Γ', 11: 'Partie C : l’équation f(x) = m' },
  ),
])
