import { L, cx, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S019 = sujet(19, 'Bac blanc : similitude indirecte, équations se ramenant au second degré, nombres premiers et fonction e²ˣ − 4eˣ + 3', 2, [
  partie('Exercice 1', 4, L`Le plan complexe est rapporté à un repère orthonormé direct. On considère la transformation $s$ qui, au point $M$ d'affixe $z$, associe le point $M'$ d'affixe $z'=(1+i)\bar z-i$.`, [
    q('1', 0.75, ['geo.7'], L`Justifier que $s$ est une similitude indirecte et donner son rapport.`, {
      answer: nb('sqrt(2)'),
      hints: [L`L'écriture est de la forme $z'=a\bar z+b$ avec $a\ne0$ : le rapport est $|a|$.`],
      solution: L`$z'=a\bar z+b$ avec $a=1+i\ne0$ : $s$ est une similitude indirecte de rapport $|1+i|=\sqrt2$.`,
    }),
    q('2', 1, ['geo.7', 'alg.2'], L`Déterminer l'affixe $\omega$ du centre $\Omega$ de $s$ (son unique point invariant).`, {
      answer: cx(1, 0),
      hints: [L`Pose $z=x+iy$ et résous $z=(1+i)\bar z-i$ en identifiant parties réelle et imaginaire.`],
      solution: L`$x+iy=(1+i)(x-iy)-i=(x+y)+i(x-y-1)$. Donc $x=x+y$ et $y=x-y-1$ : $y=0$ et $x=1$. $\omega=1$ (rapport $\ne1$ : point invariant unique).`,
    }),
    q('3', 0.5, ['geo.7'], L`Déterminer l'affixe de l'image $A'$ du point $A$ d'affixe $i$.`, {
      answer: cx(1, -2),
      hints: [L`$\bar i=-i$.`],
      solution: L`$z_{A'}=(1+i)(-i)-i=-i+1-i=1-2i$.`,
    }),
    q('4', 1, ['geo.7', 'geo.5'], L`Déterminer l'image par $s$ de l'axe des abscisses. Donner son équation $y=\ldots$`, {
      answer: expr('x-1', { label: '$y=$' }),
      hints: [L`Un point de l'axe des abscisses a pour affixe un réel $t$ : calcule $s(t)$.`],
      solution: L`Pour $t$ réel, $\bar t=t$ et $s(t)=(1+i)t-i=t+i(t-1)$. Les images sont les points $(t\,;t-1)$, $t\in\mathbb R$ : c'est la droite d'équation $y=x-1$.`,
    }),
    q('5', 0.75, ['geo.7', 'alg.2'], L`Déterminer l'ensemble des points $M$ dont l'image $M'$ appartient à l'axe des ordonnées. Donner son équation $y=\ldots$`, {
      answer: expr('-x', { label: '$y=$' }),
      hints: [L`Pose $z=x+iy$ et écris la partie réelle de $z'$.`],
      solution: L`$z'=(1+i)(x-iy)-i=(x+y)+i(x-y-1)$. $M'$ est sur l'axe des ordonnées si et seulement si $x+y=0$ : c'est la droite d'équation $y=-x$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`On considère l'équation $(E)$ : $2x^2-7x+3=0$.`, [
    q('1', 0.75, ['alg.1'], L`Résoudre $(E)$ dans $\mathbb R$.`, {
      answer: nbs(['', ''], ['1/2', 3], true),
      hints: [L`$\Delta=49-24$.`],
      solution: L`$\Delta=25$ : $x=\frac{7\pm5}4$, soit $x=3$ ou $x=\frac12$.`,
    }),
    q('2', 0.75, ['alg.1', 'ana.3'], L`En déduire les solutions de l'équation $2(\ln x)^2-7\ln x+3=0$ sur $]0\,;+\infty[$.`, {
      answer: nbs(['', ''], ['sqrt(e)', 'e^3'], true),
      hints: [L`Pose $X=\ln x$.`],
      solution: L`Avec $X=\ln x$ : $X=\frac12$ ou $X=3$, soit $x=e^{1/2}=\sqrt e$ ou $x=e^3$.`,
    }),
    q('3', 0.75, ['alg.1', 'ana.3'], L`Résoudre l'inéquation $2e^{2x}-7e^x+3<0$. Donner les bornes de l'intervalle solution.`, {
      answer: nbs(['borne gauche', 'borne droite'], ['-ln(2)', 'ln(3)']),
      hints: [L`Pose $X=e^x$ : le trinôme $2X^2-7X+3$ est négatif entre ses racines.`],
      solution: L`$2X^2-7X+3<0\iff\frac12<X<3$, soit $\frac12<e^x<3\iff-\ln2<x<\ln3$. $\mathcal S=]-\ln2\,;\ln3[$.`,
    }),
    q('4', 0.75, ['alg.1'], L`Discuter, suivant les valeurs du réel $m>0$, le nombre de solutions réelles de l'équation $x^2+mx+4=0$. Donner la valeur de $m$ pour laquelle il y en a exactement une.`, {
      answer: nb(4),
      hints: [L`Étudie le signe de $\Delta=m^2-16$ pour $m>0$.`],
      solution: L`$\Delta=m^2-16=(m-4)(m+4)$ a, pour $m>0$, le signe de $m-4$. Si $0<m<4$ : aucune solution ; si $m=4$ : une solution (double, $-2$) ; si $m>4$ : deux solutions.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Les questions sont indépendantes.`, [
    q('1', 0.75, ['arith.4'], L`Le nombre 247 est-il premier ? Donner son plus petit diviseur premier.`, {
      answer: nb(13),
      hints: [L`Teste les nombres premiers jusqu'à $\sqrt{247}\approx15{,}7$.`],
      solution: L`247 n'est divisible ni par 2, 3, 5, 7 ni 11, mais $247=13\times19$ : il n'est pas premier.`,
    }),
    q('2', 0.75, ['arith.4'], L`Décomposer 360 en produit de facteurs premiers et donner le nombre de ses diviseurs positifs.`, {
      answer: nb(24),
      hints: [L`Si $n=p^\alpha q^\beta r^\gamma$, le nombre de diviseurs est $(\alpha+1)(\beta+1)(\gamma+1)$.`],
      solution: L`$360=2^3\times3^2\times5$ : $(3+1)(2+1)(1+1)=24$ diviseurs.`,
    }),
    q('3', 0.5, ['arith.1'], L`Fanta affirme que 28 est un nombre parfait (égal à la somme de ses diviseurs positifs autres que lui-même). Fanta a-t-elle raison ? Calculer la somme de tous les diviseurs positifs de 28.`, {
      answer: nb(56),
      hints: [L`$28=2^2\times7$ : liste ses diviseurs.`],
      solution: L`Diviseurs de 28 autres que lui-même : $1, 2, 4, 7, 14$, de somme 28 : Fanta a raison. La somme de tous les diviseurs positifs vaut $28+28=56$.`,
    }),
    q('4', 1, ['arith.4', 'arith.5', 'arith.3'], L`Soit $p$ un nombre premier supérieur ou égal à 5. Montrer que $p^2-1$ est divisible par 24, puis donner le reste de la division de $p^2$ par 24.`, {
      answer: nb(1),
      hints: [L`$p^2-1=(p-1)(p+1)$ : $p-1$ et $p+1$ sont deux pairs consécutifs, et l'un des trois entiers $p-1$, $p$, $p+1$ est multiple de 3.`],
      solution: L`$p$ est impair : $p-1$ et $p+1$ sont deux pairs consécutifs, l'un est multiple de 4, donc $8\mid(p-1)(p+1)$. $p$ n'est pas multiple de 3, donc 3 divise $p-1$ ou $p+1$. Comme $\operatorname{PGCD}(3,8)=1$, $24\mid p^2-1$ et $p^2\equiv1\ [24]$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $\mathbb R$ par $f(x)=e^{2x}-4e^x+3$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.5, ['ana.1', 'ana.3'], L`Déterminer la limite de $f$ en $-\infty$ et interpréter graphiquement.`, {
        answer: nb(3),
        hints: [L`$e^x\to0$ et $e^{2x}\to0$.`],
        solution: L`$\lim_{-\infty}f=3$ : la droite $y=3$ est asymptote en $-\infty$.`,
      }),
      q('A.2', 0.5, ['ana.1', 'ana.3'], L`En écrivant $f(x)=e^{2x}\left(1-4e^{-x}+3e^{-2x}\right)$, déterminer la limite de $f$ en $+\infty$.`, {
        solution: L`La parenthèse tend vers 1 et $e^{2x}\to+\infty$ : $\lim_{+\infty}f=+\infty$.`,
      }),
      q('A.3', 0.75, ['ana.2', 'ana.3'], L`Calculer $f'(x)$ et l'écrire sous forme factorisée.`, {
        answer: expr('2e^x(e^x-2)', { label: "$f'(x)=$" }),
        hints: [L`$\left(e^{2x}\right)'=2e^{2x}$ ; mets $2e^x$ en facteur.`],
        solution: L`$f'(x)=2e^{2x}-4e^x=2e^x(e^x-2)$.`,
      }),
      q('A.4', 0.75, ['ana.6'], L`Dresser le tableau de variations de $f$ et donner les coordonnées de son minimum.`, {
        answer: nbs(['abscisse', 'minimum'], ['ln(2)', -1]),
        hints: [L`$e^x-2\ge0\iff x\ge\ln2$.`],
        solution: L`$f$ décroît sur $]-\infty\,;\ln2]$, croît sur $[\ln2\,;+\infty[$. Minimum $f(\ln2)=4-8+3=-1$.`,
      }),
      q('A.5', 0.75, ['ana.3', 'alg.1'], L`Résoudre l'équation $f(x)=0$, puis l'inéquation $f(x)<0$.`, {
        answer: nbs(['', ''], [0, 'ln(3)'], true),
        hints: [L`Pose $X=e^x$ : $X^2-4X+3=(X-1)(X-3)$.`],
        solution: L`$(e^x-1)(e^x-3)=0\iff x=0$ ou $x=\ln3$. $f(x)<0\iff1<e^x<3\iff0<x<\ln3$.`,
      }),
      q('A.6', 0.75, ['ana.6', 'ana.2'], L`Démontrer que $\mathcal C$ admet un point d'inflexion en 0 et déterminer la tangente $T$ en ce point. Donner $y=\ldots$`, {
        answer: expr('-2x', { label: '$y=$' }),
        hints: [L`$f''(x)=4e^x(e^x-1)$.`],
        solution: L`$f''(x)=4e^{2x}-4e^x=4e^x(e^x-1)$ change de signe en 0 : inflexion en $O$. $f(0)=0$, $f'(0)=-2$ : $T$ : $y=-2x$.`,
      }),
      q('A.7', 0.5, ['ana.6'], L`Tracer $T$, l'asymptote et $\mathcal C$.`, {
        solution: L`Asymptote $y=3$ en $-\infty$ (courbe au-dessous), passage par $O$ en traversant $T$ : $y=-2x$, minimum $(\ln2\,;-1)\approx(0{,}69\,;-1)$, retour sur l'axe en $\ln3\approx1{,}10$, puis croissance rapide.`,
      }),
      q('B.1', 0.5, ['ana.1', 'ana.6'], L`Démontrer que la restriction $g$ de $f$ à $[\ln2\,;+\infty[$ est une bijection de $[\ln2\,;+\infty[$ sur $[-1\,;+\infty[$.`, {
        solution: L`$g$ est continue, strictement croissante, $g(\ln2)=-1$ et $\lim_{+\infty}g=+\infty$.`,
      }),
      q('B.2', 1.25, ['ana.3', 'alg.1'], L`Déterminer l'expression de $g^{-1}(y)$ pour $y\ge-1$.`, {
        answer: expr('ln(2+sqrt(1+x))', { domain: [-0.5, 5], label: '$g^{-1}(x)=$' }),
        hints: [L`$e^{2x}-4e^x+3=y\iff(e^x-2)^2=1+y$.`],
        solution: L`$(e^x-2)^2=1+y$ et, pour $x\ge\ln2$, $e^x-2\ge0$ : $e^x=2+\sqrt{1+y}$, donc $g^{-1}(y)=\ln\left(2+\sqrt{1+y}\right)$.`,
      }),
      q('B.3', 0.5, ['ana.3'], L`Résoudre l'équation $f(x)=3$.`, {
        answer: nb('ln(4)'),
        hints: [L`$e^x(e^x-4)=0$.`],
        solution: L`$e^{2x}-4e^x=0\iff e^x=4\iff x=\ln4$ (on retrouve $g^{-1}(3)=\ln(2+2)$).`,
      }),
      q('C.1', 1, ['ana.4'], L`Calculer l'aire, en unités d'aire, du domaine limité par $\mathcal C$ et l'axe des abscisses entre 0 et $\ln3$.`, {
        answer: nb('4-3ln(3)'),
        hints: [L`Primitive : $\frac12e^{2x}-4e^x+3x$ ; $f\le0$ sur cet intervalle.`],
        solution: L`$\displaystyle\int_0^{\ln3}f=\left(\frac92-12+3\ln3\right)-\left(\frac12-4\right)=3\ln3-4\approx-0{,}704$. Aire $4-3\ln3$ u.a.`,
      }),
      q('C.2', 1, ['ana.4', 'ana.1'], L`Pour $\lambda<0$, on note $\mathcal A(\lambda)$ l'aire du domaine compris entre $\mathcal C$, l'asymptote $y=3$ et les droites $x=\lambda$ et $x=0$. Calculer $\mathcal A(\lambda)$ et sa limite quand $\lambda\to-\infty$.`, {
        answer: nb('7/2'),
        hints: [L`Sur $]-\infty\,;0]$, $3-f(x)=4e^x-e^{2x}=e^x(4-e^x)\ge0$.`],
        solution: L`$\mathcal A(\lambda)=\displaystyle\int_\lambda^0\left(4e^x-e^{2x}\right)dx=\left(4-\frac12\right)-\left(4e^\lambda-\frac12e^{2\lambda}\right)\to\frac72$.`,
      }),
      q('C.3', 1.25, ['alg.4', 'ana.1'], L`On pose $\varphi(x)=\ln\left(2+\sqrt{1+x}\right)$ et on définit $(u_n)$ par $u_0=\ln3$, $u_{n+1}=\varphi(u_n)$. On admet que $u_n\in[1\,;1{,}3]$ pour tout $n$ et que $0\le\varphi'(x)\le\frac18$ sur $[1\,;1{,}3]$. Démontrer que l'équation $\varphi(x)=x$ a une unique solution $\ell$ dans $[1\,;1{,}3]$, puis que $|u_n-\ell|\le\dfrac{0{,}3}{8^n}$. Donner le plus petit $n$ tel que $\dfrac{0{,}3}{8^n}<10^{-6}$.`, {
        answer: nb(7),
        hints: [L`Étudie $\psi(x)=\varphi(x)-x$ (dérivée $\varphi'(x)-1<0$) ; calcule $\psi(1)$ et $\psi(1{,}3)$.`],
        solution: L`$\psi'=\varphi'-1<0$ : $\psi$ est strictement décroissante ; $\psi(1)=\ln(2+\sqrt2)-1\approx0{,}23>0$ et $\psi(1{,}3)\approx1{,}257-1{,}3<0$ : unique solution $\ell\approx1{,}253$ (c'est $g^{-1}(\ell)=\ell$). Par l'inégalité des accroissements finis, $|u_{n+1}-\ell|\le\frac18|u_n-\ell|$, d'où $|u_n-\ell|\le\frac{|u_0-\ell|}{8^n}\le\frac{0{,}3}{8^n}$. $8^6=262\,144<300\,000<8^7$ : $n=7$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 7: 'Partie B : une bijection réciproque', 10: 'Partie C : aires et suite' },
  ),
])
