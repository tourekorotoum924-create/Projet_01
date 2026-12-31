import { L, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S088 = sujet(88, 'Bac blanc : centre de gravité d’une plaque trouée, produit de quatre entiers consécutifs, tirage de deux boules et fonction sin x + ½ sin 2x', 2, [
  partie('Exercice 1', 4, L`Dans un repère orthonormé (unité : le décimètre), une plaque homogène est formée du carré $OABC$ avec $O(0\,;0)$, $A(2\,;0)$, $B(2\,;2)$, $C(0\,;2)$, et du triangle $ADB$ avec $D(4\,;0)$. On admet que le centre de gravité d'une plaque homogène est le barycentre des centres de gravité de ses morceaux, affectés de leurs aires (une aire retirée comptant négativement).`, [
    q('1', 0.75, ['geo.4'], L`Déterminer le centre de gravité $K$ du triangle $ADB$ (isobarycentre de ses sommets) et l'aire de ce triangle.`, {
      answer: nbs(['$x_K=$', '$y_K=$'], ['8/3', '2/3']),
      hints: [L`Le triangle $ADB$ est rectangle en $A$.`],
      solution: L`$K\left(\frac{2+4+2}3\,;\frac{0+0+2}3\right)=\left(\frac83\,;\frac23\right)$ ; aire $\frac12\times2\times2=2$.`,
    }),
    q('2', 0.75, ['geo.4'], L`Le carré a pour centre de gravité $I(1\,;1)$ et pour aire 4. Calculer les coordonnées du centre de gravité $G$ de la plaque.`, {
      answer: nbs(['$x_G=$', '$y_G=$'], ['14/9', '8/9']),
      hints: [L`$G$ est le barycentre de $(I,4)$ et $(K,2)$.`],
      solution: L`$x_G=\frac{4\times1+2\times\frac83}6=\frac{28/3}6=\frac{14}9$ et $y_G=\frac{4+\frac43}6=\frac89$.`,
    }),
    q('3', 1, ['geo.4'], L`On découpe dans la plaque le petit carré $[0\,;1]\times[0\,;1]$, de centre $H\left(\frac12\,;\frac12\right)$. Déterminer le centre de gravité $G'$ de la plaque trouée.`, {
      answer: nbs(["$x_{G'}=$", "$y_{G'}=$"], ['53/30', '29/30']),
      hints: [L`$G'$ est le barycentre de $(G,6)$ et $(H,-1)$.`],
      solution: L`$x_{G'}=\frac{6\times\frac{14}9-\frac12}5=\frac{\frac{28}3-\frac12}5=\frac{53}{30}$ et $y_{G'}=\frac{\frac{16}3-\frac12}5=\frac{29}{30}$.`,
    }),
    q('4', 0.75, ['geo.4'], L`Démontrer que $G'$, $G$ et $H$ sont alignés, et que $G$ est entre $H$ et $G'$.`, {
      hints: [L`Exprime $\overrightarrow{HG'}$ en fonction de $\overrightarrow{HG}$.`],
      solution: L`$5\overrightarrow{HG'}=6\overrightarrow{HG}-\overrightarrow{HH}=6\overrightarrow{HG}$, donc $\overrightarrow{HG'}=\frac65\overrightarrow{HG}$ : les points sont alignés et $G$ est sur $[HG']$, avec $HG=\frac56HG'$.`,
    }),
    q('5', 0.75, ['geo.4', 'geo.5'], L`On suspend la plaque trouée par le point $C$ : à l'équilibre, la droite $(CG')$ est verticale. Donner le coefficient directeur de la droite $(CG')$ dans le repère de départ.`, {
      answer: nb('-31/53'),
      hints: [L`Coefficient directeur $\frac{y_{G'}-y_C}{x_{G'}-x_C}$.`],
      solution: L`$\frac{\frac{29}{30}-2}{\frac{53}{30}-0}=-\frac{31}{53}\approx-0{,}58$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Pour tout entier naturel $n$, on pose $P_n=n(n+1)(n+2)(n+3)$.`, [
    q('1', 0.5, ['arith.1'], L`Calculer $P_1+1$ et $P_2+1$. Que remarque-t-on ?`, {
      hints: [L`$P_1=24$.`],
      solution: L`$P_1+1=25=5^2$ et $P_2+1=121=11^2$ : ce sont des carrés.`,
    }),
    q('2', 0.75, ['arith.1', 'alg.1'], L`Démontrer que $P_n+1=\left(n^2+3n+1\right)^2$ pour tout $n$.`, {
      hints: [L`Regroupe $n(n+3)$ et $(n+1)(n+2)$, puis pose $t=n^2+3n$.`],
      solution: L`$n(n+3)=t$ et $(n+1)(n+2)=t+2$ avec $t=n^2+3n$ : $P_n+1=t(t+2)+1=(t+1)^2$.`,
    }),
    q('3', 0.5, ['arith.1'], L`Démontrer que $P_n$ est divisible par 24.`, {
      hints: [L`Parmi quatre entiers consécutifs, cherche un multiple de 4, un autre nombre pair et un multiple de 3.`],
      solution: L`Parmi quatre entiers consécutifs, l'un est multiple de 4 et un autre est pair : 8 divise le produit ; l'un est multiple de 3. 3 et 8 étant premiers entre eux, 24 divise $P_n$.`,
    }),
    q('4', 0.75, ['arith.1'], L`Calculer $\sqrt{2\,026\times2\,027\times2\,028\times2\,029+1}$.`, {
      answer: nb(4110755),
      hints: [L`Utilise la question 2 avec $n=2\,026$.`],
      solution: L`$2\,026^2+3\times2\,026+1=4\,104\,676+6\,078+1=4\,110\,755$.`,
    }),
    q('5', 0.5, ['arith.1', 'alg.1'], L`Démontrer que pour $n\ge1$, $P_n$ n'est jamais le carré d'un entier.`, {
      hints: [L`Encadre $P_n$ entre deux carrés consécutifs.`],
      solution: L`Avec $m=n^2+3n$ : $P_n=(m+1)^2-1=m^2+2m$, donc $m^2<P_n<(m+1)^2$ (car $m>0$). Il n'y a pas de carré strictement entre deux carrés consécutifs.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Une urne contient $n$ boules ($n\ge2$), dont exactement 2 rouges. Sira tire simultanément deux boules.`, [
    q('1', 0.5, ['alg.7'], L`Démontrer que la probabilité d'obtenir les deux boules rouges vaut $\dfrac2{n(n-1)}$.`, {
      hints: [L`Il y a $\binom n2$ tirages équiprobables.`],
      solution: L`Un seul tirage donne les deux rouges, parmi $\binom n2=\frac{n(n-1)}2$ : la probabilité vaut $\frac2{n(n-1)}$.`,
    }),
    q('2', 0.5, ['alg.7', 'alg.1'], L`Déterminer $n$ pour que cette probabilité vaille $\frac1{15}$.`, {
      answer: nb(6),
      hints: [L`Résous $n(n-1)=30$.`],
      solution: L`$n^2-n-30=0$, de racines 6 et $-5$ : $n=6$.`,
    }),
    q('3', 0.75, ['alg.7'], L`On prend $n=6$. On note $X$ le nombre de boules rouges tirées. Déterminer la loi de $X$ et son espérance.`, {
      answer: nb('2/3'),
      hints: [L`$P(X=0)=\frac{\binom42}{15}$.`],
      solution: L`$P(X=0)=\frac6{15}$, $P(X=1)=\frac{2\times4}{15}=\frac8{15}$, $P(X=2)=\frac1{15}$. $E(X)=\frac{8+2}{15}=\frac23$.`,
    }),
    q('4', 0.75, ['alg.7'], L`Sira répète 10 fois l'expérience (en remettant les boules). Calculer la probabilité, arrondie à $10^{-3}$, d'obtenir au moins une fois les deux rouges.`, {
      answer: nb('0.498'),
      hints: [L`Passe à l'événement contraire.`],
      solution: L`$1-\left(\frac{14}{15}\right)^{10}\approx0{,}498$.`,
    }),
    q('5', 0.5, ['alg.7'], L`Avec $n=6$, calculer la variance de $X$.`, {
      answer: nb('16/45'),
      hints: [L`$V(X)=E\left(X^2\right)-E(X)^2$.`],
      solution: L`$E(X^2)=1\times\frac8{15}+4\times\frac1{15}=\frac{12}{15}=\frac45$, donc $V(X)=\frac45-\frac49=\frac{16}{45}$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $\mathbb R$ par $f(x)=\sin x+\dfrac12\sin2x$, et $\mathcal C$ sa courbe dans un repère orthogonal.`,
    [
      q('A.1', 0.5, ['ana.6'], L`Démontrer que $f$ est $2\pi$-périodique et impaire. Justifier qu'il suffit de l'étudier sur $[0\,;\pi]$ et préciser comment on complète la courbe.`, {
        hints: [L`Calcule $f(x+2\pi)$ et $f(-x)$.`],
        solution: L`$\sin$ et $x\mapsto\sin2x$ sont $2\pi$-périodiques et impaires. On étudie sur $[0\,;\pi]$, on complète sur $[-\pi\,;0]$ par symétrie de centre $O$, puis par translations de vecteur $2\pi\vec\imath$.`,
      }),
      q('A.2', 0.75, ['ana.2', 'alg.3'], L`Démontrer que $f'(x)=(2\cos x-1)(\cos x+1)$ et dresser le tableau de variations de $f$ sur $[0\,;\pi]$. Donner son maximum.`, {
        answer: nb('3*sqrt(3)/4'),
        hints: [L`$\cos2x=2\cos^2x-1$.`],
        solution: L`$f'(x)=\cos x+\cos2x=2\cos^2x+\cos x-1=(2\cos x-1)(\cos x+1)$. Sur $[0\,;\pi]$, $\cos x+1\ge0$ : $f$ croît sur $\left[0\,;\frac\pi3\right]$, décroît sur $\left[\frac\pi3\,;\pi\right]$. Maximum $f\left(\frac\pi3\right)=\frac{\sqrt3}2+\frac{\sqrt3}4=\frac{3\sqrt3}4\approx1{,}30$.`,
      }),
      q('A.3', 0.5, ['ana.2'], L`Déterminer la tangente $T$ à $\mathcal C$ à l'origine, puis la tangente au point d'abscisse $\pi$.`, {
        answer: expr('2x', { label: '$T$ : $y=$' }),
        hints: [L`Calcule $f'(0)$ et $f'(\pi)$.`],
        solution: L`$f'(0)=1\times2=2$ : $T$ : $y=2x$. $f(\pi)=0$, $f'(\pi)=(-3)\times0=0$ : tangente horizontale (l'axe des abscisses).`,
      }),
      q('A.4', 0.75, ['ana.6', 'ana.2'], L`Démontrer que $f(x)=\sin x\,(1+\cos x)$, et en déduire le signe de $f$ sur $[0\,;\pi]$. En étudiant $g(x)=2x-f(x)$, démontrer que $\mathcal C$ est au-dessous de $T$ sur $[0\,;\pi]$.`, {
        hints: [L`$\sin2x=2\sin x\cos x$ ; $g'(x)=2-\cos x-\cos2x$.`],
        solution: L`$\frac12\sin2x=\sin x\cos x$, d'où la factorisation ; sur $[0\,;\pi]$, $\sin x\ge0$ et $1+\cos x\ge0$ : $f\ge0$. $g'(x)=(1-\cos x)+(1-\cos2x)\ge0$ et $g(0)=0$ : $g\ge0$.`,
      }),
      q('A.5', 0.75, ['ana.6'], L`Démontrer que $f''(x)=-\sin x\,(1+4\cos x)$. Étudier son signe sur $[0\,;\pi]$ et en déduire que $\mathcal C$ a un point d'inflexion d'abscisse $x_0\in\left]\frac\pi2\,;\pi\right[$ ; donner $x_0$ arrondi à $10^{-2}$.`, {
        answer: nb('1.82'),
        hints: [L`Factorise $f''(x)$ par $\sin x$ et étudie le signe de $1+4\cos x$.`],
        solution: L`$f'(x)=\cos x+\cos2x$, $f''(x)=-\sin x-2\sin2x=-\sin x(1+4\cos x)$. Sur $]0\,;\pi[$, $\sin x>0$ : $f''$ est du signe de $-(1+4\cos x)$, négative avant $x_0=\arccos\left(-\frac14\right)\approx1{,}82$, positive après. Changement de concavité : point d'inflexion d'abscisse $x_0$.`,
      }),
      q('A.6', 0.5, ['ana.6'], L`Tracer $T$ et $\mathcal C$ sur $[-\pi\,;\pi]$.`, {
        solution: L`Sur $[0\,;\pi]$, la courbe part de l'origine avec la pente 2 sous $T$, monte jusqu'à $\left(\frac\pi3\,;1{,}30\right)$ puis redescend jusqu'à $(\pi\,;0)$ avec une tangente horizontale ; sur $[-\pi\,;0]$, symétrique par rapport à $O$.`,
      }),
      q('B.1', 0.75, ['ana.4'], L`Calculer l'aire du domaine compris entre $\mathcal C$ et l'axe des abscisses sur $[0\,;\pi]$.`, {
        answer: nb(2),
        hints: [L`Une primitive de $\sin2x$ est $-\frac12\cos2x$.`],
        solution: L`$\left[-\cos x-\frac14\cos2x\right]_0^\pi=\left(1-\frac14\right)-\left(-1-\frac14\right)=2$.`,
      }),
      q('B.2', 0.5, ['ana.4'], L`En déduire la valeur moyenne de $f$ sur $[0\,;\pi]$.`, {
        answer: nb('2/pi'),
        hints: [L`Divise l'intégrale par la longueur de l'intervalle.`],
        solution: L`$\frac1\pi\times2=\frac2\pi\approx0{,}64$.`,
      }),
      q('B.3', 0.75, ['ana.1', 'ana.6'], L`Discuter suivant les valeurs du réel $m$ le nombre de solutions dans $[0\,;\pi]$ de l'équation $f(x)=m$.`, {
        hints: [L`Utilise le tableau de variations sur $\left[0\,;\frac\pi3\right]$ et sur $\left[\frac\pi3\,;\pi\right]$.`],
        solution: L`$m<0$ ou $m>\frac{3\sqrt3}4$ : aucune ; $m=0$ : deux (0 et $\pi$) ; $0<m<\frac{3\sqrt3}4$ : deux, une sur chaque intervalle ; $m=\frac{3\sqrt3}4$ : une.`,
      }),
      q('B.4', 0.75, ['ana.1'], L`Vérifier que $\frac\pi2$ est solution de $f(x)=1$. Démontrer que l'autre solution $\alpha$ dans $[0\,;\pi]$ appartient à $\left]0\,;\frac\pi3\right[$, et donner $\alpha$ arrondi à $10^{-2}$.`, {
        answer: nb('0.57'),
        hints: [L`$\frac\pi2\in\left[\frac\pi3\,;\pi\right]$ ; sur $\left[0\,;\frac\pi3\right]$, $f$ croît de 0 au maximum. Procède par balayage.`],
        solution: L`$f\left(\frac\pi2\right)=1+\frac12\sin\pi=1$. Par B.3, l'autre solution est dans $\left]0\,;\frac\pi3\right[$. $f(0{,}57)\approx0{,}994<1<1{,}0002\approx f(0{,}575)$ : $\alpha\approx0{,}57$.`,
      }),
      q('B.5', 0.5, ['ana.1'], L`Combien l'équation $f(x)=1$ a-t-elle de solutions dans $[-\pi\,;\pi]$ ? Justifier.`, {
        answer: nb(2),
        hints: [L`Sur $[-\pi\,;0]$, $f=-f(-x)\le0$.`],
        solution: L`Par imparité, $f\le0$ sur $[-\pi\,;0]$ : il n'y a que les deux solutions $\alpha$ et $\frac\pi2$.`,
      }),
      q('C.1', 0.75, ['ana.4', 'alg.3'], L`En utilisant $\sin^2x=\dfrac{1-\cos2x}2$, calculer $\displaystyle\int_0^\pi f(x)\sin x\,dx$.`, {
        answer: nb('pi/2'),
        hints: [L`$\frac12\sin2x\sin x=\sin^2x\cos x$, de primitive $\frac{\sin^3x}3$.`],
        solution: L`$\int_0^\pi\sin^2x\,dx=\left[\frac x2-\frac{\sin2x}4\right]_0^\pi=\frac\pi2$ et $\int_0^\pi\sin^2x\cos x\,dx=\left[\frac{\sin^3x}3\right]_0^\pi=0$. Total $\frac\pi2$.`,
      }),
      q('C.2', 0.75, ['ana.4', 'alg.3'], L`Calculer de même $\displaystyle\int_0^\pi f(x)\sin2x\,dx$.`, {
        answer: nb('pi/4'),
        hints: [L`$\sin x\sin2x=2\sin^2x\cos x$ et $\sin^22x=\frac{1-\cos4x}2$.`],
        solution: L`$\int_0^\pi2\sin^2x\cos x\,dx=0$ et $\frac12\int_0^\pi\sin^22x\,dx=\frac12\times\frac\pi2=\frac\pi4$.`,
      }),
      q('C.3', 0.75, ['ana.4'], L`À l'aide d'intégrations par parties, calculer $\displaystyle\int_0^\pi x\,f(x)\,dx$.`, {
        answer: nb('3*pi/4'),
        hints: [L`Traite séparément $\int_0^\pi x\sin x\,dx$ et $\int_0^\pi x\sin2x\,dx$.`],
        solution: L`$\int_0^\pi x\sin x\,dx=\left[-x\cos x\right]_0^\pi+\int_0^\pi\cos x\,dx=\pi$ ; $\int_0^\pi x\sin2x\,dx=\left[-\frac x2\cos2x\right]_0^\pi+\frac12\int_0^\pi\cos2x\,dx=-\frac\pi2$. Total : $\pi+\frac12\left(-\frac\pi2\right)=\frac{3\pi}4$.`,
      }),
      q('C.4', 0.75, ['ana.4', 'alg.3'], L`À l'aide de la formule $\sin2x\cos x=2\sin x\cos^2x$, calculer $\displaystyle\int_0^\pi f(x)\cos x\,dx$.`, {
        answer: nb('2/3'),
        hints: [L`$\sin x\cos x=\frac12\sin2x$, et $\sin x\cos^2x$ est de la forme $-u'u^2$ avec $u=\cos x$.`],
        solution: L`$\int_0^\pi\sin x\cos x\,dx=\left[\frac{\sin^2x}2\right]_0^\pi=0$. $\frac12\int_0^\pi\sin2x\cos x\,dx=\int_0^\pi\sin x\cos^2x\,dx=\left[-\frac{\cos^3x}3\right]_0^\pi=\frac23$. Total : $\frac23$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 6: 'Partie B : aire et équations', 11: 'Partie C : quatre intégrales' },
  ),
])
