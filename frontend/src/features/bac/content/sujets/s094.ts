import { L, cx, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S094 = sujet(94, 'Bac blanc : similitude de rapport 2 et d’angle 2π/3, deux feux clignotants, point aberrant dans un ajustement affine et intégrales de tanⁿ (série de Leibniz)', 2, [
  partie('Exercice 1', 4, L`Le plan complexe est rapporté à un repère orthonormé direct d'origine $O$. On considère la transformation $s$ qui, au point d'affixe $z$, associe le point d'affixe $z'=\left(-1+i\sqrt3\right)z+5+i\sqrt3$.`, [
    q('1', 0.5, ['geo.2', 'alg.3'], L`Démontrer que $s$ est une similitude directe, et préciser son rapport et une mesure de son angle (en radians, dans $]-\pi\,;\pi]$).`, {
      answer: nbs(['rapport', 'angle'], [2, '2*pi/3']),
      hints: [L`Écris $-1+i\sqrt3$ sous forme exponentielle.`],
      solution: L`$z'=az+b$ avec $a=-1+i\sqrt3=2e^{i2\pi/3}$ : similitude directe de rapport 2 et d'angle $\frac{2\pi}3$.`,
    }),
    q('2', 0.75, ['geo.2', 'alg.2'], L`Déterminer l'affixe $\omega$ du centre $\Omega$ de $s$.`, {
      answer: cx(1, 'sqrt(3)'),
      hints: [L`Résous $\omega=a\omega+b$ ; multiplie par le conjugué du dénominateur.`],
      solution: L`$\omega=\frac{5+i\sqrt3}{2-i\sqrt3}=\frac{(5+i\sqrt3)(2+i\sqrt3)}7=\frac{10+5i\sqrt3+2i\sqrt3-3}7=1+i\sqrt3$.`,
    }),
    q('3', 0.75, ['geo.2', 'geo.1'], L`Pour tout point $M$ distinct de $\Omega$, on note $M'=s(M)$. Démontrer que $MM'=\sqrt7\,\Omega M$.`, {
      answer: nbs(['$\\dfrac{MM\'}{\\Omega M}=$'], ['sqrt(7)']),
      hints: [L`Dans le triangle $\Omega MM'$, applique la formule d'Al-Kashi avec $\Omega M'=2\,\Omega M$.`],
      solution: L`$\Omega M'=2\,\Omega M$ et $\widehat{M\Omega M'}=\frac{2\pi}3$ : $MM'^2=\Omega M^2+4\,\Omega M^2-4\,\Omega M^2\cos\frac{2\pi}3=7\,\Omega M^2$.`,
    }),
    q('4', 0.75, ['geo.2', 'geo.5'], L`Déterminer l'ensemble $\Gamma$ des points $M$ tels que $MM'=2\sqrt7$. Démontrer que $O\in\Gamma$ et calculer l'affixe de $s(O)$ pour vérifier.`, {
      answer: cx(5, 'sqrt(3)'),
      hints: [L`D'après la question 3, la condition équivaut à $\Omega M=2$.`],
      solution: L`$MM'=2\sqrt7\iff\Omega M=2$ : $\Gamma$ est le cercle de centre $\Omega$ et de rayon 2. $\Omega O=|1+i\sqrt3|=2$ : $O\in\Gamma$. $s(O)$ a pour affixe $5+i\sqrt3$, et $|5+i\sqrt3|=\sqrt{28}=2\sqrt7$.`,
    }),
    q('5', 0.5, ['geo.2', 'alg.3'], L`Préciser la nature et les éléments caractéristiques de $s\circ s$ (centre, rapport, angle dans $]-\pi\,;\pi]$).`, {
      answer: nbs(['rapport', 'angle'], [4, '-2*pi/3']),
      hints: [L`Compose les rapports et ajoute les angles.`],
      solution: L`$s\circ s$ est la similitude directe de centre $\Omega$, de rapport $2^2=4$ et d'angle $\frac{4\pi}3\equiv-\frac{2\pi}3$.`,
    }),
    q('6', 0.75, ['geo.2', 'alg.3'], L`Démontrer que $s\circ s\circ s$ est une homothétie dont on précisera le centre et le rapport. En déduire l'affixe de l'image de $O$ par $s\circ s\circ s$.`, {
      answer: cx(-7, '-7*sqrt(3)'),
      hints: [L`$\left(-1+i\sqrt3\right)^3=\left(2e^{2i\pi/3}\right)^3$.`],
      solution: L`$s^3$ est la similitude de centre $\Omega$, de rapport $2^3=8$ et d'angle $3\times\frac{2\pi}3=2\pi$ : l'homothétie de centre $\Omega$ et de rapport 8. L'image de $O$ a pour affixe $\omega+8(0-\omega)=-7\omega=-7-7i\sqrt3$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Sur une côte, deux feux clignotent. Le feu de Kamissa s'allume aux instants $0$, $25$, $50$, … (en secondes) ; celui d'Abdoulaye s'allume pour la première fois à l'instant 3, puis toutes les 18 secondes.`, [
    q('1', 0.75, ['arith.6', 'arith.3'], L`Démontrer que les deux feux s'allument en même temps à l'instant $t$ si et seulement si $t=25x=3+18y$ avec $x$, $y$ entiers naturels, c'est-à-dire $25x-18y=3$. Calculer $\operatorname{PGCD}(25,18)$.`, {
      answer: nb(1),
      hints: [L`Algorithme d'Euclide.`],
      solution: L`Les allumages de Kamissa sont les $25x$, ceux d'Abdoulaye les $3+18y$ ($x,y\in\mathbb N$). $25=18+7$, $18=2\times7+4$, $7=4+3$, $4=3+1$ : PGCD égal à 1, donc l'équation a des solutions (Bézout).`,
    }),
    q('2', 0.75, ['arith.6'], L`Vérifier que $(3\,;4)$ est solution, puis résoudre dans $\mathbb Z^2$ l'équation $25x-18y=3$.`, {
      hints: [L`Soustrais l'égalité vérifiée par $(3\,;4)$ et utilise le théorème de Gauss.`],
      solution: L`$75-72=3$. Alors $25(x-3)=18(y-4)$ ; 18 divise $25(x-3)$ et est premier avec 25, donc $x=3+18k$, puis $y=4+25k$, $k\in\mathbb Z$ ; réciproquement ces couples conviennent.`,
    }),
    q('3', 0.5, ['arith.6'], L`À quel instant les deux feux s'allument-ils ensemble pour la première fois ?`, {
      answer: nb(75),
      hints: [L`Il faut $x\ge0$ et $y\ge0$.`],
      solution: L`$x\ge0$ et $y\ge0$ imposent $k\ge0$ ; le premier instant est $25\times3=75$ s.`,
    }),
    q('4', 0.5, ['arith.6'], L`Combien de fois s'allument-ils ensemble pendant la première heure (instants $t\le3\,600$) ?`, {
      answer: nb(8),
      hints: [L`Les instants communs sont $75+450k$.`],
      solution: L`$t=25(3+18k)=75+450k\le3\,600\iff k\le7{,}8$ : $k\in\{0,\dots,7\}$, soit 8 fois.`,
    }),
    q('5', 0.5, ['arith.2', 'arith.6'], L`Démontrer que la durée entre deux allumages simultanés consécutifs est $\operatorname{PPCM}(25,18)$, et la calculer.`, {
      answer: nb(450),
      hints: [L`Deux solutions consécutives correspondent à $k$ et $k+1$.`],
      solution: L`Les instants communs sont $75+450k$ : l'écart est 450 s, et $\operatorname{PPCM}(25,18)=25\times18=450$ car 25 et 18 sont premiers entre eux.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Sira mesure l'allongement $y$ (en mm) d'un ressort soumis à une masse $x$ (en centaines de grammes).
Masse $x_i$ : 1, 2, 3, 4, 5, 6.
Allongement $y_i$ : 2,1 ; 3,9 ; 6,2 ; 7,8 ; 10,1 ; 30.`, [
    q('1', 0.75, ['alg.6'], L`Calculer le coefficient de corrélation linéaire $r$ de la série complète (arrondi à $10^{-3}$), et l'équation de la droite de régression de $y$ en $x$ (coefficients arrondis à $10^{-2}$).`, {
      answer: nbs(['$r\\approx$', '$a\\approx$', '$b\\approx$'], ['0.838', '4.56', '-5.95']),
      hints: [L`$\overline x=3{,}5$ ; $a=\frac{\operatorname{cov}(x,y)}{V(x)}$ et $b=\overline y-a\overline x$.`],
      solution: L`$\overline x=3{,}5$, $\overline y\approx10{,}02$, $V(x)\approx2{,}917$, $\operatorname{cov}(x,y)\approx13{,}31$ : $a\approx4{,}56$, $b\approx-5{,}95$ et $r\approx0{,}838$.`,
    }),
    q('2', 0.75, ['alg.6'], L`Reprendre les calculs sans le dernier point : donner $r'$ (arrondi à $10^{-3}$) et la droite de régression $y=a'x+b'$ (coefficients arrondis à $10^{-2}$).`, {
      answer: nbs(['$r\'\\approx$', '$a\'\\approx$', '$b\'\\approx$'], ['0.999', '1.99', '0.05']),
      hints: [L`Avec 5 points : $\overline x=3$ et $V(x)=2$.`],
      solution: L`$\overline y=6{,}02$, $\operatorname{cov}=3{,}98$ : $a'=1{,}99$, $b'=6{,}02-5{,}97=0{,}05$, et $r'\approx0{,}999$.`,
    }),
    q('3', 0.5, ['alg.6'], L`Quel allongement le second ajustement prévoit-il pour $x=6$ (arrondi au dixième) ? Que penser de la mesure 30 ?`, {
      answer: nb('12'),
      hints: [L`Compare la prévision à la mesure.`],
      solution: L`$1{,}99\times6+0{,}05\approx12{,}0$ mm, très loin de 30 : ce point est aberrant (erreur de mesure, ou ressort déformé au-delà de sa limite d'élasticité).`,
    }),
    q('4', 0.5, ['alg.6'], L`Expliquer pourquoi un seul point a autant modifié la pente et le coefficient de corrélation. Lequel des deux ajustements Sira doit-elle retenir pour prévoir l'allongement sous 450 g ? Donner cette prévision, arrondie au millimètre.`, {
      answer: nb('9'),
      hints: [L`$x=4{,}5$ ; la méthode des moindres carrés pénalise les grands écarts au carré.`],
      solution: L`La méthode des moindres carrés minimise la somme des carrés des écarts : un écart d'environ 18 pèse énormément et attire la droite. On retient le second ajustement : $1{,}99\times4{,}5+0{,}05\approx9{,}0$ mm.`,
    }),
    q('5', 0.5, ['alg.6'], L`Calculer le résidu du point $(6\,;30)$ par rapport au second ajustement, c'est-à-dire $y_6-(a'\times6+b')$ (arrondi au dixième).`, {
      answer: nb('18'),
      hints: [L`Utilise les valeurs arrondies de $a'$ et $b'$.`],
      solution: L`$30-(1{,}99\times6+0{,}05)=30-11{,}99\approx18{,}0$ : un écart énorme comparé aux autres résidus (au plus 0,21 en valeur absolue).`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $\left[0\,;\frac\pi2\right[$ par $f(x)=\tan x-x$, et pour tout entier naturel $n$ : $I_n=\displaystyle\int_0^{\pi/4}\tan^nx\,dx$ (avec $\tan^0x=1$). On rappelle que $\tan'=1+\tan^2$.`,
    [
      q('A.1', 0.5, ['ana.1', 'ana.2'], L`Calculer $f'(x)$ et dresser le tableau de variations de $f$ (limite en $\frac\pi2$ comprise). En déduire que $\tan x\ge x$ sur $\left[0\,;\frac\pi2\right[$.`, {
        hints: [L`$f'(x)=1+\tan^2x-1$.`],
        solution: L`$f'(x)=\tan^2x\ge0$, nul seulement en 0 : $f$ croît strictement de $f(0)=0$ vers $+\infty$ (car $\tan x\to+\infty$ en $\frac\pi2^-$). Donc $f\ge0$, soit $\tan x\ge x$.`,
      }),
      q('A.2', 0.5, ['ana.6', 'ana.2'], L`Démontrer que $f''(x)=2\tan x\left(1+\tan^2x\right)$ et en déduire la convexité de $f$.`, {
        hints: [L`Dérive $\tan^2x$ comme $u^2$.`],
        solution: L`$f''(x)=2\tan x\times\tan'x=2\tan x(1+\tan^2x)\ge0$ sur $\left[0\,;\frac\pi2\right[$ : $f$ est convexe, sa courbe est au-dessus de ses tangentes.`,
      }),
      q('A.3', 0.5, ['ana.2'], L`Déterminer la tangente à la courbe $\mathcal C$ de $f$ au point d'abscisse $\frac\pi4$.`, {
        answer: expr('x+1-pi/2', { label: '$y=$' }),
        hints: [L`Équation $y=f'(a)(x-a)+f(a)$ avec $a=\frac\pi4$.`],
        solution: L`$y=\left(x-\frac\pi4\right)+1-\frac\pi4=x+1-\frac\pi2$.`,
      }),
      q('A.4', 0.5, ['ana.6'], L`Tracer $\mathcal C$, son asymptote et cette tangente.`, {
        solution: L`$\mathcal C$ part de l'origine avec une tangente horizontale, reste au-dessus de ses tangentes, passe par $(0{,}79\,;0{,}21)$ et monte vers $+\infty$ le long de l'asymptote $x=\frac\pi2$.`,
      }),
      q('A.5', 0.75, ['ana.1'], L`Démontrer que l'équation $\tan x=x+1$ admet une unique solution $\alpha$ dans $\left[0\,;\frac\pi2\right[$, et donner $\alpha$ arrondi à $10^{-2}$.`, {
        answer: nb('1.13'),
        hints: [L`C'est l'équation $f(x)=1$ ; procède par balayage.`],
        solution: L`$f$ est continue, strictement croissante de 0 à $+\infty$ : une unique solution de $f(x)=1$. $f(1{,}13)\approx0{,}99<1<1{,}01\approx f(1{,}135)$ : $\alpha\approx1{,}13$.`,
      }),
      q('A.6', 0.75, ['ana.3', 'ana.6'], L`En étudiant $g(x)=\tan x-x-\dfrac{x^3}3$ sur $\left[0\,;\frac\pi2\right[$, démontrer que $\tan x\ge x+\dfrac{x^3}3$.`, {
        hints: [L`$g'(x)=\tan^2x-x^2$ ; utilise A.1.`],
        solution: L`$g'(x)=1+\tan^2x-1-x^2=(\tan x-x)(\tan x+x)\ge0$ car $\tan x\ge x\ge0$ (A.1). $g$ croît et $g(0)=0$ : $g\ge0$.`,
      }),
      q('A.7', 0.75, ['ana.4'], L`En remarquant que $\tan^2x=f'(x)$, calculer $\displaystyle\int_0^{\pi/4}x\tan^2x\,dx$ par intégration par parties.`, {
        answer: nb('pi/4-pi^2/32-ln(2)/2'),
        hints: [L`Pose $u=x$, $v=f$ ; une primitive de $\tan x$ est $-\ln(\cos x)$.`],
        solution: L`$\int_0^{\pi/4}xf'(x)dx=\left[xf(x)\right]_0^{\pi/4}-\int_0^{\pi/4}(\tan x-x)dx=\frac\pi4\left(1-\frac\pi4\right)-\frac{\ln2}2+\frac{\pi^2}{32}=\frac\pi4-\frac{\pi^2}{32}-\frac{\ln2}2\approx0{,}130$.`,
      }),
      q('B.1', 0.5, ['ana.4', 'ana.5'], L`Calculer $I_0$ et $I_1$ ; donner $I_1$.`, {
        answer: nb('ln(2)/2'),
        hints: [L`$\tan x=\frac{\sin x}{\cos x}$ est de la forme $-\frac{u'}u$.`],
        solution: L`$I_0=\frac\pi4$. $I_1=\left[-\ln(\cos x)\right]_0^{\pi/4}=-\ln\frac{\sqrt2}2=\frac{\ln2}2$.`,
      }),
      q('B.2', 0.75, ['ana.4', 'ana.5'], L`Démontrer que pour tout $n$, $I_n+I_{n+2}=\dfrac1{n+1}$.`, {
        hints: [L`$\tan^nx\left(1+\tan^2x\right)$ est de la forme $u^nu'$.`],
        solution: L`$I_n+I_{n+2}=\int_0^{\pi/4}\tan^nx\,(1+\tan^2x)\,dx=\left[\frac{\tan^{n+1}x}{n+1}\right]_0^{\pi/4}=\frac1{n+1}$.`,
      }),
      q('B.3', 0.5, ['ana.4'], L`En déduire $I_2$, $I_3$ et $I_4$ ; donner $I_4$. Retrouver $I_2$ à l'aide de $f$.`, {
        answer: nb('pi/4-2/3'),
        hints: [L`Applique B.2 avec $n=0$, 1, 2.`],
        solution: L`$I_2=1-\frac\pi4$ (c'est aussi $\int_0^{\pi/4}f'=f\left(\frac\pi4\right)$), $I_3=\frac12-\frac{\ln2}2$, $I_4=\frac13-I_2=\frac\pi4-\frac23\approx0{,}119$.`,
      }),
      q('B.4', 0.5, ['ana.4', 'alg.4'], L`Démontrer que la suite $(I_n)$ est positive et décroissante. Justifier qu'elle converge.`, {
        hints: [L`Sur $\left[0\,;\frac\pi4\right]$, $0\le\tan x\le1$.`],
        solution: L`Sur $\left[0\,;\frac\pi4\right]$, $0\le\tan x\le1$, donc $0\le\tan^{n+1}x\le\tan^nx$ ; en intégrant, $0\le I_{n+1}\le I_n$. Décroissante et minorée par 0, la suite converge.`,
      }),
      q('B.5', 0.75, ['ana.4', 'alg.4'], L`Démontrer que pour $n\ge2$ : $\dfrac1{2(n+1)}\le I_n\le\dfrac1{2(n-1)}$. En déduire la limite de $I_n$, puis celle de $nI_n$.`, {
        answer: nb('1/2'),
        hints: [L`Utilise B.2 avec $I_{n+2}\le I_n$, puis avec $n-2$ à la place de $n$.`],
        solution: L`$\frac1{n+1}=I_n+I_{n+2}\le2I_n$ et $\frac1{n-1}=I_{n-2}+I_n\ge2I_n$. Par les gendarmes, $I_n\to0$, et $\frac n{2(n+1)}\le nI_n\le\frac n{2(n-1)}$ donne $nI_n\to\frac12$.`,
      }),
      q('C.1', 1, ['alg.4', 'ana.4'], L`On pose $S_n=\displaystyle\sum_{k=0}^n\dfrac{(-1)^k}{2k+1}=1-\frac13+\frac15-\cdots$. Démontrer par récurrence que $S_n=\dfrac\pi4+(-1)^nI_{2n+2}$.`, {
        hints: [L`Pour l'hérédité, écris $I_{2n+4}=\frac1{2n+3}-I_{2n+2}$.`],
        solution: L`$n=0$ : $\frac\pi4+I_2=1=S_0$. Si $S_n=\frac\pi4+(-1)^nI_{2n+2}$ : $\frac\pi4+(-1)^{n+1}I_{2n+4}=\frac\pi4+(-1)^{n+1}\left(\frac1{2n+3}-I_{2n+2}\right)=S_n+\frac{(-1)^{n+1}}{2n+3}=S_{n+1}$.`,
      }),
      q('C.2', 0.75, ['alg.4', 'ana.4'], L`En déduire la limite de $S_n$. À partir de quel rang $n$ l'inégalité $I_{2n+2}\le\frac1{2n+1}$ (issue de B.2) garantit-elle $\left|S_n-\frac\pi4\right|\le10^{-2}$ ?`, {
        answer: nb(50),
        hints: [L`D'après B.2, $I_{2n+2}\le\frac1{2n+1}$ car $I_{2n}\ge0$.`],
        solution: L`$\left|S_n-\frac\pi4\right|=I_{2n+2}\to0$, donc $S_n\to\frac\pi4$. $\frac1{2n+1}\le\frac1{100}\iff n\ge49{,}5$ : à partir de $n=50$.`,
      }),
      q('C.3', 1, ['alg.4', 'ana.4'], L`Démontrer de même, par récurrence, que $\displaystyle\sum_{k=1}^n\dfrac{(-1)^{k-1}}k=\ln2-2(-1)^nI_{2n+1}$. Quelle est la limite de cette somme ?`, {
        answer: nb('ln(2)'),
        hints: [L`Initialise avec $I_3=\frac12-\frac{\ln2}2$ ; pour l'hérédité, écris $I_{2n+3}=\frac1{2n+2}-I_{2n+1}$.`],
        solution: L`$n=1$ : $\ln2+2I_3=\ln2+1-\ln2=1$. Si la formule est vraie au rang $n$ : $\ln2-2(-1)^{n+1}I_{2n+3}=\ln2+2(-1)^n\left(\frac1{2n+2}-I_{2n+1}\right)=\ln2-2(-1)^nI_{2n+1}+\frac{(-1)^n}{n+1}$, qui est la somme au rang $n+1$. Comme $I_{2n+1}\to0$, la somme $1-\frac12+\frac13-\cdots$ tend vers $\ln2$.`,
      }),
    ],
    { 0: 'Partie A : la fonction tan x − x', 7: 'Partie B : les intégrales Iₙ', 12: 'Partie C : deux sommes alternées' },
  ),
])
