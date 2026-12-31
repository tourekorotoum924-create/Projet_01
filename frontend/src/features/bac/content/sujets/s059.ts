import { L, choix, cx, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S059 = sujet(59, 'Bac blanc : équation ((z + 1)/z)⁶ = 1, congruences ax ≡ b, ajustement logarithmique, fonction √x ln x et équation 2xy′ − y = 2√x', 2, [
  partie('Exercice 1', 4, L`On note $\omega=e^{i\pi/3}$.`, [
    q('1', 0.5, ['alg.3'], L`Résoudre dans $\mathbb C$ l'équation $Z^6=1$ et écrire ses solutions à l'aide de $\omega$. Combien y en a-t-il ?`, {
      answer: nb(6),
      hints: [L`Pose $Z=re^{i\theta}$ : $r^6=1$ et $6\theta\equiv0\ [2\pi]$.`],
      solution: L`$r=1$ et $\theta=\frac{k\pi}3$ : les solutions sont $\omega^k$, $k\in\{0,\dots,5\}$.`,
    }),
    q('2', 0.75, ['alg.3', 'alg.2'], L`On considère l'équation $(E)$ : $\left(\dfrac{z+1}z\right)^6=1$, pour $z\ne0$. Démontrer que ses solutions sont les nombres $z_k=\dfrac1{\omega^k-1}$ pour $k\in\{1,\dots,5\}$.`, {
      solution: L`$\frac{z+1}z=\omega^k$ avec $\omega^k\ne1$ (sinon $1=0$), soit $z(\omega^k-1)=1$ et $z=\frac1{\omega^k-1}$, $k=1,\dots,5$.`,
    }),
    q('3', 1, ['alg.3'], L`Démontrer que, pour $\theta\in\,]0\,;2\pi[$, $e^{i\theta}-1=2i\sin\frac\theta2\,e^{i\theta/2}$, puis que la partie réelle de $\dfrac1{e^{i\theta}-1}$ vaut $-\dfrac12$.`, {
      hints: [L`Factorise par $e^{i\theta/2}$ ; puis écris $\frac{e^{-i\theta/2}}{2i\sin(\theta/2)}$.`],
      solution: L`$e^{i\theta}-1=e^{i\theta/2}\left(e^{i\theta/2}-e^{-i\theta/2}\right)=2i\sin\frac\theta2e^{i\theta/2}$. Donc $\frac1{e^{i\theta}-1}=\frac{\cos\frac\theta2-i\sin\frac\theta2}{2i\sin\frac\theta2}=-\frac12-\frac i2\cdot\frac{\cos(\theta/2)}{\sin(\theta/2)}$.`,
    }),
    q('4', 0.75, ['alg.2', 'geo.5'], L`En déduire que les points images des solutions de $(E)$ sont alignés ; donner l'équation de la droite.`, {
      answer: choix([L`$x=-\frac12$`, L`$y=-\frac12$`, L`$y=x$`], 0),
      hints: [L`Toutes les solutions ont la même partie réelle.`],
      solution: L`Leur partie réelle vaut toujours $-\frac12$ : ils sont sur la droite $x=-\frac12$.`,
    }),
    q('5', 0.5, ['alg.2'], L`Calculer $z_3$.`, {
      answer: cx('-0.5', 0),
      hints: [L`$\omega^3=-1$.`],
      solution: L`$z_3=\frac1{-2}=-\frac12$.`,
    }),
    q('6', 0.5, ['alg.3'], L`Calculer $z_1$ sous forme algébrique.`, {
      answer: cx('-0.5', '-sqrt(3)/2'),
      hints: [L`Utilise la question 3 avec $\theta=\frac\pi3$.`],
      solution: L`$z_1=-\frac12-\frac i2\times\frac{\cos(\pi/6)}{\sin(\pi/6)}=-\frac12-\frac{\sqrt3}2i$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`On étudie des équations de la forme $ax\equiv b\ [n]$, d'inconnue entière $x$.`, [
    q('1', 0.5, ['arith.3', 'arith.5'], L`Vérifier que $4\times(-2)+9=1$. En déduire l'inverse de 4 modulo 9, puis résoudre $4x\equiv3\ [9]$ ; donner la plus petite solution positive.`, {
      answer: nb(3),
      hints: [L`$4\times7\equiv1\ [9]$.`],
      solution: L`$4\times(-2)\equiv1$, donc l'inverse est $-2\equiv7$. $x\equiv7\times3=21\equiv3\ [9]$.`,
    }),
    q('2', 0.75, ['arith.3', 'arith.5'], L`Résoudre $9x\equiv6\ [15]$. Combien de solutions y a-t-il dans $\{0,1,\dots,14\}$ ?`, {
      answer: nb(3),
      hints: [L`Divise tout par $\operatorname{PGCD}(9,15)=3$.`],
      solution: L`$9x-6=15k\iff3x-2=5k\iff3x\equiv2\ [5]\iff x\equiv4\ [5]$ (l'inverse de 3 modulo 5 est 2). Solutions 4, 9, 14 : trois.`,
    }),
    q('3', 0.5, ['arith.2', 'arith.5'], L`Démontrer que $9x\equiv5\ [15]$ n'a aucune solution.`, {
      solution: L`$9x-15k$ est toujours divisible par 3, alors que 5 ne l'est pas.`,
    }),
    q('4', 0.75, ['arith.3', 'arith.1'], L`Démontrer que, pour tout entier $n$, $n(n+1)(2n+1)$ est divisible par 2 et par 3, puis par 6.`, {
      solution: L`$n(n+1)$ est pair. Modulo 3 : si $n\equiv0$, $3\mid n$ ; si $n\equiv2$, $3\mid n+1$ ; si $n\equiv1$, $2n+1\equiv0$. Divisible par 2 et par 3, premiers entre eux : divisible par 6 (Gauss).`,
    }),
    q('5', 0.5, ['arith.5'], L`Combien l'équation $6x\equiv4\ [10]$ a-t-elle de solutions dans $\{0,1,\dots,9\}$ ?`, {
      answer: nb(2),
      hints: [L`Divise par $\operatorname{PGCD}(6,10)=2$.`],
      solution: L`$3x\equiv2\ [5]\iff x\equiv4\ [5]$ : $x=4$ ou $x=9$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`On mesure la hauteur $y$ (en cm) d'un plant en fonction de la quantité $x$ d'engrais (en g) :

$x_i$ : 1 ; 2 ; 4 ; 8 ; 16
$y_i$ : 3,0 ; 4,4 ; 5,8 ; 7,1 ; 8,5

On pose $k=\dfrac{\ln x}{\ln2}$.`, [
    q('1', 0.5, ['alg.6', 'ana.3'], L`Calculer les valeurs de $k$ correspondant aux $x_i$.`, {
      solution: L`$x_i=2^{i}$ pour $i=0,\dots,4$, donc $k$ prend les valeurs 0, 1, 2, 3, 4.`,
    }),
    q('2', 0.75, ['alg.6'], L`Déterminer la droite de régression de $y$ en $k$.`, {
      answer: nbs(['$a=$', '$b=$'], ['1.37', '3.02']),
      hints: [L`$\bar k=2$, $V(k)=2$ et $\sum k_iy_i=71{,}3$.`],
      solution: L`$\bar y=5{,}76$, $\operatorname{cov}(k,y)=\frac{71{,}3}5-2\times5{,}76=2{,}74$ ; $a=\frac{2{,}74}2=1{,}37$, $b=5{,}76-2\times1{,}37=3{,}02$.`,
    }),
    q('3', 0.5, ['alg.6', 'ana.3'], L`En déduire un ajustement de la forme $y=\alpha\ln x+\beta$ ; donner $\alpha$ arrondi à $10^{-2}$.`, {
      answer: nb('1.98'),
      hints: [L`Remplace $k$ par $\frac{\ln x}{\ln2}$.`],
      solution: L`$y=\frac{1{,}37}{\ln2}\ln x+3{,}02$ : $\alpha\approx1{,}98$, $\beta=3{,}02$.`,
    }),
    q('4', 0.75, ['alg.6'], L`Estimer la hauteur obtenue avec 32 g d'engrais.`, {
      answer: nb('9.87'),
      hints: [L`$32=2^5$.`],
      solution: L`$k=5$ : $y\approx1{,}37\times5+3{,}02=9{,}87$ cm.`,
    }),
    q('5', 0.5, ['alg.6'], L`Démontrer que, selon ce modèle, doubler la quantité d'engrais augmente toujours la hauteur de la même quantité. Laquelle ?`, {
      answer: nb('1.37'),
      hints: [L`Passer de $x$ à $2x$ augmente $k$ de 1.`],
      solution: L`$\frac{\ln(2x)}{\ln2}=k+1$ : la hauteur augmente de $a=1{,}37$ cm, quelle que soit la quantité de départ.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $]0\,;+\infty[$ par $f(x)=\sqrt x\,\ln x$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.75, ['ana.1', 'ana.3'], L`En écrivant $f(x)=2X\ln X$ avec $X=\sqrt x$, déterminer la limite de $f$ en 0. En déduire que $f$ se prolonge par continuité en 0 ; on note encore $f$ ce prolongement.`, {
        hints: [L`$\ln x=2\ln X$, et $X\ln X\to0$ quand $X\to0^+$.`],
        solution: L`$\ln x=\ln(X^2)=2\ln X$, donc $f(x)=2X\ln X$. Quand $x\to0^+$, $X\to0^+$ et $X\ln X\to0$ : $f(x)\to0$. On pose $f(0)=0$, ce qui rend $f$ continue en 0.`,
      }),
      q('A.2', 0.75, ['ana.1', 'ana.2'], L`Étudier la limite de $\dfrac{f(x)-f(0)}{x}$ quand $x\to0^+$. $f$ est-elle dérivable en 0 ? Interpréter graphiquement.`, {
        answer: choix([L`non : demi-tangente verticale à l'origine`, L`oui : tangente horizontale à l'origine`, L`oui : tangente d'équation $y=x$`], 0),
        hints: [L`$\frac{f(x)}x=\frac{\ln x}{\sqrt x}$.`],
        solution: L`$\frac{f(x)}x=\frac{\ln x}{\sqrt x}$ : $\ln x\to-\infty$ et $\frac1{\sqrt x}\to+\infty$, donc le quotient tend vers $-\infty$. $f$ n'est pas dérivable en 0 et $\mathcal C$ admet à l'origine une demi-tangente verticale.`,
      }),
      q('A.3', 0.5, ['ana.1', 'ana.3'], L`Déterminer les limites de $f(x)$ et de $\dfrac{f(x)}x$ en $+\infty$. Interpréter.`, {
        hints: [L`Écris $\frac{\ln x}{\sqrt x}=\frac{2\ln X}X$.`],
        solution: L`$f(x)\to+\infty$ (produit de deux facteurs qui tendent vers $+\infty$). $\frac{f(x)}x=\frac{2\ln X}X\to0$ : branche parabolique de direction $(Ox)$.`,
      }),
      q('A.4', 1, ['ana.2', 'ana.3'], L`Démontrer que $f'(x)=\dfrac{\ln x+2}{2\sqrt x}$ pour $x>0$. Dresser le tableau de variations de $f$ sur $[0\,;+\infty[$ et donner son minimum.`, {
        answer: nb('-2/e'),
        hints: [L`$f'$ s'annule quand $\ln x=-2$.`],
        solution: L`$f'(x)=\frac{\ln x}{2\sqrt x}+\sqrt x\times\frac1x=\frac{\ln x+2}{2\sqrt x}$, du signe de $\ln x+2$ : $f$ décroît sur $[0\,;e^{-2}]$ et croît ensuite. Minimum $f(e^{-2})=e^{-1}\times(-2)=-\frac2e\approx-0{,}74$.`,
      }),
      q('A.5', 0.75, ['ana.2', 'ana.6'], L`Démontrer que $f''(x)=-\dfrac{\ln x}{4x\sqrt x}$. Étudier la convexité de $f$ et donner le point d'inflexion de $\mathcal C$.`, {
        hints: [L`Dérive $f'$ comme un quotient, puis réduis au même dénominateur.`],
        solution: L`$f''(x)=\frac{\frac1x\times2\sqrt x-(\ln x+2)\frac1{\sqrt x}}{4x}=\frac{2-\ln x-2}{4x\sqrt x}=-\frac{\ln x}{4x\sqrt x}$. $f$ est convexe sur $]0\,;1]$ et concave sur $[1\,;+\infty[$ : point d'inflexion $(1\,;0)$.`,
      }),
      q('A.6', 0.5, ['ana.2', 'ana.6'], L`Déterminer la tangente $T$ à $\mathcal C$ au point d'abscisse 1 et préciser la position de $\mathcal C$ par rapport à $T$.`, {
        answer: expr('x-1', { label: '$T$ : $y=$' }),
        hints: [L`Une courbe est au-dessus de ses tangentes là où la fonction est convexe.`],
        solution: L`$f(1)=0$, $f'(1)=1$ : $T$ : $y=x-1$. $\mathcal C$ est au-dessus de $T$ sur $]0\,;1]$ (convexité) et au-dessous sur $[1\,;+\infty[$ (concavité) : elle traverse $T$ en son point d'inflexion.`,
      }),
      q('A.7', 0.5, ['ana.6'], L`Tracer $T$ et $\mathcal C$.`, {
        solution: L`$\mathcal C$ part verticalement de l'origine, descend jusqu'à $\left(e^{-2}\,;-\frac2e\right)\approx(0{,}14\,;-0{,}74)$, remonte, traverse $T$ en $(1\,;0)$, puis croît lentement ; $f(e^2)=2e\approx5{,}44$.`,
      }),
      q('B.1', 1, ['ana.4', 'ana.3'], L`À l'aide d'une intégration par parties, calculer $I=\displaystyle\int_1^ef(x)\,dx$.`, {
        answer: nb('(2*e^(3/2)+4)/9'),
        hints: [L`Dérive $\ln x$ et intègre $\sqrt x=x^{1/2}$.`],
        solution: L`$I=\left[\frac23x^{3/2}\ln x\right]_1^e-\int_1^e\frac23x^{1/2}dx=\frac23e^{3/2}-\frac49\left(e^{3/2}-1\right)=\frac{2e^{3/2}+4}9\approx1{,}44$.`,
      }),
      q('B.2', 1, ['ana.4', 'ana.1'], L`Pour $0<\lambda<1$, calculer $J(\lambda)=\displaystyle\int_\lambda^1f(x)\,dx$, puis sa limite quand $\lambda\to0$. En déduire l'aire du domaine limité par $\mathcal C$ et l'axe des abscisses entre 0 et 1.`, {
        answer: nbs(['aire'], ['4/9']),
        hints: [L`Une primitive de $f$ s'obtient comme en B.1 ; utilise $\lambda^{3/2}\ln\lambda=\lambda\times\sqrt\lambda\ln\lambda$.`],
        solution: L`$F(x)=\frac23x^{3/2}\ln x-\frac49x^{3/2}$ est une primitive de $f$. $J(\lambda)=-\frac49-\frac23\lambda^{3/2}\ln\lambda+\frac49\lambda^{3/2}\to-\frac49$ car $\lambda\sqrt\lambda\ln\lambda\to0$. Comme $f\le0$ sur $[0\,;1]$, l'aire vaut $\frac49$ u.a.`,
      }),
      q('B.3', 1, ['ana.1', 'ana.6'], L`Discuter suivant $m$ le nombre de solutions dans $]0\,;+\infty[$ de l'équation $f(x)=m$. Donner ce nombre pour $m=-0{,}5$.`, {
        answer: nb(2),
        hints: [L`Compare $m$ au minimum $-\frac2e\approx-0{,}74$ et à 0, en distinguant $]0\,;e^{-2}]$ et $[e^{-2}\,;+\infty[$.`],
        solution: L`Sur $]0\,;e^{-2}]$, $f$ décroît strictement de 0 (exclu) à $-\frac2e$ ; sur $[e^{-2}\,;+\infty[$, elle croît de $-\frac2e$ à $+\infty$. $m<-\frac2e$ : aucune ; $m=-\frac2e$ : une ; $-\frac2e<m<0$ : deux ; $m\ge0$ : une. Pour $m=-0{,}5$ : deux.`,
      }),
      q('C.1', 0.75, ['ana.5', 'ana.2'], L`On considère l'équation différentielle $(E)$ : $2xy'-y=2\sqrt x$ sur $]0\,;+\infty[$. Pour $y$ dérivable, on pose $z(x)=\dfrac{y(x)}{\sqrt x}$. Démontrer que $y$ est solution de $(E)$ si et seulement si $z'(x)=\dfrac1x$.`, {
        hints: [L`Dérive $z$ comme un quotient et fais apparaître $2xy'-y$.`],
        solution: L`$z'=\frac{y'\sqrt x-\frac y{2\sqrt x}}x=\frac{2xy'-y}{2x\sqrt x}$, qui vaut $\frac{2\sqrt x}{2x\sqrt x}=\frac1x$ si et seulement si $y$ est solution.`,
      }),
      q('C.2', 0.75, ['ana.5'], L`En déduire les solutions de $(E)$, et vérifier que $f$ est la solution qui s'annule en 1.`, {
        solution: L`$z=\ln x+C$, donc $y=\sqrt x(\ln x+C)$. La condition $y(1)=0$ donne $C=0$ : $y=f$.`,
      }),
      q('C.3', 0.75, ['ana.5', 'ana.2'], L`Soit $g$ la solution de $(E)$ qui s'annule en $e^2$. Déterminer $g$, puis son minimum.`, {
        answer: nb(-2),
        hints: [L`Écris la condition $g(e^2)=0$ pour trouver $C$, puis dérive $g$ comme $f$ en A.4.`],
        solution: L`$C=-2$ : $g(x)=\sqrt x(\ln x-2)$. $g'(x)=\frac{\ln x-2}{2\sqrt x}+\frac1{\sqrt x}=\frac{\ln x}{2\sqrt x}$ : $g$ décroît sur $]0\,;1]$, croît ensuite ; minimum $g(1)=-2$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 7: 'Partie B : intégrales et équation', 10: 'Partie C : une équation différentielle' },
  ),
])
