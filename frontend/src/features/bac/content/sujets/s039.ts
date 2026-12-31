import { L, choix, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S039 = sujet(39, 'Bac blanc : cos(2π/5) par les racines cinquièmes, ellipse image d’un cercle, rang de la première boule blanche et fonction x eˣ', 2, [
  partie('Exercice 1', 4, L`On note $\omega=e^{2i\pi/5}$.`, [
    q('1', 0.5, ['alg.3'], L`Résoudre dans $\mathbb C$ l'équation $z^5=1$ ; exprimer les solutions à l'aide de $\omega$.`, {
      solution: L`$z=re^{i\theta}$ : $r^5=1$ et $5\theta\equiv0\ [2\pi]$, donc $z=e^{2ik\pi/5}=\omega^k$, $k\in\{0,1,2,3,4\}$.`,
    }),
    q('2', 0.75, ['alg.3', 'alg.4'], L`Démontrer que $1+\omega+\omega^2+\omega^3+\omega^4=0$.`, {
      solution: L`Somme géométrique de raison $\omega\ne1$ : $\dfrac{1-\omega^5}{1-\omega}=\dfrac{1-1}{1-\omega}=0$.`,
    }),
    q('3', 1, ['alg.3', 'alg.1'], L`On pose $\alpha=\omega+\omega^4$ et $\beta=\omega^2+\omega^3$. Démontrer que $\alpha=2\cos\frac{2\pi}5$, $\beta=2\cos\frac{4\pi}5$, puis que $\alpha+\beta=-1$ et $\alpha\beta=-1$.`, {
      solution: L`$\omega^4=e^{-2i\pi/5}=\bar\omega$, donc $\alpha=2\operatorname{Re}\omega=2\cos\frac{2\pi}5$ ; de même $\omega^3=\overline{\omega^2}$. D'après la question 2, $\alpha+\beta=-1$. $\alpha\beta=\omega^3+\omega^4+\omega^6+\omega^7=\omega^3+\omega^4+\omega+\omega^2=-1$ (car $\omega^5=1$).`,
    }),
    q('4', 1, ['alg.1', 'alg.3'], L`En déduire que $\alpha$ est solution de $X^2+X-1=0$, puis la valeur exacte de $\cos\dfrac{2\pi}5$.`, {
      answer: nb('(sqrt(5)-1)/4'),
      hints: [L`$\alpha$ et $\beta$ ont pour somme $-1$ et pour produit $-1$ ; $\alpha>0$.`],
      solution: L`$\alpha$ et $\beta$ sont les racines de $X^2+X-1=0$, soit $\frac{-1\pm\sqrt5}2$. $\frac{2\pi}5\in\left]0\,;\frac\pi2\right[$, donc $\alpha>0$ : $\alpha=\frac{\sqrt5-1}2$ et $\cos\frac{2\pi}5=\frac{\sqrt5-1}4\approx0{,}309$.`,
    }),
    q('5', 0.25, ['alg.2', 'geo.1'], L`Les points d'affixes $\omega^k$ forment un pentagone régulier. Calculer le carré de la longueur d'un côté, $|1-\omega|^2$.`, {
      answer: nb('(5-sqrt(5))/2'),
      hints: [L`Avec $\theta=\frac{2\pi}5$ : $|1-\omega|^2=(1-\cos\theta)^2+\sin^2\theta$.`],
      solution: L`$|1-\omega|^2=2-2\cos\frac{2\pi}5=2-\frac{\sqrt5-1}2=\frac{5-\sqrt5}2\approx1{,}38$.`,
    }),
    q('6', 0.5, ['alg.3', 'arith.5'], L`Démontrer que, pour tout entier $n$, $1+\omega^n+\omega^{2n}+\omega^{3n}+\omega^{4n}$ vaut 5 si 5 divise $n$, et 0 sinon.`, {
        solution: L`Si $5\mid n$, $\omega^n=1$ et la somme vaut 5. Sinon $\omega^n\ne1$ (car $e^{2in\pi/5}=1\iff\frac{2n\pi}5\in2\pi\mathbb Z\iff5\mid n$) et $(\omega^n)^5=1$ : somme géométrique $\frac{1-\omega^{5n}}{1-\omega^n}=0$.`,
      }),
  ]),

  partie('Exercice 2', 3, L`Dans un repère orthonormé, on considère le cercle $\Gamma$ d'équation $x^2+y^2=9$ et la transformation $\varphi$ qui, au point $M(x\,;y)$, associe $M'\left(x\,;\frac23y\right)$.`, [
    q('1', 1, ['geo.6'], L`Démontrer que l'image de $\Gamma$ par $\varphi$ est la courbe $\mathcal E$ d'équation $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ ; donner $a^2$ et $b^2$.`, {
      answer: nbs(['$a^2=$', '$b^2=$'], [9, 4]),
      hints: [L`Si $M'(x'\,;y')$, alors $x=x'$ et $y=\frac32y'$.`],
      solution: L`$M\in\Gamma\iff x'^2+\frac94y'^2=9\iff\dfrac{x'^2}9+\dfrac{y'^2}4=1$ : $\mathcal E$ est une ellipse avec $a^2=9$, $b^2=4$.`,
    }),
    q('2', 0.5, ['geo.6'], L`Déterminer l'abscisse positive $c$ des foyers de $\mathcal E$.`, {
      answer: nb('sqrt(5)'),
      hints: [L`$c^2=a^2-b^2$.`],
      solution: L`$c=\sqrt{9-4}=\sqrt5$.`,
    }),
    q('3', 0.75, ['geo.6'], L`$\varphi$ multiplie les aires par $\frac23$. En déduire l'aire du domaine limité par $\mathcal E$.`, {
      answer: nb('6pi'),
      hints: [L`Aire du disque de rayon 3 : $9\pi$.`],
      solution: L`$\frac23\times9\pi=6\pi\approx18{,}8$ u.a. (c'est bien $\pi ab=\pi\times3\times2$).`,
    }),
    q('4', 0.75, ['geo.6', 'ana.2'], L`Vérifier que $M_0\left(\frac95\,;\frac85\right)\in\mathcal E$ et déterminer une équation de la tangente à $\mathcal E$ en $M_0$. Donner $y=\ldots$`, {
      answer: expr('(5-x)/2', { label: '$y=$' }),
      hints: [L`Près de $M_0$, $y=2\sqrt{1-\frac{x^2}9}$ : dérive en $\frac95$.`],
      solution: L`$\frac{81}{225}+\frac{64}{100}=\frac9{25}+\frac{16}{25}=1$. $y'=2\times\dfrac{-x/9}{\sqrt{1-x^2/9}}$ ; en $\frac95$ : $\sqrt{1-\frac9{25}}=\frac45$, donc $y'=2\times\frac{-1/5}{4/5}=-\frac12$. Tangente : $y=-\frac12\left(x-\frac95\right)+\frac85=\frac{5-x}2$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Une urne contient 2 boules blanches et 3 boules noires. Kamissa tire les boules une à une, sans remise, jusqu'à obtenir une boule blanche. On note $X$ le rang du tirage de la première boule blanche.`, [
    q('1', 0.5, ['alg.7'], L`Calculer $P(X=1)$ et $P(X=2)$. Donner $P(X=2)$.`, {
      answer: nb('3/10'),
      hints: [L`$P(X=2)$ : une noire puis une blanche.`],
      solution: L`$P(X=1)=\frac25$ ; $P(X=2)=\frac35\times\frac24=\frac3{10}$.`,
    }),
    q('2', 0.75, ['alg.7'], L`Déterminer la loi de $X$ (valeurs possibles et probabilités). Donner $P(X=4)$.`, {
      answer: nb('1/10'),
      hints: [L`Au plus 3 boules noires peuvent sortir avant une blanche.`],
      solution: L`$X\in\{1,2,3,4\}$. $P(X=3)=\frac35\times\frac24\times\frac23=\frac15$, $P(X=4)=\frac35\times\frac24\times\frac13\times1=\frac1{10}$. Vérification : $0{,}4+0{,}3+0{,}2+0{,}1=1$.`,
    }),
    q('3', 0.75, ['alg.7'], L`Calculer $E(X)$.`, {
      answer: nb(2),
      hints: [L`$E(X)=\sum kP(X=k)$.`],
      solution: L`$E(X)=0{,}4+0{,}6+0{,}6+0{,}4=2$.`,
    }),
    q('4', 0.5, ['alg.7'], L`Calculer $V(X)$.`, {
      answer: nb(1),
      hints: [L`$V(X)=E(X^2)-E(X)^2$.`],
      solution: L`$E(X^2)=5$, donc $V(X)=5-4=1$.`,
    }),
    q('5', 0.5, ['alg.7'], L`On tire maintenant avec remise. Calculer la probabilité d'obtenir une boule blanche en au plus 3 tirages.`, {
      answer: nb('98/125'),
      hints: [L`Événement contraire : trois boules noires de suite.`],
      solution: L`$1-\left(\frac35\right)^3=1-\frac{27}{125}=\frac{98}{125}=0{,}784$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $\mathbb R$ par $f(x)=xe^x$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.75, ['ana.1', 'ana.3'], L`Déterminer les limites de $f$ en $-\infty$ et en $+\infty$.`, {
        answer: choix([L`$0$ et $+\infty$`, L`$-\infty$ et $+\infty$`, L`$0$ et $0$`], 0),
        hints: [L`En $-\infty$, croissances comparées ($xe^x\to0$).`],
        solution: L`$\lim_{-\infty}xe^x=0$ (asymptote $y=0$) et $\lim_{+\infty}xe^x=+\infty$.`,
      }),
      q('A.2', 1, ['ana.2', 'ana.6'], L`Calculer $f'(x)$, dresser le tableau de variations et donner les coordonnées du minimum.`, {
        answer: nbs(['abscisse', 'minimum'], [-1, '-1/e']),
        hints: [L`$f'(x)=(x+1)e^x$.`],
        solution: L`$f'(x)=(x+1)e^x$ : $f$ décroît sur $]-\infty\,;-1]$, croît sur $[-1\,;+\infty[$. Minimum $f(-1)=-\frac1e$.`,
      }),
      q('A.3', 0.5, ['ana.6'], L`Démontrer que $\mathcal C$ admet un point d'inflexion ; donner son abscisse.`, {
        answer: nb(-2),
        hints: [L`$f''(x)=(x+2)e^x$.`],
        solution: L`$f''(x)=(x+2)e^x$ change de signe en $-2$ : point d'inflexion $\left(-2\,;-\frac2{e^2}\right)$.`,
      }),
      q('A.4', 0.75, ['ana.2', 'ana.6'], L`Déterminer la tangente $T$ en $O$ et étudier la position de $\mathcal C$ par rapport à $T$.`, {
        answer: choix([L`$\mathcal C$ est au-dessus de $T$`, L`$\mathcal C$ est au-dessous de $T$`, L`$\mathcal C$ traverse $T$ en $O$`], 0),
        hints: [L`Étudie le signe de $f(x)-x$.`],
        solution: L`$T$ : $y=x$. $x(e^x-1)\ge0$ pour tout $x$ : $\mathcal C$ est au-dessus de $T$.`,
      }),
      q('A.5', 0.5, ['ana.6'], L`Tracer $T$ et $\mathcal C$.`, {
        solution: L`Asymptote $y=0$ en $-\infty$ (courbe en dessous), inflexion en $-2$, minimum $\left(-1\,;-\frac1e\right)$, passage par $O$ tangente à $y=x$, croissance rapide.`,
      }),
      q('B.1', 0.5, ['ana.1', 'ana.6'], L`Démontrer que la restriction $g$ de $f$ à $[-1\,;+\infty[$ est une bijection de $[-1\,;+\infty[$ sur $\left[-\frac1e\,;+\infty\right[$.`, {
        solution: L`$g$ est continue et strictement croissante sur $[-1\,;+\infty[$, avec $g(-1)=-\frac1e$ et $\lim_{+\infty}g=+\infty$.`,
      }),
      q('B.2', 0.75, ['ana.3'], L`Calculer $g^{-1}(e)$ et $g^{-1}\left(2e^2\right)$.`, {
        answer: nbs(['$g^{-1}(e)=$', '$g^{-1}(2e^2)=$'], [1, 2]),
        hints: [L`Cherche $x$ tel que $xe^x=e$.`],
        solution: L`$1\times e^1=e$ et $2e^2=2e^2$ : $g^{-1}(e)=1$ et $g^{-1}(2e^2)=2$.`,
      }),
      q('B.3', 0.75, ['ana.2'], L`Calculer $\left(g^{-1}\right)'(e)$.`, {
        answer: nb('1/(2e)'),
        hints: [L`$\left(g^{-1}\right)'(e)=\dfrac1{g'\left(g^{-1}(e)\right)}$.`],
        solution: L`$g'(1)=2e$, donc $\left(g^{-1}\right)'(e)=\frac1{2e}$.`,
      }),
      q('B.4', 0.5, ['ana.2'], L`Donner une équation de la tangente à la courbe de $g^{-1}$ au point d'abscisse $e$. Donner $y=\ldots$`, {
        answer: expr('(x-e)/(2e)+1', { label: '$y=$' }),
        hints: [L`Elle passe par $(e\,;1)$.`],
        solution: L`$y=\frac1{2e}(x-e)+1=\frac x{2e}+\frac12$.`,
      }),
      q('B.5', 0.75, ['ana.1', 'ana.6'], L`Démontrer que l'équation $xe^x=1$ admet une unique solution $\Omega$ sur $\mathbb R$, et que $0{,}5<\Omega<0{,}6$.`, {
        solution: L`Sur $]-\infty\,;-1]$, $f(x)<0<1$ ; sur $[-1\,;+\infty[$, $g$ est une bijection sur $\left[-\frac1e\,;+\infty\right[$, qui contient 1 : une unique solution. $f(0{,}5)\approx0{,}82<1$ et $f(0{,}6)\approx1{,}09>1$.`,
      }),
      q('C.1', 0.5, ['ana.4'], L`Vérifier que $F(x)=(x-1)e^x$ est une primitive de $f$.`, {
        solution: L`$F'(x)=e^x+(x-1)e^x=xe^x$.`,
      }),
      q('C.2', 0.75, ['ana.4'], L`Calculer $\displaystyle\int_0^1xe^x\,dx$.`, {
        answer: nb(1),
        hints: [L`$F(1)-F(0)$.`],
        solution: L`$0-(-1)=1$.`,
      }),
      q('C.3', 1.25, ['ana.4', 'ana.6'], L`Les courbes de $g$ et de $g^{-1}$ sont symétriques par rapport à la droite $y=x$. En utilisant un découpage du rectangle $[0\,;1]\times[0\,;e]$, démontrer que $\displaystyle\int_0^eg^{-1}(y)\,dy=e-1$.`, {
        solution: L`Sur $[0\,;1]$, la courbe de $g$ partage le rectangle de sommets $(0,0)$, $(1,0)$, $(1,e)$, $(0,e)$ (aire $e$) en deux parties : sous la courbe, l'aire vaut $\displaystyle\int_0^1g=1$ ; au-dessus, c'est l'aire du domaine $\{(x,y)\,;\,0\le y\le e,\ 0\le x\le g^{-1}(y)\}$, soit $\displaystyle\int_0^eg^{-1}(y)\,dy$. Donc cette intégrale vaut $e-1$.`,
      }),
      q('C.4', 0.75, ['ana.3', 'ana.6'], L`Démontrer que, pour tout $x\ge0$, $f(x)\ge x+x^2$.`, {
        solution: L`$e^x\ge1+x$ pour tout réel $x$ (convexité de l'exponentielle, ou étude de $e^x-1-x$). Pour $x\ge0$, on multiplie par $x$ : $xe^x\ge x+x^2$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 5: 'Partie B : la bijection réciproque', 10: 'Partie C : intégrales' },
  ),
])
