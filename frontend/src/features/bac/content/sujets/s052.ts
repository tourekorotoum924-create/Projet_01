import { L, choix, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S052 = sujet(52, 'Bac blanc : puissances de 1 + i√3 et suite aⁿ + āⁿ, deux urnes et une pièce, changement de variable affine et fonction x²(x − 2)²', 2, [
  partie('Exercice 1', 4, L`On pose $a=1+i\sqrt3$.`, [
    q('1', 0.5, ['alg.3'], L`Écrire $a$ sous forme exponentielle. Donner son module et son argument appartenant à $]-\pi\,;\pi]$.`, {
      answer: nbs(['module', 'argument'], [2, 'pi/3']),
      hints: [L`$\cos\theta=\frac12$ et $\sin\theta=\frac{\sqrt3}2$.`],
      solution: L`$|a|=2$ et $a=2e^{i\pi/3}$.`,
    }),
    q('2', 0.75, ['alg.3', 'arith.5'], L`Pour quels entiers $n\ge1$ le nombre $a^n$ est-il un réel positif ? Donner le plus petit.`, {
      answer: nb(6),
      hints: [L`$a^n=2^ne^{in\pi/3}$.`],
      solution: L`$a^n$ est réel positif si et seulement si $\frac{n\pi}3\equiv0\ [2\pi]$, c'est-à-dire $n$ multiple de 6. Le plus petit est 6, et $a^6=64$.`,
    }),
    q('3', 0.75, ['alg.3', 'arith.1'], L`Démontrer que $a^n$ n'est jamais imaginaire pur.`, {
      solution: L`Il faudrait $\frac{n\pi}3=\frac\pi2+k\pi$, soit $2n=3+6k$ : un nombre pair égal à un nombre impair, impossible.`,
    }),
    q('4', 0.75, ['alg.3'], L`Démontrer que, pour tout réel $\theta$, $1+e^{i\theta}=2\cos\frac\theta2\,e^{i\theta/2}$. En déduire le module de $1+\frac a2$.`, {
      answer: nb('sqrt(3)'),
      hints: [L`Factorise par $e^{i\theta/2}$ et utilise la formule d'Euler.`],
      solution: L`$1+e^{i\theta}=e^{i\theta/2}\left(e^{-i\theta/2}+e^{i\theta/2}\right)=2\cos\frac\theta2e^{i\theta/2}$. Avec $\frac a2=e^{i\pi/3}$ : $1+\frac a2=2\cos\frac\pi6\,e^{i\pi/6}=\sqrt3\,e^{i\pi/6}$.`,
    }),
    q('5', 0.75, ['alg.2', 'alg.4'], L`On pose $s_n=a^n+\bar a^n$. Vérifier que $a$ et $\bar a$ sont racines de $z^2-2z+4=0$, puis démontrer que $s_{n+2}=2s_{n+1}-4s_n$ pour tout $n$.`, {
      solution: L`$a+\bar a=2$ et $a\bar a=4$. Donc $a^2=2a-4$ ; en multipliant par $a^n$ : $a^{n+2}=2a^{n+1}-4a^n$, de même pour $\bar a$ ; on additionne.`,
    }),
    q('6', 0.5, ['alg.4', 'alg.3'], L`En déduire par récurrence que $s_n$ est un entier pair pour tout $n$, et calculer $s_5$ (on pourra vérifier avec $s_n=2^{n+1}\cos\frac{n\pi}3$).`, {
      answer: nb(32),
      hints: [L`$s_0=2$, $s_1=2$.`],
      solution: L`$s_0=s_1=2$ ; si $s_n$ et $s_{n+1}$ sont pairs, $s_{n+2}=2s_{n+1}-4s_n$ l'est aussi (récurrence double). $s_2=-4$, $s_3=-16$, $s_4=-16$, $s_5=32$ ; et $2^6\cos\frac{5\pi}3=32$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`L'urne $U_1$ contient 3 boules rouges et 1 verte, l'urne $U_2$ contient 1 boule rouge et 3 vertes. Binta lance une pièce équilibrée : pile, elle choisit $U_1$ ; face, $U_2$. Puis elle tire successivement et sans remise deux boules de l'urne choisie. On note $R_1$ (resp. $R_2$) l'événement « la première (resp. la seconde) boule est rouge ».`, [
    q('1', 0.5, ['alg.7'], L`Construire un arbre et calculer $P(R_1)$.`, {
      answer: nb('0.5'),
      hints: [L`Formule des probabilités totales avec $U_1$ et $U_2$.`],
      solution: L`$P(R_1)=\frac12\times\frac34+\frac12\times\frac14=\frac12$.`,
    }),
    q('2', 0.75, ['alg.7'], L`La première boule est rouge. Quelle est la probabilité que Binta ait tiré dans $U_1$ ?`, {
      answer: nb('0.75'),
      hints: [L`$P_{R_1}(U_1)=\frac{P(U_1\cap R_1)}{P(R_1)}$.`],
      solution: L`$\frac{3/8}{1/2}=\frac34$.`,
    }),
    q('3', 0.75, ['alg.7'], L`Calculer $P(R_1\cap R_2)$ puis $P(R_2)$. Les événements $R_1$ et $R_2$ sont-ils indépendants ? Justifier.`, {
      answer: nbs(['$P(R_1\\cap R_2)=$', '$P(R_2)=$'], ['0.25', '0.5']),
      hints: [L`Dans $U_2$, deux rouges sont impossibles ; pour $P(R_2)$, distingue quatre branches.`],
      solution: L`$P(R_1\cap R_2)=\frac12\times\frac34\times\frac23+0=\frac14$. $P(R_2)=\frac12\left(\frac34\times\frac23+\frac14\times1\right)+\frac12\left(\frac14\times0+\frac34\times\frac13\right)=\frac38+\frac18=\frac12$. Comme $P(R_1)P(R_2)=\frac14=P(R_1\cap R_2)$, ils sont indépendants (bien que la seconde boule dépende de la première dans chaque urne).`,
    }),
    q('4', 0.5, ['alg.7'], L`On note $X$ le nombre de boules rouges tirées. Donner la loi de $X$ et son espérance.`, {
      answer: nb(1),
      hints: [L`$P(X=0)$ se calcule comme $P(X=2)$, en échangeant les couleurs.`],
      solution: L`$P(X=2)=\frac14$, $P(X=0)=\frac12\times\frac34\times\frac23=\frac14$, $P(X=1)=\frac12$ ; $E(X)=1$.`,
    }),
    q('5', 0.5, ['alg.7'], L`Les deux boules tirées sont de couleurs différentes. Quelle est la probabilité que Binta ait tiré dans $U_1$ ?`, {
      answer: nb('0.5'),
      hints: [L`Calcule la probabilité de « couleurs différentes » dans chaque urne.`],
      solution: L`Dans $U_1$ : $\frac34\times\frac13+\frac14\times1=\frac12$ ; dans $U_2$ aussi $\frac12$ par symétrie des couleurs. La probabilité cherchée vaut $\frac{1/4}{1/2}=\frac12$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`On relève le nombre $y$ de visiteurs d'un site (en centaines) pendant 5 semaines de rang $x$ :

$x_i$ : 1, 2, 3, 4, 5
$y_i$ : 110 ; 125 ; 135 ; 150 ; 160

On pose $z=\dfrac{y-100}5$.`, [
    q('1', 0.25, ['alg.6'], L`Calculer les valeurs de $z$ et le point moyen du nuage $(x\,;y)$.`, {
      answer: nbs(['$\\bar x=$', '$\\bar y=$'], [3, 136]),
      hints: [L`Applique $z=\frac{y-100}5$ à chaque valeur.`],
      solution: L`$\bar x=3$ et $\bar y=\frac{680}5=136$ (et $\bar z=7{,}2$).`,
    }),
    q('2', 0.75, ['alg.6'], L`Déterminer la droite de régression de $z$ en $x$.`, {
      answer: expr('2.5x-0.3', { label: '$z=$' }),
      hints: [L`$V(x)=2$ et $\operatorname{cov}(x,z)=\frac{133}5-3\times7{,}2$.`],
      solution: L`$\operatorname{cov}(x,z)=26{,}6-21{,}6=5$, $a=\frac52=2{,}5$, $b=7{,}2-7{,}5=-0{,}3$.`,
    }),
    q('3', 0.75, ['alg.6'], L`Démontrer que $\operatorname{cov}(x,y)=5\operatorname{cov}(x,z)$ et en déduire, sans nouveau calcul de somme, la droite de régression de $y$ en $x$.`, {
      answer: expr('12.5x+98.5', { label: '$y=$' }),
      hints: [L`$y=5z+100$ ; une constante ajoutée ne change pas la covariance.`],
      solution: L`$y-\bar y=5(z-\bar z)$, donc $\operatorname{cov}(x,y)=5\operatorname{cov}(x,z)$ et la pente vaut $12{,}5$. La droite passe par $(3\,;136)$ : $y=12{,}5x+98{,}5$.`,
    }),
    q('4', 0.75, ['alg.6'], L`On donne $V(z)=12{,}56$. Calculer le coefficient de corrélation de $(x,z)$ à $10^{-3}$ près. Justifier qu'il est égal à celui de $(x,y)$.`, {
      answer: nb('0.998'),
      hints: [L`$V(y)=25V(z)$.`],
      solution: L`$r=\frac5{\sqrt{2\times12{,}56}}\approx0{,}998$. Pour $y$ : $\frac{5\times5}{\sqrt{2\times25\times12{,}56}}$, même valeur.`,
    }),
    q('5', 0.5, ['alg.6'], L`Estimer le nombre de visiteurs la semaine de rang 7.`, {
      answer: nb(186),
      hints: [L`Utilise la droite de régression de $y$ en $x$.`],
      solution: L`$12{,}5\times7+98{,}5=186$ centaines.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $\mathbb R$ par $f(x)=x^2(x-2)^2$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.5, ['ana.6'], L`Démontrer que $f(2-x)=f(x)$ pour tout réel $x$. Interpréter.`, {
        solution: L`$f(2-x)=(2-x)^2(-x)^2=x^2(x-2)^2$. La droite $x=1$ est axe de symétrie de $\mathcal C$.`,
      }),
      q('A.2', 0.5, ['ana.2', 'alg.1'], L`Démontrer que $f'(x)=4x(x-1)(x-2)$ et dresser le tableau de variations de $f$. Donner le maximum local.`, {
        answer: nb(1),
        hints: [L`Dérive le produit $x^2\times(x-2)^2$ puis factorise par $2x(x-2)$.`],
        solution: L`$f'(x)=2x(x-2)^2+2x^2(x-2)=2x(x-2)(2x-2)$. Décroissante sur $]-\infty\,;0]$, croissante sur $[0\,;1]$, décroissante sur $[1\,;2]$, croissante ensuite. Minimums $f(0)=f(2)=0$, maximum local $f(1)=1$.`,
      }),
      q('A.3', 0.75, ['ana.6'], L`Calculer $f''(x)$ et déterminer les abscisses des points d'inflexion.`, {
        answer: nbs(['', ''], ['1-1/sqrt(3)', '1+1/sqrt(3)'], true),
        hints: [L`$f''(x)=4(3x^2-6x+2)$.`],
        solution: L`$f'(x)=4(x^3-3x^2+2x)$, $f''(x)=4(3x^2-6x+2)$, qui change de signe en $x=1\pm\frac1{\sqrt3}$ ; l'ordonnée y vaut $\frac49$.`,
      }),
      q('A.4', 0.25, ['ana.1'], L`Déterminer les limites de $f$ et de $\dfrac{f(x)}x$ en $+\infty$. Interpréter.`, {
        answer: choix([L`branche parabolique de direction $(Oy)$`, L`asymptote oblique`, L`branche parabolique de direction $(Ox)$`], 0),
        hints: [L`$f$ est un polynôme de degré 4.`],
        solution: L`$f(x)\sim x^4\to+\infty$ et $\frac{f(x)}x\sim x^3\to+\infty$ : branche parabolique de direction $(Oy)$.`,
      }),
      q('A.5', 1, ['ana.2', 'alg.1'], L`Déterminer la tangente $T$ à $\mathcal C$ au point d'abscisse 3. Vérifier que $f(x)-(24x-63)=(x-3)^2(x^2+2x+7)$ et en déduire la position de $\mathcal C$ par rapport à $T$.`, {
        answer: expr('24x-63', { label: '$T$ : $y=$' }),
        hints: [L`$f(3)=9$, $f'(3)=24$.`],
        solution: L`$T$ : $y=24x-63$. En développant, $(x-3)^2(x^2+2x+7)=x^4-4x^3+4x^2-24x+63=f(x)-(24x-63)$. Or $x^2+2x+7$ a un discriminant négatif : $\mathcal C$ est au-dessus de $T$ partout, et ne la touche qu'en 3.`,
      }),
      q('A.6', 0.5, ['ana.6'], L`Tracer $\mathcal C$ et $T$.`, {
        solution: L`Courbe en « W » symétrique par rapport à $x=1$, touchant l'axe en 0 et en 2, bosse de hauteur 1 en $x=1$.`,
      }),
      q('B.1', 0.75, ['alg.1'], L`En posant $u=x-1$, démontrer que $f(x)=(u^2-1)^2$. Résoudre $f(x)=\frac14$ (quatre solutions).`, {
        answer: nbs(['', '', '', ''], ['1-sqrt(1.5)', '1-sqrt(0.5)', '1+sqrt(0.5)', '1+sqrt(1.5)'], true),
        hints: [L`$u^2-1=\pm\frac12$.`],
        solution: L`$x(x-2)=(u+1)(u-1)=u^2-1$. Puis $u^2=\frac32$ ou $u^2=\frac12$ : $x=1\pm\sqrt{\frac32}$ ou $x=1\pm\sqrt{\frac12}$.`,
      }),
      q('B.2', 0.75, ['ana.1', 'ana.6'], L`Discuter suivant $m$ le nombre de solutions de $f(x)=m$. Résoudre $f(x)=1$.`, {
        answer: nbs(['', '', ''], ['1-sqrt(2)', 1, '1+sqrt(2)'], true),
        hints: [L`$(u^2-1)^2=1\iff u^2-1=\pm1$.`],
        solution: L`$m<0$ : aucune ; $m=0$ : deux ; $0<m<1$ : quatre ; $m=1$ : trois ; $m>1$ : deux. Pour $m=1$ : $u^2=0$ ou $u^2=2$, d'où $x=1$, $1\pm\sqrt2$.`,
      }),
      q('B.3', 1, ['alg.1', 'ana.1'], L`Démontrer que $x^3-4x^2+4x-1=(x-1)(x^2-3x+1)$ et résoudre l'équation $f(x)=x$ (quatre solutions).`, {
        answer: nbs(['', '', '', ''], [0, 1, '(3-sqrt(5))/2', '(3+sqrt(5))/2'], true),
        hints: [L`$f(x)=x\iff x\left(x(x-2)^2-1\right)=0$.`],
        solution: L`On développe le produit. $f(x)-x=x\left(x^3-4x^2+4x-1\right)=x(x-1)(x^2-3x+1)$ : $x=0$, $x=1$, $x=\frac{3\pm\sqrt5}2$.`,
      }),
      q('C.1', 0.75, ['ana.4'], L`Calculer $\displaystyle\int_0^2f(x)\,dx$.`, {
        answer: nb('16/15'),
        hints: [L`Avec $u=x-1$, intègre $(u^2-1)^2$ entre $-1$ et 1.`],
        solution: L`$\displaystyle\int_{-1}^1(u^4-2u^2+1)\,du=2\left(\frac15-\frac23+1\right)=\frac{16}{15}$.`,
      }),
      q('C.2', 0.5, ['alg.1'], L`Soit $g(x)=x(2-x)$. Démontrer que $0\le f(x)\le g(x)$ sur $[0\,;2]$.`, {
        solution: L`Sur $[0\,;2]$, $f=g^2$ et $0\le g\le1$ (maximum $g(1)=1$), donc $g^2\le g$.`,
      }),
      q('C.3', 0.5, ['ana.4'], L`Calculer l'aire du domaine compris entre les courbes de $f$ et de $g$ sur $[0\,;2]$.`, {
        answer: nb('4/15'),
        hints: [L`$\int_0^2g=\frac43$.`],
        solution: L`$\frac43-\frac{16}{15}=\frac4{15}$ u.a.`,
      }),
      q('C.4', 0.25, ['ana.4'], L`Donner la valeur moyenne de $f$ sur $[0\,;2]$.`, {
        answer: nb('8/15'),
        hints: [L`Divise l'intégrale par la longueur de l'intervalle.`],
        solution: L`$\frac12\times\frac{16}{15}=\frac8{15}$.`,
      }),
      q('C.5', 1, ['alg.4', 'ana.4', 'ana.1'], L`Pour $n\ge1$, on pose $J_n=\displaystyle\int_0^2\left(x(2-x)\right)^ndx$ (ainsi $J_2=\frac{16}{15}$). Démontrer que $(J_n)$ est décroissante et positive. Que peut-on en déduire ?`, {
        solution: L`Sur $[0\,;2]$, $0\le x(2-x)\le1$, donc $0\le\left(x(2-x)\right)^{n+1}\le\left(x(2-x)\right)^n$ ; par positivité et croissance de l'intégrale, $0\le J_{n+1}\le J_n$. Décroissante et minorée par 0 : $(J_n)$ converge.`,
      }),
      q('C.6', 1, ['alg.4', 'ana.4'], L`Démontrer que $x(2-x)\ge\frac34$ sur $\left[\frac12\,;\frac32\right]$, puis que $J_n\ge\left(\frac34\right)^n$ pour tout $n\ge1$.`, {
        solution: L`$x(2-x)-\frac34=-\left(x-\frac12\right)\left(x-\frac32\right)\ge0$ sur cet intervalle. Comme l'intégrande est positif sur $[0\,;2]$, $J_n\ge\int_{1/2}^{3/2}\left(x(2-x)\right)^ndx\ge1\times\left(\frac34\right)^n$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 6: 'Partie B : équations f(x) = m', 9: 'Partie C : intégrales' },
  ),
])
