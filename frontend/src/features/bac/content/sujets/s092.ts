import { L, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S092 = sujet(92, 'Bac blanc : lignes de niveau MA² − MB² dans l’espace, nombres 121, 1331 et 10201 en base b, premier joueur à obtenir un six et fonction e^(−1/x)', 2, [
  partie('Exercice 1', 4, L`L'espace est muni d'un repère orthonormé. On considère les points $A(1\,;2\,;0)$ et $B(3\,;0\,;2)$, le milieu $I$ de $[AB]$, et pour tout réel $k$ l'ensemble $\mathcal E_k$ des points $M$ tels que $MA^2-MB^2=k$.`, [
    q('1', 0.75, ['geo.1', 'geo.3'], L`Démontrer que pour tout point $M(x\,;y\,;z)$, $MA^2-MB^2=4x-4y+4z-8$. Retrouver ce résultat à l'aide de l'égalité $MA^2-MB^2=2\,\overrightarrow{IM}\cdot\overrightarrow{AB}$, à démontrer.`, {
      hints: [L`$MA^2-MB^2=\left(\overrightarrow{MA}-\overrightarrow{MB}\right)\cdot\left(\overrightarrow{MA}+\overrightarrow{MB}\right)$.`],
      solution: L`En développant : $(x-1)^2+(y-2)^2+z^2-(x-3)^2-y^2-(z-2)^2=4x-4y+4z-8$. Par ailleurs $MA^2-MB^2=\left(\overrightarrow{MA}-\overrightarrow{MB}\right)\cdot\left(\overrightarrow{MA}+\overrightarrow{MB}\right)=\overrightarrow{BA}\cdot2\overrightarrow{MI}=2\overrightarrow{IM}\cdot\overrightarrow{AB}$ ; avec $I(2\,;1\,;1)$ et $\overrightarrow{AB}(2\,;-2\,;2)$ : $2\left(2(x-2)-2(y-1)+2(z-1)\right)=4x-4y+4z-8$.`,
    }),
    q('2', 0.75, ['geo.3'], L`En déduire que $\mathcal E_4$ est un plan, dont on donnera une équation de la forme $x-y+z=d$, et justifier qu'il est perpendiculaire à $(AB)$.`, {
      answer: nb(3),
      hints: [L`Divise par 4.`],
      solution: L`$4x-4y+4z-8=4\iff x-y+z=3$ : un plan de vecteur normal $(1\,;-1\,;1)$, colinéaire à $\overrightarrow{AB}(2\,;-2\,;2)$, donc perpendiculaire à $(AB)$.`,
    }),
    q('3', 0.75, ['geo.3'], L`Déterminer l'intersection de $\mathcal E_4$ avec la droite $D$ de représentation paramétrique $x=t$, $y=1+t$, $z=2t$.`, {
      answer: nbs(['$x$', '$y$', '$z$'], [2, 3, 4]),
      hints: [L`Remplace dans l'équation du plan.`],
      solution: L`$t-(1+t)+2t=3\iff t=2$ : le point $(2\,;3\,;4)$.`,
    }),
    q('4', 0.75, ['geo.3', 'geo.1'], L`Pour quelle valeur de $k$ l'ensemble $\mathcal E_k$ contient-il $I$ ? Que représente alors $\mathcal E_k$ ?`, {
      answer: nb(0),
      hints: [L`$IA=IB$.`],
      solution: L`$IA^2-IB^2=0$ : $k=0$, et $\mathcal E_0$ est le plan $x-y+z=2$, plan médiateur de $[AB]$.`,
    }),
    q('5', 0.5, ['geo.3'], L`Calculer la distance entre les plans parallèles $\mathcal E_0$ et $\mathcal E_4$.`, {
      answer: nb('1/sqrt(3)'),
      hints: [L`Distance de $I$ au plan $\mathcal E_4$.`],
      solution: L`$d(I,\mathcal E_4)=\frac{|2-1+1-3|}{\sqrt3}=\frac1{\sqrt3}$.`,
    }),
    q('6', 0.5, ['geo.1', 'geo.3'], L`Démontrer que $MA^2+MB^2=2MI^2+\dfrac{AB^2}2$, puis déterminer l'ensemble des points $M$ tels que $MA^2+MB^2=20$ ; donner son rayon.`, {
      answer: nb('sqrt(7)'),
      hints: [L`Écris $\overrightarrow{MA}=\overrightarrow{MI}+\overrightarrow{IA}$ et $\overrightarrow{MB}=\overrightarrow{MI}-\overrightarrow{IA}$.`],
      solution: L`$MA^2+MB^2=2MI^2+2IA^2=2MI^2+\frac{AB^2}2$, avec $AB^2=12$. $2MI^2+6=20\iff MI^2=7$ : sphère de centre $I$ et de rayon $\sqrt7$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Dans tout l'exercice, $b$ est un entier supérieur ou égal à 5, et les écritures $\overline{\cdots}_b$ sont en base $b$.`, [
    q('1', 0.5, ['arith.7', 'alg.1'], L`Démontrer que $\overline{121}_b=(b+1)^2$ et que $\overline{1331}_b=(b+1)^3$.`, {
      hints: [L`Développe $(b+1)^2$ et $(b+1)^3$.`],
      solution: L`$\overline{121}_b=b^2+2b+1=(b+1)^2$ et $\overline{1331}_b=b^3+3b^2+3b+1=(b+1)^3$ (les chiffres sont bien inférieurs à $b$).`,
    }),
    q('2', 0.5, ['arith.7'], L`Dans quelle base $b$ le nombre 2 025 s'écrit-il $\overline{121}_b$ ?`, {
      answer: nb(44),
      hints: [L`$2\,025=45^2$.`],
      solution: L`$(b+1)^2=2\,025=45^2$ : $b=44$.`,
    }),
    q('3', 0.75, ['arith.7', 'alg.1'], L`Démontrer que $\overline{10201}_b=\left(b^2+1\right)^2$. Retrouver ainsi la racine carrée de 10 201 (en base dix).`, {
      answer: nb(101),
      hints: [L`$\left(b^2+1\right)^2=b^4+2b^2+1$.`],
      solution: L`$\overline{10201}_b=b^4+2b^2+1=(b^2+1)^2$. Pour $b=10$ : $10\,201=101^2$.`,
    }),
    q('4', 0.75, ['arith.7', 'arith.1'], L`Démontrer que pour tout $b\ge5$, $\overline{1331}_b$ est divisible par $\overline{11}_b$, et donner le quotient en base $b$.`, {
      hints: [L`$\overline{11}_b=b+1$.`],
      solution: L`$\overline{1331}_b=(b+1)^3$ et $\overline{11}_b=b+1$ : le quotient est $(b+1)^2=\overline{121}_b$.`,
    }),
    q('5', 0.5, ['arith.7', 'alg.1'], L`Démontrer que $\overline{14641}_b=(b+1)^4$ pour tout $b\ge7$, et en déduire l'entier $a$ tel que $14\,641=a^4$.`, {
      answer: nb(11),
      hints: [L`Développe $(b+1)^4$ avec le triangle de Pascal.`],
      solution: L`$(b+1)^4=b^4+4b^3+6b^2+4b+1=\overline{14641}_b$ (chiffres inférieurs à $b$). Pour $b=10$ : $14\,641=11^4$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Fanta et Binta lancent à tour de rôle un dé équilibré, Fanta commençant. La première qui obtient un six gagne. Un « tour » est formé d'un lancer de Fanta puis d'un lancer de Binta.`, [
    q('1', 0.5, ['alg.7'], L`Démontrer que la probabilité que Fanta gagne lors du $k$-ième tour vaut $\left(\dfrac{25}{36}\right)^{k-1}\times\dfrac16$.`, {
      hints: [L`Il faut que les $k-1$ tours précédents soient sans six.`],
      solution: L`Les $k-1$ premiers tours sont sans six (probabilité $\left(\frac56\right)^{2(k-1)}=\left(\frac{25}{36}\right)^{k-1}$, lancers indépendants), puis Fanta obtient six (probabilité $\frac16$).`,
    }),
    q('2', 0.75, ['alg.7', 'alg.4'], L`En déduire la probabilité $p_n$ que Fanta gagne au cours des $n$ premiers tours, puis la limite de $p_n$.`, {
      answer: nb('6/11'),
      hints: [L`Somme géométrique de raison $\frac{25}{36}$ ; $1-\frac{25}{36}=\frac{11}{36}$.`],
      solution: L`$p_n=\frac16\times\frac{1-(25/36)^n}{1-25/36}=\frac6{11}\left(1-\left(\frac{25}{36}\right)^n\right)\to\frac6{11}$.`,
    }),
    q('3', 0.75, ['alg.7'], L`Calculer de même la probabilité que Binta gagne au cours des $n$ premiers tours, et sa limite. Le jeu est-il équitable ?`, {
      answer: nb('5/11'),
      hints: [L`Au $k$-ième tour, Fanta doit d'abord ne pas obtenir six.`],
      solution: L`$\sum_{k=1}^n\left(\frac{25}{36}\right)^{k-1}\frac56\times\frac16=\frac5{11}\left(1-\left(\frac{25}{36}\right)^n\right)\to\frac5{11}$. Le jeu avantage Fanta, qui commence.`,
    }),
    q('4', 0.5, ['alg.7', 'ana.3'], L`Combien de tours faut-il prévoir pour que la partie soit terminée avec une probabilité au moins égale à 0,99 ?`, {
      answer: nb(13),
      hints: [L`La partie n'est pas finie après $n$ tours avec la probabilité $\left(\frac{25}{36}\right)^n$.`],
      solution: L`$\left(\frac{25}{36}\right)^n\le0{,}01\iff n\ge\frac{\ln0{,}01}{\ln(25/36)}\approx12{,}6$ : 13 tours.`,
    }),
    q('5', 0.5, ['alg.7'], L`Calculer la probabilité que la partie se termine exactement au deuxième tour.`, {
      answer: nb('275/1296'),
      hints: [L`Le premier tour est sans six, et le deuxième contient au moins un six.`],
      solution: L`$\frac{25}{36}\times\left(1-\frac{25}{36}\right)=\frac{25\times11}{1296}=\frac{275}{1296}\approx0{,}21$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $[0\,;+\infty[$ par $f(0)=0$ et $f(x)=e^{-1/x}$ pour $x>0$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.5, ['ana.1', 'ana.3'], L`Démontrer que $f$ est continue en 0, et déterminer la limite de $f$ en $+\infty$. Interpréter.`, {
        hints: [L`Quand $x\to0^+$, $-\frac1x\to-\infty$.`],
        solution: L`$e^{-1/x}\to0=f(0)$ quand $x\to0^+$ : $f$ est continue en 0. En $+\infty$, $-\frac1x\to0$ et $f\to1$ : asymptote $y=1$.`,
      }),
      q('A.2', 0.5, ['ana.1', 'ana.2'], L`En posant $X=\frac1x$, démontrer que $\dfrac{f(x)}x\to0$ quand $x\to0^+$. Que peut-on en déduire ?`, {
        hints: [L`$\frac{f(x)}x=Xe^{-X}$ avec $X\to+\infty$.`],
        solution: L`$\frac{f(x)-f(0)}{x-0}=Xe^{-X}=\frac X{e^X}\to0$ (croissances comparées) : $f$ est dérivable en 0 avec $f'(0)=0$ ; $\mathcal C$ a une tangente horizontale à l'origine.`,
      }),
      q('A.3', 0.75, ['ana.2'], L`Calculer $f'(x)$ pour $x>0$ et en déduire le sens de variation de $f$.`, {
        hints: [L`Dérivée de $e^u$ avec $u=-\frac1x$.`],
        solution: L`$f'(x)=\frac1{x^2}e^{-1/x}>0$ : $f$ est strictement croissante sur $[0\,;+\infty[$, de 0 vers 1.`,
      }),
      q('A.4', 0.5, ['ana.6'], L`Démontrer que $f''(x)=\dfrac{(1-2x)e^{-1/x}}{x^4}$ pour $x>0$, et déterminer le point d'inflexion de $\mathcal C$.`, {
        answer: nbs(['abscisse', 'ordonnée'], ['0.5', 'e^(-2)']),
        hints: [L`Dérive le produit $x^{-2}e^{-1/x}$.`],
        solution: L`$f''(x)=-\frac2{x^3}e^{-1/x}+\frac1{x^4}e^{-1/x}=\frac{1-2x}{x^4}e^{-1/x}$, qui change de signe en $\frac12$ : inflexion en $\left(\frac12\,;e^{-2}\right)$.`,
      }),
      q('A.5', 0.5, ['ana.2'], L`Déterminer la tangente $T$ à $\mathcal C$ en son point d'inflexion.`, {
        answer: expr('4*e^(-2)*x-e^(-2)', { label: '$y=$' }),
        hints: [L`$f'\left(\frac12\right)=4e^{-2}$.`],
        solution: L`$y=4e^{-2}\left(x-\frac12\right)+e^{-2}=4e^{-2}x-e^{-2}$.`,
      }),
      q('A.6', 0.75, ['ana.1', 'ana.2'], L`Pour $x>0$, on pose $h(x)=\dfrac{f(x)}x$. Étudier les variations de $h$ et en déduire, suivant le réel $m>0$, le nombre de solutions strictement positives de l'équation $f(x)=mx$. Donner le maximum de $h$.`, {
        answer: nb('1/e'),
        hints: [L`$h'(x)=\frac{(1-x)e^{-1/x}}{x^3}$ ; limites de $h$ en $0^+$ (question A.2) et en $+\infty$.`],
        solution: L`$h'(x)=e^{-1/x}\left(\frac1{x^3}-\frac1{x^2}\right)=\frac{(1-x)e^{-1/x}}{x^3}$ : $h$ croît sur $]0\,;1]$ de 0 à $h(1)=\frac1e$, puis décroît vers 0. Deux solutions si $0<m<\frac1e$, une si $m=\frac1e$, aucune si $m>\frac1e$.`,
      }),
      q('A.7', 0.5, ['ana.6'], L`Tracer $\mathcal C$, son asymptote et $T$.`, {
        solution: L`$\mathcal C$ part de l'origine très à plat, s'infléchit en $(0{,}5\,;0{,}14)$, puis monte et se rapproche de la droite $y=1$ par-dessous.`,
      }),
      q('B.1', 0.75, ['ana.3', 'ana.6'], L`À l'aide de l'inégalité $e^t\ge1+t$, démontrer que $1-\dfrac1x\le f(x)\le1$ pour tout $x>0$. Démontrer aussi que $f(x)<x$ pour tout $x>0$.`, {
        hints: [L`Prends $t=-\frac1x$. Pour la seconde inégalité, pose $u=\frac1x$ et compare $e^{-u}$ à $\frac1u$.`],
        solution: L`$e^{-1/x}\ge1-\frac1x$, et $e^{-1/x}\le1$ car $-\frac1x<0$. Avec $u=\frac1x>0$ : $e^u\ge1+u>u$, donc $e^{-u}<\frac1u$, c'est-à-dire $f(x)<x$.`,
      }),
      q('B.2', 0.75, ['ana.1', 'ana.3'], L`En admettant que $1-u\le e^{-u}\le1-u+\dfrac{u^2}2$ pour $u\ge0$, démontrer que $x\left(1-f(x)\right)$ tend vers 1 quand $x\to+\infty$.`, {
        answer: nb(1),
        hints: [L`Prends $u=\frac1x$ et multiplie l'encadrement de $1-e^{-u}$ par $x$.`],
        solution: L`$u-\frac{u^2}2\le1-e^{-u}\le u$ ; avec $u=\frac1x$ et en multipliant par $x>0$ : $1-\frac1{2x}\le x(1-f(x))\le1$, d'où la limite 1 (gendarmes).`,
      }),
      q('B.3', 0.75, ['ana.4', 'ana.1'], L`Pour $\lambda>1$, on note $\mathcal A(\lambda)$ l'aire du domaine compris entre $\mathcal C$, son asymptote et les droites $x=1$ et $x=\lambda$. Démontrer que $\ln\lambda-\dfrac12\le\mathcal A(\lambda)\le\ln\lambda$. Que vaut la limite de $\mathcal A(\lambda)$ ?`, {
        hints: [L`Intègre l'encadrement de $1-f(x)$ obtenu en B.2, entre 1 et $\lambda$.`],
        solution: L`$\frac1x-\frac1{2x^2}\le1-f(x)\le\frac1x$ ; en intégrant : $\ln\lambda-\frac12\left(1-\frac1\lambda\right)\le\mathcal A(\lambda)\le\ln\lambda$, d'où l'encadrement, et $\mathcal A(\lambda)\to+\infty$.`,
      }),
      q('B.4', 0.75, ['ana.4'], L`À l'aide d'une intégration par parties, calculer $\displaystyle\int_1^2\dfrac{f(x)}{x^3}\,dx$ (arrondi à $10^{-3}$).`, {
        answer: nb('0.174'),
        hints: [L`$\frac{f(x)}{x^3}=\frac1x\times\frac{e^{-1/x}}{x^2}$, et $\frac{e^{-1/x}}{x^2}$ est la dérivée de $f$.`],
        solution: L`$\int_1^2\frac1xf'(x)\,dx=\left[\frac{f(x)}x\right]_1^2+\int_1^2\frac{f(x)}{x^2}dx=\frac{e^{-1/2}}2-e^{-1}+\left[f(x)\right]_1^2=\frac32e^{-1/2}-\frac2e\approx0{,}174$.`,
      }),
      q('C.1', 0.75, ['alg.4', 'ana.1'], L`On définit $u_0=1$ et $u_{n+1}=f(u_n)$. Démontrer que $(u_n)$ est strictement positive et décroissante, puis qu'elle converge vers 0.`, {
        hints: [L`Utilise B.1 et le fait que l'équation $f(x)=x$ n'a pas de solution $x>0$.`],
        solution: L`Par récurrence, $u_n>0$ (car $f(x)>0$ pour $x>0$) et $u_{n+1}=f(u_n)<u_n$. Décroissante et minorée par 0, elle converge vers $\ell\ge0$ avec $f(\ell)=\ell$ ($f$ continue sur $[0\,;+\infty[$). Comme $f(x)<x$ pour $x>0$, $\ell=0$.`,
      }),
      q('C.2', 0.75, ['alg.4', 'ana.3'], L`Calculer $u_1$ et $u_2$ ; donner $u_2$ sous forme exacte.`, {
        answer: nb('e^(-e)'),
        hints: [L`$\frac1{u_1}=e$.`],
        solution: L`$u_1=e^{-1}$, $u_2=e^{-e}\approx0{,}066$ (et $u_3\approx2{,}6\times10^{-7}$ : la convergence est très rapide).`,
      }),
      q('C.3', 0.75, ['ana.3', 'ana.6'], L`En étudiant $x\mapsto x\ln x$, démontrer que $\mathcal C$ et la parabole d'équation $y=x^2$ n'ont aucun point commun d'abscisse strictement positive.`, {
        hints: [L`Pour $x>0$, $e^{-1/x}=x^2\iff-\frac1x=2\ln x\iff x\ln x=-\frac12$.`],
        solution: L`$x\ln x$ a pour dérivée $\ln x+1$ : minimum en $\frac1e$, égal à $-\frac1e\approx-0{,}37>-\frac12$. Donc $x\ln x=-\frac12$ n'a pas de solution, et les courbes n'ont pas de point commun pour $x>0$.`,
      }),
      q('C.4', 0.75, ['ana.1'], L`D'après A.6, l'équation $f(x)=\frac x3$ a deux solutions strictement positives. Donner la plus grande, arrondie à $10^{-2}$.`, {
        answer: nb('1.62'),
        hints: [L`$\frac13<\frac1e$ ; la plus grande solution est supérieure à 1 ; procède par balayage.`],
        solution: L`$h(x)=\frac13$ a une solution dans $]1\,;+\infty[$ où $h$ décroît strictement. $h(1{,}615)>\frac13>h(1{,}62)$ : environ 1,62.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 7: 'Partie B : encadrements, aire et intégrale', 11: 'Partie C : une suite et deux équations' },
  ),
])
