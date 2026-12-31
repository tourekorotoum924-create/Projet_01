import { L, choix, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S023 = sujet(23, 'Bac blanc : chiffrement affine, ellipse, puissances d’une matrice 3 × 3 et fonction x²e⁻ˣ', 2, [
  partie('Exercice 1', 4, L`On numérote les lettres de l'alphabet de 0 (A) à 25 (Z). Pour chiffrer une lettre de rang $x$, Abdoulaye calcule le reste $y$ de la division de $7x+3$ par 26 : $y\equiv7x+3\ [26]$, et la remplace par la lettre de rang $y$.`, [
    q('1', 0.75, ['arith.5'], L`La lettre K a pour rang 10. Déterminer le rang de la lettre qui la chiffre.`, {
      answer: nb(21),
      hints: [L`Calcule $7\times10+3$, puis son reste modulo 26.`],
      solution: L`$73=2\times26+21$ : K est chiffrée en V (rang 21).`,
    }),
    q('2', 1, ['arith.3', 'arith.5'], L`Déterminer l'entier $u$ compris entre 0 et 25 tel que $7u\equiv1\ [26]$.`, {
      answer: nb(15),
      hints: [L`Cherche une relation de Bézout entre 7 et 26 avec l'algorithme d'Euclide : $26=3\times7+5$, $7=5+2$, $5=2\times2+1$.`],
      solution: L`En remontant l'algorithme d'Euclide : $1=3\times26-11\times7$, donc $7\times(-11)\equiv1\ [26]$ et $u=-11+26=15$. Vérification : $7\times15=105=4\times26+1$.`,
    }),
    q('3', 1, ['arith.5'], L`En déduire que, si $y\equiv7x+3\ [26]$, alors $x\equiv15y+b\ [26]$ avec $0\le b<26$. Donner $b$.`, {
      answer: nb(7),
      hints: [L`Multiplie $y-3\equiv7x$ par 15.`],
      solution: L`$15(y-3)\equiv105x\equiv x\ [26]$, donc $x\equiv15y-45\equiv15y+7\ [26]$ (car $-45+52=7$).`,
    }),
    q('4', 0.5, ['arith.5'], L`Déchiffrer la lettre D (rang 3) : donner le rang de la lettre d'origine.`, {
      answer: nb(0),
      hints: [L`Utilise la formule de déchiffrement de la question 3.`],
      solution: L`$15\times3+7=52\equiv0\ [26]$ : D provient de A. Vérification : $7\times0+3=3$.`,
    }),
    q('5', 0.75, ['arith.5', 'arith.1'], L`Combien de lettres sont chiffrées par elles-mêmes ?`, {
      answer: nb(0),
      hints: [L`$7x+3\equiv x\ [26]$ signifie que 26 divise $6x+3$ : regarde la parité.`],
      solution: L`Il faudrait $26\mid6x+3$ ; or $6x+3$ est impair et 26 est pair : aucune lettre n'est invariante.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Dans un repère orthonormé, on considère la courbe $\mathcal E$ d'équation $\dfrac{x^2}{16}+\dfrac{y^2}{12}=1$.`, [
    q('1', 0.5, ['geo.6'], L`Préciser la nature de $\mathcal E$ et l'abscisse positive $c$ de son foyer $F$.`, {
      answer: nb(2),
      hints: [L`Pour une ellipse d'axe focal $(Ox)$, $c^2=a^2-b^2$.`],
      solution: L`$\mathcal E$ est une ellipse de centre $O$, avec $a=4$, $b=2\sqrt3$ et $c=\sqrt{16-12}=2$ : foyers $F(2\,;0)$ et $F'(-2\,;0)$.`,
    }),
    q('2', 0.5, ['geo.6'], L`Calculer son excentricité $e$ et donner l'équation $x=\ldots$ de la directrice $\Delta$ associée à $F$.`, {
      answer: nbs(['$e=$', 'directrice : $x=$'], ['1/2', 8]),
      hints: [L`$e=\frac ca$ et la directrice associée à $F(c\,;0)$ est $x=\frac{a^2}c$.`],
      solution: L`$e=\frac24=\frac12$ et $\Delta$ : $x=\frac{16}2=8$.`,
    }),
    q('3', 0.25, ['geo.6'], L`Déterminer l'ordonnée positive du point $M$ de $\mathcal E$ d'abscisse 2.`, {
      answer: nb(3),
      hints: [L`Remplace $x$ par 2 dans l'équation.`],
      solution: L`$\frac{y^2}{12}=1-\frac4{16}=\frac34$, donc $y^2=9$ et $y=3$.`,
    }),
    q('4', 0.75, ['geo.6'], L`Vérifier que $MF=e\times d(M,\Delta)$, puis calculer $MF'$ sans utiliser de racine carrée.`, {
      answer: nb(5),
      hints: [L`Propriété bifocale : $MF+MF'=2a$.`],
      solution: L`$MF=3$ (même abscisse que $F$) et $e\times d(M,\Delta)=\frac12\times(8-2)=3$ : l'égalité est vérifiée. Puis $MF'=2a-MF=8-3=5$.`,
    }),
    q('5', 1, ['geo.6', 'ana.2'], L`Déterminer une équation de la tangente à $\mathcal E$ en $M$. Donner $y=\ldots$`, {
      answer: expr('-x/2+4', { label: '$y=$' }),
      hints: [L`Près de $M$, $\mathcal E$ est la courbe de $x\mapsto2\sqrt3\sqrt{1-\frac{x^2}{16}}$ : dérive cette fonction en 2.`],
      solution: L`Avec $\varphi(x)=2\sqrt3\sqrt{1-\frac{x^2}{16}}$ : $\varphi'(x)=2\sqrt3\times\dfrac{-x/8}{2\sqrt{1-x^2/16}}$, d'où $\varphi'(2)=2\sqrt3\times\dfrac{-1/4}{2\times\frac{\sqrt3}2}=-\frac12$. Tangente : $y=-\frac12(x-2)+3=-\frac x2+4$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`On considère les matrices $M=\begin{pmatrix}2&1&0\\0&2&1\\0&0&2\end{pmatrix}$ et $N=M-2I_3$.`, [
    q('1', 0.25, ['alg.8'], L`Calculer le déterminant de $M$.`, {
      answer: nb(8),
      hints: [L`$M$ est triangulaire.`],
      solution: L`Le déterminant d'une matrice triangulaire est le produit des coefficients diagonaux : $2^3=8$.`,
    }),
    q('2', 0.75, ['alg.8'], L`Calculer $N^2$ et $N^3$. Donner le coefficient de $N^2$ situé en ligne 1, colonne 3.`, {
      answer: nb(1),
      hints: [L`$N=\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix}$.`],
      solution: L`$N^2=\begin{pmatrix}0&0&1\\0&0&0\\0&0&0\end{pmatrix}$ et $N^3=0$.`,
    }),
    q('3', 0.25, ['alg.8'], L`Comme $2I_3$ et $N$ commutent, $M^3=(2I_3+N)^3=8I_3+12N+6N^2$ (formule du binôme, $N^3=0$). Donner la première ligne de $M^3$.`, {
      answer: nbs(['', '', ''], [8, 12, 6]),
      hints: [L`Additionne les trois matrices coefficient par coefficient.`],
      solution: L`$M^3=\begin{pmatrix}8&12&6\\0&8&12\\0&0&8\end{pmatrix}$ : première ligne $(8\,;12\,;6)$.`,
    }),
    q('4', 1, ['alg.8', 'alg.4'], L`Démontrer par récurrence que, pour tout entier $n\ge2$, $M^n=2^nI_3+n2^{n-1}N+n(n-1)2^{n-3}N^2$. En déduire le coefficient de $M^n$ situé en ligne 1, colonne 3, en fonction de $n$.`, {
      answer: expr('n(n-1)*2^(n-3)', { variable: 'n', domain: [2, 8], label: 'coefficient :' }),
      hints: [L`Pour l'hérédité, calcule $M^{n+1}=M^n(2I_3+N)$ en utilisant $N^3=0$.`],
      solution: L`Pour $n=2$ : $4I_3+4N+N^2=(2I_3+N)^2$. Si la formule est vraie au rang $n$ : $M^{n+1}=M^n(2I_3+N)=2^{n+1}I_3+\left(2^n+n2^n\right)N+\left(n2^{n-1}+n(n-1)2^{n-2}\right)N^2=2^{n+1}I_3+(n+1)2^nN+(n+1)n2^{n-2}N^2$. Le coefficient cherché est celui de $N^2$ : $n(n-1)2^{n-3}$.`,
    }),
    q('5', 0.75, ['alg.8'], L`Vérifier que $M\left(4I_3-2N+N^2\right)=8I_3$. En déduire $M^{-1}$ et donner sa première ligne.`, {
      answer: nbs(['', '', ''], ['1/2', '-1/4', '1/8']),
      hints: [L`Écris $M=2I_3+N$ et développe en utilisant $N^3=0$.`],
      solution: L`$(2I_3+N)(4I_3-2N+N^2)=8I_3-4N+2N^2+4N-2N^2+N^3=8I_3$. Donc $M^{-1}=\frac18\left(4I_3-2N+N^2\right)=\begin{pmatrix}\frac12&-\frac14&\frac18\\0&\frac12&-\frac14\\0&0&\frac12\end{pmatrix}$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $\mathbb R$ par $f(x)=x^2e^{-x}$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.25, ['ana.1', 'ana.3'], L`Déterminer la limite de $f$ en $+\infty$.`, {
        answer: nb(0),
        hints: [L`$\dfrac{x^2}{e^x}\to0$ (croissances comparées).`],
        solution: L`$f(x)=\dfrac{x^2}{e^x}\to0$ : l'axe des abscisses est asymptote en $+\infty$.`,
      }),
      q('A.2', 0.25, ['ana.1', 'ana.3'], L`Déterminer la limite de $f$ en $-\infty$.`, {
        answer: choix([L`$+\infty$`, L`$-\infty$`, '0'], 0),
        hints: [L`$x^2\to+\infty$ et $e^{-x}\to+\infty$.`],
        solution: L`Produit de deux facteurs tendant vers $+\infty$ : $\lim_{-\infty}f=+\infty$.`,
      }),
      q('A.3', 1, ['ana.2', 'ana.3'], L`Calculer $f'(x)$ et l'écrire sous forme factorisée.`, {
        answer: expr('x(2-x)e^(-x)', { label: "$f'(x)=$" }),
        hints: [L`$f'(x)=2xe^{-x}-x^2e^{-x}$.`],
        solution: L`$f'(x)=(2x-x^2)e^{-x}=x(2-x)e^{-x}$.`,
      }),
      q('A.4', 1, ['ana.6'], L`Dresser le tableau de variations de $f$. Donner les coordonnées de son maximum local.`, {
        answer: nbs(['abscisse', 'maximum'], [2, '4e^(-2)']),
        hints: [L`$f'(x)$ a le signe de $x(2-x)$.`],
        solution: L`$f$ décroît sur $]-\infty\,;0]$, croît sur $[0\,;2]$, décroît sur $[2\,;+\infty[$. Minimum $f(0)=0$, maximum local $f(2)=\frac4{e^2}\approx0{,}54$.`,
      }),
      q('A.5', 0.75, ['ana.2'], L`Déterminer une équation de la tangente $T$ à $\mathcal C$ au point d'abscisse 1. Donner $y=\ldots$`, {
        answer: expr('x/e', { label: '$y=$' }),
        hints: [L`$f(1)=f'(1)=\frac1e$.`],
        solution: L`$y=\frac1e(x-1)+\frac1e=\frac xe$ : la tangente passe par l'origine.`,
      }),
      q('A.6', 0.5, ['ana.6'], L`Tracer $T$ et $\mathcal C$ dans un même repère.`, {
        solution: L`$\mathcal C$ : branche vers $+\infty$ en $-\infty$, minimum $(0\,;0)$ (tangente horizontale), maximum local $\left(2\,;\frac4{e^2}\right)\approx(2\,;0{,}54)$, asymptote $y=0$ en $+\infty$. $T$ : $y=\frac xe$ passe par l'origine et touche $\mathcal C$ en $\left(1\,;\frac1e\right)$.`,
      }),
      q('B.1', 0.75, ['ana.4'], L`Vérifier que $F(x)=-(x^2+2x+2)e^{-x}$ est une primitive de $f$.`, {
        solution: L`$F'(x)=-(2x+2)e^{-x}+(x^2+2x+2)e^{-x}=x^2e^{-x}=f(x)$.`,
      }),
      q('B.2', 0.75, ['ana.4'], L`Calculer $\displaystyle\int_0^1f(x)\,dx$.`, {
        answer: nb('2-5/e'),
        hints: [L`$\displaystyle\int_0^1f(x)\,dx=F(1)-F(0)$.`],
        solution: L`$F(1)-F(0)=-5e^{-1}+2=2-\frac5e\approx0{,}161$.`,
      }),
      q('B.3', 1.25, ['ana.4', 'ana.6'], L`On admet (on le démontrera en C.2) que $\mathcal C$ est au-dessous de $T$ sur $[0\,;1]$. Calculer l'aire du domaine limité par $\mathcal C$, $T$ et les droites $x=0$ et $x=1$.`, {
        answer: nb('11/(2e)-2'),
        hints: [L`$\mathcal A=\displaystyle\int_0^1\frac xe\,dx-\int_0^1f(x)\,dx$.`],
        solution: L`$\mathcal A=\frac1{2e}-\left(2-\frac5e\right)=\frac{11}{2e}-2\approx0{,}023$ u.a.`,
      }),
      q('C.1', 0.5, ['alg.4'], L`On définit la suite $(u_n)$ par $u_0=1$ et $u_{n+1}=f(u_n)$. Calculer $u_1$.`, {
        answer: nb('1/e'),
        hints: [L`$u_1=f(1)$.`],
        solution: L`$u_1=1^2e^{-1}=\frac1e$.`,
      }),
      q('C.2', 1, ['ana.6', 'ana.3'], L`Étudier les variations de $x\mapsto xe^{-x}$ sur $[0\,;1]$ et en déduire que, pour tout $x\in[0\,;1]$, $0\le f(x)\le\dfrac xe$.`, {
        solution: L`La dérivée de $xe^{-x}$ est $(1-x)e^{-x}\ge0$ sur $[0\,;1]$ : la fonction croît de 0 à $\frac1e$. Donc $0\le xe^{-x}\le\frac1e$, et en multipliant par $x\ge0$ : $0\le f(x)=x\times xe^{-x}\le\frac xe$.`,
      }),
      q('C.3', 1, ['alg.4'], L`Démontrer par récurrence que, pour tout $n$, $0\le u_n\le e^{-n}$.`, {
        solution: L`$u_0=1=e^0$. Si $0\le u_n\le e^{-n}$, alors $u_n\in[0\,;1]$ et, d'après C.2, $0\le u_{n+1}=f(u_n)\le\frac{u_n}e\le\frac{e^{-n}}e=e^{-(n+1)}$.`,
      }),
      q('C.4', 0.5, ['alg.4', 'ana.1'], L`En déduire la limite de $(u_n)$.`, {
        answer: nb(0),
        hints: [L`Théorème des gendarmes.`],
        solution: L`$e^{-n}\to0$ : par encadrement, $\lim u_n=0$.`,
      }),
      q('C.5', 0.5, ['alg.4', 'ana.3'], L`Déterminer un entier $n$ à partir duquel on est sûr que $u_n<10^{-6}$ (le plus petit possible avec la majoration de C.3).`, {
        answer: nb(14),
        hints: [L`Résous $e^{-n}<10^{-6}$.`],
        solution: L`$e^{-n}<10^{-6}\iff n>6\ln10\approx13{,}8$ : à partir de $n=14$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 6: 'Partie B : aires', 9: 'Partie C : une suite récurrente' },
  ),
])
