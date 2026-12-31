import { L, choix, cx, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S036 = sujet(36, 'Bac blanc : triangle rectangle isocèle et carré, densité 2/t³, corde focale d’une parabole et l’équation eˣ = mx', 2, [
  partie('Exercice 1', 4, L`Le plan complexe est rapporté à un repère orthonormé direct. On considère les points $A$, $B$, $C$ d'affixes $a=1+i$, $b=3+2i$ et $c=2+4i$.`, [
    q('1', 1, ['alg.2'], L`Calculer $\dfrac{c-a}{b-a}$ sous forme algébrique.`, {
      answer: cx(1, 1),
      hints: [L`Multiplie numérateur et dénominateur par le conjugué de $b-a=2+i$.`],
      solution: L`$\dfrac{1+3i}{2+i}=\dfrac{(1+3i)(2-i)}5=\dfrac{2-i+6i+3}5=1+i$.`,
    }),
    q('2', 0.5, ['alg.3'], L`Donner le module et l'argument principal de ce quotient.`, {
      answer: nbs(['module', 'argument'], ['sqrt(2)', 'pi/4']),
      hints: [L`$1+i=\sqrt2e^{i\pi/4}$.`],
      solution: L`Module $\sqrt2$, argument $\frac\pi4$.`,
    }),
    q('3', 0.75, ['alg.3', 'geo.2'], L`En déduire la nature du triangle $ABC$.`, {
      answer: choix([L`rectangle isocèle en $B$`, L`rectangle isocèle en $A$`, 'équilatéral'], 0),
      hints: [L`$AC=\sqrt2AB$ et $\left(\overrightarrow{AB},\overrightarrow{AC}\right)=\frac\pi4$ : utilise Al-Kashi ou calcule $\frac{c-b}{a-b}$.`],
      solution: L`$AC=\sqrt2AB$ et l'angle en $A$ vaut $\frac\pi4$. Par Al-Kashi : $BC^2=AB^2+2AB^2-2\sqrt2AB^2\cos\frac\pi4=AB^2$, donc $BC=AB$ et $AB^2+BC^2=AC^2$ : $ABC$ est rectangle isocèle en $B$. (Directement : $\frac{c-b}{a-b}=\frac{-1+2i}{-2-i}=-i$.)`,
    }),
    q('4', 0.75, ['alg.2', 'geo.2'], L`Déterminer l'affixe du point $D$ tel que $ABCD$ soit un carré.`, {
      answer: cx(0, 3),
      hints: [L`$ABCD$ est un parallélogramme : $d=a+c-b$.`],
      solution: L`$d=a+c-b=(1+i)+(2+4i)-(3+2i)=3i$. $ABCD$ est un parallélogramme ayant un angle droit en $B$ et $AB=BC$ : c'est un carré.`,
    }),
    q('5', 1, ['geo.2', 'alg.2'], L`Déterminer l'affixe $\omega$ du centre $\Omega$ du carré, puis vérifier que la rotation de centre $\Omega$ et d'angle $\frac\pi2$ transforme $A$ en $B$.`, {
      answer: cx('3/2', '5/2'),
      hints: [L`$\Omega$ est le milieu de $[AC]$. La rotation s'écrit $z'-\omega=i(z-\omega)$.`],
      solution: L`$\omega=\frac{a+c}2=\frac32+\frac52i$. $i(a-\omega)=i\left(-\frac12-\frac32i\right)=\frac32-\frac12i=b-\omega$ : l'image de $A$ est $B$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`La durée de vie $X$ (en années) d'un appareil suit la loi de densité $f(t)=\dfrac2{t^3}$ sur $[1\,;+\infty[$ (et nulle ailleurs). Pour $t\ge1$, on admet que $P(X\le t)=\displaystyle\int_1^tf(s)\,ds$.`, [
    q('1', 0.75, ['alg.9', 'ana.4'], L`Calculer $\displaystyle\int_1^\lambda f(t)\,dt$ pour $\lambda>1$, puis sa limite quand $\lambda\to+\infty$. Pourquoi ce résultat était-il attendu ?`, {
      answer: nb(1),
      hints: [L`Une primitive de $\frac2{t^3}$ est $-\frac1{t^2}$.`],
      solution: L`$\displaystyle\int_1^\lambda\frac2{t^3}dt=1-\frac1{\lambda^2}\to1$ : la probabilité totale vaut 1, comme pour toute densité.`,
    }),
    q('2', 0.5, ['alg.9'], L`Calculer la probabilité que l'appareil dure plus de 2 ans.`, {
      answer: nb('1/4'),
      hints: [L`$P(X>2)=1-P(X\le2)$.`],
      solution: L`$P(X\le2)=1-\frac14$, donc $P(X>2)=\frac14$.`,
    }),
    q('3', 0.5, ['alg.9'], L`Calculer $P(2\le X\le3)$.`, {
      answer: nb('5/36'),
      hints: [L`$P(X\le t)=1-\frac1{t^2}$.`],
      solution: L`$\left(1-\frac19\right)-\left(1-\frac14\right)=\frac14-\frac19=\frac5{36}$.`,
    }),
    q('4', 0.5, ['alg.9'], L`Déterminer la durée $m$ telle que $P(X\le m)=\frac12$.`, {
      answer: nb('sqrt(2)'),
      hints: [L`Résous $1-\frac1{m^2}=\frac12$.`],
      solution: L`$m^2=2$, $m=\sqrt2\approx1{,}41$ an.`,
    }),
    q('5', 0.75, ['alg.9', 'ana.4'], L`On définit l'espérance par $E(X)=\lim\limits_{\lambda\to+\infty}\displaystyle\int_1^\lambda tf(t)\,dt$. Calculer $E(X)$.`, {
      answer: nb(2),
      hints: [L`$tf(t)=\frac2{t^2}$.`],
      solution: L`$\displaystyle\int_1^\lambda\frac2{t^2}dt=2-\frac2\lambda\to2$ : durée moyenne 2 ans.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Dans un repère orthonormé, on considère la parabole $\mathcal P$ d'équation $y^2=4x$. Pour un réel $m\ne0$, la droite $\Delta_m$ d'équation $y=m(x-1)$ coupe $\mathcal P$ en deux points $M_1$ et $M_2$ d'abscisses $x_1$ et $x_2$.`, [
    q('1', 0.5, ['geo.6'], L`Déterminer le foyer $F$ et la directrice $\mathcal D$ de $\mathcal P$. Vérifier que $\Delta_m$ passe par $F$.`, {
      answer: nbs(['$x_F=$', 'directrice : $x=$'], [1, -1]),
      hints: [L`$y^2=2px$ a pour foyer $\left(\frac p2\,;0\right)$.`],
      solution: L`$2p=4$ : $F(1\,;0)$, $\mathcal D$ : $x=-1$. Pour $x=1$, $y=0$ : $F\in\Delta_m$.`,
    }),
    q('2', 0.75, ['geo.6', 'alg.1'], L`Démontrer que $x_1$ et $x_2$ sont les solutions de $m^2x^2-(2m^2+4)x+m^2=0$, puis calculer $x_1x_2$.`, {
      answer: nb(1),
      hints: [L`Remplace $y$ par $m(x-1)$ dans $y^2=4x$ ; produit des racines $\frac ca$.`],
      solution: L`$m^2(x-1)^2=4x\iff m^2x^2-(2m^2+4)x+m^2=0$. $\Delta=(2m^2+4)^2-4m^4=16m^2+16>0$ : deux solutions, de produit $\frac{m^2}{m^2}=1$ et de somme $2+\frac4{m^2}$.`,
    }),
    q('3', 0.5, ['geo.6'], L`Justifier que $FM_1=x_1+1$.`, {
      solution: L`Par définition de la parabole (foyer $F$, directrice $x=-1$) : $FM_1=d(M_1,\mathcal D)=x_1+1$ (car $x_1\ge0$).`,
    }),
    q('4', 1.25, ['geo.6', 'alg.1'], L`Démontrer que $\dfrac1{FM_1}+\dfrac1{FM_2}$ ne dépend pas de $m$ ; donner sa valeur.`, {
      answer: nb(1),
      hints: [L`Réduis au même dénominateur et utilise $x_1x_2=1$.`],
      solution: L`$\dfrac1{x_1+1}+\dfrac1{x_2+1}=\dfrac{x_1+x_2+2}{x_1x_2+x_1+x_2+1}=\dfrac{x_1+x_2+2}{x_1+x_2+2}=1$, quel que soit $m$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $\mathbb R$ par $f(x)=e^x-ex$, et sa courbe $\mathcal C$.`,
    [
      q('A.1', 0.25, ['ana.1', 'ana.3'], L`Déterminer la limite de $f$ en $-\infty$.`, {
        answer: choix([L`$+\infty$`, L`$-\infty$`, '0'], 0),
        hints: [L`$e^x\to0$ et $-ex\to+\infty$.`],
        solution: L`$\lim_{-\infty}f=+\infty$.`,
      }),
      q('A.2', 0.5, ['ana.1', 'ana.3'], L`En écrivant $f(x)=e^x\left(1-\dfrac{ex}{e^x}\right)$, déterminer la limite de $f$ en $+\infty$.`, {
        solution: L`$\frac x{e^x}\to0$ : la parenthèse tend vers 1 et $f(x)\to+\infty$.`,
      }),
      q('A.3', 1, ['ana.6', 'ana.3'], L`Étudier les variations de $f$. En déduire que, pour tout réel $x$, $e^x\ge ex$. Interpréter graphiquement.`, {
        solution: L`$f'(x)=e^x-e$, négatif pour $x<1$, positif pour $x>1$ : minimum $f(1)=0$. Donc $f(x)\ge0$, soit $e^x\ge ex$ : la courbe de l'exponentielle est au-dessus de sa tangente $y=ex$ au point $(1\,;e)$.`,
      }),
      q('A.4', 0.75, ['ana.2'], L`Déterminer une équation de la tangente à la courbe de $f$ en 0. Donner $y=\ldots$`, {
        answer: expr('(1-e)x+1', { label: '$y=$' }),
        hints: [L`Tangente en $a$ : $y=f'(a)(x-a)+f(a)$.`],
        solution: L`$y=(1-e)x+1$.`,
      }),
      q('A.5', 0.5, ['ana.6'], L`Tracer la courbe de $f$ et cette tangente.`, {
        solution: L`Courbe décroissante jusqu'au minimum $(1\,;0)$ (tangente horizontale, sur l'axe des abscisses), puis croissante ; asymptote oblique $y=-ex$ en $-\infty$ (car $f(x)+ex=e^x\to0$) ; passage par $(0\,;1)$.`,
      }),
      q('A.6', 0.75, ['ana.4'], L`Calculer l'aire du domaine compris entre la courbe de l'exponentielle, la droite $y=ex$ et les droites $x=0$ et $x=1$.`, {
        answer: nb('e/2-1'),
        hints: [L`$\displaystyle\int_0^1(e^x-ex)\,dx$.`],
        solution: L`$\left[e^x-\frac e2x^2\right]_0^1=e-\frac e2-1=\frac e2-1\approx0{,}359$ u.a.`,
      }),
      q('B.1', 1, ['ana.6', 'ana.3'], L`On pose $h(x)=\dfrac{e^x}x$ pour $x>0$. Étudier les variations de $h$ et ses limites en 0 et en $+\infty$. Donner le minimum de $h$.`, {
        answer: nb('e'),
        hints: [L`$h'(x)=\dfrac{(x-1)e^x}{x^2}$.`],
        solution: L`$h'(x)=\frac{xe^x-e^x}{x^2}=\frac{(x-1)e^x}{x^2}$ : $h$ décroît sur $]0\,;1]$, croît sur $[1\,;+\infty[$. $\lim_0h=+\infty$, $\lim_{+\infty}h=+\infty$ (croissances comparées). Minimum $h(1)=e$.`,
      }),
      q('B.2', 1, ['ana.1', 'ana.6'], L`Soit $m>0$. Discuter, suivant $m$, le nombre de solutions de l'équation $e^x=mx$ sur $]0\,;+\infty[$. Combien y en a-t-il pour $m=3$ ?`, {
        answer: nb(2),
        hints: [L`$e^x=mx\iff h(x)=m$ pour $x>0$ ; utilise le théorème de la bijection sur chaque intervalle de monotonie.`],
        solution: L`$e^x=mx\iff h(x)=m$. Si $m<e$ : aucune solution ($h\ge e$). Si $m=e$ : une seule, $x=1$. Si $m>e$ : une solution dans $]0\,;1[$ et une dans $]1\,;+\infty[$ (bijections continues strictement monotones de $]0\,;1]$ sur $[e\,;+\infty[$ et de $[1\,;+\infty[$ sur $[e\,;+\infty[$). Pour $m=3>e$ : deux solutions.`,
      }),
      q('B.3', 1, ['ana.6', 'ana.2'], L`Interpréter graphiquement ce résultat à l'aide des droites $y=mx$ passant par l'origine et de la question A.3.`, {
        solution: L`Les solutions sont les abscisses des points communs à la courbe de l'exponentielle et à la droite $y=mx$. La droite $y=ex$ est l'unique tangente à cette courbe passant par l'origine (au point $(1\,;e)$) ; une droite plus pentue ($m>e$) la coupe deux fois, une droite moins pentue ($m<e$) reste au-dessous sur $]0\,;+\infty[$.`,
      }),
      q('C.1', 0.25, ['ana.4'], L`Pour tout entier naturel $n$, on pose $I_n=\displaystyle\int_0^1x^ne^x\,dx$. Calculer $I_0$.`, {
        answer: nb('e-1'),
        hints: [L`Primitive de $e^x$.`],
        solution: L`$I_0=e-1$.`,
      }),
      q('C.2', 1, ['ana.4', 'alg.4'], L`À l'aide d'une intégration par parties, démontrer que $I_{n+1}=e-(n+1)I_n$.`, {
        solution: L`Avec $u=x^{n+1}$, $v'=e^x$ : $I_{n+1}=\left[x^{n+1}e^x\right]_0^1-(n+1)\displaystyle\int_0^1x^ne^x\,dx=e-(n+1)I_n$.`,
      }),
      q('C.3', 0.5, ['ana.4'], L`En déduire $I_1$ et $I_2$.`, {
        answer: nbs(['$I_1=$', '$I_2=$'], [1, 'e-2']),
        hints: [L`Applique la relation pour $n=0$ puis $n=1$.`],
        solution: L`$I_1=e-(e-1)=1$ et $I_2=e-2I_1=e-2$.`,
      }),
      q('C.4', 0.75, ['alg.4', 'ana.4'], L`Démontrer que $\dfrac1{n+1}\le I_n\le\dfrac e{n+1}$ et en déduire la limite de $(I_n)$.`, {
        answer: nb(0),
        hints: [L`Sur $[0\,;1]$, $1\le e^x\le e$.`],
        solution: L`$x^n\le x^ne^x\le ex^n$, puis on intègre : $\frac1{n+1}\le I_n\le\frac e{n+1}$. Gendarmes : $I_n\to0$.`,
      }),
      q('C.5', 0.75, ['alg.4', 'ana.1'], L`Déterminer la limite de $nI_n$.`, {
        answer: nb('e'),
        hints: [L`D'après C.2, $(n+1)I_n=e-I_{n+1}$.`],
        solution: L`$(n+1)I_n=e-I_{n+1}\to e$, et $nI_n=(n+1)I_n-I_n\to e$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 6: 'Partie B : l’équation eˣ = mx', 9: 'Partie C : une suite d’intégrales' },
  ),
])
