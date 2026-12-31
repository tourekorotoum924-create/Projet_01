import { L, cx, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S050 = sujet(50, 'Bac blanc : le nombre 1001 et les tranches de trois chiffres, relation de Leibniz pour trois points, équation à coefficients complexes et sinus hyperbolique', 2, [
  partie('Exercice 1', 4, L`Abdoulaye remarque que $1001=7\times11\times13$ et cherche à en tirer des critères de divisibilité.`, [
    q('1', 0.75, ['arith.5'], L`Démontrer que $10^3\equiv-1$ modulo 7, modulo 11 et modulo 13.`, {
      solution: L`$10^3+1=1001$ est divisible par 7, 11 et 13.`,
    }),
    q('2', 1, ['arith.7', 'arith.5'], L`Un entier s'écrit en base dix $N=\overline{t_k\ldots t_1t_0}$ par tranches de trois chiffres : $N=t_0+t_1\times10^3+t_2\times10^6+\cdots$ Démontrer que $N\equiv t_0-t_1+t_2-\cdots$ modulo 7, 11 et 13.`, {
      solution: L`Modulo $m\in\{7,11,13\}$, $10^{3j}=(10^3)^j\equiv(-1)^j$, donc $N\equiv\sum(-1)^jt_j$.`,
    }),
    q('3', 1, ['arith.5', 'arith.1'], L`Appliquer ce critère à $N=123\,456\,789$ : démontrer que $N$ n'est divisible ni par 7, ni par 11, ni par 13, et donner son reste dans la division par 13.`, {
      answer: nb(1),
      hints: [L`$789-456+123=456$ ; cherche le reste de 456 dans chaque division.`],
      solution: L`$N\equiv456$ modulo 7, 11 et 13. $456=7\times65+1=11\times41+5=13\times35+1$ : les restes 1, 5 et 1 sont non nuls, donc $N$ n'est divisible par aucun des trois. Le reste modulo 13 est 1.`,
    }),
    q('4', 0.75, ['arith.7', 'arith.4'], L`Pour un entier $b\ge2$, démontrer que le nombre qui s'écrit $1001$ en base $b$ n'est jamais premier.`, {
      solution: L`Il vaut $b^3+1=(b+1)(b^2-b+1)$, avec $b+1\ge3$ et $b^2-b+1=b(b-1)+1\ge3$ : deux facteurs strictement compris entre 1 et le nombre, donc il n'est pas premier.`,
    }),
    q('5', 0.5, ['arith.7', 'arith.1'], L`Démontrer que tout nombre qui s'écrit $\overline{ababab}$ en base dix est divisible par 7. Donner le quotient de $10\,101$ par 7.`, {
      answer: nb(1443),
      hints: [L`$\overline{ababab}=\overline{ab}\times10\,101$.`],
      solution: L`$\overline{ababab}=\overline{ab}\times(10^4+10^2+1)$ et $10\,101=7\times1\,443$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Dans un repère orthonormé, on considère $A(0\,;3)$, $B(-3\,;0)$, $C(3\,;0)$ et $G$ l'isobarycentre de $A$, $B$, $C$.`, [
    q('1', 0.5, ['geo.4'], L`Calculer les coordonnées de $G$.`, {
      answer: nbs(['$x_G=$', '$y_G=$'], [0, 1]),
      hints: [L`Moyenne des coordonnées.`],
      solution: L`$G(0\,;1)$.`,
    }),
    q('2', 1, ['geo.4', 'geo.1'], L`Démontrer que, pour tout point $M$, $MA^2+MB^2+MC^2=3MG^2+GA^2+GB^2+GC^2$.`, {
      hints: [L`Écris $\overrightarrow{MA}=\overrightarrow{MG}+\overrightarrow{GA}$ et utilise $\overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}=\vec0$.`],
      solution: L`$MA^2=MG^2+2\overrightarrow{MG}\cdot\overrightarrow{GA}+GA^2$, et de même pour $B$ et $C$. En additionnant, le terme $2\overrightarrow{MG}\cdot\left(\overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}\right)$ est nul.`,
    }),
    q('3', 0.5, ['geo.1'], L`Calculer $GA^2+GB^2+GC^2$.`, {
      answer: nb(24),
      hints: [L`$GA^2=4$.`],
      solution: L`$4+(9+1)+(9+1)=24$.`,
    }),
    q('4', 0.5, ['geo.5', 'geo.4'], L`Déterminer l'ensemble $\Gamma$ des points $M$ tels que $MA^2+MB^2+MC^2=36$ ; donner son rayon.`, {
      answer: nb(2),
      hints: [L`Utilise les questions 2 et 3.`],
      solution: L`$3MG^2=12$, $MG=2$ : cercle de centre $G$ et de rayon 2.`,
    }),
    q('5', 0.5, ['geo.5'], L`Déterminer les abscisses des points d'intersection de $\Gamma$ avec l'axe des abscisses.`, {
      answer: nbs(['', ''], ['-sqrt(3)', 'sqrt(3)'], true),
      hints: [L`Un point $(x\,;0)$ est sur $\Gamma$ si $x^2+1=4$.`],
      solution: L`$x^2+(0-1)^2=4$ : $x=\pm\sqrt3$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`On considère l'équation $(E)$ : $z^2-(3+i)z+4+3i=0$ dans $\mathbb C$.`, [
    q('1', 0.5, ['alg.2'], L`Calculer le discriminant $\Delta$ et vérifier que $(1-3i)^2=\Delta$.`, {
      answer: cx(-8, -6),
      hints: [L`$(3+i)^2=8+6i$.`],
      solution: L`$\Delta=8+6i-16-12i=-8-6i$ et $(1-3i)^2=1-6i-9=-8-6i$.`,
    }),
    q('2', 0.75, ['alg.2'], L`Résoudre $(E)$. Donner la solution $a$ de partie imaginaire positive.`, {
      answer: cx(1, 2),
      hints: [L`$z=\frac{3+i\pm(1-3i)}2$.`],
      solution: L`$z_1=\frac{4-2i}2=2-i$ et $z_2=\frac{2+4i}2=1+2i$. Donc $a=1+2i$ et $b=2-i$.`,
    }),
    q('3', 0.75, ['alg.2', 'geo.2'], L`Soit $A$ et $B$ d'affixes $a=1+2i$ et $b=2-i$. Calculer $\dfrac ba$ et en déduire la nature du triangle $OAB$.`, {
      answer: cx(0, -1),
      hints: [L`Multiplie par le conjugué du dénominateur.`],
      solution: L`$\frac ba=\frac{(2-i)(1-2i)}5=\frac{-5i}5=-i$ : $OB=OA$ et $(\overrightarrow{OA},\overrightarrow{OB})=-\frac\pi2$. $OAB$ est rectangle isocèle en $O$.`,
    }),
    q('4', 0.5, ['alg.2', 'geo.2'], L`Déterminer l'affixe de $D$ tel que $OADB$ soit un carré.`, {
      answer: cx(3, 1),
      hints: [L`$\overrightarrow{OD}=\overrightarrow{OA}+\overrightarrow{OB}$.`],
      solution: L`$OADB$ est un parallélogramme à angle droit et côtés égaux : $d=a+b=3+i$. (C'est aussi la somme des racines.)`,
    }),
    q('5', 0.5, ['alg.2', 'geo.5'], L`Déterminer l'ensemble des points $M$ d'affixe $z$ tels que $|z-a|=|z-b|$. Démontrer qu'il passe par $O$ et par $D$, et donner son équation.`, {
      answer: expr('x/3', { label: '$y=$' }),
      hints: [L`C'est la médiatrice de $[AB]$.`],
      solution: L`C'est la médiatrice de $[AB]$. Elle passe par $O$ car $OA=OB$ et par $D$ car $DA=OB=OA=DB$ (carré). Droite $(OD)$ : $y=\frac x3$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On étudie l'équation différentielle $(E)$ : $y''-y=0$, puis la fonction $f$ solution de $(E)$ telle que $f(0)=0$ et $f'(0)=1$.`,
    [
      q('A.1', 0.25, ['ana.5'], L`Vérifier que $x\mapsto e^x$ et $x\mapsto e^{-x}$ sont solutions de $(E)$. On admet que les solutions sont les fonctions $x\mapsto\lambda e^x+\mu e^{-x}$.`, {
        solution: L`$(e^x)''=e^x$ et $(e^{-x})''=e^{-x}$.`,
      }),
      q('A.2', 0.75, ['ana.5', 'ana.3'], L`Déterminer $f$.`, {
        answer: expr('(e^x-e^(-x))/2', { label: '$f(x)=$' }),
        hints: [L`$\lambda+\mu=0$ et $\lambda-\mu=1$.`],
        solution: L`$\lambda=\frac12$, $\mu=-\frac12$ : $f(x)=\frac{e^x-e^{-x}}2$ (sinus hyperbolique).`,
      }),
      q('B.1', 0.5, ['ana.6'], L`Démontrer que $f$ est impaire.`, {
        solution: L`$f(-x)=\frac{e^{-x}-e^x}2=-f(x)$, et $\mathbb R$ est symétrique par rapport à 0.`,
      }),
      q('B.2', 0.5, ['ana.2', 'ana.3'], L`Calculer $f'(x)$ et en déduire le sens de variation de $f$.`, {
        answer: expr('(e^x+e^(-x))/2', { label: "$f'(x)=$" }),
        hints: [L`La dérivée de $e^{-x}$ est $-e^{-x}$.`],
        solution: L`$f'(x)=\frac{e^x+e^{-x}}2>0$ : $f$ est strictement croissante sur $\mathbb R$.`,
      }),
      q('B.3', 0.5, ['ana.1', 'ana.3'], L`Déterminer les limites de $f$ en $+\infty$ et en $-\infty$.`, {
        solution: L`En $+\infty$ : $e^x\to+\infty$, $e^{-x}\to0$, $f\to+\infty$ ; par imparité, $f\to-\infty$ en $-\infty$.`,
      }),
      q('B.4', 0.5, ['ana.6', 'ana.2'], L`Étudier la convexité de $f$ (on utilisera $(E)$). Donner la tangente $T$ en $O$.`, {
        answer: expr('x', { label: '$T$ : $y=$' }),
        hints: [L`$f''=f$.`],
        solution: L`$f''=f$ est du signe de $x$ : $f$ est concave sur $]-\infty\,;0]$ et convexe sur $[0\,;+\infty[$, $O$ est un point d'inflexion. $T$ : $y=f'(0)x=x$.`,
      }),
      q('B.5', 1, ['ana.6'], L`Démontrer que $f(x)\ge x$ pour tout $x\ge0$.`, {
        solution: L`$h(x)=f(x)-x$ : $h'(x)=\frac{e^x+e^{-x}}2-1=\frac{(e^{x/2}-e^{-x/2})^2}2\ge0$ et $h(0)=0$, donc $h\ge0$ sur $[0\,;+\infty[$.`,
      }),
      q('B.6', 1, ['ana.6'], L`En étudiant $k(x)=f(x)-x-\dfrac{x^3}6$ et ses deux premières dérivées, démontrer que $f(x)\ge x+\dfrac{x^3}6$ pour tout $x\ge0$.`, {
        hints: [L`$k''(x)=f(x)-x$ ; utilise B.5.`],
        solution: L`$k'(x)=f'(x)-1-\frac{x^2}2$ et $k''(x)=f(x)-x\ge0$ (B.5). $k'$ croît depuis $k'(0)=0$ : $k'\ge0$ ; $k$ croît depuis $k(0)=0$ : $k\ge0$.`,
      }),
      q('B.7', 0.5, ['ana.6'], L`Tracer $T$ et la courbe $\mathcal C$ de $f$.`, {
        solution: L`Courbe symétrique par rapport à $O$, tangente à $y=x$ en $O$, au-dessus de $T$ pour $x>0$ et au-dessous pour $x<0$ ; $f(1)\approx1{,}18$, $f(2)\approx3{,}63$.`,
      }),
      q('C.1', 0.5, ['ana.1'], L`Justifier que $f$ admet une réciproque $g$ définie sur $\mathbb R$.`, {
        solution: L`$f$ est continue, strictement croissante, de limites $-\infty$ et $+\infty$ : c'est une bijection de $\mathbb R$ sur $\mathbb R$.`,
      }),
      q('C.2', 1, ['ana.3', 'alg.1'], L`Soit $y\in\mathbb R$. En posant $X=e^x$, résoudre $f(x)=y$ et en déduire l'expression de $g(y)$.`, {
        answer: expr('ln(x+sqrt(x^2+1))', { label: '$g(x)=$' }),
        hints: [L`On obtient $X^2-2yX-1=0$ ; une seule racine est positive.`],
        solution: L`$e^x-e^{-x}=2y\iff X^2-2yX-1=0$. Le produit des racines vaut $-1$ : une seule est positive, $X=y+\sqrt{y^2+1}$. Donc $g(y)=\ln\left(y+\sqrt{y^2+1}\right)$.`,
      }),
      q('C.3', 0.5, ['ana.2'], L`Calculer $g'(x)$ et simplifier.`, {
        answer: expr('1/sqrt(x^2+1)', { label: "$g'(x)=$" }),
        hints: [L`Dérive $u=x+\sqrt{x^2+1}$ puis factorise $u'$ par $u$.`],
        solution: L`$u'=1+\frac x{\sqrt{x^2+1}}=\frac{u}{\sqrt{x^2+1}}$, donc $g'=\frac{u'}u=\frac1{\sqrt{x^2+1}}$.`,
      }),
      q('C.4', 0.5, ['ana.4'], L`En déduire $\displaystyle\int_0^1\frac{dx}{\sqrt{x^2+1}}$.`, {
        answer: nb('ln(1+sqrt(2))'),
        hints: [L`$g$ est une primitive de l'intégrande.`],
        solution: L`$g(1)-g(0)=\ln(1+\sqrt2)\approx0{,}881$.`,
      }),
      q('C.5', 1, ['ana.3', 'ana.2'], L`Démontrer que $f'(x)^2-f(x)^2=1$ pour tout $x$. Retrouver alors $g'(x)$ par la formule de dérivation d'une réciproque.`, {
        solution: L`$\left(\frac{e^x+e^{-x}}2\right)^2-\left(\frac{e^x-e^{-x}}2\right)^2=\frac{4}{4}=1$. Avec $f'>0$ : $f'(t)=\sqrt{1+f(t)^2}$. Donc $g'(x)=\frac1{f'(g(x))}=\frac1{\sqrt{1+x^2}}$.`,
      }),
      q('C.6', 1, ['ana.1', 'ana.6'], L`Démontrer que $0\le g(x)\le x$ pour tout $x\ge0$.`, {
        solution: L`$g$ est croissante (réciproque d'une fonction croissante) et $g(0)=0$, donc $g(x)\ge0$ pour $x\ge0$. Avec B.5 appliqué à $g(x)\ge0$ : $x=f(g(x))\ge g(x)$.`,
      }),
    ],
    { 0: 'Partie A : l’équation différentielle', 2: 'Partie B : étude de f', 9: 'Partie C : la fonction réciproque' },
  ),
])
