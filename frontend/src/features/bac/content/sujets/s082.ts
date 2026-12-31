import { L, choix, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S082 = sujet(82, 'Bac blanc : image d’une parabole par une similitude indirecte, inverse d’une matrice 3 × 3 par la méthode du pivot, cos(π/8) par un carré complexe et fonctions aˣ − x − 1', 2, [
  partie('Exercice 1', 4, L`Dans le plan complexe rapporté à un repère orthonormé direct, on considère la parabole $\mathcal P$ d'équation $y=\dfrac{x^2}4$ et la transformation $s$ d'écriture complexe $z'=2i\bar z$.`, [
    q('1', 0.75, ['geo.7'], L`Préciser la nature de $s$, son rapport et son centre ; donner le rapport.`, {
      answer: nb(2),
      hints: [L`Un point invariant vérifie $|z|=2|z|$.`],
      solution: L`$z'=a\bar z$ avec $a=2i$ : similitude indirecte de rapport 2. $z=2i\bar z$ impose $|z|=2|z|$, donc $z=0$ : centre $O$.`,
    }),
    q('2', 0.75, ['geo.7', 'alg.2'], L`Exprimer les coordonnées $(x'\,;y')$ de $M'=s(M)$ en fonction de celles de $M(x\,;y)$. Quel est l'axe de $s$ ?`, {
      hints: [L`Développe $2i(x-iy)$.`],
      solution: L`$2i(x-iy)=2y+2ix$ : $x'=2y$, $y'=2x$. Un point $(t\,;t)$ de la droite $y=x$ a pour image $(2t\,;2t)$, soit $M'=2M$ : $s$ agit sur cette droite comme l'homothétie de centre $O$ et de rapport 2 ; c'est l'axe de $s$ ($s$ est la composée de la réflexion $z\mapsto i\bar z$ d'axe $y=x$ et de cette homothétie).`,
    }),
    q('3', 1, ['geo.7', 'geo.6'], L`Démontrer que l'image $\mathcal P'$ de $\mathcal P$ par $s$ a pour équation $x=\dfrac{y^2}8$.`, {
      answer: expr('y^2/8', { variable: 'y', label: '$x=$' }),
      hints: [L`Exprime $x$ et $y$ en fonction de $x'$ et $y'$, puis remplace dans l'équation de $\mathcal P$.`],
      solution: L`$x=\frac{y'}2$ et $y=\frac{x'}2$. $M\in\mathcal P\iff\frac{x'}2=\frac{y'^2}{16}\iff x'=\frac{y'^2}8$.`,
    }),
    q('4', 0.75, ['geo.6', 'geo.7'], L`Donner le foyer $F$ et la directrice $D$ de $\mathcal P$, puis ceux de $\mathcal P'$. Vérifier que $s(F)$ est le foyer de $\mathcal P'$.`, {
      answer: nbs(["$x_{F'}=$", "$y_{F'}=$"], [2, 0]),
      hints: [L`La parabole $x^2=2py$ a pour foyer $\left(0\,;\frac p2\right)$ et pour directrice $y=-\frac p2$.`],
      solution: L`$x^2=4y$ : $p=2$, $F(0\,;1)$, $D$ : $y=-1$. $y^2=8x$ : foyer $F'(2\,;0)$, directrice $x=-2$. $s(F)=(2\times1\,;2\times0)=F'$, et $s(D)$ est la droite $x=-2$.`,
    }),
    q('5', 0.75, ['geo.6', 'geo.7'], L`Vérifier que $M(2\,;1)\in\mathcal P$, calculer $MF$ et la distance de $M$ à $D$, puis la distance $M'F'$ pour $M'=s(M)$ ; donner $M'F'$.`, {
      answer: nb(4),
      hints: [L`Une similitude de rapport 2 double les distances.`],
      solution: L`$\frac44=1$. $MF=\sqrt{4+0}=2=d(M,D)$. $M'(2\,;4)$ et $M'F'=\sqrt{0+16}=4=2MF$ ; on vérifie aussi $d(M',D')=2+2=4$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`On considère la matrice $A=\begin{pmatrix}1&2&1\\0&1&2\\1&0&1\end{pmatrix}$.`, [
    q('1', 0.75, ['alg.8'], L`Calculer $\det A$. Plus généralement, si l'on remplace le dernier coefficient 1 par un réel $m$, pour quelle valeur de $m$ la matrice obtenue n'est-elle pas inversible ? Donner $\det A$.`, {
      answer: nb(4),
      hints: [L`Développe selon la première colonne.`],
      solution: L`Selon la première colonne : $1\times(m-0)-0+1\times(4-1)=m+3$. Pour $m=1$ : $\det A=4$. La matrice n'est pas inversible pour $m=-3$.`,
    }),
    q('2', 1, ['alg.8'], L`Par la méthode du pivot de Gauss appliquée à $(A\,|\,I_3)$, déterminer $A^{-1}$. Donner le coefficient de la première ligne et de la troisième colonne.`, {
      answer: nb('3/4'),
      hints: [L`Commence par $L_3\leftarrow L_3-L_1$, puis élimine dans la deuxième colonne.`],
      solution: L`On obtient $A^{-1}=\frac14\begin{pmatrix}1&-2&3\\2&0&-2\\-1&2&1\end{pmatrix}$ ; on vérifie $AA^{-1}=I_3$. Le coefficient vaut $\frac34$.`,
    }),
    q('3', 0.75, ['alg.8'], L`Résoudre le système $\begin{cases}x+2y+z=4\\y+2z=3\\x+z=2\end{cases}$.`, {
      answer: nbs(['$x=$', '$y=$', '$z=$'], [1, 1, 1]),
      hints: [L`$X=A^{-1}\begin{pmatrix}4\\3\\2\end{pmatrix}$.`],
      solution: L`$X=\frac14\begin{pmatrix}4-6+6\\8+0-4\\-4+6+2\end{pmatrix}=\begin{pmatrix}1\\1\\1\end{pmatrix}$ ; vérification immédiate.`,
    }),
    q('4', 0.5, ['alg.8'], L`Pour $m=-3$, le système $\begin{cases}x+2y+z=4\\y+2z=3\\x-3z=2\end{cases}$ a-t-il une solution ?`, {
      answer: choix(['non', 'oui, une seule', 'oui, une infinité'], 0),
      hints: [L`Calcule $L_1-2L_2$ et compare à $L_3$.`],
      solution: L`$L_1-2L_2$ donne $x-3z=-2$, incompatible avec $x-3z=2$ : aucune solution.`,
    }),
  ]),

  partie('Exercice 3', 3, L`On pose $u=1+i\left(\sqrt2-1\right)$.`, [
    q('1', 0.75, ['alg.2'], L`Démontrer que $u^2=\left(2\sqrt2-2\right)(1+i)$.`, {
      hints: [L`$\left(\sqrt2-1\right)^2=3-2\sqrt2$.`],
      solution: L`$u^2=1-\left(\sqrt2-1\right)^2+2i\left(\sqrt2-1\right)=1-3+2\sqrt2+2i\left(\sqrt2-1\right)=\left(2\sqrt2-2\right)(1+i)$.`,
    }),
    q('2', 0.75, ['alg.3'], L`En déduire un argument de $u^2$, puis l'argument de $u$ dans $]-\pi\,;\pi]$ ; donner ce dernier.`, {
      answer: nb('pi/8'),
      hints: [L`$2\sqrt2-2>0$ ; $u$ a une partie réelle et une partie imaginaire positives.`],
      solution: L`$2\sqrt2-2>0$ et $\arg(1+i)=\frac\pi4$ : $\arg u^2=\frac\pi4$. Donc $2\arg u\equiv\frac\pi4\ [2\pi]$, $\arg u\equiv\frac\pi8\ [\pi]$ ; comme $u$ est dans le premier quadrant, $\arg u=\frac\pi8$.`,
    }),
    q('3', 0.75, ['alg.3'], L`En déduire $\tan\frac\pi8$, puis la valeur exacte de $\cos\frac\pi8$ ; donner $\cos\frac\pi8$.`, {
      answer: nb('sqrt(2+sqrt(2))/2'),
      hints: [L`$\cos\frac\pi8=\frac{\operatorname{Re}u}{|u|}$ et $|u|^2=4-2\sqrt2$.`],
      solution: L`$\tan\frac\pi8=\frac{\sqrt2-1}1=\sqrt2-1$. $|u|^2=1+3-2\sqrt2=4-2\sqrt2$, donc $\cos^2\frac\pi8=\frac1{4-2\sqrt2}=\frac{4+2\sqrt2}{16-8}=\frac{2+\sqrt2}4$ et $\cos\frac\pi8=\frac{\sqrt{2+\sqrt2}}2$ (positif).`,
    }),
    q('4', 0.75, ['alg.3'], L`Démontrer que $u^8$ est un réel strictement négatif.`, {
      hints: [L`$u^8=\left(u^2\right)^4$ et $(1+i)^4=-4$.`],
      solution: L`$u^8=\left(2\sqrt2-2\right)^4(1+i)^4=-4\left(2\sqrt2-2\right)^4<0$ ; ou bien $\arg u^8=8\times\frac\pi8=\pi$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $\mathbb R$ par $f(x)=2^x-x-1$, où $2^x=e^{x\ln2}$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.25, ['ana.1', 'ana.3'], L`Déterminer les limites de $f$ en $-\infty$ et en $+\infty$.`, {
        hints: [L`En $+\infty$, écris $f(x)=x\left(\frac{e^{x\ln2}}x-1-\frac1x\right)$.`],
        solution: L`En $-\infty$ : $2^x\to0$ et $-x-1\to+\infty$ : $f\to+\infty$. En $+\infty$ : $\frac{e^{x\ln2}}x\to+\infty$ (croissances comparées, $\ln2>0$), donc $f\to+\infty$.`,
      }),
      q('A.2', 1, ['ana.2', 'ana.3'], L`Calculer $f'(x)$ et démontrer que $f$ admet un minimum en un réel $x_0$ que l'on exprimera ; donner une valeur approchée de $x_0$ à $10^{-3}$ près.`, {
        answer: nb('-ln(ln(2))/ln(2)'),
        hints: [L`$f'(x)=2^x\ln2-1$ s'annule quand $2^x=\frac1{\ln2}$.`],
        solution: L`$f'(x)=\ln2\times e^{x\ln2}-1$, strictement croissante, nulle quand $x\ln2=-\ln(\ln2)$. $f$ décroît sur $]-\infty\,;x_0]$ et croît ensuite ; $x_0\approx0{,}529$ et $f(x_0)=\frac1{\ln2}-x_0-1\approx-0{,}086$.`,
      }),
      q('A.3', 0.75, ['ana.1', 'ana.2'], L`Calculer $f(0)$ et $f(1)$. En déduire que 0 et 1 sont les seules solutions de $f(x)=0$, et le signe de $f$.`, {
        hints: [L`Chaque solution est dans un intervalle où $f$ est strictement monotone.`],
        solution: L`$f(0)=1-1=0$ et $f(1)=2-2=0$. $f$ étant strictement monotone sur $]-\infty\,;x_0]$ et sur $[x_0\,;+\infty[$, elle s'annule au plus une fois sur chacun : ce sont 0 et 1, situés de part et d'autre de $x_0\approx0{,}53$. $f<0$ sur $]0\,;1[$, $f>0$ ailleurs (hors 0 et 1).`,
      }),
      q('A.4', 0.75, ['ana.6', 'ana.2'], L`Étudier la convexité de $f$ et donner la tangente $T$ à $\mathcal C$ en 0.`, {
        answer: expr('(ln(2)-1)*x', { label: '$y=$' }),
        hints: [L`$f''(x)=(\ln2)^22^x$.`],
        solution: L`$f''>0$ : $f$ est convexe. $f'(0)=\ln2-1$ : $T$ : $y=(\ln2-1)x$.`,
      }),
      q('A.5', 0.25, ['ana.1', 'ana.6'], L`Démontrer que la droite $\Delta$ : $y=-x-1$ est asymptote à $\mathcal C$ en $-\infty$ et préciser leur position.`, {
        hints: [L`$f(x)-(-x-1)=2^x$.`],
        solution: L`$f(x)+x+1=2^x\to0$ en $-\infty$ et $2^x>0$ : $\mathcal C$ est au-dessus de $\Delta$.`,
      }),
      q('A.6', 0.5, ['ana.6'], L`Tracer $\Delta$, $T$ et $\mathcal C$.`, {
        solution: L`$\mathcal C$ longe $\Delta$ par-dessus en $-\infty$, passe par l'origine, descend légèrement jusqu'à $(0{,}53\,;-0{,}09)$, repasse par $(1\,;0)$ puis monte rapidement.`,
      }),
      q('B.1', 0.75, ['ana.6'], L`Déduire de A.3 et de la convexité que $1+x\ln2\le2^x\le1+x$ pour tout $x\in[0\,;1]$.`, {
        hints: [L`Une courbe convexe est au-dessus de ses tangentes ; le signe de $f$ donne l'autre inégalité.`],
        solution: L`$f\le0$ sur $[0\,;1]$ donne $2^x\le1+x$. La courbe de $x\mapsto2^x$, convexe, est au-dessus de sa tangente en 0, $y=1+x\ln2$.`,
      }),
      q('B.2', 0.75, ['ana.4', 'ana.3'], L`Calculer l'aire du domaine compris entre $\mathcal C$ et l'axe des abscisses sur $[0\,;1]$.`, {
        answer: nb('3/2-1/ln(2)'),
        hints: [L`Une primitive de $2^x=e^{x\ln2}$ est $\frac{2^x}{\ln2}$ ; $f\le0$ sur $[0\,;1]$.`],
        solution: L`$\int_0^1\left(1+x-2^x\right)dx=1+\frac12-\frac{2-1}{\ln2}=\frac32-\frac1{\ln2}\approx0{,}057$ u.a.`,
      }),
      q('B.3', 0.75, ['ana.4', 'alg.1'], L`En intégrant l'encadrement de B.1 entre 0 et 1, démontrer que $1+\dfrac{\ln2}2\le\dfrac1{\ln2}\le\dfrac32$, puis que $\dfrac23\le\ln2\le\sqrt3-1$.`, {
        hints: [L`Pour le majorant, multiplie par $\ln2>0$ et étudie le trinôme $\frac{t^2}2+t-1$.`],
        solution: L`$\int_0^12^x=\frac1{\ln2}$, $\int_0^1(1+x\ln2)=1+\frac{\ln2}2$ et $\int_0^1(1+x)=\frac32$. D'où $\ln2\ge\frac23$. Et $\ln2+\frac{(\ln2)^2}2\le1$ : $t=\ln2>0$ vérifie $t^2+2t-2\le0$, donc $t\le-1+\sqrt3$.`,
      }),
      q('B.4', 0.75, ['alg.4', 'ana.1'], L`Pour $n\ge1$, encadrer $n\left(2^{1/n}-1\right)$ à l'aide de B.1, puis déterminer sa limite en écrivant $2^{1/n}=e^{\frac{\ln2}n}$.`, {
        answer: nb('ln(2)'),
        hints: [L`Pose $h=\frac{\ln2}n$ et utilise $\lim\limits_{h\to0}\frac{e^h-1}h=1$.`],
        solution: L`$1+\frac{\ln2}n\le2^{1/n}\le1+\frac1n$ donne $\ln2\le n\left(2^{1/n}-1\right)\le1$. Ensuite $2^{1/n}=e^{\frac{\ln2}n}$ et $\frac{e^h-1}h\to1$ : $n\left(2^{1/n}-1\right)=\ln2\times\frac{e^{h}-1}h$ avec $h=\frac{\ln2}n\to0$, d'où la limite $\ln2$, qui est bien dans $[\ln2\,;1]$.`,
      }),
      q('B.5', 0.75, ['ana.1'], L`Démontrer que l'équation $2^x=x+2$ a exactement deux solutions : 2 et un réel négatif $\nu$. Donner $\nu$ arrondi à $10^{-2}$.`, {
        answer: nb('-1.69'),
        hints: [L`Étudie $x\mapsto2^x-x-2=f(x)-1$ avec le tableau de A.2 ; procède ensuite par balayage.`],
        solution: L`$f(x)=1$ : $f$ décroît strictement sur $]-\infty\,;x_0]$ de $+\infty$ à $f(x_0)<0$, et croît strictement ensuite vers $+\infty$ : deux solutions, dont 2 ($4=4$). L'autre est négative car $f(0)=0<1$ et $f\to+\infty$ en $-\infty$. $f(-1{,}695)>1>f(-1{,}685)$ : $\nu\approx-1{,}69$.`,
      }),
      q('C.1', 0.5, ['ana.3', 'ana.6'], L`Pour $a>1$, on pose $g_a(x)=a^x-x-1$. Démontrer que $g_a$ est convexe, que $g_a(0)=0$ et $g_a'(0)=\ln a-1$. En déduire que $g_e(x)\ge0$ pour tout $x$, avec égalité seulement en 0.`, {
        hints: [L`Pour $a=e$, la tangente en 0 est l'axe des abscisses.`],
        solution: L`$g_a''(x)=(\ln a)^2a^x>0$. $g_a(0)=0$, $g_a'(0)=\ln a-1$. Pour $a=e$, $g_e'(0)=0$ : $g_e$ convexe atteint son minimum en 0, égal à 0, et ne s'annule qu'en 0 (stricte convexité).`,
      }),
      q('C.2', 0.5, ['ana.1', 'ana.6'], L`Pour $1<a<e$, démontrer que $g_a$ s'annule en exactement un point $x_a\ne0$, et que $x_a>0$. Que se passe-t-il pour $a>e$ ?`, {
        hints: [L`Signe de $g_a'(0)$, sens de variation de $g_a$, limites en $\pm\infty$ comme en A.1.`],
        solution: L`$g_a'$ est strictement croissante et $g_a'(0)<0$ : le minimum est atteint en un point $m_a>0$, avec $g_a(m_a)<g_a(0)=0$. Sur $[m_a\,;+\infty[$, $g_a$ croît strictement de $g_a(m_a)<0$ à $+\infty$ : un unique zéro $x_a>m_a>0$ ; sur $]-\infty\,;m_a]$, le seul zéro est 0. Pour $a>e$, $g_a'(0)>0$ et le second zéro est strictement négatif.`,
      }),
      q('C.3', 0.75, ['ana.3'], L`Pour $a=4$, vérifier que le second zéro est $-\frac12$.`, {
        hints: [L`$4^{-1/2}=\frac12$.`],
        solution: L`$g_4\left(-\frac12\right)=\frac12+\frac12-1=0$ ; $4>e$, il est bien négatif.`,
      }),
      q('C.4', 0.25, ['ana.3'], L`Déterminer $a$ pour que le second zéro de $g_a$ soit 2.`, {
        answer: nb('sqrt(3)'),
        hints: [L`Écris la condition $g_a(2)=0$.`],
        solution: L`$a^2=3$, $a=\sqrt3\in\,]1\,;e[$ (cohérent avec C.2).`,
      }),
      q('C.5', 0.75, ['ana.1'], L`Pour $a=3$, donner le second zéro de $g_3$ arrondi à $10^{-2}$.`, {
        answer: nb('-0.17'),
        hints: [L`D'après C.2, il est négatif ; calcule $g_3(-0{,}175)$ et $g_3(-0{,}17)$.`],
        solution: L`$3>e$ : le zéro est négatif. $g_3(-0{,}175)>0>g_3(-0{,}17)$ : environ $-0{,}17$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 6: 'Partie B : aire et encadrement de ln 2', 11: 'Partie C : les fonctions aˣ − x − 1' },
  ),
])
