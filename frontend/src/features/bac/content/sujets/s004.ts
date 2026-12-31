import { L, choix, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S004 = sujet(4, 'Numération, ellipse et fonction logarithme', 2, [
  partie('Exercice 1', 5, L`Les questions 1 et 2, puis 3 et 4, sont liées ; la question 5 est indépendante.`, [
    q('1', 1, ['arith.7'], L`Écrire en base 10 l'entier $n=(2101)_3$.`, {
      answer: nb(64),
      hints: [L`$(a_3a_2a_1a_0)_3=a_3\times27+a_2\times9+a_1\times3+a_0$.`],
      solution: L`$n=2\times27+1\times9+0\times3+1=64$.`,
    }),
    q('2', 1, ['arith.7'], L`Donner l'écriture de 64 en base 5.`, {
      answer: nb(224),
      hints: [L`Divisions successives par 5 ; les restes se lisent du dernier au premier.`],
      solution: L`$64=5\times12+4$, $12=5\times2+2$, $2=5\times0+2$ : $64=(224)_5$. Vérification : $2\times25+2\times5+4=64$.`,
    }),
    q('3', 1, ['arith.2', 'arith.4'], L`Calculer $\operatorname{PGCD}(64,360)$.`, {
      answer: nb(8),
      hints: [L`Décompose : $64=2^6$ et $360=2^3\times3^2\times5$.`],
      solution: L`$64=2^6$ et $360=2^3\times3^2\times5$ : le seul facteur commun est 2, avec le plus petit exposant 3. $\operatorname{PGCD}(64,360)=2^3=8$.`,
    }),
    q('4', 0.5, ['arith.2'], L`En déduire $\operatorname{PPCM}(64,360)$.`, {
      answer: nb(2880),
      hints: [L`$\operatorname{PGCD}\times\operatorname{PPCM}=64\times360$.`],
      solution: L`$\operatorname{PPCM}(64,360)=\dfrac{64\times360}{8}=2\,880$.`,
    }),
    q('5', 1.5, ['arith.7', 'alg.1'], L`Déterminer la base $b$ ($b\ge3$) dans laquelle $(121)_b=64$.`, {
      answer: nb(7),
      hints: [L`$(121)_b=b^2+2b+1$ : reconnais une identité remarquable.`],
      solution: L`$(121)_b=b^2+2b+1=(b+1)^2=64$, donc $b+1=8$ ($b>0$) et $b=7$. Les chiffres 1 et 2 sont bien inférieurs à 7.`,
    }),
  ]),

  partie('Exercice 2', 5, L`Dans un repère orthonormé, on considère la courbe $\mathcal E$ d'équation $9x^2+25y^2=225$.`, [
    q('1', 1.5, ['geo.6'], L`Montrer que $\mathcal E$ est une ellipse et donner les longueurs $a$ et $b$ de ses demi-axes.`, {
      answer: nbs(['$a=$', '$b=$'], [5, 3]),
      hints: [L`Divise les deux membres par 225 pour obtenir la forme $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$.`],
      solution: L`En divisant par 225 : $\dfrac{x^2}{25}+\dfrac{y^2}{9}=1$. C'est une ellipse de centre $O$, de demi-grand axe $a=5$ (sur $(Ox)$) et de demi-petit axe $b=3$.`,
    }),
    q('2', 1.5, ['geo.6'], L`Calculer $c$ et donner les foyers $F$ et $F'$ de $\mathcal E$. Donner $c$.`, {
      answer: nb(4),
      hints: [L`Pour une ellipse : $c^2=a^2-b^2$.`],
      solution: L`$c^2=25-9=16$, $c=4$ : les foyers sont $F(4\,;0)$ et $F'(-4\,;0)$.`,
    }),
    q('3', 0.5, ['geo.6'], L`Calculer l'excentricité $e$ de $\mathcal E$.`, {
      answer: nb('0.8'),
      hints: [L`$e=\dfrac ca$.`],
      solution: L`$e=\dfrac ca=\dfrac45=0{,}8$.`,
    }),
    q('4', 1, ['geo.6'], L`Les directrices de $\mathcal E$ ont pour équations $x=\pm d$. Calculer $d$.`, {
      answer: nb('25/4'),
      hints: [L`Pour une ellipse, les directrices sont $x=\pm\dfrac{a^2}{c}$.`],
      solution: L`$d=\dfrac{a^2}{c}=\dfrac{25}4$ : directrices $x=\dfrac{25}4$ et $x=-\dfrac{25}4$.`,
    }),
    q('5', 0.5, ['geo.6'], L`Soit $M$ un point quelconque de $\mathcal E$. Que vaut $MF+MF'$ ?`, {
      answer: nb(10),
      hints: [L`Propriété bifocale de l'ellipse.`],
      solution: L`Pour tout point $M$ de l'ellipse, $MF+MF'=2a=10$.`,
    }),
  ]),

  partie('Problème', 10, L`Soit $f$ la fonction définie sur $]0\,;+\infty[$ par $f(x)=x\ln x-x$, et $\mathcal C$ sa courbe dans un repère orthonormé.`, [
    q('1', 1, ['ana.1', 'ana.3'], L`Calculer $\lim_{x\to0}f(x)$. On admet que $\lim_{x\to0}x\ln x=0$.`, {
      answer: nb(0),
      hints: [L`$f(x)=x\ln x-x$ : chacun des deux termes a une limite connue.`],
      solution: L`$x\ln x\to0$ et $x\to0$, donc $\lim_{x\to0}f(x)=0$ : on peut prolonger $f$ par continuité en posant $f(0)=0$.`,
    }),
    q('2', 1, ['ana.2', 'ana.3'], L`Calculer $f'(x)$.`, {
      answer: expr('ln(x)', { domain: [0.5, 4], label: "$f'(x)=$" }),
      hints: [L`Dérive $x\ln x$ comme un produit.`],
      solution: L`$f'(x)=1\times\ln x+x\times\frac1x-1=\ln x$.`,
    }),
    q('3', 1.5, ['ana.6'], L`Dresser le tableau de variations de $f$ et donner son minimum.`, {
      answer: nb(-1),
      hints: [L`$\ln x<0$ pour $0<x<1$ et $\ln x>0$ pour $x>1$.`],
      solution: L`$f$ est décroissante sur $]0\,;1]$, croissante sur $[1\,;+\infty[$ ; son minimum est $f(1)=0-1=-1$. En $+\infty$, $f(x)=x(\ln x-1)\to+\infty$.`,
    }),
    q('4', 0.5, ['ana.3'], L`Résoudre l'équation $f(x)=0$ sur $]0\,;+\infty[$.`, {
      answer: nb('e'),
      hints: [L`Mets $x$ en facteur dans $f(x)$.`, L`$x>0$ : le produit est nul quand l'autre facteur l'est.`],
      solution: L`$f(x)=x(\ln x-1)=0$ avec $x>0$ équivaut à $\ln x=1$, soit $x=e$.`,
    }),
    q('5', 1, ['ana.2'], L`Déterminer une équation de la tangente $T$ à $\mathcal C$ au point d'abscisse $e$. Donner $y=\ldots$`, {
      answer: expr('x-e', { label: '$y=$' }),
      hints: [L`$f(e)=0$ et $f'(e)=\ln e$.`],
      solution: L`$f(e)=0$ et $f'(e)=1$ : $T$ : $y=x-e$.`,
    }),
    q('6', 1, ['ana.6'], L`Étudier la limite de $\dfrac{f(x)}x$ en $+\infty$ et interpréter graphiquement.`, {
      answer: choix([L`branche parabolique de direction $(Oy)$`, L`asymptote oblique $y=x$`, L`asymptote horizontale`], 0),
      hints: [L`$\dfrac{f(x)}{x}=\ln x-1$.`],
      solution: L`$\dfrac{f(x)}x=\ln x-1\to+\infty$ : $\mathcal C$ admet une branche parabolique de direction $(Oy)$ en $+\infty$.`,
    }),
    q('7', 2, ['ana.4'], L`À l'aide d'une intégration par parties, calculer $I=\displaystyle\int_1^ex\ln x\,dx$.`, {
      answer: nb('(e^2+1)/4'),
      hints: [L`Pose $u=\ln x$ et $v'=x$, donc $u'=\frac1x$ et $v=\frac{x^2}2$.`],
      solution: L`$I=\left[\dfrac{x^2}{2}\ln x\right]_1^e-\displaystyle\int_1^e\frac{x^2}2\times\frac1x\,dx=\frac{e^2}2-\left[\frac{x^2}4\right]_1^e=\frac{e^2}2-\frac{e^2}4+\frac14=\frac{e^2+1}4$.`,
    }),
    q('8', 1.5, ['ana.4'], L`En déduire l'aire $\mathcal A$, en unités d'aire, du domaine limité par $\mathcal C$, l'axe des abscisses et les droites $x=1$ et $x=e$.`, {
      answer: nb('(e^2-3)/4'),
      hints: [L`Sur $[1\,;e]$, $f(x)\le0$ : $\mathcal A=-\displaystyle\int_1^ef(x)\,dx$.`, L`$\displaystyle\int_1^ex\,dx=\frac{e^2-1}2$.`],
      solution: L`Sur $[1\,;e]$, $f(x)=x(\ln x-1)\le0$ car $\ln x\le1$. $\displaystyle\int_1^ef=I-\int_1^ex\,dx=\frac{e^2+1}4-\frac{e^2-1}2=\frac{3-e^2}4$, donc $\mathcal A=\dfrac{e^2-3}4\approx1{,}10$ unité d'aire.`,
    }),
    q('9', 0.5, ['ana.6'], L`Étudier la convexité de $f$.`, {
      answer: choix([L`$f$ est convexe sur $]0\,;+\infty[$`, L`$f$ est concave sur $]0\,;+\infty[$`, L`$f$ change de convexité en $x=1$`], 0),
      hints: [L`Calcule $f''(x)$.`],
      solution: L`$f''(x)=\dfrac1x>0$ : $f$ est convexe sur $]0\,;+\infty[$ ; $\mathcal C$ est au-dessus de ses tangentes.`,
    }),
  ]),
], 120)
