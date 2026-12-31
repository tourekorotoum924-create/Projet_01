import { L, choix, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S043 = sujet(43, 'Bac blanc : isobarycentre d’un tétraèdre régulier, probabilités conditionnelles, algorithme d’Euclide et fonction sin x / (2 + cos x)', 2, [
  partie('Exercice 1', 4, L`L'espace est muni d'un repère orthonormé. On considère $A(2\,;0\,;0)$, $B(0\,;2\,;0)$, $C(0\,;0\,;2)$ et $D(2\,;2\,;2)$, et $G$ l'isobarycentre de $A$, $B$, $C$, $D$.`, [
    q('1', 0.75, ['geo.4', 'geo.3'], L`Calculer les coordonnées de $G$ et vérifier que $ABCD$ est un tétraèdre régulier.`, {
      answer: nbs(['$x_G=$', '$y_G=$', '$z_G=$'], [1, 1, 1]),
      hints: [L`Moyenne des coordonnées ; calcule les six longueurs.`],
      solution: L`$G(1\,;1\,;1)$. Les six arêtes mesurent toutes $\sqrt8=2\sqrt2$ : le tétraèdre est régulier.`,
    }),
    q('2', 0.75, ['geo.4'], L`Soit $I$ le milieu de $[AB]$ et $J$ celui de $[CD]$. Démontrer, par associativité, que $G$ est le milieu de $[IJ]$.`, {
      solution: L`$I$ est le barycentre de $(A,1)$, $(B,1)$ et $J$ celui de $(C,1)$, $(D,1)$ ; $G$ est donc celui de $(I,2)$, $(J,2)$ : le milieu de $[IJ]$. Vérification : $I(1\,;1\,;0)$, $J(1\,;1\,;2)$.`,
    }),
    q('3', 1, ['geo.4', 'geo.3'], L`Soit $H$ le centre de gravité du triangle $ABC$. Démontrer que $\overrightarrow{DG}=k\overrightarrow{DH}$ et donner $k$.`, {
      answer: nb('0.75'),
      hints: [L`$G$ est le barycentre de $(H,3)$ et $(D,1)$.`],
      solution: L`Par associativité, $G$ est le barycentre de $(H,3)$, $(D,1)$ : $\overrightarrow{DG}=\frac34\overrightarrow{DH}$. Vérification : $H\left(\frac23\,;\frac23\,;\frac23\right)$.`,
    }),
    q('4', 1, ['geo.4', 'geo.3'], L`Déterminer l'ensemble des points $M$ tels que $\left\|\overrightarrow{MA}+\overrightarrow{MB}+\overrightarrow{MC}+\overrightarrow{MD}\right\|=4\sqrt3$. Démontrer qu'il passe par les quatre sommets ; donner son rayon.`, {
      answer: nb('sqrt(3)'),
      hints: [L`La somme vaut $4\overrightarrow{MG}$.`],
      solution: L`$4MG=4\sqrt3$ : sphère de centre $G$, de rayon $\sqrt3$. $GA=GB=GC=GD=\sqrt{1+1+1}=\sqrt3$ : c'est la sphère circonscrite au tétraèdre.`,
    }),
    q('5', 0.5, ['geo.3'], L`Vérifier que le plan $(ABC)$ a pour équation $x+y+z=2$ et calculer la distance de $G$ à ce plan.`, {
      answer: nb('1/sqrt(3)'),
      hints: [L`$\frac{|ax+by+cz-d|}{\sqrt{a^2+b^2+c^2}}$.`],
      solution: L`$A$, $B$, $C$ vérifient l'équation. $d=\frac{|3-2|}{\sqrt3}=\frac1{\sqrt3}$ (c'est $GH$).`,
    }),
  ]),

  partie('Exercice 2', 3, L`Un concours comporte deux épreuves. 60 % des candidats réussissent la première (événement $R_1$). Parmi eux, 70 % réussissent la seconde ($R_2$) ; parmi ceux qui ont échoué à la première, seuls 20 % réussissent la seconde.`, [
    q('1', 0.75, ['alg.7'], L`Calculer $P(R_2)$.`, {
      answer: nb('0.5'),
      hints: [L`Formule des probabilités totales.`],
      solution: L`$P(R_2)=0{,}6\times0{,}7+0{,}4\times0{,}2=0{,}42+0{,}08=0{,}5$.`,
    }),
    q('2', 0.75, ['alg.7'], L`Un candidat a réussi la seconde épreuve. Quelle est la probabilité qu'il ait aussi réussi la première ?`, {
      answer: nb('0.84'),
      hints: [L`$P_{R_2}(R_1)=\dfrac{P(R_1\cap R_2)}{P(R_2)}$.`],
      solution: L`$\frac{0{,}42}{0{,}5}=0{,}84$.`,
    }),
    q('3', 0.5, ['alg.7'], L`Les événements $R_1$ et $R_2$ sont-ils indépendants ? Justifier.`, {
      answer: choix(['non', 'oui'], 0),
      hints: [L`Compare $P(R_1\cap R_2)$ et $P(R_1)P(R_2)$.`],
      solution: L`$P(R_1\cap R_2)=0{,}42\ne0{,}6\times0{,}5=0{,}3$ : ils ne sont pas indépendants.`,
    }),
    q('4', 0.75, ['alg.7'], L`Dix candidats, choisis indépendamment, passent la seconde épreuve ; $X$ est le nombre de ceux qui la réussissent. Calculer $P(X\ge8)$ (valeur exacte) et $E(X)$. Donner $P(X\ge8)$.`, {
      answer: nb('7/128'),
      hints: [L`$X\sim\mathcal B(10\,;0{,}5)$ ; $\binom{10}8=45$.`],
      solution: L`$P(X\ge8)=\frac{45+10+1}{2^{10}}=\frac{56}{1\,024}=\frac7{128}\approx0{,}055$ ; $E(X)=5$.`,
    }),
    q('5', 0.25, ['alg.7'], L`Un candidat a échoué à la seconde épreuve. Quelle est la probabilité qu'il ait réussi la première ?`, {
      answer: nb('0.36'),
      hints: [L`$P(\overline{R_2})=1-P(R_2)$.`],
      solution: L`$\frac{0{,}6\times0{,}3}{0{,}5}=0{,}36$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`On cherche les couples d'entiers relatifs $(x\,;y)$ tels que $43x+13y=1$.`, [
    q('1', 0.5, ['arith.2', 'arith.3'], L`Appliquer l'algorithme d'Euclide à 43 et 13. Que vaut leur PGCD ?`, {
      answer: nb(1),
      hints: [L`Divise 43 par 13, puis 13 par le reste, et ainsi de suite.`],
      solution: L`$43=3\times13+4$, $13=3\times4+1$, $4=4\times1+0$ : le PGCD est le dernier reste non nul, 1.`,
    }),
    q('2', 0.75, ['arith.3'], L`En « remontant » l'algorithme, trouver des entiers $u$ et $v$ tels que $43u+13v=1$.`, {
      answer: nbs(['$u=$', '$v=$'], [-3, 10]),
      hints: [L`$1=13-3\times4$, puis remplace 4 par $43-3\times13$.`],
      solution: L`$1=13-3(43-3\times13)=10\times13-3\times43$ : $u=-3$, $v=10$.`,
    }),
    q('3', 1, ['arith.3', 'arith.6'], L`Résoudre l'équation $43x+13y=1$ en justifiant avec le théorème de Gauss, et exprimer $x$ en fonction d'un entier $k$ à partir du couple $(u\,;v)$ de la question 2.`, {
      answer: expr('-3+13x', { variable: 'x', domain: [-3, 3], label: '$x_k=$ (écrire avec $x$ à la place de $k$)' }),
      hints: [L`Soustrais l'égalité de la question 2.`],
      solution: L`$43(x+3)=-13(y-10)$ ; 13 divise $43(x+3)$ et est premier avec 43, donc divise $x+3$ : $x=-3+13k$, puis $y=10-43k$. Réciproquement, ces couples conviennent.`,
    }),
    q('4', 0.75, ['arith.5', 'arith.3'], L`En déduire l'inverse de 13 modulo 43, puis résoudre $13x\equiv5\ [43]$. Donner la plus petite solution positive.`, {
      answer: nb(7),
      hints: [L`$13\times10\equiv1\ [43]$.`],
      solution: L`$13\times10\equiv1$ : on multiplie par 10, $x\equiv50\equiv7\ [43]$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $\mathbb R$ par $f(x)=\dfrac{\sin x}{2+\cos x}$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.5, ['ana.6'], L`Justifier que $f$ est définie sur $\mathbb R$, périodique de période $2\pi$ et impaire. Sur quel intervalle suffit-il de l'étudier ?`, {
        solution: L`$2+\cos x\ge1>0$. $f(x+2\pi)=f(x)$ et $f(-x)=\frac{-\sin x}{2+\cos x}=-f(x)$. On l'étudie sur $[0\,;\pi]$, puis on complète par symétrie de centre $O$ et par translations de $2\pi$.`,
      }),
      q('A.2', 1, ['ana.2'], L`Démontrer que $f'(x)=\dfrac{2\cos x+1}{(2+\cos x)^2}$.`, {
        answer: expr('(2cos(x)+1)/(2+cos(x))^2', { domain: [0, 3], label: "$f'(x)=$" }),
        hints: [L`Dérivée d'un quotient, puis $\cos^2x+\sin^2x=1$.`],
        solution: L`$f'(x)=\dfrac{\cos x(2+\cos x)+\sin^2x}{(2+\cos x)^2}=\dfrac{2\cos x+1}{(2+\cos x)^2}$.`,
      }),
      q('A.3', 0.75, ['ana.6'], L`Dresser le tableau de variations de $f$ sur $[0\,;\pi]$ et donner les coordonnées du maximum.`, {
        answer: nbs(['abscisse', 'maximum'], ['2pi/3', 'sqrt(3)/3']),
        hints: [L`Sur $[0\,;\pi]$, $2\cos x+1\ge0\iff x\le\frac{2\pi}3$.`],
        solution: L`$f$ croît sur $\left[0\,;\frac{2\pi}3\right]$, décroît sur $\left[\frac{2\pi}3\,;\pi\right]$. $f\left(\frac{2\pi}3\right)=\dfrac{\sqrt3/2}{3/2}=\dfrac{\sqrt3}3$ ; $f(0)=f(\pi)=0$.`,
      }),
      q('A.4', 0.5, ['ana.2'], L`Déterminer une équation de la tangente en $O$. Donner $y=\ldots$`, {
        answer: expr('x/3', { label: '$y=$' }),
        hints: [L`Calcule $f(0)$ et $f'(0)$ avec la question A.2.`],
        solution: L`$f'(0)=\frac13$ : $y=\frac x3$.`,
      }),
      q('A.5', 0.5, ['ana.6'], L`En déduire que, pour tout réel $x$, $-\dfrac{\sqrt3}3\le f(x)\le\dfrac{\sqrt3}3$.`, {
        solution: L`Sur $[0\,;\pi]$, $0\le f\le\frac{\sqrt3}3$ ; par imparité, sur $[-\pi\,;0]$, $-\frac{\sqrt3}3\le f\le0$ ; par périodicité, l'encadrement vaut sur $\mathbb R$.`,
      }),
      q('A.6', 0.5, ['ana.6'], L`Tracer $\mathcal C$ sur $[-\pi\,;\pi]$.`, {
        solution: L`Courbe impaire passant par $(-\pi\,;0)$, $O$ (pente $\frac13$) et $(\pi\,;0)$, maximum $\left(\frac{2\pi}3\,;0{,}577\right)$, minimum $\left(-\frac{2\pi}3\,;-0{,}577\right)$.`,
      }),
      q('B.1', 0.5, ['ana.4', 'ana.3'], L`Vérifier que $F(x)=-\ln(2+\cos x)$ est une primitive de $f$.`, {
        solution: L`$F'(x)=-\dfrac{-\sin x}{2+\cos x}=f(x)$.`,
      }),
      q('B.2', 0.75, ['ana.4'], L`Calculer l'aire, en unités d'aire, du domaine limité par $\mathcal C$ et l'axe des abscisses sur $[0\,;\pi]$.`, {
        answer: nb('ln(3)'),
        hints: [L`$f\ge0$ sur $[0\,;\pi]$ ; $F(\pi)-F(0)$.`],
        solution: L`$F(\pi)-F(0)=-\ln1+\ln3=\ln3\approx1{,}10$ u.a.`,
      }),
      q('B.3', 0.25, ['ana.4'], L`Quelle est la valeur moyenne de $f$ sur $[-\pi\,;\pi]$ ?`, {
        answer: nb(0),
        hints: [L`Imparité.`],
        solution: L`$f$ est impaire : l'intégrale sur $[-\pi\,;\pi]$ est nulle.`,
      }),
      q('B.4', 0.5, ['ana.4', 'ana.3'], L`Calculer $\displaystyle\int_0^{\pi/2}f(x)\,dx$.`, {
        answer: nb('ln(3/2)'),
        hints: [L`$\cos\frac\pi2=0$.`],
        solution: L`$-\ln2+\ln3=\ln\frac32$.`,
      }),
      q('B.5', 0.75, ['ana.4', 'ana.6'], L`Démontrer que, pour tout $x\in[0\,;\pi]$, $\dfrac{\sin x}3\le f(x)\le\sin x$. En déduire un encadrement de $\displaystyle\int_0^\pi f(x)\,dx$, puis comparer avec sa valeur exacte.`, {
        answer: nb('ln(3)'),
        hints: [L`Sur $[0\,;\pi]$, $\sin x\ge0$ et $1\le2+\cos x\le3$.`],
        solution: L`On divise $\sin x\ge0$ par $2+\cos x\in[1\,;3]$. Par croissance de l'intégrale, $\frac23\le\int_0^\pi f\le2$. La valeur exacte est $[-\ln(2+\cos x)]_0^\pi=\ln3\approx1{,}10$.`,
      }),
      q('C.1', 0.75, ['ana.4', 'ana.3'], L`Pour tout entier $n\ge2$, on pose $u_n=\displaystyle\int_0^\pi\frac{\sin x}{n+\cos x}\,dx$. Démontrer que $u_n=\ln\dfrac{n+1}{n-1}$.`, {
        answer: expr('ln((n+1)/(n-1))', { variable: 'n', domain: [2, 10], label: '$u_n=$' }),
        hints: [L`Une primitive de $\dfrac{\sin x}{n+\cos x}$ est $-\ln(n+\cos x)$.`],
        solution: L`$n+\cos x>0$ et $u_n=\left[-\ln(n+\cos x)\right]_0^\pi=-\ln(n-1)+\ln(n+1)=\ln\frac{n+1}{n-1}$ (on retrouve $u_2=\ln3$).`,
      }),
      q('C.2', 0.5, ['alg.4', 'ana.4'], L`Démontrer, sans utiliser C.1, que la suite $(u_n)$ est décroissante.`, {
        solution: L`Sur $[0\,;\pi]$, $\sin x\ge0$ et $n+1+\cos x>n+\cos x>0$, donc $\frac{\sin x}{n+1+\cos x}\le\frac{\sin x}{n+\cos x}$ ; par croissance de l'intégrale, $u_{n+1}\le u_n$.`,
      }),
      q('C.3', 0.25, ['alg.4', 'ana.1'], L`Déterminer la limite de $(u_n)$.`, {
        answer: nb(0),
        hints: [L`$\frac{n+1}{n-1}\to1$.`],
        solution: L`$\ln\frac{n+1}{n-1}\to\ln1=0$.`,
      }),
      q('C.4', 1.25, ['alg.4', 'ana.3'], L`En admettant que, pour tout $t>0$, $\dfrac t{1+t}\le\ln(1+t)\le t$, démontrer que $\dfrac2{n+1}\le u_n\le\dfrac2{n-1}$, puis déterminer la limite de $nu_n$.`, {
        answer: nb(2),
        hints: [L`$\frac{n+1}{n-1}=1+t$ avec $t=\frac2{n-1}$.`],
        solution: L`Avec $t=\frac2{n-1}$ : $\frac t{1+t}=\frac{2}{n+1}$, d'où $\frac2{n+1}\le u_n\le\frac2{n-1}$. Donc $\frac{2n}{n+1}\le nu_n\le\frac{2n}{n-1}$ et, par les gendarmes, $nu_n\to2$.`,
      }),
      q('C.5', 0.75, ['alg.4', 'ana.3'], L`Déterminer le plus petit entier $n$ tel que $u_n<0{,}01$.`, {
        answer: nb(201),
        hints: [L`$u_n<0{,}01\iff\dfrac{n+1}{n-1}<e^{0{,}01}$ ; isole $n$.`],
        solution: L`$n+1<e^{0{,}01}(n-1)\iff n>\frac{e^{0{,}01}+1}{e^{0{,}01}-1}\approx200{,}0017$ : $n=201$. (C.4 donne seulement $u_n\le\frac2{n-1}$, qui garantit $n\ge202$.)`,
      }),
    ],
    { 0: 'Partie A : étude de f', 6: 'Partie B : intégrales', 11: 'Partie C : une suite d’intégrales' },
  ),
])
