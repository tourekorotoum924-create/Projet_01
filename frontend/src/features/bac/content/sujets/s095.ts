import { L, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S095 = sujet(95, 'Bac blanc : hyperbole définie par foyer et directrice, suites d’entiers consécutifs non premiers, durée de vie de lampes et fonction x sin x', 2, [
  partie('Exercice 1', 4, L`Dans un repère orthonormé, on considère le point $F(4\,;0)$ et la droite $\mathcal D$ d'équation $x=1$. On note $\mathcal H$ l'ensemble des points $M$ tels que $MF=2\,d(M,\mathcal D)$.`, [
    q('1', 1, ['geo.6'], L`Démontrer que $\mathcal H$ a pour équation $\dfrac{x^2}4-\dfrac{y^2}{12}=1$.`, {
      hints: [L`Élève au carré : $MF^2=4\,(x-1)^2$.`],
      solution: L`$(x-4)^2+y^2=4(x-1)^2\iff x^2-8x+16+y^2=4x^2-8x+4\iff3x^2-y^2=12\iff\frac{x^2}4-\frac{y^2}{12}=1$ (les deux membres étant positifs, l'élévation au carré est une équivalence).`,
    }),
    q('2', 0.75, ['geo.6'], L`Préciser la nature de $\mathcal H$, son excentricité et ses asymptotes ; donner la pente positive d'une asymptote.`, {
      answer: nbs(['excentricité', 'pente'], [2, 'sqrt(3)']),
      hints: [L`$a=2$, $b=2\sqrt3$, $c^2=a^2+b^2$.`],
      solution: L`Hyperbole de centre $O$, d'axe focal $(Ox)$, $a=2$, $b=2\sqrt3$, $c=4$ : $e=\frac ca=2$ (cohérent avec la définition). Asymptotes $y=\pm\frac bax=\pm\sqrt3\,x$.`,
    }),
    q('3', 0.75, ['geo.6', 'geo.5'], L`Soit $M$ le point de $\mathcal H$ d'abscisse 4 et d'ordonnée positive, et $F'$ le second foyer. Calculer $MF$ et $MF'$, puis vérifier que $|MF-MF'|=2a$.`, {
      answer: nbs(['$MF$', '$MF\'$'], [6, 10]),
      hints: [L`$F'$ est le symétrique de $F$ par rapport à $O$.`],
      solution: L`$\frac{y^2}{12}=4-1$, $y=6$ : $M(4\,;6)$. $MF=6$ et $MF'=\sqrt{8^2+6^2}=10$ ; $|6-10|=4=2a$.`,
    }),
    q('4', 0.75, ['geo.6', 'geo.5'], L`On admet que la tangente à $\mathcal H$ en $M_0(x_0\,;y_0)$ a pour équation $\dfrac{xx_0}4-\dfrac{yy_0}{12}=1$. Déterminer la tangente $T$ en $M$ sous la forme $y=\ldots$`, {
      answer: expr('2*x-2', { label: '$y=$' }),
      hints: [L`Remplace $x_0$ par 4 et $y_0$ par 6.`],
      solution: L`$x-\frac y2=1$, soit $y=2x-2$.`,
    }),
    q('5', 0.75, ['geo.6', 'geo.1'], L`Déterminer l'abscisse du point où $T$ coupe l'axe focal. Que remarque-t-on ? Vérifier aussi que $T$ est bissectrice de l'angle $\widehat{FMF'}$.`, {
      answer: nb(1),
      hints: [L`Pour la bissectrice, compare les angles de $T$ avec $\overrightarrow{MF}$ et $\overrightarrow{MF'}$ à l'aide de vecteurs unitaires.`],
      solution: L`$y=0$ donne $x=1$ : $T$ coupe $(Ox)$ sur la directrice $\mathcal D$. Vecteurs unitaires : $\frac{\overrightarrow{MF}}{6}=(0\,;-1)$ et $\frac{\overrightarrow{MF'}}{10}=(-0{,}8\,;-0{,}6)$ ; leur somme $(-0{,}8\,;-1{,}6)$ est colinéaire à $(1\,;2)$, vecteur directeur de $T$ : $T$ est bissectrice de $\widehat{FMF'}$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Abdoulaye affirme qu'on peut trouver autant d'entiers consécutifs non premiers que l'on veut. On rappelle que $n!=1\times2\times\cdots\times n$.`, [
    q('1', 0.75, ['arith.1', 'arith.4'], L`Soit $n\ge2$. Démontrer que pour tout entier $k$ tel que $2\le k\le n$, $k$ divise $n!+k$, et que $n!+k$ n'est pas premier.`, {
      hints: [L`$k$ divise $n!$ ; compare $n!+k$ à $k$.`],
      solution: L`$k\le n$, donc $k$ divise $n!$ et $n!+k$. Comme $2\le k<n!+k$, $n!+k$ a un diviseur autre que 1 et lui-même : il n'est pas premier.`,
    }),
    q('2', 0.5, ['arith.4'], L`En déduire une liste de 2 026 entiers consécutifs dont aucun n'est premier. Donner le plus petit et le plus grand sous la forme $m!+k$.`, {
      hints: [L`Quelle valeur de $n$ fournit exactement 2 026 entiers $n!+k$ ?`],
      solution: L`Avec $n=2\,027$ : les entiers $2\,027!+2$, $2\,027!+3$, …, $2\,027!+2\,027$ sont 2 026 entiers consécutifs non premiers. Abdoulaye a raison.`,
    }),
    q('3', 0.75, ['arith.4', 'arith.1'], L`La méthode donne pour $n=6$ les cinq entiers consécutifs non premiers $722$ à $726$. Déterminer en fait le plus petit entier naturel $m$ tel que $m$, $m+1$, …, $m+4$ ne soient pas premiers.`, {
      answer: nb(24),
      hints: [L`Liste les nombres premiers jusqu'à 30 et regarde les écarts.`],
      solution: L`Nombres premiers : 2, 3, 5, 7, 11, 13, 17, 19, 23, 29. Le premier écart d'au moins 6 est entre 23 et 29 : $m=24$ (24, 25, 26, 27, 28).`,
    }),
    q('4', 0.5, ['arith.4'], L`Le nombre $6!+1=721$ est-il premier ? Donner son plus petit facteur premier.`, {
      answer: nb(7),
      hints: [L`Teste les nombres premiers jusqu'à $\sqrt{721}\approx26{,}9$.`],
      solution: L`721 n'est divisible ni par 2, ni par 3, ni par 5, mais $721=7\times103$ : il n'est pas premier, de plus petit facteur premier 7.`,
    }),
    q('5', 0.5, ['arith.2', 'arith.1'], L`Démontrer que pour tout $n\ge1$, $n!+1$ et $(n+1)!+1$ sont premiers entre eux.`, {
      hints: [L`$(n+1)!+1=(n+1)(n!+1)-n$.`],
      solution: L`Un diviseur commun $d$ divise $(n+1)(n!+1)-\left((n+1)!+1\right)=n$, donc il divise $n!$, puis $(n!+1)-n!=1$ : $d=1$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Une usine fabrique des lampes. La durée de vie d'une lampe, en milliers d'heures, est une variable aléatoire $T$ qui suit une loi exponentielle de paramètre $\lambda>0$. On sait que $P(T\le2)=0{,}2$.`, [
    q('1', 0.5, ['alg.9', 'ana.3'], L`Démontrer que $\lambda=-\dfrac{\ln0{,}8}2$ et en donner une valeur arrondie à $10^{-3}$.`, {
      answer: nb('0.112'),
      hints: [L`$P(T\le t)=1-e^{-\lambda t}$.`],
      solution: L`$1-e^{-2\lambda}=0{,}2\iff e^{-2\lambda}=0{,}8\iff\lambda=-\frac{\ln0{,}8}2\approx0{,}112$.`,
    }),
    q('2', 0.75, ['alg.9'], L`Calculer la probabilité qu'une lampe dure plus de 5 000 heures (arrondie à $10^{-3}$), puis la durée de vie moyenne, en milliers d'heures (arrondie à $10^{-2}$).`, {
      answer: nbs(['$P(T>5)$', 'moyenne'], ['0.572', '8.96']),
      hints: [L`$e^{-5\lambda}=0{,}8^{5/2}$ ; l'espérance vaut $\frac1\lambda$.`],
      solution: L`$P(T>5)=e^{-5\lambda}=0{,}8^{2{,}5}\approx0{,}572$. $E(T)=\frac1\lambda\approx8{,}96$ milliers d'heures.`,
    }),
    q('3', 0.5, ['alg.9'], L`Une lampe a déjà fonctionné 3 000 heures. Quelle est la probabilité qu'elle fonctionne encore 2 000 heures de plus ? Justifier.`, {
      answer: nb('0.8'),
      hints: [L`Calcule $P_{T>3}(T>5)$ par la définition.`],
      solution: L`$P_{T>3}(T>5)=\frac{e^{-5\lambda}}{e^{-3\lambda}}=e^{-2\lambda}=0{,}8$ : la loi est sans vieillissement.`,
    }),
    q('4', 0.75, ['alg.7', 'alg.9'], L`Kamissa installe 10 lampes, dont les durées de vie sont indépendantes. Quelle est la probabilité qu'au moins 9 d'entre elles fonctionnent encore au bout de 2 000 heures ? (arrondie à $10^{-3}$)`, {
      answer: nb('0.376'),
      hints: [L`Le nombre de lampes encore en marche suit une loi binomiale ; précise ses paramètres.`],
      solution: L`Ce nombre $N$ suit $\mathcal B(10\,;0{,}8)$. $P(N\ge9)=0{,}8^{10}+10\times0{,}2\times0{,}8^9\approx0{,}107+0{,}268\approx0{,}376$.`,
    }),
    q('5', 0.5, ['alg.9', 'ana.3'], L`Déterminer la médiane de $T$, c'est-à-dire le réel $m$ tel que $P(T\le m)=\frac12$ (en milliers d'heures, arrondi à $10^{-2}$).`, {
      answer: nb('6.21'),
      hints: [L`$e^{-\lambda m}=\frac12$.`],
      solution: L`$m=\frac{\ln2}\lambda=\frac{2\ln2}{-\ln0{,}8}\approx6{,}21$ milliers d'heures, inférieure à la moyenne 8,96.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $[0\,;\pi]$ par $f(x)=x\sin x$, et $\mathcal C$ sa courbe dans un repère orthonormé. Pour tout entier naturel $n$, on pose $I_n=\displaystyle\int_0^\pi x^n\sin x\,dx$.`,
    [
      q('A.1', 0.75, ['ana.2'], L`Calculer $f'(x)$ et démontrer que $f'(x)>0$ sur $\left]0\,;\frac\pi2\right]$.`, {
        hints: [L`Sur cet intervalle, $\sin x>0$ et $\cos x\ge0$.`],
        solution: L`$f'(x)=\sin x+x\cos x$ ; sur $\left]0\,;\frac\pi2\right]$, $\sin x>0$ et $x\cos x\ge0$, donc $f'(x)>0$.`,
      }),
      q('A.2', 0.75, ['ana.1', 'ana.2'], L`Soit $h(x)=\tan x+x$ sur $\left]\frac\pi2\,;\pi\right]$. Démontrer que $h$ s'annule une seule fois, en un réel $\beta$, et donner $\beta$ arrondi à $10^{-2}$.`, {
        answer: nb('2.03'),
        hints: [L`$h'(x)=2+\tan^2x$ ; limite de $\tan$ quand $x\to\frac\pi2^+$.`],
        solution: L`$h'(x)=2+\tan^2x>0$ : $h$ croît strictement, de $-\infty$ (en $\frac\pi2^+$) à $h(\pi)=\pi$. Continue, elle s'annule une seule fois. $h(2{,}025)<0<h(2{,}03)$ : $\beta\approx2{,}03$.`,
      }),
      q('A.3', 0.75, ['ana.2', 'ana.6'], L`Démontrer que pour $x\in\left]\frac\pi2\,;\pi\right]$, $f'(x)=\cos x\cdot h(x)$. En déduire le tableau de variations de $f$ sur $[0\,;\pi]$.`, {
        hints: [L`Factorise $\cos x$ ; sur cet intervalle, $\cos x<0$.`],
        solution: L`$\sin x+x\cos x=\cos x(\tan x+x)$. Sur $\left]\frac\pi2\,;\pi\right]$, $\cos x<0$ : $f'$ est du signe contraire de $h$, positive avant $\beta$, négative après. $f$ croît de $f(0)=0$ à $f(\beta)$, puis décroît jusqu'à $f(\pi)=0$.`,
      }),
      q('A.4', 0.75, ['ana.6'], L`Démontrer que le maximum de $f$ vaut $\dfrac{\beta^2}{\sqrt{1+\beta^2}}$ et en donner une valeur arrondie à $10^{-2}$.`, {
        answer: nb('1.82'),
        hints: [L`$\tan\beta=-\beta$ et $\frac1{\cos^2\beta}=1+\tan^2\beta$ ; quel est le signe de $\sin\beta$ ?`],
        solution: L`$\cos^2\beta=\frac1{1+\beta^2}$ et $\cos\beta<0$ : $\cos\beta=-\frac1{\sqrt{1+\beta^2}}$, $\sin\beta=\tan\beta\cos\beta=\frac\beta{\sqrt{1+\beta^2}}$, d'où $f(\beta)=\frac{\beta^2}{\sqrt{1+\beta^2}}\approx1{,}82$.`,
      }),
      q('A.5', 0.5, ['ana.2'], L`Déterminer la tangente à $\mathcal C$ au point d'abscisse $\pi$.`, {
        answer: expr('-pi*x+pi^2', { label: '$y=$' }),
        hints: [L`$f'(\pi)=\sin\pi+\pi\cos\pi$.`],
        solution: L`$f(\pi)=0$, $f'(\pi)=-\pi$ : $y=-\pi(x-\pi)=-\pi x+\pi^2$.`,
      }),
      q('A.6', 0.5, ['ana.6'], L`Tracer $\mathcal C$ et cette tangente.`, {
        solution: L`$\mathcal C$ part de l'origine (tangente horizontale car $f'(0)=0$), passe par $\left(\frac\pi2\,;\frac\pi2\right)$, atteint son sommet vers $(2{,}03\,;1{,}82)$ puis redescend à $(\pi\,;0)$ en coupant l'axe sous la pente $-\pi$.`,
      }),
      q('B.1', 0.75, ['ana.4'], L`À l'aide d'une intégration par parties, calculer $I_1$, aire du domaine sous $\mathcal C$. En déduire la valeur moyenne de $f$ sur $[0\,;\pi]$.`, {
        answer: nbs(['$I_1$', 'valeur moyenne'], ['pi', 1]),
        hints: [L`Pose $u=x$, $v'=\sin x$.`],
        solution: L`$I_1=\left[-x\cos x\right]_0^\pi+\int_0^\pi\cos x\,dx=\pi+0=\pi$. Valeur moyenne : $\frac1\pi\times\pi=1$.`,
      }),
      q('B.2', 1, ['ana.1', 'ana.6'], L`Démontrer que l'équation $f(x)=1$ admet exactement deux solutions $a<b$ dans $[0\,;\pi]$, et donner $a$ et $b$ arrondis à $10^{-2}$.`, {
        answer: nbs(['$a\\approx$', '$b\\approx$'], ['1.11', '2.77']),
        hints: [L`TVI sur $[0\,;\beta]$ puis sur $[\beta\,;\pi]$ ; procède par balayage.`],
        solution: L`$f$ est continue, strictement monotone sur $[0\,;\beta]$ (de 0 à 1,82) et sur $[\beta\,;\pi]$ (de 1,82 à 0) : une solution sur chacun. $f(1{,}11)<1<f(1{,}115)$ : $a\approx1{,}11$ ; $f(2{,}77)>1>f(2{,}775)$ : $b\approx2{,}77$.`,
      }),
      q('B.3', 0.75, ['ana.4'], L`Calculer $I_2$ à l'aide de deux intégrations par parties.`, {
        answer: nb('pi^2-4'),
        hints: [L`Première IPP avec $u=x^2$ ; la seconde est celle de B.1 avec $\cos$ au lieu de $\sin$.`],
        solution: L`$I_2=\left[-x^2\cos x\right]_0^\pi+2\int_0^\pi x\cos x\,dx=\pi^2+2\left(\left[x\sin x\right]_0^\pi-\int_0^\pi\sin x\,dx\right)=\pi^2+2(0-2)=\pi^2-4$.`,
      }),
      q('B.4', 0.75, ['ana.1', 'ana.6'], L`Discuter, suivant le réel $m$, le nombre de solutions de l'équation $f(x)=m$ dans $[0\,;\pi]$.`, {
        hints: [L`Utilise le tableau de variations de A.3 et la valeur du maximum (A.4).`],
        solution: L`$f$ est continue, strictement croissante de 0 à $f(\beta)\approx1{,}82$ sur $[0\,;\beta]$, puis strictement décroissante jusqu'à 0. Si $m<0$ ou $m>f(\beta)$ : aucune solution ; $m=0$ : deux (0 et $\pi$) ; $0<m<f(\beta)$ : deux ; $m=f(\beta)$ : une ($x=\beta$).`,
      }),
      q('C.1', 0.75, ['ana.4', 'alg.4'], L`Généraliser : démontrer que pour tout $n$, $I_{n+2}=\pi^{n+2}-(n+2)(n+1)\,I_n$.`, {
        hints: [L`Deux intégrations par parties, comme en B.3 ; les termes en 0 s'annulent.`],
        solution: L`$I_{n+2}=\left[-x^{n+2}\cos x\right]_0^\pi+(n+2)\int_0^\pi x^{n+1}\cos x\,dx=\pi^{n+2}+(n+2)\left(\left[x^{n+1}\sin x\right]_0^\pi-(n+1)I_n\right)=\pi^{n+2}-(n+2)(n+1)I_n$.`,
      }),
      q('C.2', 0.5, ['ana.4', 'alg.4'], L`Calculer $I_0$, puis en déduire $I_3$ et $I_4$ ; donner $I_4$.`, {
        answer: nb('pi^4-12*pi^2+48'),
        hints: [L`$I_3$ s'obtient à partir de $I_1$, $I_4$ à partir de $I_2$.`],
        solution: L`$I_0=2$. $I_3=\pi^3-6\pi$ ; $I_4=\pi^4-12(\pi^2-4)=\pi^4-12\pi^2+48\approx26{,}97$.`,
      }),
      q('C.3', 0.75, ['ana.4', 'alg.4'], L`Démontrer que $0\le\dfrac{I_n}{\pi^n}\le\dfrac\pi{n+1}$ et en déduire la limite de $\dfrac{I_n}{\pi^n}$.`, {
        answer: nb(0),
        hints: [L`$\frac{I_n}{\pi^n}=\int_0^\pi\left(\frac x\pi\right)^n\sin x\,dx$ et $0\le\sin x\le1$.`],
        solution: L`$0\le\left(\frac x\pi\right)^n\sin x\le\left(\frac x\pi\right)^n$ sur $[0\,;\pi]$, d'intégrale $\frac\pi{n+1}$. Gendarmes : la limite est 0.`,
      }),
      q('C.4', 0.75, ['alg.4', 'ana.1'], L`En divisant la relation de C.1 par $\pi^{n+2}$, déterminer la limite de $\dfrac{n^2\,I_n}{\pi^n}$.`, {
        answer: nb('pi^2'),
        hints: [L`$\frac{(n+2)(n+1)I_n}{\pi^{n+2}}=1-\frac{I_{n+2}}{\pi^{n+2}}$.`],
        solution: L`$\frac{(n+1)(n+2)}{\pi^2}\cdot\frac{I_n}{\pi^n}=1-\frac{I_{n+2}}{\pi^{n+2}}\to1$ ; comme $\frac{n^2}{(n+1)(n+2)}\to1$, $\frac{n^2I_n}{\pi^n}\to\pi^2$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 6: 'Partie B : aire et équation f(x) = m', 10: 'Partie C : les intégrales Iₙ' },
  ),
])
