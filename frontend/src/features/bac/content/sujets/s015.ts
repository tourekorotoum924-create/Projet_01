import { L, choix, cx, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S015 = sujet(15, 'Bac blanc : hexagone complexe, QCM au hasard, cercle tangent et intégrales du logarithme', 2, [
  partie('Exercice 1', 4, L`Le plan complexe est rapporté à un repère orthonormé direct. On pose $a=\dfrac{1+i\sqrt3}{2}$ et on définit la suite de complexes $(z_n)$ par $z_0=2$ et $z_{n+1}=az_n$. On note $M_n$ le point d'affixe $z_n$.`, [
    q('1', 0.75, ['alg.3'], L`Donner le module et l'argument principal de $a$.`, {
      answer: nbs(['module', 'argument'], [1, 'pi/3']),
      hints: [L`$|a|^2=\frac14+\frac34$ ; cherche $\theta$ avec $\cos\theta=\frac12$ et $\sin\theta=\frac{\sqrt3}2$.`],
      solution: L`$|a|=\sqrt{\frac14+\frac34}=1$, $\cos\theta=\frac12$, $\sin\theta=\frac{\sqrt3}2$ : $a=e^{i\pi/3}$.`,
    }),
    q('2', 0.75, ['alg.3', 'alg.4'], L`Exprimer $z_n$ en fonction de $n$, puis calculer $z_3$.`, {
      answer: cx(-2, 0),
      hints: [L`$(z_n)$ est géométrique de raison $a$ : $z_n=z_0a^n$.`],
      solution: L`$z_n=2a^n=2e^{in\pi/3}$. $z_3=2e^{i\pi}=-2$.`,
    }),
    q('3', 1, ['alg.3', 'alg.2'], L`Déterminer la forme algébrique de $z_{2026}$.`, {
      answer: cx(-1, '-sqrt(3)'),
      hints: [L`$e^{in\pi/3}$ ne dépend que du reste de $n$ modulo 6.`],
      solution: L`$2\,026=6\times337+4$, donc $z_{2026}=2e^{4i\pi/3}=2\left(-\frac12-\frac{\sqrt3}2i\right)=-1-i\sqrt3$.`,
    }),
    q('4', 0.75, ['geo.2'], L`Quelle transformation associe $M_{n+1}$ à $M_n$ ? Quelle est la nature du triangle $OM_0M_1$ ?`, {
      answer: choix(['équilatéral', 'rectangle isocèle', 'isocèle non équilatéral'], 0),
      hints: [L`$z\mapsto e^{i\theta}z$ est une rotation de centre $O$.`],
      solution: L`$M_{n+1}$ est l'image de $M_n$ par la rotation de centre $O$ et d'angle $\frac\pi3$. Donc $OM_0=OM_1=2$ et $\widehat{M_0OM_1}=\frac\pi3$ : le triangle $OM_0M_1$ est équilatéral.`,
    }),
    q('5', 0.75, ['geo.2', 'alg.3'], L`Les points $M_0,M_1,\dots,M_5$ forment un hexagone régulier. Calculer son périmètre.`, {
      answer: nb(12),
      hints: [L`Calcule $M_0M_1=|z_1-z_0|$.`],
      solution: L`$M_0M_1=|2a-2|=2|a-1|=2\left|-\frac12+\frac{\sqrt3}2i\right|=2$ ; le périmètre vaut $6\times2=12$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Un QCM comporte 10 questions indépendantes ; chacune propose 4 réponses dont une seule est juste. Un candidat répond au hasard à chaque question. On note $X$ le nombre de réponses justes.`, [
    q('1', 0.75, ['alg.7'], L`Quelle est la loi de $X$ ? Calculer $P(X=3)$ à $10^{-3}$ près.`, {
      answer: nb('120*(1/4)^3*(3/4)^7'),
      hints: [L`$X\sim\mathcal B\left(10\,;\frac14\right)$ et $\binom{10}{3}=120$.`],
      solution: L`10 épreuves indépendantes à deux issues, succès de probabilité $\frac14$ : $X\sim\mathcal B\left(10\,;\frac14\right)$. $P(X=3)=120\left(\frac14\right)^3\left(\frac34\right)^7\approx0{,}250$.`,
    }),
    q('2', 0.75, ['alg.7'], L`Calculer la probabilité d'avoir au moins une réponse juste.`, {
      answer: nb('1-(3/4)^10'),
      hints: [L`Événement contraire : aucune réponse juste.`],
      solution: L`$P(X\ge1)=1-\left(\frac34\right)^{10}\approx0{,}944$.`,
    }),
    q('3', 0.5, ['alg.7'], L`Calculer $E(X)$.`, {
      answer: nb('2.5'),
      hints: [L`$E(X)=np$.`],
      solution: L`$E(X)=10\times\frac14=2{,}5$.`,
    }),
    q('4', 1, ['alg.7'], L`Une réponse juste rapporte 2 points, une réponse fausse en retire 0,5. Exprimer la note $N$ en fonction de $X$, puis calculer $E(N)$.`, {
      answer: nb('1.25'),
      hints: [L`$N=2X-0{,}5(10-X)$ ; utilise $E(aX+b)=aE(X)+b$.`],
      solution: L`$N=2X-0{,}5(10-X)=2{,}5X-5$, donc $E(N)=2{,}5\times2{,}5-5=1{,}25$ point : répondre au hasard rapporte peu.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Dans un repère orthonormé, on considère le point $\Omega(3\,;1)$ et la droite $D$ d'équation $x-y+2=0$. On note $\mathcal C$ le cercle de centre $\Omega$ tangent à $D$.`, [
    q('1', 1, ['geo.5'], L`Calculer le rayon $R$ de $\mathcal C$.`, {
      answer: nb('2sqrt(2)'),
      hints: [L`Le rayon est la distance de $\Omega$ à la droite tangente.`],
      solution: L`$R=d(\Omega,D)=\dfrac{|3-1+2|}{\sqrt{1+1}}=\dfrac4{\sqrt2}=2\sqrt2$.`,
    }),
    q('2', 0.5, ['geo.5'], L`Écrire une équation de $\mathcal C$ sous la forme $x^2+y^2+px+qy+r=0$.`, {
      answer: nbs(['$p=$', '$q=$', '$r=$'], [-6, -2, 2]),
      hints: [L`$(x-3)^2+(y-1)^2=R^2$, puis développe.`],
      solution: L`$(x-3)^2+(y-1)^2=8\iff x^2+y^2-6x-2y+2=0$.`,
    }),
    q('3', 1, ['geo.5', 'geo.1'], L`Déterminer les coordonnées du point de contact $T$ de $\mathcal C$ et de $D$.`, {
      answer: nbs(['$x_T=$', '$y_T=$'], [1, 3]),
      hints: [L`$T$ est le projeté orthogonal de $\Omega$ sur $D$ : il est sur la droite passant par $\Omega$ dirigée par le vecteur normal $(1\,;-1)$.`],
      solution: L`Les points $(3+t\,;1-t)$ décrivent la perpendiculaire à $D$ en $\Omega$. Dans $D$ : $3+t-1+t+2=0$, $t=-2$ : $T(1\,;3)$. Vérification : $\Omega T=\sqrt{4+4}=2\sqrt2$.`,
    }),
    q('4', 0.5, ['geo.5'], L`Déterminer le réel $m\ne2$ tel que la droite d'équation $x-y+m=0$ soit aussi tangente à $\mathcal C$.`, {
      answer: nb(-6),
      hints: [L`La droite est tangente si et seulement si sa distance à $\Omega$ vaut $R$.`],
      solution: L`$\dfrac{|3-1+m|}{\sqrt2}=2\sqrt2\iff|m+2|=4\iff m=2$ ou $m=-6$. La valeur cherchée est $m=-6$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`Pour tout entier naturel $n$, on pose $J_n=\displaystyle\int_1^e(\ln x)^n\,dx$ (avec $J_0=\displaystyle\int_1^e1\,dx$). On note $h$ la fonction définie sur $]0\,;+\infty[$ par $h(x)=(\ln x)^2$.`,
    [
      q('A.1', 0.25, ['ana.2', 'ana.3'], L`On pose $g(x)=x\ln x-x$. Calculer $g'(x)$.`, {
        answer: expr('ln(x)', { domain: [0.5, 4], label: "$g'(x)=$" }),
        hints: [L`Dérive $x\ln x$ comme un produit.`],
        solution: L`$g'(x)=\ln x+x\times\frac1x-1=\ln x$ : $g$ est une primitive de $\ln$.`,
      }),
      q('A.2', 0.5, ['ana.4'], L`En déduire $J_1$.`, {
        answer: nb(1),
        hints: [L`$J_1=g(e)-g(1)$.`],
        solution: L`$J_1=g(e)-g(1)=(e-e)-(0-1)=1$.`,
      }),
      q('A.3', 0.25, ['ana.4'], L`Calculer $J_0$.`, {
        answer: nb('e-1'),
        hints: [L`Intègre la constante 1 sur $[1\,;e]$.`],
        solution: L`$J_0=e-1$.`,
      }),
      q('B.1', 0.5, ['ana.2', 'ana.3'], L`Calculer $h'(x)$.`, {
        answer: expr('2ln(x)/x', { domain: [0.5, 4], label: "$h'(x)=$" }),
        hints: [L`$(u^2)'=2u'u$ avec $u=\ln x$.`],
        solution: L`$h'(x)=2\times\frac1x\times\ln x=\dfrac{2\ln x}{x}$.`,
      }),
      q('B.2', 0.75, ['ana.6'], L`En déduire les variations de $h$ sur $]0\,;+\infty[$ et son minimum.`, {
        solution: L`$h'(x)$ a le signe de $\ln x$ : $h$ décroît sur $]0\,;1]$, croît sur $[1\,;+\infty[$ ; son minimum est $h(1)=0$.`,
      }),
      q('B.3', 0.75, ['ana.1', 'ana.3'], L`Déterminer la limite de $h$ en $+\infty$, puis celle de $\dfrac{h(x)}{x}$. Interpréter.`, {
        answer: choix([L`branche parabolique de direction $(Ox)$`, L`branche parabolique de direction $(Oy)$`, L`asymptote oblique`], 0),
        hints: [L`Avec $X=\sqrt x$ : $\dfrac{(\ln x)^2}{x}=4\left(\dfrac{\ln X}{X}\right)^2$.`],
        solution: L`$\ln x\to+\infty$ donc $h\to+\infty$. $\dfrac{h(x)}x=4\left(\dfrac{\ln X}{X}\right)^2$ avec $X=\sqrt x\to+\infty$, et $\dfrac{\ln X}X\to0$, donc $\dfrac{h(x)}x\to0$ : branche parabolique de direction $(Ox)$.`,
      }),
      q('B.4', 0.75, ['ana.2', 'ana.6'], L`Montrer que $h''(x)=\dfrac{2(1-\ln x)}{x^2}$.`, {
        answer: expr('2(1-ln(x))/x^2', { domain: [0.5, 4], label: "$h''(x)=$" }),
        hints: [L`Dérive le quotient $\dfrac{2\ln x}{x}$.`],
        solution: L`$h''(x)=\dfrac{\frac2x\times x-2\ln x}{x^2}=\dfrac{2(1-\ln x)}{x^2}$.`,
      }),
      q('B.5', 0.25, ['ana.6'], L`En déduire l'abscisse du point d'inflexion de la courbe de $h$.`, {
        answer: nb('e'),
        hints: [L`$h''$ change de signe là où $\ln x=1$.`],
        solution: L`$h''(x)$ a le signe de $1-\ln x$ : positif sur $]0\,;e[$, négatif ensuite. Le point d'abscisse $e$ est un point d'inflexion.`,
      }),
      q('B.6', 0.5, ['ana.2'], L`Déterminer une équation de la tangente à la courbe de $h$ au point d'abscisse $e$. Donner $y=\ldots$`, {
        answer: expr('2x/e-1', { label: '$y=$' }),
        hints: [L`Calcule $h(e)$ et $h'(e)$.`],
        solution: L`$y=\frac2e(x-e)+1=\frac2ex-1$.`,
      }),
      q('B.7', 0.5, ['ana.6'], L`Tracer la courbe de $h$ et sa tangente au point d'abscisse $e$ ; hachurer le domaine limité par la courbe, l'axe des abscisses et les droites $x=1$ et $x=e$.`, {
        solution: L`Minimum $(1\,;0)$ avec tangente horizontale, $h(e)=1$, inflexion en $e$ où la tangente $y=\frac2ex-1$ traverse la courbe ; en 0, $h\to+\infty$ (asymptote verticale) ; branche parabolique de direction $(Ox)$. Le domaine est entre la courbe et l'axe des abscisses pour $1\le x\le e$.`,
      }),
      q('C.1', 1.25, ['ana.4', 'alg.4'], L`À l'aide d'une intégration par parties, montrer que, pour tout $n$, $J_{n+1}=e-(n+1)J_n$.`, {
        solution: L`Avec $u=(\ln x)^{n+1}$, $v'=1$ : $u'=\frac{(n+1)(\ln x)^n}{x}$, $v=x$.
$J_{n+1}=\left[x(\ln x)^{n+1}\right]_1^e-\displaystyle\int_1^e(n+1)(\ln x)^n\,dx=e-(n+1)J_n$.`,
      }),
      q('C.2', 0.75, ['ana.4'], L`En déduire $J_2$. Que représente ce nombre pour la courbe de $h$ ?`, {
        answer: nb('e-2'),
        hints: [L`Applique la relation avec $n=1$.`],
        solution: L`$J_2=e-2J_1=e-2\approx0{,}718$. C'est l'aire, en unités d'aire, du domaine limité par la courbe de $h$, l'axe des abscisses et les droites $x=1$ et $x=e$ ($h\ge0$).`,
      }),
      q('C.3', 0.25, ['ana.4'], L`Calculer $J_3$.`, {
        answer: nb('6-2e'),
        hints: [L`Applique la relation avec $n=2$.`],
        solution: L`$J_3=e-3J_2=e-3e+6=6-2e\approx0{,}563$.`,
      }),
      q('C.4', 1, ['ana.4', 'alg.4'], L`Montrer que, pour tout $n$, $J_n\ge0$ et que la suite $(J_n)$ est décroissante.`, {
        solution: L`Sur $[1\,;e]$, $0\le\ln x\le1$, donc $(\ln x)^n\ge0$ et $(\ln x)^{n+1}\le(\ln x)^n$. Par positivité de l'intégrale, $J_n\ge0$ et $J_{n+1}\le J_n$.`,
      }),
      q('C.5', 1.25, ['alg.4', 'ana.1'], L`En utilisant $J_{n+1}\ge0$ et la relation de la question C.1, montrer que $0\le J_n\le\dfrac{e}{n+1}$. En déduire la limite de $(J_n)$.`, {
        answer: nb(0),
        hints: [L`$J_{n+1}=e-(n+1)J_n\ge0$ : isole $J_n$.`],
        solution: L`$e-(n+1)J_n=J_{n+1}\ge0$, donc $J_n\le\dfrac{e}{n+1}$. Avec $J_n\ge0$ et $\frac{e}{n+1}\to0$, le théorème des gendarmes donne $\lim J_n=0$.`,
      }),
      q('C.6', 0.5, ['alg.4', 'ana.1'], L`Montrer que $\lim\limits_{n\to+\infty}nJ_n=e$.`, {
        solution: L`D'après C.1, $(n+1)J_n=e-J_{n+1}$, et $J_{n+1}\to0$ (C.5), donc $(n+1)J_n\to e$. Puis $nJ_n=(n+1)J_n-J_n\to e-0=e$.`,
      }),
    ],
    { 0: 'Partie A : une primitive du logarithme', 3: 'Partie B : étude de h', 10: 'Partie C : la suite (Jₙ)' },
  ),
])
