import { L, choix, cx, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S040 = sujet(40, 'Bac blanc : théorème de Wilson, réflexions et similitude, loi exponentielle et fonction (x² + 1)e⁻ˣ', 2, [
  partie('Exercice 1', 4, L`On étudie le reste de la division de $(p-1)!=1\times2\times\dots\times(p-1)$ par un nombre premier $p$.`, [
    q('1', 0.5, ['arith.5'], L`Calculer le reste de la division de $6!$ par 7.`, {
      answer: nb(6),
      hints: [L`$6!=720$.`],
      solution: L`$720=7\times102+6$ : reste 6, c'est-à-dire $6!\equiv-1\ [7]$.`,
    }),
    q('2', 0.5, ['arith.5'], L`Calculer le reste de la division de $10!$ par 11.`, {
      answer: nb(10),
      hints: [L`Regroupe les facteurs par paires dont le produit vaut 1 modulo 11 : $2\times6$, $3\times4$, …`],
      solution: L`Modulo 11 : $2\times6\equiv1$, $3\times4\equiv1$, $5\times9\equiv1$, $7\times8\equiv1$, donc $10!\equiv1\times10\equiv10\equiv-1\ [11]$.`,
    }),
    q('3', 1.25, ['arith.4', 'arith.3', 'arith.5'], L`Soit $p\ge5$ premier. Démontrer que tout $a\in\{1,\dots,p-1\}$ possède un unique inverse $a'\in\{1,\dots,p-1\}$ modulo $p$, et que $a'=a$ si et seulement si $a=1$ ou $a=p-1$.`, {
      solution: L`$\operatorname{PGCD}(a,p)=1$ : par Bézout, $au+pv=1$, donc $au\equiv1\ [p]$ ; on prend $a'$ le reste de $u$ (non nul). Si $ab\equiv ab'\equiv1$, alors $p\mid a(b-b')$ et, par Gauss, $b\equiv b'$ : unicité. Enfin $a'=a\iff a^2\equiv1\iff p\mid(a-1)(a+1)\iff p\mid a-1$ ou $p\mid a+1$ ($p$ premier), soit $a=1$ ou $a=p-1$.`,
    }),
    q('4', 0.75, ['arith.5', 'arith.4'], L`En déduire que $(p-1)!\equiv-1\ [p]$ (théorème de Wilson).`, {
      solution: L`Dans $2\times3\times\dots\times(p-2)$, les facteurs se regroupent en paires $\{a,a'\}$ distinctes de produit $\equiv1$ : ce produit est $\equiv1$. Donc $(p-1)!\equiv1\times(p-1)\equiv-1\ [p]$ (on vérifie aussi $p=2$ et $p=3$ directement).`,
    }),
    q('5', 1, ['arith.5'], L`En utilisant le théorème de Wilson pour $p=17$, déterminer le reste de la division de $15!$ par 17.`, {
      answer: nb(1),
      hints: [L`$16!=16\times15!$ et $16\equiv-1\ [17]$.`],
      solution: L`$16!\equiv-1$ et $16!=16\times15!\equiv-15!\ [17]$, donc $15!\equiv1\ [17]$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Le plan complexe est rapporté à un repère orthonormé direct. On note $\sigma$ la réflexion d'axe la droite d'équation $y=x$, $r$ la rotation de centre $O$ et d'angle $\frac\pi2$, et $h$ l'homothétie de centre $A(1)$ et de rapport 2.`, [
    q('1', 0.5, ['geo.2'], L`Démontrer que $\sigma$ a pour écriture complexe $z'=i\bar z$.`, {
      solution: L`Le symétrique de $(x\,;y)$ par rapport à $y=x$ est $(y\,;x)$ : $z'=y+ix=i(x-iy)=i\bar z$.`,
    }),
    q('2', 0.5, ['geo.2', 'alg.2'], L`Déterminer l'écriture complexe de $r\circ\sigma$.`, {
      solution: L`$r$ : $z\mapsto iz$, donc $r\circ\sigma$ : $z'=i\times i\bar z=-\bar z$.`,
    }),
    q('3', 0.5, ['geo.2', 'geo.7'], L`En déduire la nature de $r\circ\sigma$.`, {
      answer: choix(['la réflexion d’axe l’axe des ordonnées', 'la réflexion d’axe l’axe des abscisses', 'la symétrie de centre O'], 0),
      hints: [L`Que devient $x+iy$ par $z\mapsto-\bar z$ ?`],
      solution: L`$-\overline{x+iy}=-x+iy$ : c'est la réflexion d'axe $(Oy)$. La composée d'une réflexion et d'une rotation est une réflexion.`,
    }),
    q('4', 0.5, ['geo.7', 'alg.2'], L`On pose $s=h\circ r\circ\sigma$. Démontrer que $s$ a pour écriture $z'=-2\bar z-1$ et déterminer l'affixe de son centre.`, {
      answer: cx('-1/3', 0),
      hints: [L`$h$ : $z'-1=2(z-1)$.`],
      solution: L`$s(z)=1+2(-\bar z-1)=-2\bar z-1$. Centre : $x+iy=-2x+2iy-1$, donc $x=-\frac13$ et $y=0$ : $\omega=-\frac13$.`,
    }),
    q('5', 0.5, ['geo.7'], L`Préciser la nature et le rapport de $s$.`, {
      answer: nb(2),
      hints: [L`Forme $z'=a\bar z+b$.`],
      solution: L`Similitude indirecte de rapport $|-2|=2$, de centre $\Omega\left(-\frac13\right)$.`,
    }),
    q('6', 0.5, ['geo.7'], L`Démontrer que la droite d'équation $x=-\frac13$ est globalement invariante par $s$ et que $s$ y agit comme l'homothétie de centre $\Omega$ et de rapport 2 ; en déduire que c'est l'axe de $s$.`, {
        solution: L`Pour $z=-\frac13+it$ : $s(z)=-2\left(-\frac13-it\right)-1=-\frac13+2it$, sur la même droite ; tout point $-\frac13+iu$ est atteint ($t=\frac u2$). Sur cette droite, $s$ agit comme l'homothétie de centre $\Omega$ et de rapport 2 : c'est l'axe.`,
      }),
  ]),

  partie('Exercice 3', 3, L`La durée de fonctionnement $T$ (en mois) d'un composant suit une loi exponentielle de paramètre $\lambda>0$ : $P(T>t)=e^{-\lambda t}$ pour $t\ge0$. On sait que $P(T>10)=0{,}5$.`, [
    q('1', 0.75, ['alg.9', 'ana.3'], L`Déterminer la valeur exacte de $\lambda$.`, {
      answer: nb('ln(2)/10'),
      hints: [L`Résous $e^{-10\lambda}=\frac12$.`],
      solution: L`$-10\lambda=\ln\frac12$, donc $\lambda=\frac{\ln2}{10}\approx0{,}0693$.`,
    }),
    q('2', 0.5, ['alg.9'], L`Calculer $P(T>20)$ sans calculatrice.`, {
      answer: nb('1/4'),
      hints: [L`$e^{-20\lambda}=\left(e^{-10\lambda}\right)^2$.`],
      solution: L`$P(T>20)=0{,}5^2=0{,}25$.`,
    }),
    q('3', 0.75, ['alg.9'], L`Donner la durée moyenne de fonctionnement (à $10^{-2}$ près).`, {
      answer: nb('10/ln(2)'),
      hints: [L`$E(T)=\frac1\lambda$.`],
      solution: L`$E(T)=\frac{10}{\ln2}\approx14{,}43$ mois.`,
    }),
    q('4', 0.5, ['alg.9'], L`Calculer $P(10\le T\le30)$.`, {
      answer: nb('3/8'),
      hints: [L`$P(T>10)-P(T>30)$.`],
      solution: L`$0{,}5-0{,}5^3=0{,}375$.`,
    }),
    q('5', 0.5, ['alg.9', 'ana.3'], L`Déterminer la durée $t$ (à $10^{-1}$ près) telle que $P(T\le t)=0{,}99$.`, {
      answer: nb('10*ln(100)/ln(2)'),
      hints: [L`Résous $e^{-\lambda t}=0{,}01$.`],
      solution: L`$t=\frac{\ln100}\lambda=\frac{10\ln100}{\ln2}\approx66{,}4$ mois.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $\mathbb R$ par $f(x)=(x^2+1)e^{-x}$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.25, ['ana.1', 'ana.3'], L`Déterminer la limite de $f$ en $-\infty$.`, {
        answer: choix([L`$+\infty$`, '0', L`$-\infty$`], 0),
        hints: [L`Étudie séparément les deux facteurs.`],
        solution: L`Produit de deux facteurs tendant vers $+\infty$.`,
      }),
      q('A.2', 0.5, ['ana.1', 'ana.3'], L`Déterminer la limite de $f$ en $+\infty$.`, {
        answer: nb(0),
        hints: [L`$f(x)=\frac{x^2}{e^x}+\frac1{e^x}$.`],
        solution: L`Croissances comparées : $\frac{x^2}{e^x}\to0$ ; asymptote $y=0$ en $+\infty$.`,
      }),
      q('A.3', 0.75, ['ana.2', 'ana.6'], L`Démontrer que $f'(x)=-(x-1)^2e^{-x}$ et en déduire le sens de variation de $f$.`, {
        answer: expr('-(x-1)^2*e^(-x)', { domain: [-2, 0.5], label: "$f'(x)=$" }),
        hints: [L`$f'(x)=2xe^{-x}-(x^2+1)e^{-x}$.`],
        solution: L`$f'(x)=(2x-x^2-1)e^{-x}=-(x-1)^2e^{-x}\le0$, nul seulement en 1 : $f$ est strictement décroissante sur $\mathbb R$ (tangente horizontale en $\left(1\,;\frac2e\right)$).`,
      }),
      q('A.4', 0.75, ['ana.6', 'ana.2'], L`Démontrer que $f''(x)=(x-1)(x-3)e^{-x}$ et donner les abscisses des points d'inflexion.`, {
        answer: nbs(['', ''], [1, 3], true),
        hints: [L`Dérive $-(x^2-2x+1)e^{-x}$.`],
        solution: L`$f''(x)=-(2x-2)e^{-x}+(x^2-2x+1)e^{-x}=(x^2-4x+3)e^{-x}=(x-1)(x-3)e^{-x}$, qui change de signe en 1 et en 3.`,
      }),
      q('A.5', 0.5, ['ana.2'], L`Déterminer la tangente à $\mathcal C$ en 0. Donner $y=\ldots$`, {
        answer: expr('1-x', { label: '$y=$' }),
        hints: [L`$f(0)=1$ et $f'(0)=-1$.`],
        solution: L`$y=1-x$.`,
      }),
      q('A.6', 0.5, ['ana.6'], L`Tracer $\mathcal C$ et cette tangente.`, {
        solution: L`Courbe décroissante, de $+\infty$ à 0, tangente horizontale en $\left(1\,;\frac2e\right)\approx(1\,;0{,}74)$ (qui est aussi un point d'inflexion), autre inflexion en $\left(3\,;\frac{10}{e^3}\right)\approx(3\,;0{,}50)$.`,
      }),
      q('A.7', 0.75, ['ana.1', 'ana.6'], L`Démontrer que $f$ est une bijection de $\mathbb R$ sur $]0\,;+\infty[$ et résoudre l'équation $f(x)=1$.`, {
        answer: nb(0),
        hints: [L`Cherche une solution évidente, puis utilise la bijection.`],
        solution: L`$f$ est continue, strictement décroissante, de limites $+\infty$ et 0 : bijection sur $]0\,;+\infty[$. $f(0)=1$, donc $x=0$ est l'unique solution.`,
      }),
      q('A.8', 1, ['ana.1', 'ana.6'], L`Démontrer que l'équation $f(x)=x$ admet une unique solution $\alpha$ sur $\mathbb R$, et que $0{,}7<\alpha<0{,}8$.`, {
        solution: L`$\psi(x)=f(x)-x$ est continue et $\psi'(x)=f'(x)-1\le-1<0$ : $\psi$ est strictement décroissante, de $+\infty$ à $-\infty$ : une unique solution. $f(0{,}7)\approx0{,}740>0{,}7$ et $f(0{,}8)\approx0{,}737<0{,}8$ : $0{,}7<\alpha<0{,}8$.`,
      }),
      q('B.1', 1, ['ana.4'], L`Déterminer les réels $a$, $b$, $c$ tels que $F(x)=(ax^2+bx+c)e^{-x}$ soit une primitive de $f$.`, {
        answer: nbs(['$a=$', '$b=$', '$c=$'], [-1, -2, -3]),
        hints: [L`$F'(x)=\left(-ax^2+(2a-b)x+b-c\right)e^{-x}$ : identifie avec $x^2+1$.`],
        solution: L`$-a=1$, $2a-b=0$, $b-c=1$ : $a=-1$, $b=-2$, $c=-3$. $F(x)=-(x^2+2x+3)e^{-x}$.`,
      }),
      q('B.2', 0.75, ['ana.4'], L`Calculer l'aire du domaine limité par $\mathcal C$, l'axe des abscisses et les droites $x=0$ et $x=1$.`, {
        answer: nb('3-6/e'),
        hints: [L`$F(1)-F(0)$.`],
        solution: L`$F(1)-F(0)=-\frac6e+3=3-\frac6e\approx0{,}793$ u.a.`,
      }),
      q('B.3', 0.5, ['ana.4', 'ana.1'], L`Déterminer la limite de $\displaystyle\int_0^\lambda f(x)\,dx$ quand $\lambda\to+\infty$.`, {
        answer: nb(3),
        hints: [L`$F(\lambda)\to0$ par croissances comparées.`],
        solution: L`$F(\lambda)-F(0)=3-(\lambda^2+2\lambda+3)e^{-\lambda}\to3$.`,
      }),
      q('C.1', 0.5, ['alg.4'], L`On pose $u_n=f(n)$. Justifier que $(u_n)$ est décroissante et donner sa limite.`, {
        answer: nb(0),
        hints: [L`Utilise A.2 et A.3.`],
        solution: L`$f$ est décroissante : $u_{n+1}\le u_n$, et $u_n\to0$.`,
      }),
      q('C.2', 1, ['alg.4'], L`Démontrer que, pour tout $n\ge2$, $u_{n+1}\le\dfrac2eu_n$.`, {
        solution: L`$\dfrac{u_{n+1}}{u_n}=\dfrac{(n+1)^2+1}{n^2+1}e^{-1}$, et $(n+1)^2+1\le2(n^2+1)\iff n^2-2n\ge0\iff n\ge2$. Donc $u_{n+1}\le\frac2eu_n$.`,
      }),
      q('C.3', 1.25, ['alg.4', 'ana.1'], L`On pose $S_n=u_0+u_1+\dots+u_n$. Démontrer que $(S_n)$ est croissante et majorée par $u_0+u_1+\dfrac{u_2}{1-2/e}$. Que peut-on en conclure ?`, {
        solution: L`$S_{n+1}-S_n=u_{n+1}>0$. Par récurrence, $u_k\le\left(\frac2e\right)^{k-2}u_2$ pour $k\ge2$, donc $u_2+\dots+u_n\le u_2\displaystyle\sum_{j\ge0}\left(\frac2e\right)^j\le\frac{u_2}{1-2/e}$ (car $0<\frac2e<1$). $(S_n)$ est croissante et majorée : elle converge.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 8: 'Partie B : une primitive', 11: 'Partie C : une suite et une somme' },
  ),
])
