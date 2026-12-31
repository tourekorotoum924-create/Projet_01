import { L, choix, cx, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S002 = sujet(2, 'Complexes, géométrie dans l’espace et exponentielle', 2, [
  partie('Exercice 1', 5, L`Le plan complexe est rapporté à un repère orthonormé direct $(O\,;\vec u,\vec v)$.`, [
    q('1', 1.5, ['alg.2'], L`Résoudre dans $\mathbb C$ l'équation $z^2-2z+4=0$. Donner la solution $z_1$ de partie imaginaire positive.`, {
      answer: cx(1, 'sqrt(3)'),
      hints: [L`Calcule le discriminant $\Delta$ : il est négatif.`, L`Si $\Delta=-d$ avec $d>0$, les solutions sont $\dfrac{-b\pm i\sqrt d}{2a}$.`],
      solution: L`$\Delta=4-16=-12=(2i\sqrt3)^2$. Les solutions sont $z_1=\dfrac{2+2i\sqrt3}{2}=1+i\sqrt3$ et $z_2=\overline{z_1}=1-i\sqrt3$.`,
    }),
    q('2', 1, ['alg.3'], L`Donner le module et l'argument principal (dans $]-\pi\,;\pi]$) de $z_1$.`, {
      answer: nbs(['$|z_1|=$', '$\\arg z_1=$'], [2, 'pi/3']),
      hints: [L`$|a+ib|=\sqrt{a^2+b^2}$ ; puis cherche $\theta$ avec $\cos\theta=\frac a{|z|}$ et $\sin\theta=\frac b{|z|}$.`],
      solution: L`$|z_1|=\sqrt{1+3}=2$, $\cos\theta=\frac12$ et $\sin\theta=\frac{\sqrt3}2$ : $\theta=\frac\pi3$. Donc $z_1=2e^{i\pi/3}$.`,
    }),
    q('3', 1, ['alg.3'], L`Calculer $z_1^6$.`, {
      answer: cx(64, 0),
      hints: [L`Utilise la forme exponentielle : $(re^{i\theta})^6=r^6e^{6i\theta}$.`],
      solution: L`$z_1^6=2^6e^{6i\pi/3}=64e^{2i\pi}=64$.`,
    }),
    q('4', 1.5, ['geo.2', 'alg.2'], L`On note $A$, $B$ et $C$ les points d'affixes $z_1$, $z_2$ et $-2$. Quelle est la nature du triangle $ABC$ ?`, {
      answer: choix(['équilatéral', 'rectangle isocèle', 'isocèle, non équilatéral'], 0),
      hints: [L`Calcule les longueurs $AB=|z_2-z_1|$, $AC=|-2-z_1|$ et $BC=|-2-z_2|$.`],
      solution: L`$AB=|z_2-z_1|=|-2i\sqrt3|=2\sqrt3$ ; $AC=|-3-i\sqrt3|=\sqrt{9+3}=2\sqrt3$ ; $BC=|-3+i\sqrt3|=2\sqrt3$. Les trois côtés sont égaux : $ABC$ est équilatéral (inscrit dans le cercle de centre $O$ et de rayon 2).`,
    }),
  ]),

  partie('Exercice 2', 5, L`L'espace est rapporté à un repère orthonormé $(O\,;\vec i,\vec j,\vec k)$. On considère les points $A(1\,;0\,;2)$, $B(2\,;1\,;0)$, $C(0\,;1\,;1)$, $D(2\,;3\,;4)$ et le vecteur $\vec n(1\,;3\,;2)$.`, [
    q('1', 1, ['geo.3', 'geo.1'], L`Calculer $\vec n\cdot\overrightarrow{AB}$ et $\vec n\cdot\overrightarrow{AC}$. Que peut-on en déduire ?`, {
      answer: nbs(['$\\vec n\\cdot\\overrightarrow{AB}=$', '$\\vec n\\cdot\\overrightarrow{AC}=$'], [0, 0]),
      hints: [L`$\overrightarrow{AB}(1\,;1\,;-2)$ et $\overrightarrow{AC}(-1\,;1\,;-1)$ ; produit scalaire : $xx'+yy'+zz'$.`],
      solution: L`$\vec n\cdot\overrightarrow{AB}=1+3-4=0$ et $\vec n\cdot\overrightarrow{AC}=-1+3-2=0$. $\vec n$ est orthogonal à deux vecteurs non colinéaires du plan $(ABC)$ ($\overrightarrow{AB}(1\,;1\,;-2)$ et $\overrightarrow{AC}(-1\,;1\,;-1)$ ne sont pas proportionnels) : c'est un vecteur normal à ce plan.`,
    }),
    q('2', 1, ['geo.3'], L`Une équation du plan $(ABC)$ s'écrit $x+3y+2z+d=0$. Déterminer $d$.`, {
      answer: nb(-5),
      hints: [L`Le point $A$ appartient au plan : ses coordonnées vérifient l'équation.`],
      solution: L`$A\in(ABC)$ : $1+0+4+d=0$, donc $d=-5$. $(ABC)$ : $x+3y+2z-5=0$.`,
    }),
    q('3', 1, ['geo.3'], L`Calculer la distance du point $D$ au plan $(ABC)$.`, {
      answer: nb('sqrt(14)'),
      hints: [L`$d(D,\mathcal P)=\dfrac{|ax_D+by_D+cz_D+d|}{\sqrt{a^2+b^2+c^2}}$.`],
      solution: L`$d=\dfrac{|2+9+8-5|}{\sqrt{1+9+4}}=\dfrac{14}{\sqrt{14}}=\sqrt{14}$.`,
    }),
    q('4', 1.5, ['geo.3'], L`Déterminer les coordonnées du projeté orthogonal $H$ de $D$ sur le plan $(ABC)$.`, {
      answer: nbs(['$x_H=$', '$y_H=$', '$z_H=$'], [1, 0, 2]),
      hints: [L`La droite passant par $D$ et dirigée par $\vec n$ : $(2+t\,;3+3t\,;4+2t)$. Cherche $t$ pour que le point soit dans le plan.`],
      solution: L`Un point de la droite $(D,\vec n)$ s'écrit $(2+t\,;3+3t\,;4+2t)$. Il est dans le plan si $2+t+9+9t+8+4t-5=0$, soit $14+14t=0$, $t=-1$ : $H(1\,;0\,;2)$. On remarque que $H=A$.`,
    }),
    q('5', 0.5, ['geo.3', 'geo.1'], L`L'aire du triangle $ABC$ vaut $\dfrac{\sqrt{14}}2$. En déduire le volume du tétraèdre $ABCD$.`, {
      answer: nb('7/3'),
      hints: [L`Volume d'un tétraèdre : $\frac13\times$ aire de la base $\times$ hauteur ; la hauteur est la distance de $D$ au plan.`],
      solution: L`$V=\dfrac13\times\dfrac{\sqrt{14}}2\times\sqrt{14}=\dfrac{14}{6}=\dfrac73$ unités de volume.`,
    }),
  ]),

  partie('Problème', 10, L`Soit $f$ la fonction définie sur $\mathbb R$ par $f(x)=(x+1)e^{-x}$, et $\mathcal C$ sa courbe dans un repère orthonormé.`, [
    q('1', 1, ['ana.1', 'ana.3'], L`Déterminer les limites de $f$ en $-\infty$ et en $+\infty$.`, {
      answer: choix([L`$-\infty$ en $-\infty$ et $0$ en $+\infty$`, L`$+\infty$ en $-\infty$ et $0$ en $+\infty$`, L`$0$ en $-\infty$ et $+\infty$ en $+\infty$`], 0),
      hints: [L`En $-\infty$ : $x+1\to-\infty$ et $e^{-x}\to+\infty$.`, L`En $+\infty$ : $f(x)=\frac{x}{e^x}+\frac1{e^x}$ ; croissances comparées.`],
      solution: L`En $-\infty$ : $x+1\to-\infty$ et $e^{-x}\to+\infty$, donc $f(x)\to-\infty$.
En $+\infty$ : $f(x)=\dfrac{x}{e^{x}}+e^{-x}\to0$ (croissances comparées). L'axe des abscisses est asymptote en $+\infty$.`,
    }),
    q('2', 1, ['ana.2', 'ana.3'], L`Calculer $f'(x)$.`, {
      answer: expr('-x*e^(-x)', { label: "$f'(x)=$" }),
      hints: [L`Dérivée d'un produit $uv$, avec $(e^{-x})'=-e^{-x}$.`],
      solution: L`$f'(x)=1\times e^{-x}+(x+1)(-e^{-x})=-xe^{-x}$.`,
    }),
    q('3', 1, ['ana.6'], L`Étudier les variations de $f$ et donner son maximum.`, {
      answer: nb(1),
      hints: [L`$e^{-x}>0$ : $f'(x)$ a le signe de $-x$.`],
      solution: L`$f'(x)$ a le signe de $-x$ : $f$ est croissante sur $]-\infty\,;0]$ et décroissante sur $[0\,;+\infty[$. Son maximum est $f(0)=1$.`,
    }),
    q('4', 1, ['ana.2'], L`Déterminer une équation de la tangente à $\mathcal C$ au point d'abscisse $-1$. Donner $y=\ldots$`, {
      answer: expr('e*(x+1)', { label: '$y=$' }),
      hints: [L`Tangente en $a$ : $y=f'(a)(x-a)+f(a)$.`, L`Calcule $f(-1)$ et $f'(-1)$ avec $f'(x)=-xe^{-x}$.`],
      solution: L`$f(-1)=0$ et $f'(-1)=e$ : la tangente a pour équation $y=e(x+1)$.`,
    }),
    q('5', 1.5, ['ana.1', 'ana.6'], L`Combien de solutions l'équation $f(x)=\frac12$ admet-elle dans $\mathbb R$ ?`, {
      answer: nb(2),
      hints: [L`Utilise le tableau de variations et le théorème des valeurs intermédiaires sur chaque intervalle de monotonie.`],
      solution: L`Sur $]-\infty\,;0]$, $f$ est continue, strictement croissante, de $-\infty$ à 1 : une solution. Sur $[0\,;+\infty[$, $f$ est continue, strictement décroissante, de 1 vers 0 : une solution. L'équation a 2 solutions.`,
    }),
    q('6', 1.5, ['ana.4'], L`Déterminer les réels $a$ et $b$ tels que $F(x)=(ax+b)e^{-x}$ soit une primitive de $f$.`, {
      answer: nbs(['$a=$', '$b=$'], [-1, -2]),
      hints: [L`Calcule $F'(x)=(a-ax-b)e^{-x}$ et identifie avec $(x+1)e^{-x}$.`],
      solution: L`$F'(x)=ae^{-x}-(ax+b)e^{-x}=(-ax+a-b)e^{-x}$. On veut $-a=1$ et $a-b=1$ : $a=-1$, $b=-2$. Donc $F(x)=(-x-2)e^{-x}$.`,
    }),
    q('7', 1, ['ana.4'], L`Calculer l'aire, en unités d'aire, du domaine limité par $\mathcal C$, l'axe des abscisses et les droites $x=-1$ et $x=0$.`, {
      answer: nb('e-2'),
      hints: [L`Sur $[-1\,;0]$, $f\ge0$ : l'aire vaut $F(0)-F(-1)$.`],
      solution: L`Sur $[-1\,;0]$, $f(x)\ge0$. $\mathcal A=F(0)-F(-1)=-2-(-e)=e-2\approx0{,}72$ unité d'aire.`,
    }),
    q('8', 1, ['ana.4', 'ana.1'], L`Pour $n\in\mathbb N$, on pose $I_n=\displaystyle\int_0^nf(x)\,dx$. Calculer $I_n$, puis la limite de $I_n$ quand $n$ tend vers $+\infty$.`, {
      answer: nbs(['$\\lim I_n=$'], [2]),
      hints: [L`$I_n=F(n)-F(0)$ avec la primitive de la question 6.`, L`Croissances comparées : $\frac{n}{e^n}\to0$.`],
      solution: L`$I_n=F(n)-F(0)=2-(n+2)e^{-n}$. Or $(n+2)e^{-n}=\frac{n}{e^n}+\frac{2}{e^n}\to0$ : $\lim I_n=2$.`,
    }),
    q('9', 1, ['ana.6'], L`Calculer $f''(x)$ et en déduire l'abscisse du point d'inflexion de $\mathcal C$.`, {
      answer: nb(1),
      hints: [L`Dérive $f'(x)=-xe^{-x}$ ; cherche où $f''$ s'annule en changeant de signe.`],
      solution: L`$f''(x)=-e^{-x}+xe^{-x}=(x-1)e^{-x}$, qui s'annule en changeant de signe en $x=1$ : $\mathcal C$ a un point d'inflexion d'abscisse 1 ($f$ est concave sur $]-\infty\,;1]$, convexe sur $[1\,;+\infty[$).`,
    }),
  ]),
], 120)
