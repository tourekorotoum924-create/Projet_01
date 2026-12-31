import { L, choix, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S044 = sujet(44, 'Bac blanc : linéarisation de cos⁴θ, droites concourantes par barycentres, ajustement d’une série chronologique et fonction x + 4/x²', 2, [
  partie('Exercice 1', 4, L`Pour tout réel $\theta$, on utilise les formules d'Euler $\cos\theta=\dfrac{e^{i\theta}+e^{-i\theta}}2$.`, [
    q('1', 0.25, ['alg.3'], L`Justifier la formule d'Euler pour $\cos\theta$.`, {
      solution: L`$e^{i\theta}=\cos\theta+i\sin\theta$ et $e^{-i\theta}=\cos\theta-i\sin\theta$ ; en additionnant : $e^{i\theta}+e^{-i\theta}=2\cos\theta$.`,
    }),
    q('2', 1, ['alg.3'], L`Démontrer que $\cos^4\theta=\dfrac18\left(\cos4\theta+4\cos2\theta+3\right)$.`, {
      solution: L`$\cos^4\theta=\frac1{16}\left(e^{i\theta}+e^{-i\theta}\right)^4=\frac1{16}\left(e^{4i\theta}+4e^{2i\theta}+6+4e^{-2i\theta}+e^{-4i\theta}\right)=\frac1{16}\left(2\cos4\theta+8\cos2\theta+6\right)$, d'où le résultat.`,
    }),
    q('3', 0.75, ['alg.3', 'ana.4'], L`En déduire la valeur exacte de $\displaystyle\int_0^{\pi/2}\cos^4\theta\,d\theta$.`, {
      answer: nb('3pi/16'),
      hints: [L`Primitive de $\cos4\theta$ : $\frac14\sin4\theta$.`],
      solution: L`$\frac18\left[\frac14\sin4\theta+2\sin2\theta+3\theta\right]_0^{\pi/2}=\frac18\times\frac{3\pi}2=\frac{3\pi}{16}$.`,
    }),
    q('4', 0.5, ['alg.3'], L`Résoudre l'équation $\cos4\theta+4\cos2\theta+3=0$ sur $[0\,;\pi]$.`, {
      answer: nb('pi/2'),
      hints: [L`D'après la question 2, l'équation équivaut à $\cos^4\theta=0$.`],
      solution: L`$\cos^4\theta=0\iff\cos\theta=0\iff\theta=\frac\pi2$ sur $[0\,;\pi]$.`,
    }),
    q('5', 1, ['alg.3'], L`À l'aide de la formule de Moivre, démontrer que $\cos4\theta=8\cos^4\theta-8\cos^2\theta+1$, et vérifier la cohérence avec la question 2.`, {
      solution: L`$\cos4\theta=\operatorname{Re}\left((c+is)^4\right)=c^4-6c^2s^2+s^4$ avec $s^2=1-c^2$ : $c^4-6c^2+6c^4+1-2c^2+c^4=8c^4-8c^2+1$. Avec $\cos2\theta=2c^2-1$ : $\frac18(8c^4-8c^2+1+8c^2-4+3)=c^4$.`,
    }),
    q('6', 0.5, ['alg.3'], L`On admet que $\sin^4\theta=\frac18\left(\cos4\theta-4\cos2\theta+3\right)$. Démontrer que $\cos^4\theta+\sin^4\theta=\dfrac{3+\cos4\theta}4$, puis que $\frac12\le\cos^4\theta+\sin^4\theta\le1$ en précisant les cas d'égalité. Donner la valeur minimale.`, {
      answer: nb('0.5'),
      hints: [L`Additionne les deux linéarisations ; $-1\le\cos4\theta\le1$.`],
      solution: L`La somme vaut $\frac{3+\cos4\theta}4\in\left[\frac12\,;1\right]$. Minimum $\frac12$ quand $\cos4\theta=-1$ ($\theta=\frac\pi4+k\frac\pi2$), maximum 1 quand $\cos4\theta=1$ ($\theta=k\frac\pi2$).`,
    }),
  ]),

  partie('Exercice 2', 3, L`Dans un repère orthonormé, on considère $A(0\,;0)$, $B(6\,;0)$, $C(0\,;6)$ et le barycentre $G$ de $(A,1)$, $(B,2)$, $(C,3)$.`, [
    q('1', 0.5, ['geo.4'], L`Déterminer les coordonnées de $G$.`, {
      answer: nbs(['$x_G=$', '$y_G=$'], [2, 3]),
      hints: [L`$x_G=\dfrac{x_A+2x_B+3x_C}6$.`],
      solution: L`$G\left(\frac{12}6\,;\frac{18}6\right)=(2\,;3)$.`,
    }),
    q('2', 0.75, ['geo.4'], L`Soit $I$ le barycentre de $(B,2)$, $(C,3)$. Démontrer que $G$ est le barycentre de $(A,1)$ et $(I,5)$, et que $A$, $G$, $I$ sont alignés. Donner les coordonnées de $I$.`, {
      answer: nbs(['$x_I=$', '$y_I=$'], ['12/5', '18/5']),
      hints: [L`Associativité du barycentre.`],
      solution: L`Par associativité, $G=\operatorname{bar}\{(A,1),(I,5)\}$ : $G\in(AI)$. $I\left(\frac{12}5\,;\frac{18}5\right)$ et l'on vérifie $\overrightarrow{AG}=\frac56\overrightarrow{AI}$.`,
    }),
    q('3', 0.75, ['geo.4'], L`Soit $J$ le barycentre de $(A,1)$, $(B,2)$ et $K$ celui de $(A,1)$, $(C,3)$. Démontrer que les droites $(AI)$, $(CJ)$ et $(BK)$ sont concourantes.`, {
      solution: L`Par associativité, $G$ est aussi le barycentre de $(J,3)$, $(C,3)$ (donc $G\in(CJ)$) et de $(K,4)$, $(B,2)$ (donc $G\in(BK)$). Avec la question 2, les trois droites passent par $G$.`,
    }),
    q('4', 0.5, ['geo.4', 'geo.5'], L`Déterminer l'ensemble des points $M$ tels que $\left\|\overrightarrow{MA}+2\overrightarrow{MB}+3\overrightarrow{MC}\right\|=12$ ; donner son rayon.`, {
      answer: nb(2),
      hints: [L`$\overrightarrow{MA}+2\overrightarrow{MB}+3\overrightarrow{MC}=6\overrightarrow{MG}$.`],
      solution: L`$6MG=12\iff MG=2$ : cercle de centre $G$ et de rayon 2.`,
    }),
    q('5', 0.5, ['geo.4', 'geo.1'], L`Justifier que $G$ est à l'intérieur du triangle $ABC$, puis calculer l'aire du triangle $GBC$.`, {
      answer: nb(3),
      hints: [L`Distance de $G$ à la droite $(BC)$ d'équation $x+y=6$.`],
      solution: L`Les coefficients sont tous positifs : $G$ est intérieur. $d(G,(BC))=\frac{|2+3-6|}{\sqrt2}=\frac1{\sqrt2}$ et $BC=6\sqrt2$ : aire $\frac12\times6\sqrt2\times\frac1{\sqrt2}=3$, soit $\frac16$ de l'aire de $ABC$ (le coefficient de $A$ sur la somme).`,
    }),
  ]),

  partie('Exercice 3', 3, L`Le nombre $y$ de clients (en milliers) d'un opérateur de mobile money évolue ainsi selon l'année de rang $x$ :

$x_i$ : 1, 2, 3, 4, 5, 6
$y_i$ : 120 ; 135 ; 148 ; 166 ; 180 ; 197`, [
    q('1', 0.25, ['alg.6'], L`Calculer les coordonnées du point moyen $G$ (à $10^{-2}$ près).`, {
      answer: nbs(['$\\bar x=$', '$\\bar y=$'], ['3.5', '946/6']),
      hints: [L`$\sum y_i=946$.`],
      solution: L`$\bar x=3{,}5$ et $\bar y=\frac{946}6\approx157{,}67$.`,
    }),
    q('2', 1, ['alg.6'], L`On donne $V(x)=\frac{35}{12}$ et $\operatorname{cov}(x,y)=\frac{269}6$. Déterminer la droite de régression de $y$ en $x$ (coefficients à $10^{-2}$ près).`, {
      answer: nbs(['$a=$', '$b=$'], ['15.3714', '103.8667']),
      hints: [L`$a=\dfrac{\operatorname{cov}}{V(x)}$ et $b=\bar y-a\bar x$.`],
      solution: L`$a=\frac{269/6}{35/12}=\frac{538}{35}\approx15{,}37$ et $b\approx157{,}67-15{,}37\times3{,}5\approx103{,}87$.`,
    }),
    q('3', 0.75, ['alg.6'], L`Le coefficient de corrélation vaut environ 0,9992. L'ajustement affine est-il justifié ? Estimer le nombre de clients l'année de rang 9 (en milliers, à l'unité près).`, {
      answer: nb(242),
      hints: [L`Remplace $x$ par 9.`],
      solution: L`$r$ est très proche de 1 : oui. $y\approx15{,}37\times9+103{,}87\approx242$ milliers.`,
    }),
    q('4', 0.5, ['alg.6'], L`Selon cet ajustement, à partir de quelle année (rang entier) le nombre de clients dépassera-t-il 250 milliers ?`, {
      answer: nb(10),
      hints: [L`Résous $15{,}37x+103{,}87>250$.`],
      solution: L`$x>\frac{250-103{,}87}{15{,}37}\approx9{,}51$ : à partir de l'année de rang 10.`,
    }),
    q('5', 0.5, ['alg.6', 'ana.3'], L`Calculer le taux d'évolution annuel moyen du nombre de clients entre les années de rang 1 et 6 (en %, à $10^{-1}$ près).`, {
      answer: nb('10.4'),
      hints: [L`Cherche $t$ tel que $120(1+t)^5=197$.`],
      solution: L`$(1+t)^5=\frac{197}{120}$, $1+t=e^{\frac15\ln\frac{197}{120}}\approx1{,}104$ : environ 10,4 % par an.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $]0\,;+\infty[$ par $f(x)=x+\dfrac4{x^2}$, et $\mathcal C$ sa courbe dans un repère orthonormé. On note $\Delta$ la droite d'équation $y=x$.`,
    [
      q('A.1', 0.25, ['ana.1'], L`Déterminer les limites de $f$ en 0 et en $+\infty$.`, {
        answer: choix([L`$+\infty$ et $+\infty$`, L`$0$ et $+\infty$`, L`$+\infty$ et $0$`], 0),
        hints: [L`$\frac4{x^2}\to+\infty$ en 0.`],
        solution: L`En 0, $\frac4{x^2}\to+\infty$ : asymptote $x=0$. En $+\infty$, $x\to+\infty$.`,
      }),
      q('A.2', 0.75, ['ana.1', 'ana.6'], L`Démontrer que $\Delta$ est asymptote à $\mathcal C$ en $+\infty$ et préciser leur position.`, {
        solution: L`$f(x)-x=\frac4{x^2}\to0$ et $>0$ : $\Delta$ est asymptote, $\mathcal C$ est au-dessus.`,
      }),
      q('A.3', 0.5, ['ana.2'], L`Calculer $f'(x)$ et l'écrire sous la forme d'un quotient.`, {
        answer: expr('(x^3-8)/x^3', { domain: [0.5, 5], label: "$f'(x)=$" }),
        hints: [L`$\left(\frac4{x^2}\right)'=-\frac8{x^3}$.`],
        solution: L`$f'(x)=1-\frac8{x^3}=\frac{x^3-8}{x^3}$.`,
      }),
      q('A.4', 0.5, ['ana.6'], L`Dresser le tableau de variations de $f$ et donner son minimum.`, {
        answer: nbs(['abscisse', 'minimum'], [2, 3]),
        hints: [L`$x^3-8\ge0\iff x\ge2$.`],
        solution: L`$f$ décroît sur $]0\,;2]$, croît sur $[2\,;+\infty[$ ; minimum $f(2)=2+1=3$.`,
      }),
      q('A.5', 0.5, ['ana.2'], L`$\mathcal C$ admet-elle une tangente parallèle à $\Delta$ ? Justifier.`, {
        solution: L`$f'(x)=1\iff\frac8{x^3}=0$, impossible : aucune tangente n'est parallèle à $\Delta$ (les pentes tendent vers 1 sans l'atteindre).`,
      }),
      q('A.6', 0.5, ['ana.2'], L`Déterminer la tangente à $\mathcal C$ au point d'abscisse 1. Donner $y=\ldots$`, {
        answer: expr('-7x+12', { label: '$y=$' }),
        hints: [L`$f(1)=5$.`],
        solution: L`$f'(1)=-7$ : $y=-7(x-1)+5=-7x+12$.`,
      }),
      q('A.7', 0.5, ['ana.6', 'ana.2'], L`Démontrer que $f$ est convexe et en déduire que, pour tout $x>0$, $f(x)\ge-7x+12$.`, {
        solution: L`$f''(x)=\frac{24}{x^4}>0$ : $f$ est convexe, sa courbe est au-dessus de ses tangentes, en particulier de la tangente en 1.`,
      }),
      q('A.8', 0.5, ['ana.6'], L`Tracer $\Delta$, la tangente en 1 et $\mathcal C$.`, {
        solution: L`Asymptote verticale $x=0$, minimum $(2\,;3)$, courbe au-dessus de $\Delta$ et s'en rapprochant ; tangente en $(1\,;5)$ de pente $-7$.`,
      }),
      q('A.9', 0.75, ['ana.2'], L`Démontrer qu'aucune tangente à $\mathcal C$ ne passe par l'origine du repère.`, {
        hints: [L`La tangente en $a$ passe par $O$ si et seulement si $f(a)=af'(a)$.`],
        solution: L`$f'(a)=1-\frac8{a^3}$. $af'(a)=a-\frac8{a^2}$ et $f(a)=a+\frac4{a^2}$ : l'égalité donnerait $\frac{12}{a^2}=0$, impossible.`,
      }),
      q('B.1', 1, ['ana.1', 'ana.6'], L`Démontrer que l'équation $f(x)=4$ admet exactement deux solutions $\alpha<2<\beta$, puis encadrer $\beta$ entre deux décimaux consécutifs d'ordre 1.`, {
        answer: choix([L`$3{,}7<\beta<3{,}8$`, L`$3{,}6<\beta<3{,}7$`, L`$3{,}8<\beta<3{,}9$`], 0),
        hints: [L`Théorème de la bijection sur $]0\,;2]$ puis sur $[2\,;+\infty[$.`],
        solution: L`Sur $]0\,;2]$, $f$ décroît de $+\infty$ à $3<4$ : une solution $\alpha$. Sur $[2\,;+\infty[$, $f$ croît de 3 à $+\infty$ : une solution $\beta$. $f(3{,}7)\approx3{,}992<4$ et $f(3{,}8)\approx4{,}077>4$.`,
      }),
      q('B.2', 0.75, ['alg.1', 'ana.1'], L`Démontrer que $\alpha$ et $\beta$ sont racines de $P(x)=x^3-4x^2+4$, puis, à l'aide du théorème des valeurs intermédiaires, que $P$ a une troisième racine dans $]-1\,;0[$.`, {
        solution: L`Pour $x>0$, $f(x)=4\iff x+\frac4{x^2}=4\iff x^3+4=4x^2$. $P$ est continu, $P(-1)=-1<0<P(0)=4$ : $P$ a une racine dans $]-1\,;0[$, distincte de $\alpha$ et $\beta$ qui sont positives.`,
      }),
      q('C.1', 0.75, ['ana.4', 'ana.1'], L`Pour $\lambda>1$, calculer l'aire $\mathcal A(\lambda)$ du domaine compris entre $\mathcal C$, $\Delta$ et les droites $x=1$, $x=\lambda$, puis sa limite en $+\infty$.`, {
        answer: nb(4),
        hints: [L`Une primitive de $\frac4{x^2}$ est $-\frac4x$.`],
        solution: L`$\mathcal A(\lambda)=\left[-\frac4x\right]_1^\lambda=4-\frac4\lambda\to4$.`,
      }),
      q('C.2', 0.75, ['ana.4'], L`Calculer $\displaystyle\int_1^2f(x)\,dx$.`, {
        answer: nb('7/2'),
        hints: [L`Primitive : $\frac{x^2}2-\frac4x$.`],
        solution: L`$\left(2-2\right)-\left(\frac12-4\right)=\frac72$.`,
      }),
      q('C.3', 1, ['alg.4'], L`On pose $S_n=\displaystyle\sum_{k=1}^n\left(f(k)-k\right)=\sum_{k=1}^n\frac4{k^2}$. Démontrer que, pour $k\ge2$, $\dfrac1{k^2}\le\dfrac1{k-1}-\dfrac1k$, puis que $S_n\le8$. En déduire que $(S_n)$ converge.`, {
        solution: L`$\frac1{k-1}-\frac1k=\frac1{k(k-1)}\ge\frac1{k^2}$. Donc $\sum_{k=2}^n\frac1{k^2}\le1-\frac1n\le1$ (somme télescopique) et $S_n\le4(1+1)=8$. $(S_n)$ est croissante (termes positifs) et majorée : elle converge.`,
      }),
      q('C.4', 1, ['alg.4', 'ana.1'], L`Démontrer que $\dfrac1{k^2}\ge\dfrac1k-\dfrac1{k+1}$ pour $k\ge1$, puis que $S_n\ge4\left(1-\dfrac1{n+1}\right)$. En déduire un encadrement de la limite $\ell$ de $(S_n)$.`, {
        hints: [L`$\frac1k-\frac1{k+1}=\frac1{k(k+1)}$ ; la somme se télescope.`],
        solution: L`$\frac1{k(k+1)}\le\frac1{k^2}$. En sommant : $\sum_{k=1}^n\frac1{k^2}\ge1-\frac1{n+1}$, d'où l'inégalité. Par passage à la limite dans $4\left(1-\frac1{n+1}\right)\le S_n\le8$ : $4\le\ell\le8$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 9: 'Partie B : une équation', 11: 'Partie C : aires et somme' },
  ),
])
