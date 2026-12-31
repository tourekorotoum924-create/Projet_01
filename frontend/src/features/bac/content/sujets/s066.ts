import { L, choix, cx, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S066 = sujet(66, 'Bac blanc : spirale de points zₙ₊₁ = (1 + i)zₙ/2, urne de Pólya, PGCD des nombres de Fibonacci et suite uₙ₊₁ = 2 sin uₙ', 2, [
  partie('Exercice 1', 4, L`Le plan complexe est rapporté à un repère orthonormé direct d'origine $O$. On pose $a=\dfrac{1+i}2$ et on définit la suite $z_0=4$, $z_{n+1}=az_n$. On note $M_n$ le point d'affixe $z_n$.`, [
    q('1', 0.5, ['alg.2'], L`Calculer $z_1$ et $z_2$ ; donner $z_2$.`, {
      answer: cx(0, 2),
      hints: [L`$\left(\frac{1+i}2\right)^2=\frac i2$.`],
      solution: L`$z_1=2+2i$ et $z_2=4\times\frac i2=2i$.`,
    }),
    q('2', 0.75, ['alg.3', 'alg.4'], L`Écrire $a$ sous forme exponentielle, puis exprimer $z_n$ sous forme exponentielle en fonction de $n$. Donner $|z_n|$ pour $n=4$.`, {
      answer: nb(1),
      hints: [L`$a=\frac{\sqrt2}2e^{i\pi/4}$ ; la suite $(z_n)$ est géométrique.`],
      solution: L`$z_n=4a^n=4\left(\frac{\sqrt2}2\right)^ne^{in\pi/4}$. Pour $n=4$ : $4\times\frac14=1$.`,
    }),
    q('3', 0.75, ['alg.3'], L`Pour quelles valeurs de $n$ le point $M_n$ est-il sur la demi-droite $[Ox)$ ? Calculer $z_8$.`, {
      answer: cx('0.25', 0),
      hints: [L`Il faut $\frac{n\pi}4\equiv0\ [2\pi]$.`],
      solution: L`$n$ multiple de 8. $z_8=4\times\left(\frac{\sqrt2}2\right)^8=4\times\frac1{16}=\frac14$.`,
    }),
    q('4', 1, ['alg.2', 'geo.2'], L`Démontrer que $\dfrac{z_n-z_{n+1}}{0-z_{n+1}}=i$. En déduire la nature du triangle $OM_nM_{n+1}$.`, {
      hints: [L`Factorise par $z_n$ et simplifie $\frac{1-a}{-a}$.`],
      solution: L`$\frac{z_n(1-a)}{-az_n}=-\frac{1-i}{1+i}=-\frac{(1-i)^2}2=-\frac{-2i}2=i$. Donc $M_{n+1}M_n=M_{n+1}O$ et $(\overrightarrow{M_{n+1}O},\overrightarrow{M_{n+1}M_n})=\frac\pi2$ : triangle rectangle isocèle en $M_{n+1}$.`,
    }),
    q('5', 1, ['alg.4', 'ana.1'], L`On note $L_n=M_0M_1+M_1M_2+\cdots+M_{n-1}M_n$ la longueur de la ligne brisée. Démontrer que $M_kM_{k+1}=\frac{\sqrt2}2|z_k|$, puis calculer la limite de $L_n$.`, {
      answer: nb('4*sqrt(2)+4'),
      hints: [L`$|1-a|=\frac{\sqrt2}2$ ; somme géométrique de raison $\frac{\sqrt2}2$.`],
      solution: L`$M_kM_{k+1}=|z_k|\,|1-a|=\frac{\sqrt2}2\times4\left(\frac{\sqrt2}2\right)^k$. $L_n=2\sqrt2\times\frac{1-q^n}{1-q}$ avec $q=\frac{\sqrt2}2$, qui tend vers $\frac{2\sqrt2}{1-\frac{\sqrt2}2}=4\sqrt2+4\approx9{,}66$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Une urne contient 2 boules blanches et 3 noires. Kamissa tire une boule, la remet et ajoute une boule de la même couleur, puis tire une seconde boule. On note $B_1$ et $B_2$ les événements « la première (resp. la seconde) boule est blanche ».`, [
    q('1', 0.75, ['alg.7'], L`Construire un arbre et calculer $P(B_2)$.`, {
      answer: nb('0.4'),
      hints: [L`Après le premier tirage, l'urne contient 6 boules.`],
      solution: L`$P(B_2)=\frac25\times\frac36+\frac35\times\frac26=\frac15+\frac15=\frac25$.`,
    }),
    q('2', 0.75, ['alg.7'], L`La seconde boule est blanche. Quelle est la probabilité que la première l'ait été ?`, {
      answer: nb('0.5'),
      hints: [L`$P_{B_2}(B_1)=\frac{P(B_1\cap B_2)}{P(B_2)}$.`],
      solution: L`$\frac{1/5}{2/5}=\frac12$.`,
    }),
    q('3', 0.5, ['alg.7'], L`Les événements $B_1$ et $B_2$ sont-ils indépendants ?`, {
      answer: choix(['non', 'oui'], 0),
      hints: [L`Compare $P(B_1\cap B_2)$ et $P(B_1)P(B_2)$.`],
      solution: L`$P(B_1\cap B_2)=\frac15\ne\frac25\times\frac25=\frac4{25}$ : non.`,
    }),
    q('4', 0.5, ['alg.7'], L`Soit $X$ le nombre de boules blanches tirées. Déterminer la loi de $X$ et son espérance.`, {
      answer: nb('0.8'),
      hints: [L`$P(X=0)=\frac35\times\frac46$.`],
      solution: L`$P(X=2)=\frac15$, $P(X=0)=\frac25$, $P(X=1)=\frac25$ ; $E(X)=\frac25+\frac25=\frac45$.`,
    }),
    q('5', 0.5, ['alg.7'], L`On a trouvé $P(B_2)=P(B_1)$. Démontrer que, plus généralement, ce résultat reste vrai si l'urne contient $b$ blanches et $n$ noires au départ.`, {
      solution: L`$P(B_2)=\frac b{b+n}\times\frac{b+1}{b+n+1}+\frac n{b+n}\times\frac b{b+n+1}=\frac{b(b+1+n)}{(b+n)(b+n+1)}=\frac b{b+n}$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`La suite de Fibonacci est définie par $F_1=F_2=1$ et $F_{n+2}=F_{n+1}+F_n$.`, [
    q('1', 0.5, ['alg.4'], L`Calculer $F_{10}$.`, {
      answer: nb(55),
      hints: [L`1, 1, 2, 3, 5, 8, …`],
      solution: L`1, 1, 2, 3, 5, 8, 13, 21, 34, 55 : $F_{10}=55$.`,
    }),
    q('2', 1, ['arith.2', 'alg.4'], L`Démontrer par récurrence que $F_n$ et $F_{n+1}$ sont premiers entre eux pour tout $n\ge1$.`, {
      solution: L`$\operatorname{PGCD}(F_1,F_2)=1$. Un diviseur commun de $F_{n+1}$ et $F_{n+2}=F_{n+1}+F_n$ divise $F_n$, donc $\operatorname{PGCD}(F_{n+1},F_{n+2})=\operatorname{PGCD}(F_n,F_{n+1})=1$.`,
    }),
    q('3', 0.75, ['arith.2'], L`En déduire que $\operatorname{PGCD}(F_n,F_{n+2})=1$.`, {
      solution: L`Un diviseur commun de $F_n$ et $F_{n+2}=F_{n+1}+F_n$ divise $F_{n+1}$, donc divise $\operatorname{PGCD}(F_n,F_{n+1})=1$.`,
    }),
    q('4', 0.75, ['arith.2'], L`Appliquer l'algorithme d'Euclide à 55 et 34. Combien de divisions faut-il ?`, {
      answer: nb(8),
      hints: [L`Les restes successifs sont des nombres de Fibonacci.`],
      solution: L`$55=34+21$, $34=21+13$, $21=13+8$, $13=8+5$, $8=5+3$, $5=3+2$, $3=2+1$, $2=2\times1+0$ : huit divisions (le PGCD vaut 1).`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $[0\,;\pi]$ par $f(x)=x-2\sin x$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.5, ['ana.2'], L`Étudier les variations de $f$ et donner son minimum.`, {
        answer: nb('pi/3-sqrt(3)'),
        hints: [L`$f'(x)=1-2\cos x$ s'annule en $\frac\pi3$.`],
        solution: L`$f'<0$ sur $\left[0\,;\frac\pi3\right[$, $f'>0$ ensuite. Minimum $f\left(\frac\pi3\right)=\frac\pi3-\sqrt3\approx-0{,}68$.`,
      }),
      q('A.2', 0.75, ['ana.1'], L`Démontrer que l'équation $f(x)=0$ a exactement deux solutions dans $[0\,;\pi]$ : 0 et un réel $\alpha\in\left]\frac\pi3\,;\pi\right[$.`, {
        solution: L`Sur $\left]0\,;\frac\pi3\right]$, $f$ décroît strictement depuis $f(0)=0$ : $f<0$. Sur $\left[\frac\pi3\,;\pi\right]$, $f$ croît strictement de $f\left(\frac\pi3\right)<0$ à $f(\pi)=\pi>0$ : une seule solution $\alpha$ (TVI).`,
      }),
      q('A.3', 0.25, ['ana.1'], L`Donner $\alpha$ à $10^{-3}$ près.`, {
        answer: nb('1.895'),
        hints: [L`Commence par $f(1{,}8)$ et $f(2)$.`],
        solution: L`$f(1{,}895)<0<f(1{,}896)$ : $\alpha\approx1{,}895$.`,
      }),
      q('A.4', 0.5, ['ana.6'], L`Étudier la convexité de $f$ sur $[0\,;\pi]$.`, {
        answer: choix(['convexe', 'concave'], 0),
        hints: [L`$f''(x)=2\sin x$.`],
        solution: L`$f''=2\sin x\ge0$ : convexe.`,
      }),
      q('A.5', 0.5, ['ana.2'], L`Déterminer la tangente à $\mathcal C$ à l'origine.`, {
        answer: expr('-x', { label: '$y=$' }),
        hints: [L`$f'(0)=-1$.`],
        solution: L`$y=-x$.`,
      }),
      q('A.6', 0.5, ['ana.6'], L`Tracer $\mathcal C$ et cette tangente.`, {
        solution: L`$\mathcal C$ part de $O$ avec la pente $-1$, descend jusqu'à $\left(\frac\pi3\,;-0{,}68\right)$, recoupe l'axe en $\alpha\approx1{,}9$ et arrive en $(\pi\,;\pi)$ ; elle est au-dessus de sa tangente.`,
      }),
      q('B.1', 1, ['alg.4', 'ana.6'], L`On pose $g(x)=2\sin x$ et $u_0=\frac\pi2$, $u_{n+1}=g(u_n)$. Démontrer que $g\left(\left[\frac\pi2\,;2\right]\right)\subset\left[\frac\pi2\,;2\right]$, puis que $u_n\in\left[\frac\pi2\,;2\right]$ pour tout $n$.`, {
        hints: [L`$g$ est décroissante sur $\left[\frac\pi2\,;\pi\right]$ ; calcule $g\left(\frac\pi2\right)$ et $g(2)$.`],
        solution: L`$g$ décroît sur cet intervalle : $g\left(\left[\frac\pi2\,;2\right]\right)=[g(2)\,;2]$ avec $g(2)\approx1{,}819>\frac\pi2$. Récurrence immédiate à partir de $u_0=\frac\pi2$.`,
      }),
      q('B.2', 1, ['ana.2', 'ana.6'], L`Démontrer que $|g'(x)|\le0{,}84$ sur $\left[\frac\pi2\,;2\right]$. En admettant l'inégalité des accroissements finis, en déduire que $|u_{n+1}-\alpha|\le0{,}84\,|u_n-\alpha|$.`, {
        hints: [L`$|g'(x)|=2|\cos x|$ et $|\cos|$ croît sur $\left[\frac\pi2\,;\pi\right]$ ; $g(\alpha)=\alpha$.`],
        solution: L`$|g'(x)|\le2|\cos2|\approx0{,}832\le0{,}84$. Comme $g(\alpha)=\alpha$ et $\alpha\in\left[\frac\pi2\,;2\right]$ : $|g(u_n)-g(\alpha)|\le0{,}84|u_n-\alpha|$.`,
      }),
      q('B.3', 0.75, ['alg.4', 'ana.1'], L`En déduire que $|u_n-\alpha|\le\frac12\times0{,}84^n$ et la limite de $(u_n)$.`, {
        hints: [L`$|u_0-\alpha|\le2-\frac\pi2<\frac12$.`],
        solution: L`Par récurrence avec $|u_0-\alpha|\le\frac12$. Comme $0{,}84^n\to0$, $u_n\to\alpha$.`,
      }),
      q('B.4', 0.75, ['alg.4', 'ana.3'], L`À partir de quel rang cette majoration garantit-elle $|u_n-\alpha|<10^{-3}$ ?`, {
        answer: nb(36),
        hints: [L`$0{,}84^n<0{,}002$.`],
        solution: L`$n>\frac{\ln0{,}002}{\ln0{,}84}\approx35{,}6$ : $n=36$.`,
      }),
      q('B.5', 0.75, ['alg.4'], L`Calculer $u_1$ et $u_2$ (à $10^{-3}$ près pour $u_2$), et vérifier qu'ils sont dans $\left[\frac\pi2\,;2\right]$.`, {
        answer: nbs(['$u_1=$', '$u_2=$'], [2, '1.819']),
        hints: [L`Applique la définition de la suite.`],
        solution: L`$u_1=2$ et $u_2=2\sin2\approx1{,}819$, tous deux dans $[1{,}571\,;2]$.`,
      }),
      q('C.1', 1, ['ana.6', 'ana.2'], L`En étudiant $x\mapsto x-\sin x$, démontrer que $\sin x\le x$ pour tout $x\ge0$. En déduire la position de $\mathcal C$ par rapport aux droites $D_1$ : $y=-x$ et $D_2$ : $y=x-2$ sur $[0\,;\pi]$.`, {
        hints: [L`Calcule $f(x)+x$ et $f(x)-(x-2)$.`],
        solution: L`$(x-\sin x)'=1-\cos x\ge0$ et la fonction vaut 0 en 0 : elle est positive sur $[0\,;+\infty[$. Alors $f(x)-(-x)=2(x-\sin x)\ge0$ : $\mathcal C$ est au-dessus de $D_1$. Et $f(x)-(x-2)=2(1-\sin x)\ge0$ : $\mathcal C$ est au-dessus de $D_2$ (contact en $x=\frac\pi2$).`,
      }),
      q('C.2', 1, ['ana.4'], L`Calculer l'aire $\mathcal A$ du domaine compris entre $\mathcal C$ et l'axe des abscisses sur $[0\,;\alpha]$, en fonction de $\alpha$ et de $\cos\alpha$, puis en donner une valeur approchée à $10^{-2}$ près.`, {
        answer: nb('0.84'),
        hints: [L`$f\le0$ sur $[0\,;\alpha]$.`],
        solution: L`$\mathcal A=-\int_0^\alpha f=-\left[\frac{x^2}2+2\cos x\right]_0^\alpha=2-2\cos\alpha-\frac{\alpha^2}2\approx0{,}84$.`,
      }),
      q('C.3', 0.75, ['ana.4'], L`En utilisant $2\sin\alpha=\alpha$ et $\alpha\in\left]\frac\pi2\,;\pi\right[$, démontrer que $\mathcal A=2+\sqrt{4-\alpha^2}-\dfrac{\alpha^2}2$.`, {
        solution: L`$\sin\alpha=\frac\alpha2$ et $\cos\alpha<0$, donc $\cos\alpha=-\sqrt{1-\frac{\alpha^2}4}=-\frac12\sqrt{4-\alpha^2}$. On remplace dans $2-2\cos\alpha-\frac{\alpha^2}2$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 6: 'Partie B : la suite uₙ₊₁ = 2 sin uₙ', 11: 'Partie C : positions relatives et aire' },
  ),
])
