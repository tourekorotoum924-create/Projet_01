import { L, choix, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S011 = sujet(11, 'Bac blanc : bases et divisibilité, ajustement exponentiel, parabole, fonction logarithme', 2, [
  partie('Exercice 1', 4, L`On rappelle que $10\equiv-1\ [11]$ et que $8\equiv-1\ [9]$. Les questions 1 et 5 utilisent l'entier $N=2\,027$.`, [
    q('1', 0.75, ['arith.7'], L`Écrire $N=2\,027$ en base 8.`, {
      answer: nb(3753),
      hints: [L`Divisions successives par 8 ; les restes se lisent du dernier au premier.`],
      solution: L`$2\,027=8\times253+3$ ; $253=8\times31+5$ ; $31=8\times3+7$ ; $3=8\times0+3$. Donc $2\,027=(3753)_8$. Vérification : $3\times512+7\times64+5\times8+3=2\,027$.`,
    }),
    q('2', 1, ['arith.5', 'arith.1'], L`Soit $n=\overline{a_pa_{p-1}\dots a_1a_0}$ un entier écrit en base 10. Démontrer que $n\equiv a_0-a_1+a_2-\dots+(-1)^pa_p\ [11]$. Énoncer le critère de divisibilité par 11 qui en découle.`, {
      solution: L`$n=\sum_{k=0}^{p}a_k10^k$ et $10\equiv-1\ [11]$, donc $10^k\equiv(-1)^k\ [11]$ et $n\equiv\sum_{k=0}^{p}(-1)^ka_k\ [11]$.
Un entier est divisible par 11 si et seulement si la somme alternée de ses chiffres (à partir des unités) l'est.`,
    }),
    q('3', 0.75, ['arith.5', 'arith.1'], L`Déterminer, sans poser la division, le reste de la division de $2\,027$ par 11.`, {
      answer: nb(3),
      hints: [L`Utilise la somme alternée des chiffres, en partant des unités.`],
      solution: L`$7-2+0-2=3$, donc $2\,027\equiv3\ [11]$ ; le reste est 3 ($2\,027=11\times184+3$).`,
    }),
    q('4', 0.75, ['arith.1', 'arith.5'], L`Déterminer le chiffre $x$ pour que l'entier qui s'écrit $\overline{3x47}$ en base 10 soit divisible par 11.`, {
      answer: nb(0),
      hints: [L`Écris la somme alternée des chiffres de $\overline{3x47}$ en fonction de $x$.`],
      solution: L`$7-4+x-3=x$ doit être divisible par 11, avec $0\le x\le9$ : $x=0$. Vérification : $3\,047=11\times277$.`,
    }),
    q('5', 0.75, ['arith.7', 'arith.5'], L`En utilisant l'écriture de $N$ en base 8 et $8\equiv-1\ [9]$, retrouver le reste de la division de $N$ par 9.`, {
      answer: nb(2),
      hints: [L`Même méthode qu'à la question 2, avec les chiffres de $(3753)_8$.`],
      solution: L`$N=(3753)_8\equiv3-5+7-3=2\ [9]$. Vérification : $2+0+2+7=11\equiv2\ [9]$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Une coopérative suit son chiffre d'affaires $y$ (en millions de F CFA) selon le rang $x$ de l'année :

$x$ : 0, 1, 2, 3, 4
$y$ : 3 ; 4,5 ; 6,6 ; 10 ; 15

On pose $z=\ln y$. Les résultats seront arrondis à $10^{-3}$.`, [
    q('1', 0.5, ['alg.6', 'ana.3'], L`Calculer la moyenne $\bar z$ des valeurs $z_i=\ln y_i$.`, {
      answer: nb('1.9001'),
      hints: [L`Calcule les cinq valeurs $\ln3$, $\ln4{,}5$, … puis leur moyenne.`],
      solution: L`$z_i\approx1{,}099$ ; $1{,}504$ ; $1{,}887$ ; $2{,}303$ ; $2{,}708$, donc $\bar z\approx\frac{9{,}500}{5}\approx1{,}900$.`,
    }),
    q('2', 1, ['alg.6'], L`Déterminer une équation $z=ax+b$ de la droite de régression de $z$ en $x$.`, {
      answer: nbs(['$a=$', '$b=$'], ['0.40174', '1.09660']),
      hints: [L`$\bar x=2$, $V(x)=2$ ; calcule $\operatorname{cov}(x,z)=\frac15\sum(x_i-2)(z_i-\bar z)$.`, L`$a=\dfrac{\operatorname{cov}(x,z)}{V(x)}$ et la droite passe par le point moyen $(\bar x\,;\bar z)$.`],
      solution: L`$\operatorname{cov}(x,z)\approx0{,}803$ et $V(x)=2$, donc $a\approx0{,}402$ ; $b=\bar z-2a\approx1{,}097$. La droite a pour équation $z\approx0{,}402x+1{,}097$.`,
    }),
    q('3', 0.5, ['alg.6', 'ana.3'], L`En déduire une expression de $y$ de la forme $y=k\,e^{ax}$ : donner $k$.`, {
      answer: nb('2.99398'),
      hints: [L`$y=e^z=e^{b}\times e^{ax}$.`],
      solution: L`$y=e^{z}=e^{1{,}097}e^{0{,}402x}$, soit $y\approx2{,}994\,e^{0{,}402x}$.`,
    }),
    q('4', 0.5, ['alg.6'], L`Estimer, à 0,1 près, le chiffre d'affaires de l'année de rang 6.`, {
      answer: nb('33.35'),
      hints: [L`Remplace $x$ par 6 dans l'expression précédente.`],
      solution: L`$y\approx2{,}994\,e^{0{,}402\times6}\approx33{,}3$ à $33{,}4$ millions de F CFA selon les arrondis (33,35 avec les valeurs non arrondies).`,
    }),
    q('5', 0.5, ['alg.6', 'ana.3'], L`Calculer les quotients $\dfrac{y_{i+1}}{y_i}$ (à $10^{-2}$ près). Expliquer pourquoi un ajustement exponentiel de $y$ est plus adapté qu'un ajustement affine.`, {
      solution: L`Les quotients valent $1{,}50$ ; $1{,}47$ ; $1{,}52$ ; $1{,}50$ : d'une année à l'autre, $y$ est multiplié par un coefficient presque constant (environ 1,5), alors que les différences $y_{i+1}-y_i$ (1,5 ; 2,1 ; 3,4 ; 5) augmentent nettement. Une croissance à taux constant est exponentielle : $\ln y$ est alors à peu près affine en $x$, ce que traduit la régression de $z$ en $x$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Dans un repère orthonormé, on considère la parabole $\mathcal P$ d'équation $y^2=8x$.`, [
    q('1', 0.5, ['geo.6'], L`Déterminer le foyer $F$ et la directrice $\mathcal D$ de $\mathcal P$. Donner l'abscisse de $F$ et l'équation $x=d$ de $\mathcal D$.`, {
      answer: nbs(['$x_F=$', '$d=$'], [2, -2]),
      hints: [L`$y^2=2px$ a pour foyer $\left(\frac p2\,;0\right)$ et pour directrice $x=-\frac p2$.`],
      solution: L`$2p=8$, $p=4$ : $F(2\,;0)$ et $\mathcal D$ : $x=-2$.`,
    }),
    q('2', 0.5, ['geo.6'], L`Soit $M$ le point de $\mathcal P$ d'ordonnée 4. Calculer $MF$.`, {
      answer: nb(4),
      hints: [L`Trouve l'abscisse de $M$, puis utilise la définition de la parabole par foyer et directrice.`],
      solution: L`$16=8x$ donne $x=2$ : $M(2\,;4)$. Par définition, $MF=d(M,\mathcal D)=2-(-2)=4$.`,
    }),
    q('3', 0.75, ['geo.6', 'ana.2'], L`Déterminer une équation de la tangente $T$ à $\mathcal P$ en $M$. Donner $y=\ldots$`, {
      answer: expr('x+2', { label: '$y=$' }),
      hints: [L`Au voisinage de $M$, $\mathcal P$ est la courbe de $x\mapsto\sqrt{8x}$ : dérive cette fonction en 2.`],
      solution: L`Près de $M$, $y=\sqrt{8x}$, de dérivée $\dfrac{8}{2\sqrt{8x}}=\dfrac{4}{\sqrt{8x}}$, qui vaut 1 en $x=2$. $T$ : $y=1\times(x-2)+4=x+2$.`,
    }),
    q('4', 0.5, ['geo.6', 'geo.5'], L`La tangente $T$ coupe l'axe des abscisses en $K$. Calculer l'abscisse de $K$ et vérifier que $FK=FM$.`, {
      answer: nb(-2),
      hints: [L`Résous $x+2=0$.`],
      solution: L`$K(-2\,;0)$ : $FK=|2-(-2)|=4=FM$. Le triangle $FKM$ est isocèle en $F$ (propriété de la tangente à une parabole).`,
    }),
    q('5', 0.75, ['geo.6', 'ana.2'], L`Généralisation. Soit $M_0(x_0\,;y_0)$ un point de $\mathcal P$ avec $y_0>0$. Montrer que la tangente à $\mathcal P$ en $M_0$ a pour équation $y_0y=4(x+x_0)$, puis démontrer que le triangle $FKM_0$ est toujours isocèle en $F$, où $K$ est le point d'intersection de la tangente avec l'axe des abscisses.`, {
      solution: L`Près de $M_0$, $y=\sqrt{8x}$, de dérivée $\dfrac4{\sqrt{8x_0}}=\dfrac4{y_0}$ en $x_0$. La tangente est $y=\dfrac4{y_0}(x-x_0)+y_0$, soit $y_0y=4x-4x_0+y_0^2=4x+4x_0$ (car $y_0^2=8x_0$). Pour $y=0$ : $x=-x_0$, donc $K(-x_0\,;0)$ et $FK=2+x_0$. Par définition de la parabole, $FM_0=d(M_0,\mathcal D)=x_0+2$. Donc $FK=FM_0$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $]0\,;+\infty[$ par $f(x)=\dfrac{1+\ln x}{x}$, et $\mathcal C$ sa courbe dans un repère orthonormé (unité 2 cm).`,
    [
      q('A.1', 0.25, ['ana.1', 'ana.3'], L`Déterminer la limite de $f$ en 0.`, {
        answer: choix([L`$-\infty$`, L`$+\infty$`, '0'], 0),
        hints: [L`Écris $f(x)$ comme le produit de deux facteurs dont tu connais les limites en 0.`],
        solution: L`$1+\ln x\to-\infty$ et $\frac1x\to+\infty$, donc $f(x)=(1+\ln x)\times\frac1x\to-\infty$ : l'axe des ordonnées est asymptote.`,
      }),
      q('A.2', 0.25, ['ana.1', 'ana.3'], L`Déterminer la limite de $f$ en $+\infty$.`, {
        answer: nb(0),
        hints: [L`Écris $f(x)=\frac1x+\frac{\ln x}{x}$.`],
        solution: L`$f(x)=\frac1x+\frac{\ln x}x$ ; $\frac1x\to0$ et $\frac{\ln x}x\to0$ (croissances comparées) : $\lim f=0$, l'axe des abscisses est asymptote.`,
      }),
      q('A.3', 1, ['ana.2', 'ana.3'], L`Montrer que $f'(x)=-\dfrac{\ln x}{x^2}$.`, {
        answer: expr('-ln(x)/x^2', { domain: [0.5, 4], label: "$f'(x)=$" }),
        hints: [L`Dérivée d'un quotient $\frac uv$ avec $u=1+\ln x$ et $v=x$.`],
        solution: L`$f'(x)=\dfrac{\frac1x\times x-(1+\ln x)\times1}{x^2}=\dfrac{1-1-\ln x}{x^2}=-\dfrac{\ln x}{x^2}$.`,
      }),
      q('A.4', 0.75, ['ana.6'], L`Dresser le tableau de variations de $f$ et donner son maximum.`, {
        answer: nb(1),
        hints: [L`$f'(x)$ a le signe de $-\ln x$.`],
        solution: L`$f'(x)>0$ sur $]0\,;1[$ et $f'(x)<0$ sur $]1\,;+\infty[$ : $f$ croît sur $]0\,;1]$, décroît sur $[1\,;+\infty[$. Maximum : $f(1)=1$.`,
      }),
      q('A.5', 0.25, ['ana.3'], L`Résoudre $f(x)=0$.`, {
        answer: nb('1/e'),
        hints: [L`$f(x)=0\iff1+\ln x=0$.`],
        solution: L`$f(x)=0\iff\ln x=-1\iff x=e^{-1}=\frac1e$.`,
      }),
      q('A.6', 0.75, ['ana.2'], L`Déterminer une équation de la tangente $T$ à $\mathcal C$ au point d'abscisse $\frac1e$. Donner $y=\ldots$`, {
        answer: expr('e^2*x-e', { label: '$y=$' }),
        hints: [L`Tangente en $a$ : $y=f'(a)(x-a)+f(a)$.`, L`$f\left(\frac1e\right)=0$ et $\ln\frac1e=-1$.`],
        solution: L`$f\left(\frac1e\right)=0$ et $f'\left(\frac1e\right)=-\dfrac{-1}{e^{-2}}=e^2$. $T$ : $y=e^2\left(x-\frac1e\right)=e^2x-e$.`,
      }),
      q('A.7', 0.5, ['ana.6'], L`Tracer $T$ et $\mathcal C$ dans le repère (on placera les points d'abscisses $\frac1e$, $1$ et $e$).`, {
        solution: L`Points utiles : $f\left(\frac1e\right)=0$, $f(1)=1$ (maximum, tangente horizontale), $f(e)=\frac2e\approx0{,}74$. Asymptotes : l'axe des ordonnées (en 0) et l'axe des abscisses (en $+\infty$). $T$ passe par $\left(\frac1e\,;0\right)$ avec la pente $e^2\approx7{,}4$.`,
      }),
      q('B.1', 0.75, ['ana.4', 'ana.3'], L`Montrer que $F(x)=\ln x+\dfrac{(\ln x)^2}{2}$ est une primitive de $f$ sur $]0\,;+\infty[$.`, {
        solution: L`$F'(x)=\dfrac1x+\dfrac{2\ln x\times\frac1x}{2}=\dfrac{1+\ln x}{x}=f(x)$.`,
      }),
      q('B.2', 1, ['ana.4'], L`Calculer l'aire, en unités d'aire, du domaine limité par $\mathcal C$, l'axe des abscisses et les droites $x=\frac1e$ et $x=1$.`, {
        answer: nb('1/2'),
        hints: [L`Sur $\left[\frac1e\,;1\right]$, $f\ge0$ : l'aire vaut $F(1)-F\left(\frac1e\right)$.`],
        solution: L`Sur $\left[\frac1e\,;1\right]$, $\ln x\ge-1$ donc $f(x)\ge0$. $\mathcal A=F(1)-F\left(\frac1e\right)=0-\left(-1+\frac12\right)=\frac12$ u.a., soit $2$ cm².`,
      }),
      q('B.3', 0.5, ['ana.4'], L`Calculer $\displaystyle\int_1^ef(x)\,dx$.`, {
        answer: nb('3/2'),
        hints: [L`Utilise la primitive $F$ ; $\ln e=1$.`],
        solution: L`$\displaystyle\int_1^ef(x)\,dx=F(e)-F(1)=1+\frac12=\frac32$.`,
      }),
      q('B.4', 0.5, ['ana.4'], L`En déduire la valeur moyenne de $f$ sur $[1\,;e]$.`, {
        answer: nb('3/(2(e-1))'),
        hints: [L`Valeur moyenne : $\dfrac1{b-a}\displaystyle\int_a^bf$.`],
        solution: L`$\mu=\dfrac1{e-1}\times\dfrac32=\dfrac3{2(e-1)}\approx0{,}873$.`,
      }),
      q('C.1', 0.75, ['ana.1', 'ana.6'], L`Montrer que l'équation $f(x)=\frac12$ admet exactement deux solutions $\alpha$ et $\beta$, avec $\alpha<1<\beta$.`, {
        solution: L`Sur $]0\,;1]$, $f$ est continue, strictement croissante, de $-\infty$ à 1 ; $\frac12$ est atteint une seule fois : $\alpha$. Sur $[1\,;+\infty[$, $f$ est continue, strictement décroissante, de 1 vers 0 : une seule solution $\beta$. Comme $f(1)=1\neq\frac12$, $\alpha<1<\beta$.`,
      }),
      q('C.2', 0.75, ['ana.1', 'ana.3'], L`Donner un encadrement de $\beta$ entre deux entiers consécutifs, puis une valeur approchée de $\beta$ à $10^{-2}$ près.`, {
        answer: nb('5.3567'),
        hints: [L`Calcule $f(5)$ et $f(6)$.`, L`Affine par balayage : pas de 0,1, puis de 0,01.`],
        solution: L`$f(5)\approx0{,}522>\frac12$ et $f(6)\approx0{,}465<\frac12$, donc $5<\beta<6$. Puis $f(5{,}35)\approx0{,}5004>\frac12$ et $f(5{,}36)\approx0{,}4998<\frac12$ : $5{,}35<\beta<5{,}36$, soit $\beta\approx5{,}36$ à $10^{-2}$ près (par excès).`,
      }),
      q('C.3', 0.25, ['alg.4', 'ana.1'], L`On pose $u_n=f(n)$ pour $n\ge1$. Justifier que $(u_n)$ est décroissante et donner sa limite.`, {
        answer: nb(0),
        hints: [L`Utilise le sens de variation de $f$ sur $[1\,;+\infty[$ et sa limite en $+\infty$.`],
        solution: L`$f$ est décroissante sur $[1\,;+\infty[$, donc $u_{n+1}=f(n+1)\le f(n)=u_n$. Et $\lim u_n=\lim_{x\to+\infty}f(x)=0$.`,
      }),
      q('C.4', 0.75, ['ana.4', 'ana.1'], L`Pour tout entier $n\ge1$, on pose $I_n=\displaystyle\int_1^nf(x)\,dx$. Exprimer $I_n$ en fonction de $n$ et déterminer sa limite.`, {
        answer: expr('ln(n)+ln(n)^2/2', { variable: 'n', domain: [1, 8], label: '$I_n=$' }),
        hints: [L`$I_n=F(n)-F(1)$.`],
        solution: L`$I_n=F(n)-F(1)=\ln n+\dfrac{(\ln n)^2}2$, qui tend vers $+\infty$.`,
      }),
      q('C.5', 1, ['ana.4', 'alg.4'], L`Montrer que, pour tout entier $k\ge1$, $u_{k+1}\le\displaystyle\int_k^{k+1}f(x)\,dx\le u_k$. En déduire que $S_n=u_1+u_2+\dots+u_n$ vérifie $S_n\ge I_n$, puis la limite de $(S_n)$.`, {
        solution: L`Sur $[k\,;k+1]\subset[1\,;+\infty[$, $f$ est décroissante : $f(k+1)\le f(x)\le f(k)$. Par croissance de l'intégrale sur un intervalle de longueur 1 : $u_{k+1}\le\displaystyle\int_k^{k+1}f\le u_k$. En sommant pour $k=1,\dots,n-1$ (relation de Chasles) : $I_n\le u_1+\dots+u_{n-1}\le S_n$. Comme $I_n\to+\infty$, $S_n\to+\infty$ (alors que $u_n\to0$).`,
      }),
    ],
    { 0: 'Partie A : étude de f', 7: 'Partie B : calculs d’intégrales', 11: 'Partie C : équation, suite et somme' },
  ),
])
