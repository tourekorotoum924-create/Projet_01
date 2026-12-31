import { L, choix, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S001 = sujet(1, 'Congruences, loi binomiale et logarithme', 1, [
  partie('Exercice 1', 5, L`On considère l'équation $(E)$ : $17x-6y=1$, où $x$ et $y$ sont des entiers relatifs.`, [
    q('1', 0.5, ['arith.6'], L`Vérifier que le couple $(5,14)$ est solution de $(E)$ : calculer $17\times5-6\times14$.`, {
      answer: nb(1),
      hints: [L`Calcule séparément $17\times5$ et $6\times14$.`],
      solution: L`$17\times5-6\times14=85-84=1$ : le couple $(5,14)$ est solution de $(E)$.`,
    }),
    q('2', 1.5, ['arith.3', 'arith.6'], L`Résoudre $(E)$ dans $\mathbb Z^2$. On écrira les solutions avec $x=5+6k$, $k\in\mathbb Z$ : exprimer alors $y$ en fonction de $k$.`, {
      answer: expr('14+17k', { variable: 'k', domain: [-5, 5], label: '$y=$' }),
      hints: [
        L`Soustrais membre à membre $17x-6y=1$ et $17\times5-6\times14=1$.`,
        L`Tu obtiens $17(x-5)=6(y-14)$ : utilise le théorème de Gauss avec $\operatorname{PGCD}(17,6)=1$.`,
      ],
      solution: L`Si $(x,y)$ est solution, $17(x-5)=6(y-14)$. 6 divise $17(x-5)$ et $\operatorname{PGCD}(6,17)=1$, donc, d'après Gauss, 6 divise $x-5$ : $x=5+6k$ avec $k\in\mathbb Z$. Alors $17\times6k=6(y-14)$, d'où $y=14+17k$.
Réciproquement, $17(5+6k)-6(14+17k)=85-84=1$.
Les solutions sont les couples $(5+6k,\ 14+17k)$, $k\in\mathbb Z$.`,
    }),
    q('3', 1, ['arith.5'], L`En déduire un entier $a$ de $\{0,1,\dots,5\}$ tel que $17a\equiv1\ [6]$.`, {
      answer: nb(5),
      hints: [L`Une solution $(x,y)$ de $(E)$ donne $17x=1+6y$ : que vaut $17x$ modulo 6 ?`],
      solution: L`$17\times5=1+6\times14$, donc $17\times5\equiv1\ [6]$ : $a=5$ convient.`,
    }),
    q('4', 1, ['arith.5'], L`Résoudre dans $\mathbb Z$ la congruence $17x\equiv3\ [6]$. Donner le plus petit entier naturel solution.`, {
      answer: nb(3),
      hints: [L`Multiplie les deux membres par l'inverse $a$ de 17 modulo 6 trouvé à la question 3.`],
      solution: L`En multipliant par 5 : $5\times17x\equiv15\ [6]$, soit $x\equiv15\equiv3\ [6]$ (car $85\equiv1\ [6]$). Réciproquement, si $x\equiv3\ [6]$, $17x\equiv51\equiv3\ [6]$.
Les solutions sont les entiers $x=3+6k$, $k\in\mathbb Z$ ; la plus petite solution naturelle est 3.`,
    }),
    q('5', 1, ['arith.5'], L`Quel est le reste de la division euclidienne de $17^{2025}$ par 6 ?`, {
      answer: nb(5),
      hints: [L`Cherche un entier très simple congru à 17 modulo 6.`, L`$17\equiv-1\ [6]$ : que vaut $(-1)^{2025}$ ?`],
      solution: L`$17\equiv-1\ [6]$, donc $17^{2025}\equiv(-1)^{2025}=-1\equiv5\ [6]$. Le reste est 5.`,
    }),
  ]),

  partie('Exercice 2', 5, L`Une urne contient 3 boules rouges et 7 boules blanches, indiscernables au toucher. On tire au hasard une boule, on note sa couleur et on la remet dans l'urne ; on répète 5 fois cette épreuve. On note $X$ le nombre de boules rouges obtenues. Les résultats seront donnés sous forme décimale exacte.`, [
    q('1', 1, ['alg.7'], L`Justifier que $X$ suit une loi binomiale et donner ses paramètres $n$ et $p$.`, {
      answer: nbs(['$n=$', '$p=$'], [5, '0.3']),
      hints: [L`Les 5 tirages sont-ils indépendants ? Quelle est la probabilité de tirer une boule rouge à chaque tirage ?`],
      solution: L`On répète 5 fois, de façon indépendante (tirages avec remise), une épreuve à deux issues dont le succès « tirer une boule rouge » a pour probabilité $\frac3{10}=0{,}3$. $X$ compte les succès : $X$ suit la loi binomiale $\mathcal B(5\,;\,0{,}3)$.`,
    }),
    q('2', 1, ['alg.7'], L`Calculer $P(X=2)$.`, {
      answer: nb('0.3087'),
      hints: [L`$P(X=k)=\binom nk p^k(1-p)^{n-k}$ avec $\binom52=10$.`],
      solution: L`$P(X=2)=\binom52\times0{,}3^2\times0{,}7^3=10\times0{,}09\times0{,}343=0{,}3087$.`,
    }),
    q('3', 1, ['alg.7'], L`Calculer la probabilité d'obtenir au moins une boule rouge.`, {
      answer: nb('0.83193'),
      hints: [L`Passe par l'événement contraire « aucune boule rouge ».`],
      solution: L`$P(X\ge1)=1-P(X=0)=1-0{,}7^5=1-0{,}16807=0{,}83193$.`,
    }),
    q('4', 0.75, ['alg.7'], L`Calculer l'espérance $E(X)$ et la variance $V(X)$.`, {
      answer: nbs(['$E(X)=$', '$V(X)=$'], ['1.5', '1.05']),
      hints: [L`Pour $\mathcal B(n\,;\,p)$ : $E(X)=np$ et $V(X)=np(1-p)$.`],
      solution: L`$E(X)=5\times0{,}3=1{,}5$ et $V(X)=5\times0{,}3\times0{,}7=1{,}05$.`,
    }),
    q('5', 1.25, ['alg.7', 'ana.3'], L`On effectue maintenant $n$ tirages avec remise. Quel est le plus petit entier $n$ pour lequel la probabilité d'obtenir au moins une boule rouge soit au moins égale à $0{,}99$ ?`, {
      answer: nb(13),
      hints: [L`Écris l'inégalité $1-0{,}7^n\ge0{,}99$, puis isole $0{,}7^n$.`, L`Applique $\ln$ ; attention, $\ln0{,}7<0$ change le sens de l'inégalité.`],
      solution: L`$1-0{,}7^n\ge0{,}99\iff0{,}7^n\le0{,}01\iff n\ln0{,}7\le\ln0{,}01\iff n\ge\dfrac{\ln0{,}01}{\ln0{,}7}\approx12{,}9$ (on divise par $\ln0{,}7<0$).
Le plus petit entier convenable est $n=13$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $g$ définie sur $]0\,;+\infty[$ par $g(x)=x^2-1+\ln x$, et la fonction $f$ définie sur $]0\,;+\infty[$ par $f(x)=x-1-\dfrac{\ln x}{x}$. On note $\mathcal C$ la courbe de $f$ dans un repère orthonormé.`,
    [
      q('A.1', 0.75, ['ana.2', 'ana.3'], L`Calculer $g'(x)$ et en déduire le sens de variation de $g$.`, {
        answer: expr('2x+1/x', { domain: [0.5, 4], label: "$g'(x)=$" }),
        hints: [L`$(\ln x)'=\frac1x$.`],
        solution: L`$g'(x)=2x+\dfrac1x>0$ sur $]0\,;+\infty[$ : $g$ est strictement croissante.`,
      }),
      q('A.2', 0.25, ['ana.3'], L`Calculer $g(1)$.`, {
        answer: nb(0),
        hints: [L`$\ln1=0$.`],
        solution: L`$g(1)=1-1+\ln1=0$.`,
      }),
      q('A.3', 0.5, ['ana.6'], L`En déduire le signe de $g(x)$.`, {
        answer: choix([L`$g<0$ sur $]0\,;1[$ et $g>0$ sur $]1\,;+\infty[$`, L`$g>0$ sur $]0\,;1[$ et $g<0$ sur $]1\,;+\infty[$`, L`$g>0$ sur $]0\,;+\infty[$`], 0),
        hints: [L`$g$ est strictement croissante et s'annule en 1.`],
        solution: L`$g$ est strictement croissante et $g(1)=0$ : $g(x)<0$ pour $0<x<1$ et $g(x)>0$ pour $x>1$.`,
      }),
      q('B.1', 1, ['ana.1', 'ana.3'], L`Déterminer les limites de $f$ en $0$ et en $+\infty$.`, {
        answer: choix([L`$+\infty$ en 0 et $+\infty$ en $+\infty$`, L`$-\infty$ en 0 et $+\infty$ en $+\infty$`, L`$+\infty$ en 0 et $0$ en $+\infty$`], 0),
        hints: [L`En 0 : $\ln x\to-\infty$ et $\frac1x\to+\infty$ ; quel est le signe de $-\frac{\ln x}x$ ?`, L`En $+\infty$ : croissances comparées, $\frac{\ln x}x\to0$.`],
        solution: L`En 0 : $\ln x\to-\infty$ et $\frac1x\to+\infty$, donc $-\frac{\ln x}{x}=-\ln x\times\frac1x\to+\infty$, et $x-1\to-1$ : $\lim_{x\to0}f(x)=+\infty$.
En $+\infty$ : $\frac{\ln x}{x}\to0$ (croissances comparées) et $x-1\to+\infty$ : $\lim_{x\to+\infty}f(x)=+\infty$.`,
      }),
      q('B.2', 1, ['ana.2'], L`Montrer que, pour tout $x>0$, $f'(x)=\dfrac{g(x)}{x^2}$.`, {
        hints: [L`Dérive $\frac{\ln x}{x}$ comme un quotient $\frac uv$.`],
        solution: L`$\left(\dfrac{\ln x}{x}\right)'=\dfrac{\frac1x\times x-\ln x}{x^2}=\dfrac{1-\ln x}{x^2}$, donc $f'(x)=1-\dfrac{1-\ln x}{x^2}=\dfrac{x^2-1+\ln x}{x^2}=\dfrac{g(x)}{x^2}$.`,
      }),
      q('B.3', 1, ['ana.6'], L`Dresser le tableau de variations de $f$. Quelle est la valeur du minimum de $f$ ?`, {
        answer: nb(0),
        hints: [L`$f'(x)$ a le signe de $g(x)$ (question A.3).`],
        solution: L`$f'$ a le signe de $g$ : $f$ est strictement décroissante sur $]0\,;1]$ et strictement croissante sur $[1\,;+\infty[$. Son minimum est $f(1)=1-1-0=0$.`,
      }),
      q('B.4', 1, ['ana.6', 'ana.1'], L`Montrer que la droite $\Delta$ d'équation $y=x-1$ est asymptote à $\mathcal C$ en $+\infty$.`, {
        hints: [L`Calcule $f(x)-(x-1)$ et sa limite en $+\infty$.`],
        solution: L`$f(x)-(x-1)=-\dfrac{\ln x}{x}\to0$ en $+\infty$ : la droite $\Delta:\ y=x-1$ est asymptote oblique à $\mathcal C$.`,
      }),
      q('B.5', 0.5, ['ana.6'], L`Étudier la position de $\mathcal C$ par rapport à $\Delta$ pour $x>1$.`, {
        answer: choix([L`$\mathcal C$ est en dessous de $\Delta$`, L`$\mathcal C$ est au-dessus de $\Delta$`, L`$\mathcal C$ coupe $\Delta$ en un seul point`], 0),
        hints: [L`Quel est le signe de $-\frac{\ln x}{x}$ pour $x>1$ ?`],
        solution: L`Pour $x>1$, $\ln x>0$, donc $f(x)-(x-1)=-\frac{\ln x}x<0$ : $\mathcal C$ est en dessous de $\Delta$ (au-dessus pour $0<x<1$ ; elles se coupent au point d'abscisse 1).`,
      }),
      q('B.6', 1, ['ana.2'], L`Déterminer une équation de la tangente $T$ à $\mathcal C$ au point d'abscisse $e$. Donner $y=\ldots$`, {
        answer: expr('x-1-1/e', { label: '$y=$' }),
        hints: [L`Calcule $f(e)$, puis $f'(e)=\frac{g(e)}{e^2}$ avec $\ln e=1$.`],
        solution: L`$f(e)=e-1-\frac1e$ et $f'(e)=\dfrac{e^2-1+1}{e^2}=1$. Donc $T:\ y=1\times(x-e)+e-1-\frac1e$, soit $y=x-1-\frac1e$. $T$ est parallèle à $\Delta$.`,
      }),
      q('C.1', 1.5, ['ana.4'], L`Calculer l'aire $\mathcal A$, en unités d'aire, du domaine limité par $\mathcal C$, la droite $\Delta$ et les droites d'équations $x=1$ et $x=e$.`, {
        answer: nb('1/2'),
        hints: [L`Sur $[1\,;e]$, $\Delta$ est au-dessus de $\mathcal C$ : $\mathcal A=\int_1^e\left((x-1)-f(x)\right)dx=\int_1^e\frac{\ln x}{x}\,dx$.`, L`$\frac{\ln x}{x}=u'u$ avec $u=\ln x$ : une primitive est $\frac{(\ln x)^2}2$.`],
        solution: L`Sur $[1\,;e]$, $(x-1)-f(x)=\dfrac{\ln x}{x}\ge0$, donc $\mathcal A=\displaystyle\int_1^e\frac{\ln x}x\,dx=\left[\frac{(\ln x)^2}{2}\right]_1^e=\frac12-0=\frac12$ unité d'aire.`,
      }),
      q('C.2', 1.25, ['ana.4'], L`Pour tout entier $n\ge1$, on pose $I_n=\displaystyle\int_1^e\frac{(\ln x)^n}{x}\,dx$. Exprimer $I_n$ en fonction de $n$.`, {
        answer: expr('1/(n+1)', { variable: 'n', domain: [1, 6], label: '$I_n=$' }),
        hints: [L`Reconnais une forme $u'u^n$ : quelle fonction $u$ choisir ?`, L`$u=\ln x$ ; une primitive de $u'u^n$ est $\frac{u^{n+1}}{n+1}$.`],
        solution: L`Une primitive de $\dfrac{(\ln x)^n}{x}$ est $\dfrac{(\ln x)^{n+1}}{n+1}$, donc $I_n=\dfrac{1}{n+1}$.`,
      }),
      q('C.3', 0.25, ['ana.1'], L`Quelle est la limite de la suite $(I_n)$ ?`, {
        answer: nb(0),
        hints: [L`Que devient $\frac1{n+1}$ quand $n$ devient très grand ?`],
        solution: L`$\lim_{n\to+\infty}I_n=\lim\dfrac1{n+1}=0$.`,
      }),
    ],
    { 0: 'Partie A : étude d’une fonction auxiliaire', 3: 'Partie B : étude de f', 9: 'Partie C : aire et suite d’intégrales' },
  ),
], 120)
