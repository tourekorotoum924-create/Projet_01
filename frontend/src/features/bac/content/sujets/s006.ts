import { L, choix, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S006 = sujet(6, 'Barycentres, loi exponentielle et fonction exponentielle', 1, [
  partie('Exercice 1', 5, L`Dans un repère orthonormé, on considère les points $A(0\,;0)$, $B(4\,;0)$ et $C(0\,;2)$.`, [
    q('1', 1, ['geo.4'], L`Déterminer les coordonnées du barycentre $G$ de $(A,1)$ et $(B,3)$.`, {
      answer: nbs(['$x_G=$', '$y_G=$'], [3, 0]),
      hints: [L`$\overrightarrow{AG}=\dfrac{3}{1+3}\overrightarrow{AB}$.`],
      solution: L`$\overrightarrow{AG}=\frac34\overrightarrow{AB}=\frac34(4\,;0)=(3\,;0)$ : $G(3\,;0)$.`,
    }),
    q('2', 1, ['geo.4', 'geo.1'], L`On admet que, pour tout point $M$, $MA^2+3MB^2=4MG^2+12$. Déterminer l'ensemble $\Gamma$ des points $M$ tels que $MA^2+3MB^2=28$. Donner son rayon.`, {
      answer: nb(2),
      hints: [L`Remplace $MA^2+3MB^2$ par $4MG^2+12$ et isole $MG^2$.`],
      solution: L`$4MG^2+12=28\iff MG^2=4\iff MG=2$ : $\Gamma$ est le cercle de centre $G(3\,;0)$ et de rayon 2.
(Vérification de l'égalité admise : $GA^2+3GB^2=9+3\times1=12$.)`,
    }),
    q('3', 1.5, ['geo.1'], L`Calculer $\cos\widehat{ABC}$.`, {
      answer: nb('2/sqrt(5)'),
      hints: [L`$\overrightarrow{BA}\cdot\overrightarrow{BC}=BA\times BC\times\cos\widehat{ABC}$, avec $\overrightarrow{BA}(-4\,;0)$ et $\overrightarrow{BC}(-4\,;2)$.`],
      solution: L`$\overrightarrow{BA}\cdot\overrightarrow{BC}=16$, $BA=4$, $BC=\sqrt{20}=2\sqrt5$. Donc $\cos\widehat{ABC}=\dfrac{16}{4\times2\sqrt5}=\dfrac{2}{\sqrt5}\approx0{,}894$.`,
    }),
    q('4', 1.5, ['geo.1', 'geo.5'], L`Déterminer une équation de l'ensemble des points $M(x\,;y)$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$, sous la forme $x^2+y^2+px+qy+r=0$.`, {
      answer: nbs(['$p=$', '$q=$', '$r=$'], [-4, 0, 0]),
      hints: [L`$\overrightarrow{MA}(-x\,;-y)$ et $\overrightarrow{MB}(4-x\,;-y)$.`],
      solution: L`$\overrightarrow{MA}\cdot\overrightarrow{MB}=-x(4-x)+y^2=x^2-4x+y^2=0$ : $p=-4$, $q=0$, $r=0$. C'est le cercle de diamètre $[AB]$ (centre $(2\,;0)$, rayon 2).`,
    }),
  ]),

  partie('Exercice 2', 5, L`La durée de vie, en mois, d'un composant électronique est une variable aléatoire $X$ qui suit la loi exponentielle de paramètre $\lambda=0{,}02$. On rappelle que $P(X\le t)=1-e^{-\lambda t}$ pour $t\ge0$.`, [
    q('1', 1, ['alg.9'], L`Calculer la probabilité qu'un composant tombe en panne avant 50 mois.`, {
      answer: nb('1-e^(-1)'),
      hints: [L`Calcule $\lambda t$ pour $t=50$.`],
      solution: L`$P(X\le50)=1-e^{-0{,}02\times50}=1-e^{-1}\approx0{,}632$.`,
    }),
    q('2', 1, ['alg.9'], L`Calculer la probabilité qu'un composant fonctionne plus de 100 mois.`, {
      answer: nb('e^(-2)'),
      hints: [L`Passe à l'événement contraire de $X\le100$.`],
      solution: L`$P(X>100)=1-P(X\le100)=e^{-2}\approx0{,}135$.`,
    }),
    q('3', 0.5, ['alg.9'], L`Quelle est la durée de vie moyenne d'un composant ?`, {
      answer: nb(50),
      hints: [L`Pour une loi exponentielle, $E(X)=\frac1\lambda$.`],
      solution: L`$E(X)=\dfrac1{0{,}02}=50$ mois.`,
    }),
    q('4', 1.5, ['alg.9'], L`Un composant fonctionne encore après 50 mois. Quelle est la probabilité qu'il fonctionne encore après 150 mois ?`, {
      answer: nb('e^(-2)'),
      hints: [L`Écris la probabilité conditionnelle : $P_{X>50}(X>150)=\dfrac{P(X>150)}{P(X>50)}$.`, L`La loi exponentielle est « sans mémoire ».`],
      solution: L`$P_{X>50}(X>150)=\dfrac{P(X>150)}{P(X>50)}=\dfrac{e^{-3}}{e^{-1}}=e^{-2}\approx0{,}135$ (absence de mémoire).`,
    }),
    q('5', 1, ['alg.9', 'ana.3'], L`Déterminer la durée $m$ telle que $P(X\le m)=\frac12$.`, {
      answer: nb('50ln(2)'),
      hints: [L`Résous $e^{-0{,}02m}=\frac12$ en appliquant $\ln$.`],
      solution: L`$1-e^{-0{,}02m}=\frac12\iff e^{-0{,}02m}=\frac12\iff-0{,}02m=-\ln2\iff m=50\ln2\approx34{,}7$ mois.`,
    }),
  ]),

  partie('Problème', 10, L`Soit $f$ la fonction définie sur $\mathbb R$ par $f(x)=(2-x)e^{x}$, et $\mathcal C$ sa courbe dans un repère orthonormé.`, [
    q('1', 1.5, ['ana.1', 'ana.3'], L`Déterminer les limites de $f$ en $-\infty$ et en $+\infty$.`, {
      answer: choix([L`$0$ en $-\infty$ et $-\infty$ en $+\infty$`, L`$-\infty$ en $-\infty$ et $+\infty$ en $+\infty$`, L`$0$ en $-\infty$ et $+\infty$ en $+\infty$`], 0),
      hints: [L`En $-\infty$ : $f(x)=2e^x-xe^x$ et $xe^x\to0$.`],
      solution: L`En $-\infty$ : $e^x\to0$ et $xe^x\to0$ (croissances comparées), donc $f(x)\to0$ : l'axe des abscisses est asymptote. En $+\infty$ : $2-x\to-\infty$ et $e^x\to+\infty$, donc $f(x)\to-\infty$.`,
    }),
    q('2', 1, ['ana.2', 'ana.3'], L`Calculer $f'(x)$.`, {
      answer: expr('(1-x)e^x', { label: "$f'(x)=$" }),
      hints: [L`Dérivée d'un produit, avec $(e^x)'=e^x$.`],
      solution: L`$f'(x)=-e^x+(2-x)e^x=(1-x)e^x$.`,
    }),
    q('3', 1.5, ['ana.6'], L`Dresser le tableau de variations de $f$ et donner son maximum.`, {
      answer: nb('e'),
      hints: [L`$e^x>0$ : $f'(x)$ a le signe de $1-x$.`],
      solution: L`$f$ est croissante sur $]-\infty\,;1]$, décroissante sur $[1\,;+\infty[$ ; son maximum est $f(1)=e$.`,
    }),
    q('4', 0.5, ['ana.3'], L`Résoudre $f(x)=0$.`, {
      answer: nb(2),
      hints: [L`Une exponentielle ne s'annule jamais.`],
      solution: L`$e^x>0$, donc $f(x)=0\iff2-x=0\iff x=2$.`,
    }),
    q('5', 1, ['ana.2'], L`Déterminer une équation de la tangente $T$ à $\mathcal C$ au point d'abscisse 0. Donner $y=\ldots$`, {
      answer: expr('x+2', { label: '$y=$' }),
      hints: [L`Calcule $f(0)$ et $f'(0)$.`],
      solution: L`$f(0)=2$ et $f'(0)=1$ : $T$ : $y=x+2$.`,
    }),
    q('6', 1.5, ['ana.6'], L`Calculer $f''(x)$ et donner l'abscisse du point d'inflexion de $\mathcal C$.`, {
      answer: nb(0),
      hints: [L`Dérive $f'(x)=(1-x)e^x$ ; étudie le signe de $f''$.`],
      solution: L`$f''(x)=-e^x+(1-x)e^x=-xe^x$, qui s'annule en changeant de signe en 0 : le point d'abscisse 0 est un point d'inflexion ; $\mathcal C$ y traverse sa tangente $T$.`,
    }),
    q('7', 1.5, ['ana.4'], L`Déterminer les réels $a$ et $b$ tels que $F(x)=(ax+b)e^x$ soit une primitive de $f$.`, {
      answer: nbs(['$a=$', '$b=$'], [-1, 3]),
      hints: [L`$F'(x)=(ax+a+b)e^x$ ; identifie avec $(-x+2)e^x$.`],
      solution: L`$F'(x)=ae^x+(ax+b)e^x=(ax+a+b)e^x$. On veut $a=-1$ et $a+b=2$ : $b=3$. $F(x)=(3-x)e^x$.`,
    }),
    q('8', 1, ['ana.4'], L`Calculer l'aire, en unités d'aire, du domaine limité par $\mathcal C$, l'axe des abscisses et les droites $x=0$ et $x=2$.`, {
      answer: nb('e^2-3'),
      hints: [L`Sur $[0\,;2]$, $f\ge0$ : l'aire vaut $F(2)-F(0)$.`],
      solution: L`Sur $[0\,;2]$, $f(x)\ge0$. $\mathcal A=F(2)-F(0)=e^2-3\approx4{,}39$ unités d'aire.`,
    }),
    q('9', 0.5, ['ana.4'], L`Calculer la valeur moyenne de $f$ sur $[0\,;2]$.`, {
      answer: nb('(e^2-3)/2'),
      hints: [L`Valeur moyenne : $\dfrac1{b-a}\displaystyle\int_a^bf(x)\,dx$.`],
      solution: L`$\mu=\dfrac1{2-0}\displaystyle\int_0^2f(x)\,dx=\dfrac{e^2-3}2\approx2{,}19$.`,
    }),
  ]),
], 120)
