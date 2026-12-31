import { L, cx, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S079 = sujet(79, 'Bac blanc : ellipse donnée par une équation développée, points à coordonnées entières de la droite 11x − 7y = 3, équation z² − 2z cos θ + 1 = 0 et fonction (x² + 3)/(x + 1)', 2, [
  partie('Exercice 1', 4, L`Dans un repère orthonormé, on considère l'ensemble $\mathcal E$ des points $M(x\,;y)$ tels que $4x^2+9y^2-16x+18y-11=0$.`, [
    q('1', 1, ['geo.6'], L`Démontrer que $\mathcal E$ a pour équation $\dfrac{(x-2)^2}9+\dfrac{(y+1)^2}4=1$. En déduire sa nature et les coordonnées de son centre $\Omega$.`, {
      answer: nbs(['$x_\\Omega=$', '$y_\\Omega=$'], [2, -1]),
      hints: [L`Écris $4x^2-16x=4(x-2)^2-16$ et $9y^2+18y=9(y+1)^2-9$.`],
      solution: L`$4(x-2)^2-16+9(y+1)^2-9-11=0\iff4(x-2)^2+9(y+1)^2=36$ ; on divise par 36. C'est une ellipse de centre $\Omega(2\,;-1)$, d'axe focal parallèle à $(Ox)$.`,
    }),
    q('2', 0.75, ['geo.6'], L`Donner les sommets, les foyers et l'excentricité de $\mathcal E$ ; saisir l'excentricité.`, {
      answer: nb('sqrt(5)/3'),
      hints: [L`$a=3$, $b=2$, $c^2=a^2-b^2$.`],
      solution: L`Sommets $(5\,;-1)$, $(-1\,;-1)$, $(2\,;1)$, $(2\,;-3)$. $c=\sqrt5$ : foyers $(2\pm\sqrt5\,;-1)$ ; $e=\frac{\sqrt5}3$.`,
    }),
    q('3', 0.75, ['geo.6'], L`Donner les équations des directrices de $\mathcal E$ ; écrire celle qui est associée au foyer d'abscisse $2+\sqrt5$ sous la forme $x=k$.`, {
      answer: nb('2+9/sqrt(5)'),
      hints: [L`Dans le repère centré en $\Omega$, les directrices sont les droites $X=\pm\frac{a^2}c$.`],
      solution: L`$x=2\pm\frac9{\sqrt5}$ ; la directrice associée à $(2+\sqrt5\,;-1)$ est $x=2+\frac9{\sqrt5}\approx6{,}02$.`,
    }),
    q('4', 0.75, ['geo.6', 'alg.1'], L`Déterminer les abscisses des points d'intersection de $\mathcal E$ avec l'axe des abscisses.`, {
      answer: nbs(['$x=$', '$x=$'], ['2+1.5*sqrt(3)', '2-1.5*sqrt(3)'], true),
      hints: [L`Remplace $y=0$ dans l'équation de départ.`],
      solution: L`$4x^2-16x-11=0$ : $\Delta=256+176=432=(12\sqrt3)^2$, $x=\frac{16\pm12\sqrt3}8=2\pm\frac32\sqrt3$.`,
    }),
    q('5', 0.75, ['geo.6'], L`Vérifier que les points $M(2+3\cos t\,;-1+2\sin t)$, $t\in\mathbb R$, sont sur $\mathcal E$. En écrivant $3\cos t+2\sin t=\sqrt{13}\cos(t-\varphi)$, déterminer la plus grande valeur de $x+y$ pour $M\in\mathcal E$.`, {
      answer: nb('1+sqrt(13)'),
      hints: [L`$\varphi$ est défini par $\cos\varphi=\frac3{\sqrt{13}}$ et $\sin\varphi=\frac2{\sqrt{13}}$.`],
      solution: L`$\frac{9\cos^2t}9+\frac{4\sin^2t}4=1$. $x+y=1+3\cos t+2\sin t=1+\sqrt{13}\cos(t-\varphi)$, dont le maximum est $1+\sqrt{13}$ (atteint pour $t=\varphi$). Tout point de $\mathcal E$ s'écrit ainsi.`,
    }),
  ]),

  partie('Exercice 2', 3, L`On considère la droite $D$ d'équation $11x-7y=3$ dans un repère orthonormé, et on cherche ses points à coordonnées entières.`, [
    q('1', 0.75, ['arith.6', 'arith.5'], L`Démontrer que si $(x\,;y)$ est un couple d'entiers solution, alors $4x\equiv3\ [7]$, puis que $x\equiv6\ [7]$. Donner une solution particulière.`, {
      answer: nbs(['$x_0=$', '$y_0=$'], [6, 9]),
      hints: [L`$11\equiv4\ [7]$ et $4\times2\equiv1\ [7]$.`],
      solution: L`$11x=3+7y$ donne $4x\equiv3\ [7]$ ; en multipliant par 2 : $8x\equiv x\equiv6\ [7]$. Pour $x=6$ : $66-3=63=7\times9$, $y=9$.`,
    }),
    q('2', 0.75, ['arith.6', 'arith.3'], L`Résoudre l'équation $11x-7y=3$ dans $\mathbb Z^2$.`, {
      hints: [L`Soustrais $11\times6-7\times9=3$ et utilise le théorème de Gauss.`],
      solution: L`$11(x-6)=7(y-9)$ : 7 divise $11(x-6)$ et est premier avec 11, donc $x-6=7k$, puis $y-9=11k$. Réciproquement ces couples conviennent : $(6+7k\,;9+11k)$, $k\in\mathbb Z$.`,
    }),
    q('3', 1, ['arith.6'], L`Combien de points à coordonnées entières de $D$ ont une abscisse comprise entre 0 et 100 ?`, {
      answer: nb(14),
      hints: [L`Résous $0\le6+7k\le100$ dans $\mathbb Z$.`],
      solution: L`$-\frac67\le k\le\frac{94}7\approx13{,}4$ : $k\in\{0,\dots,13\}$, soit 14 points, de $(6\,;9)$ à $(97\,;152)$.`,
    }),
    q('4', 0.5, ['arith.6', 'geo.5', 'alg.1'], L`Déterminer le point à coordonnées entières de $D$ le plus proche de l'origine.`, {
      answer: nbs(['$x=$', '$y=$'], [-1, -2]),
      hints: [L`Compare les distances pour les valeurs de $k$ voisines de 0.`],
      solution: L`$OM^2=(6+7k)^2+(9+11k)^2$, polynôme du second degré en $k$ minimal pour $k=-\frac{6\times7+9\times11}{49+121}\approx-0{,}83$. $k=-1$ donne $(-1\,;-2)$, $OM^2=5$ ; $k=0$ donne $117$. Le point est $(-1\,;-2)$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Soit $\theta\in\,]0\,;\pi[$. On considère l'équation $(E_\theta)$ : $z^2-2z\cos\theta+1=0$ dans $\mathbb C$.`, [
    q('1', 0.75, ['alg.2', 'alg.3'], L`Résoudre $(E_\theta)$ et écrire ses solutions sous forme exponentielle. On note $z_1$ la solution de partie imaginaire positive et $z_2$ l'autre.`, {
      hints: [L`$\Delta=4\cos^2\theta-4=-4\sin^2\theta$.`],
      solution: L`$\Delta=-4\sin^2\theta=(2i\sin\theta)^2<0$ : $z=\cos\theta\pm i\sin\theta$, soit $z_1=e^{i\theta}$ et $z_2=e^{-i\theta}$.`,
    }),
    q('2', 0.75, ['alg.2', 'alg.3'], L`Pour $\theta=\frac\pi3$, donner la solution de partie imaginaire positive sous forme algébrique, et vérifier que son cube vaut $-1$.`, {
      answer: cx('0.5', 'sqrt(3)/2'),
      hints: [L`$e^{i\pi}=-1$.`],
      solution: L`$z_1=e^{i\pi/3}=\frac12+i\frac{\sqrt3}2$, et $z_1^3=e^{i\pi}=-1$.`,
    }),
    q('3', 0.75, ['alg.3'], L`Démontrer que $z_1^n+z_2^n=2\cos(n\theta)$ pour tout entier $n$.`, {
      hints: [L`Utilise la formule de Moivre.`],
      solution: L`$e^{in\theta}+e^{-in\theta}=\cos n\theta+i\sin n\theta+\cos n\theta-i\sin n\theta=2\cos n\theta$.`,
    }),
    q('4', 0.75, ['alg.3', 'arith.5'], L`Pour $\theta=\frac\pi3$, calculer $z_1^{2\,026}+z_2^{2\,026}$.`, {
      answer: nb(-1),
      hints: [L`Cherche le reste de 2 026 dans la division par 6.`],
      solution: L`$2\cos\frac{2\,026\pi}3$ ; $2\,026=6\times337+4$, donc $\frac{2\,026\pi}3=674\pi+\frac{4\pi}3$ et la somme vaut $2\cos\frac{4\pi}3=-1$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $\mathbb R\setminus\{-1\}$ par $f(x)=\dfrac{x^2+3}{x+1}$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.5, ['ana.1', 'alg.1'], L`Démontrer que $f(x)=x-1+\dfrac4{x+1}$. Déterminer les limites de $f$ en $-\infty$, en $+\infty$, et à gauche et à droite de $-1$.`, {
        hints: [L`Réduis $x-1+\frac4{x+1}$ au même dénominateur.`],
        solution: L`$\frac{(x-1)(x+1)+4}{x+1}=\frac{x^2+3}{x+1}$. En $\pm\infty$, $f\to\pm\infty$. En $-1$ : $x^2+3\to4$ ; $f\to-\infty$ à gauche et $+\infty$ à droite (asymptote $x=-1$).`,
      }),
      q('A.2', 0.5, ['ana.2'], L`Démontrer que $f'(x)=\dfrac{(x-1)(x+3)}{(x+1)^2}$ et dresser le tableau de variations de $f$. Donner son maximum local et son minimum local.`, {
        answer: nbs(['maximum local', 'minimum local'], [-6, 2]),
        hints: [L`$f'(x)=1-\frac4{(x+1)^2}$.`],
        solution: L`$f'(x)=\frac{(x+1)^2-4}{(x+1)^2}=\frac{(x-1)(x+3)}{(x+1)^2}$ : $f$ croît sur $]-\infty\,;-3]$, décroît sur $[-3\,;-1[$ et sur $]-1\,;1]$, croît sur $[1\,;+\infty[$. $f(-3)=-6$ (maximum local), $f(1)=2$ (minimum local).`,
      }),
      q('A.3', 0.5, ['ana.1', 'ana.6'], L`Démontrer que la droite $\Delta$ : $y=x-1$ est asymptote à $\mathcal C$, et étudier leur position relative.`, {
        hints: [L`Utilise A.1.`],
        solution: L`$f(x)-(x-1)=\frac4{x+1}\to0$ en $\pm\infty$. Positif pour $x>-1$ : $\mathcal C$ est au-dessus de $\Delta$ ; au-dessous pour $x<-1$.`,
      }),
      q('A.4', 0.5, ['ana.6'], L`Démontrer que le point $\Omega(-1\,;-2)$ est centre de symétrie de $\mathcal C$.`, {
        hints: [L`Vérifie que $f(-2-x)+f(x)=-4$ pour tout $x\ne-1$.`],
        solution: L`$f(-2-x)=-2-x-1+\frac4{-1-x}=-x-3-\frac4{x+1}$, donc $f(-2-x)+f(x)=-4=2\times(-2)$ : les points d'abscisses $x$ et $-2-x$ sont symétriques par rapport à $\Omega$.`,
      }),
      q('A.5', 0.5, ['ana.2'], L`Déterminer la tangente à $\mathcal C$ au point d'abscisse 0.`, {
        answer: expr('-3x+3', { label: '$y=$' }),
        hints: [L`Utilise $y=f'(0)(x-0)+f(0)$.`],
        solution: L`$y=-3x+3$.`,
      }),
      q('A.6', 0.5, ['ana.6'], L`Tracer $\Delta$, les asymptotes et $\mathcal C$.`, {
        solution: L`Deux branches symétriques par rapport à $\Omega$ : à droite de $x=-1$, la courbe descend de $+\infty$ à $(1\,;2)$ puis remonte au-dessus de $\Delta$ ; à gauche, elle monte sous $\Delta$ jusqu'à $(-3\,;-6)$ puis plonge vers $-\infty$.`,
      }),
      q('B.1', 1, ['ana.1', 'ana.6'], L`Discuter suivant les valeurs du réel $m$ le nombre de solutions de l'équation $f(x)=m$. Résoudre l'équation pour $m=3$.`, {
        answer: nbs(['$x_1=$', '$x_2=$'], [0, 3], true),
        hints: [L`Utilise le tableau de variations ; pour $m=3$, $x^2+3=3(x+1)$.`],
        solution: L`$m<-6$ : deux solutions (une sur chaque intervalle de $]-\infty\,;-1[$) ; $m=-6$ : une ; $-6<m<2$ : aucune ; $m=2$ : une ; $m>2$ : deux (dans $]-1\,;+\infty[$). Pour $m=3$ : $x^2-3x=0$, $x=0$ ou $x=3$.`,
      }),
      q('B.2', 0.75, ['ana.6'], L`Pour $x>-1$, écrire $f(x)=(x+1)+\dfrac4{x+1}-2$ et retrouver, sans dérivée, que $f(x)\ge2$, avec égalité seulement pour $x=1$.`, {
        hints: [L`Pose $t=x+1>0$ et réduis $f(x)-2$ au même dénominateur.`],
        solution: L`Avec $t=x+1>0$ : $f(x)-2=t+\frac4t-4=\frac{(t-2)^2}t\ge0$, nul seulement pour $t=2$, soit $x=1$.`,
      }),
      q('B.3', 0.75, ['arith.1', 'ana.6'], L`Déterminer les points de $\mathcal C$ dont les deux coordonnées sont des entiers. Combien y en a-t-il ?`, {
        answer: nb(6),
        hints: [L`Pour $x$ entier, $f(x)$ est entier si et seulement si $x+1$ divise 4.`],
        solution: L`$f(x)=x-1+\frac4{x+1}$ : pour $x$ entier, il faut $x+1\in\{\pm1,\pm2,\pm4\}$, soit $x\in\{0,-2,1,-3,3,-5\}$. Points : $(0\,;3)$, $(-2\,;-7)$, $(1\,;2)$, $(-3\,;-6)$, $(3\,;3)$, $(-5\,;-7)$ : six points.`,
      }),
      q('B.4', 1, ['ana.2', 'alg.1'], L`Déterminer les abscisses des points de $\mathcal C$ en lesquels la tangente passe par l'origine.`, {
        answer: nbs(['$a=$', '$a=$'], ['3+2*sqrt(3)', '3-2*sqrt(3)'], true),
        hints: [L`La tangente au point d'abscisse $a$ passe par $O$ si et seulement si $f(a)=af'(a)$.`],
        solution: L`$f(a)=af'(a)\iff\frac{a^2+3}{a+1}=\frac{a(a-1)(a+3)}{(a+1)^2}\iff(a^2+3)(a+1)=a(a^2+2a-3)\iff a^3+a^2+3a+3=a^3+2a^2-3a\iff a^2-6a-3=0$, d'où $a=3\pm2\sqrt3$ (tous deux différents de $-1$).`,
      }),
      q('C.1', 1, ['alg.4'], L`On définit $u_0=4$ et $u_{n+1}=f(u_n)$. Démontrer que $f(3)=3$, puis par récurrence que $3\le u_{n+1}\le u_n$ pour tout $n$.`, {
        hints: [L`$f$ est croissante sur $[1\,;+\infty[$, et $f(x)-x=\frac{3-x}{x+1}$.`],
        solution: L`$f(3)=\frac{12}4=3$. $u_1=\frac{19}5\in[3\,;4]$. Si $3\le u_{n+1}\le u_n$, la croissance de $f$ sur $[1\,;+\infty[$ donne $3=f(3)\le f(u_{n+1})\le f(u_n)$, soit $3\le u_{n+2}\le u_{n+1}$.`,
      }),
      q('C.2', 0.25, ['alg.4', 'ana.1'], L`En déduire que $(u_n)$ converge, et déterminer sa limite.`, {
        answer: nb(3),
        hints: [L`Résous $f(\ell)=\ell$.`],
        solution: L`Décroissante et minorée par 3 : elle converge vers $\ell\ge3$ avec $f(\ell)=\ell$, soit $\ell^2+3=\ell^2+\ell$ : $\ell=3$.`,
      }),
      q('C.3', 1, ['alg.4'], L`Démontrer que $u_{n+1}-3=\dfrac{u_n(u_n-3)}{u_n+1}$, puis que $0\le u_n-3\le\left(\dfrac45\right)^n$.`, {
        hints: [L`Pour $3\le x\le4$, $\frac x{x+1}\le\frac45$.`],
        solution: L`$f(x)-3=\frac{x^2-3x}{x+1}=\frac{x(x-3)}{x+1}$. Comme $x\mapsto\frac x{x+1}=1-\frac1{x+1}$ est croissante et $u_n\le4$ : $u_{n+1}-3\le\frac45(u_n-3)$. Par récurrence, $u_n-3\le\left(\frac45\right)^n(u_0-3)=\left(\frac45\right)^n$.`,
      }),
      q('C.4', 0.25, ['alg.4', 'ana.3'], L`À partir de quel rang cette majoration garantit-elle $u_n-3<10^{-2}$ ?`, {
        answer: nb(21),
        hints: [L`Passe au logarithme ; $\ln0{,}8<0$.`],
        solution: L`$0{,}8^n<0{,}01\iff n>\frac{\ln0{,}01}{\ln0{,}8}\approx20{,}6$ : à partir de $n=21$.`,
      }),
      q('C.5', 1, ['alg.4'], L`Démontrer de même que $u_n-3\ge\left(\dfrac34\right)^n$ pour tout $n$. Peut-on avoir $u_n-3<10^{-2}$ avant le rang 17 ?`, {
        hints: [L`Pour $x\ge3$, $\frac x{x+1}\ge\frac34$ ; compare ensuite $\left(\frac34\right)^{16}$ à $10^{-2}$.`],
        solution: L`$x\mapsto\frac x{x+1}$ est croissante, donc $\frac{u_n}{u_n+1}\ge\frac34$ et $u_{n+1}-3\ge\frac34(u_n-3)$ ; par récurrence $u_n-3\ge\left(\frac34\right)^n$. Or $\left(\frac34\right)^n\ge10^{-2}\iff n\le\frac{\ln0{,}01}{\ln0{,}75}\approx16{,}0$ : pour $n\le16$, $u_n-3\ge0{,}01$. Le rang cherché est donc compris entre 17 et 21.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 6: 'Partie B : équations, points entiers et tangentes', 10: 'Partie C : la suite uₙ₊₁ = f(uₙ)' },
  ),
])
