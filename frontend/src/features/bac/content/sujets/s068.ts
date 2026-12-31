import { L, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S068 = sujet(68, 'Bac blanc : chiffrement de Hill modulo 26, sphère tangente à un plan, base sept, hyperbole xy = 2 et encadrement de ln 2 par convexité', 2, [
  partie('Exercice 1', 4, L`Chiffrement de Hill : chaque lettre est remplacée par son rang de 0 (A) à 25 (Z). Un couple de lettres $X=\begin{pmatrix}x\\y\end{pmatrix}$ est codé par $Y\equiv AX\ [26]$ (coordonnée par coordonnée), avec $A=\begin{pmatrix}3&5\\1&2\end{pmatrix}$.`, [
    q('1', 0.5, ['alg.5'], L`Calculer $\det A$ (à saisir), puis $A^{-1}$.`, {
      answer: nb(1),
      hints: [L`$ad-bc$ ; $A^{-1}=\frac1{\det A}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.`],
      solution: L`$\det A=6-5=1$ et $A^{-1}=\begin{pmatrix}2&-5\\-1&3\end{pmatrix}$, à coefficients entiers.`,
    }),
    q('2', 0.75, ['alg.5', 'arith.5'], L`Coder le couple « HE », c'est-à-dire $X=\begin{pmatrix}7\\4\end{pmatrix}$.`, {
      answer: nbs(['1re lettre (rang)', '2e lettre (rang)'], [15, 15]),
      hints: [L`Calcule $AX$, puis réduis modulo 26.`],
      solution: L`$41\equiv15$ et $15\ [26]$ : « PP ».`,
    }),
    q('3', 1, ['alg.5', 'arith.5'], L`On pose $B=\begin{pmatrix}2&21\\25&3\end{pmatrix}$. Démontrer que $AB\equiv I_2\ [26]$, puis que si $Y\equiv AX$, alors $X\equiv BY\ [26]$.`, {
      hints: [L`$B\equiv A^{-1}\ [26]$.`],
      solution: L`$21\equiv-5$ et $25\equiv-1\ [26]$, donc $B\equiv A^{-1}$ et $AB\equiv I_2$. Alors $BY\equiv BAX\equiv X$ (on a aussi $BA\equiv I_2$).`,
    }),
    q('4', 0.75, ['alg.5', 'arith.5'], L`Décoder le couple $Y=\begin{pmatrix}0\\1\end{pmatrix}$ (« AB »).`, {
      answer: nbs(['1re lettre (rang)', '2e lettre (rang)'], [21, 3]),
      hints: [L`Utilise $X\equiv BY$ (question 3).`],
      solution: L`$X=\begin{pmatrix}21\\3\end{pmatrix}$ : « VD ».`,
    }),
    q('5', 1, ['arith.2', 'arith.5'], L`Avec la matrice $C=\begin{pmatrix}2&0\\0&1\end{pmatrix}$, démontrer que les couples $\begin{pmatrix}0\\0\end{pmatrix}$ et $\begin{pmatrix}13\\0\end{pmatrix}$ ont le même code. Pourquoi faut-il que $\det A$ soit premier avec 26 ?`, {
      solution: L`$C\begin{pmatrix}13\\0\end{pmatrix}=\begin{pmatrix}26\\0\end{pmatrix}\equiv\begin{pmatrix}0\\0\end{pmatrix}$ : le décodage est impossible. Pour décoder, il faut une matrice inverse modulo 26, ce qui exige que $\det A$ soit inversible modulo 26, c'est-à-dire premier avec 26 ; ici $\det C=2$ ne l'est pas.`,
    }),
  ]),

  partie('Exercice 2', 3, L`L'espace est muni d'un repère orthonormé. On considère la sphère $\mathcal S$ d'équation $x^2+y^2+z^2-2x-4y-4z=0$ et le plan $\mathcal P$ d'équation $2x+y+2z=17$.`, [
    q('1', 0.5, ['geo.3'], L`Déterminer le centre $\Omega$ et le rayon de $\mathcal S$.`, {
      answer: nbs(['$x_\\Omega=$', '$y_\\Omega=$', '$z_\\Omega=$', 'rayon'], [1, 2, 2, 3]),
      hints: [L`Forme canonique : $(x-1)^2+(y-2)^2+(z-2)^2=\ldots$`],
      solution: L`$(x-1)^2+(y-2)^2+(z-2)^2=9$ : $\Omega(1\,;2\,;2)$, rayon 3.`,
    }),
    q('2', 0.5, ['geo.3'], L`Démontrer que $\mathcal P$ est tangent à $\mathcal S$.`, {
      solution: L`$d(\Omega,\mathcal P)=\frac{|2+2+4-17|}3=3$, égale au rayon.`,
    }),
    q('3', 0.75, ['geo.3'], L`Déterminer le point de contact $T$.`, {
      answer: nbs(['$x_T=$', '$y_T=$', '$z_T=$'], [3, 3, 4]),
      hints: [L`$T=\Omega+t\vec n$ avec $\vec n(2\,;1\,;2)$.`],
      solution: L`$2(1+2t)+(2+t)+2(2+2t)=17\iff9t=9$ : $t=1$, $T(3\,;3\,;4)$.`,
    }),
    q('4', 0.75, ['geo.3'], L`Le plan $\mathcal P'$ : $2x+y+2z=11$ coupe $\mathcal S$ selon un cercle. Calculer son rayon.`, {
      answer: nb('2*sqrt(2)'),
      hints: [L`Pythagore avec la distance de $\Omega$ à $\mathcal P'$.`],
      solution: L`$d=\frac{|8-11|}3=1$ ; rayon $\sqrt{9-1}=2\sqrt2$.`,
    }),
    q('5', 0.5, ['geo.3'], L`Vérifier que l'origine $O$ appartient à $\mathcal S$ et donner une équation du plan tangent à $\mathcal S$ en $O$ sous la forme $x+2y+2z=d$ ; préciser $d$.`, {
      answer: nb(0),
      hints: [L`Le plan tangent en $O$ est orthogonal à $\overrightarrow{\Omega O}$.`],
      solution: L`Le premier membre est nul en $O$. $\overrightarrow{\Omega O}(-1\,;-2\,;-2)$ est normal : $x+2y+2z=0$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Numération en base sept.`, [
    q('1', 0.5, ['arith.7'], L`Écrire 2 026 en base sept. On donnera les chiffres comme un nombre (par exemple 1234).`, {
      answer: nb(5623),
      hints: [L`$7^3=343$ et $2\,026=5\times343+311$.`],
      solution: L`$2\,026=5\times343+6\times49+2\times7+3$ : $\overline{5623}_7$.`,
    }),
    q('2', 0.75, ['arith.7', 'arith.5'], L`Démontrer qu'un entier est congru modulo 8 à la somme alternée de ses chiffres en base sept ($a_0-a_1+a_2-\cdots$). Vérifier sur 2 026 : donner son reste modulo 8.`, {
      answer: nb(2),
      hints: [L`$7\equiv-1\ [8]$.`],
      solution: L`$7^k\equiv(-1)^k\ [8]$. $3-2+6-5=2$, et $2\,026=8\times253+2$.`,
    }),
    q('3', 0.5, ['arith.7', 'arith.5'], L`Démontrer qu'un entier est pair si et seulement si la somme de ses chiffres en base sept est paire.`, {
      solution: L`$7\equiv1\ [2]$, donc l'entier est congru modulo 2 à la somme de ses chiffres.`,
    }),
    q('4', 0.75, ['arith.7', 'alg.1'], L`Démontrer que, dans toute base $b\ge5$, le nombre $\overline{144}_b$ est un carré parfait. Déterminer la base $b$ dans laquelle $\overline{144}_b=2\,025$.`, {
      answer: nb(43),
      hints: [L`$\overline{144}_b=b^2+4b+4$.`],
      solution: L`$b^2+4b+4=(b+2)^2$. $(b+2)^2=2\,025=45^2$ donne $b=43$.`,
    }),
    q('5', 0.5, ['arith.7'], L`Écrire 2 026 en base huit (chiffres donnés comme un nombre).`, {
      answer: nb(3752),
      hints: [L`$8^3=512$.`],
      solution: L`$2\,026=3\times512+7\times64+5\times8+2$ : $\overline{3752}_8$ ; et $2\,026\equiv2\ [8]$ comme à la question 2.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`Dans le plan muni d'un repère orthonormé, on note $\mathcal H$ la courbe de la fonction $f:x\mapsto\dfrac2x$ sur $]0\,;+\infty[$.`,
    [
      q('A.1', 0.75, ['ana.2', 'ana.1'], L`Étudier les variations de $f$ et préciser ses asymptotes.`, {
        solution: L`$f'(x)=-\frac2{x^2}<0$ : $f$ décroît. Asymptotes : $x=0$ et $y=0$.`,
      }),
      q('A.2', 0.75, ['ana.2'], L`Déterminer la tangente $T_a$ à $\mathcal H$ au point $M$ d'abscisse $a>0$. Donner $T_1$.`, {
        answer: expr('-2x+4', { label: '$T_1$ : $y=$' }),
        hints: [L`$f'(a)=-\frac2{a^2}$.`],
        solution: L`$T_a$ : $y=-\frac2{a^2}(x-a)+\frac2a=-\frac2{a^2}x+\frac4a$. Pour $a=1$ : $y=-2x+4$.`,
      }),
      q('A.3', 0.75, ['ana.2', 'geo.1'], L`$T_a$ coupe les axes en $P$ et $Q$. Démontrer que $M$ est le milieu de $[PQ]$ et que l'aire du triangle $OPQ$ ne dépend pas de $a$.`, {
        answer: nb(4),
        hints: [L`$P(2a\,;0)$ et $Q\left(0\,;\frac4a\right)$.`],
        solution: L`Le milieu de $[PQ]$ est $\left(a\,;\frac2a\right)=M$. Aire $\frac12\times2a\times\frac4a=4$.`,
      }),
      q('A.4', 0.75, ['ana.4', 'ana.3'], L`Calculer l'aire du domaine limité par $\mathcal H$, l'axe des abscisses et les droites $x=1$ et $x=e$.`, {
        answer: nb(2),
        hints: [L`Une primitive de $\frac2x$ est $2\ln x$.`],
        solution: L`$\left[2\ln x\right]_1^e=2$.`,
      }),
      q('A.5', 1, ['ana.2', 'alg.1'], L`Soit $0<a<b$. Démontrer que les tangentes $T_a$ et $T_b$ se coupent au point d'abscisse $\dfrac{2ab}{a+b}$.`, {
        hints: [L`Résous $-\frac2{a^2}x+\frac4a=-\frac2{b^2}x+\frac4b$.`],
        solution: L`$2x\left(\frac1{b^2}-\frac1{a^2}\right)=4\left(\frac1b-\frac1a\right)$ ; on divise par $\frac1b-\frac1a\ne0$ : $2x\left(\frac1b+\frac1a\right)=4$, soit $x=\frac{2ab}{a+b}$.`,
      }),
      q('A.6', 0.5, ['ana.6'], L`Tracer $\mathcal H$ et $T_1$.`, {
        solution: L`Branche d'hyperbole décroissante, au-dessus de l'axe des abscisses, tangente à $T_1$ en $(1\,;2)$ ; $T_1$ coupe les axes en $(2\,;0)$ et $(0\,;4)$.`,
      }),
      q('B.1', 0.75, ['geo.2', 'alg.3'], L`On note $r$ la rotation de centre $O$ et d'angle $-\frac\pi4$. Pour $M(x\,;y)$ d'image $M'(x'\,;y')$, démontrer que $x'=\dfrac{x+y}{\sqrt2}$ et $y'=\dfrac{y-x}{\sqrt2}$.`, {
        hints: [L`$z'=e^{-i\pi/4}z=\frac{1-i}{\sqrt2}(x+iy)$.`],
        solution: L`$\frac{(1-i)(x+iy)}{\sqrt2}=\frac{(x+y)+i(y-x)}{\sqrt2}$.`,
      }),
      q('B.2', 1, ['geo.6', 'geo.2'], L`En déduire que $x'^2-y'^2=2xy$, puis que l'image de la courbe d'équation $xy=2$ est contenue dans l'hyperbole $\mathcal H'$ d'équation $x^2-y^2=4$.`, {
        solution: L`$x'^2-y'^2=\frac{(x+y)^2-(y-x)^2}2=\frac{4xy}2=2xy=4$.`,
      }),
      q('B.3', 0.75, ['geo.6', 'geo.2'], L`Préciser les foyers et l'excentricité de $\mathcal H'$. En déduire l'excentricité et le foyer de la courbe $xy=2$ situé dans le quart de plan $x>0$, $y>0$.`, {
        answer: nbs(['$e=$', '$x_F=$', '$y_F=$'], ['sqrt(2)', 2, 2]),
        hints: [L`$a=b=2$ et $c^2=a^2+b^2$ ; la rotation réciproque a pour angle $\frac\pi4$.`],
        solution: L`$c=2\sqrt2$, foyers $(\pm2\sqrt2\,;0)$, $e=\frac ca=\sqrt2$. Une rotation conserve la forme : la courbe $xy=2$ a la même excentricité $\sqrt2$, et son foyer est l'image de $(2\sqrt2\,;0)$ par la rotation d'angle $\frac\pi4$ : $2\sqrt2e^{i\pi/4}=2+2i$, soit $(2\,;2)$.`,
      }),
      q('C.1', 0.75, ['ana.6'], L`Démontrer que $f$ est convexe sur $]0\,;+\infty[$. Sur $[1\,;2]$, démontrer que $\mathcal H$ est au-dessus de sa tangente $T_{3/2}$ et au-dessous de la corde $[AB]$, où $A(1\,;2)$ et $B(2\,;1)$.`, {
        hints: [L`La corde a pour équation $y=3-x$ ; factorise $3-x-\frac2x$.`],
        solution: L`$f''(x)=\frac4{x^3}>0$ : $f$ est convexe, et $\mathcal H$ est au-dessus de toutes ses tangentes. La corde est $y=3-x$, et $3-x-\frac2x=\frac{-(x^2-3x+2)}x=\frac{-(x-1)(x-2)}x\ge0$ sur $[1\,;2]$.`,
      }),
      q('C.2', 1, ['ana.4', 'ana.3'], L`En intégrant ces deux inégalités entre 1 et 2, démontrer que $\dfrac23\le\ln2\le\dfrac34$.`, {
        hints: [L`$T_{3/2}$ : $y=-\frac89x+\frac83$ ; l'intégrale d'une fonction affine sur $[1\,;2]$ est sa valeur au milieu.`],
        solution: L`$\int_1^2f=2\ln2$. $\int_1^2\left(-\frac89x+\frac83\right)dx=-\frac89\times\frac32+\frac83=\frac43$ et $\int_1^2(3-x)dx=\frac32$. Donc $\frac43\le2\ln2\le\frac32$, soit $\frac23\le\ln2\le\frac34$.`,
      }),
      q('C.3', 1.25, ['ana.4', 'ana.6'], L`Pour un entier $n\ge1$, on écrit $\ln2=\displaystyle\int_n^{2n}\frac{dx}x=\sum_{k=n}^{2n-1}\int_k^{k+1}\frac{dx}x$. En appliquant le raisonnement de C.1 et C.2 à $x\mapsto\frac1x$ sur chaque $[k\,;k+1]$, démontrer que $\displaystyle\sum_{k=n}^{2n-1}\frac1{k+\frac12}\le\ln2\le\sum_{k=n}^{2n-1}\frac12\left(\frac1k+\frac1{k+1}\right)$. Donner l'encadrement obtenu pour $n=2$.`, {
        answer: nbs(['minorant', 'majorant'], ['24/35', '17/24']),
        hints: [L`Sur $[k\,;k+1]$, l'intégrale de la tangente au milieu vaut $\frac1{k+\frac12}$ et celle de la corde la moyenne des valeurs aux bornes.`],
        solution: L`$x\mapsto\frac1x$ est convexe : sur $[k\,;k+1]$, elle est au-dessus de sa tangente au milieu et au-dessous de sa corde ; on intègre (longueur 1) puis on somme. Pour $n=2$ : $\frac25+\frac27=\frac{24}{35}\approx0{,}686$ et $\frac12\left(\frac12+\frac13\right)+\frac12\left(\frac13+\frac14\right)=\frac{17}{24}\approx0{,}708$.`,
      }),
    ],
    { 0: 'Partie A : la courbe y = 2/x', 6: 'Partie B : une rotation', 9: 'Partie C : un encadrement de ln 2' },
  ),
])
