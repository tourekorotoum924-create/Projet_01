import { L, choix, cx, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S013 = sujet(13, 'Bac blanc : polynôme d’Euler, rotation, polynôme de degré 3, fonction rationnelle et suite', 2, [
  partie('Exercice 1', 4, L`Pour tout entier naturel $n$, on pose $a_n=n^2+n+41$. Le mathématicien Euler a remarqué que $a_n$ est premier pour $n=0,1,\dots,39$. On vérifiera en question 5 que 41 est premier ; on pourra l'utiliser dès maintenant.`, [
    q('1', 0.75, ['arith.4'], L`Calculer $a_{40}$ et montrer que ce n'est pas un nombre premier. Donner son plus petit diviseur premier.`, {
      answer: nb(41),
      hints: [L`Calcule $a_{40}$ puis cherche à l'écrire comme un produit.`],
      solution: L`$a_{40}=1\,600+40+41=1\,681=40\times41+41=41\times41=41^2$ : $a_{40}$ n'est pas premier, et son plus petit diviseur premier est 41.`,
    }),
    q('2', 0.75, ['arith.1'], L`Montrer que $a_n$ est impair pour tout entier naturel $n$.`, {
      solution: L`$a_n=n(n+1)+41$. $n(n+1)$ est le produit de deux entiers consécutifs, donc pair ; $a_n$ est la somme d'un nombre pair et de 41, impair : $a_n$ est impair.`,
    }),
    q('3', 1, ['arith.2', 'arith.1'], L`Soit $d=\operatorname{PGCD}(n,a_n)$ avec $n\ge1$. Montrer que $d$ divise 41, puis donner les valeurs possibles de $d$.`, {
      answer: choix(['1 ou 41', '1 seulement', '1, 41 ou 1 681'], 0),
      hints: [L`$d$ divise $n$, donc $n^2+n$ : il divise aussi $a_n-(n^2+n)$.`],
      solution: L`$d$ divise $n$, donc $n^2+n=n(n+1)$, et il divise $a_n$ : il divise la différence $a_n-n(n+1)=41$. 41 est premier : $d=1$ ou $d=41$.`,
    }),
    q('4', 0.75, ['arith.2'], L`Déterminer le plus petit entier $n\ge1$ tel que $\operatorname{PGCD}(n,a_n)=41$.`, {
      answer: nb(41),
      hints: [L`$d=41$ exige que 41 divise $n$. La réciproque est-elle vraie ?`],
      solution: L`Si $d=41$, alors 41 divise $n$. Réciproquement, si $n=41k$, 41 divise $n$ et $n^2+n$, donc $a_n$ : $d=41$. Le plus petit est $n=41$.`,
    }),
    q('5', 0.75, ['arith.4'], L`Justifier que 41 est premier, puis donner le nombre de diviseurs positifs de $a_{40}$.`, {
      answer: nb(3),
      hints: [L`Teste les nombres premiers inférieurs ou égaux à $\sqrt{41}$.`, L`$a_{40}=41^2$ : combien de choix pour l'exposant d'un diviseur ?`],
      solution: L`$\sqrt{41}\approx6{,}4$ et 41 n'est divisible ni par 2, ni par 3, ni par 5 : il est premier. $a_{40}=41^2$ a $2+1=3$ diviseurs positifs : 1, 41 et 1 681.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Le plan complexe est rapporté à un repère orthonormé direct. On note $r$ la rotation de centre $\Omega$ d'affixe $1+i$ et d'angle $\frac\pi2$.`, [
    q('1', 0.75, ['geo.2'], L`Montrer que l'écriture complexe de $r$ est $z'=iz+b$ et déterminer $b$.`, {
      answer: cx(2, 0),
      hints: [L`Une rotation de centre $\omega$ et d'angle $\theta$ s'écrit $z'-\omega=e^{i\theta}(z-\omega)$.`],
      solution: L`$z'-(1+i)=i\left(z-(1+i)\right)$, soit $z'=iz-i-i^2+1+i=iz+2$. Donc $b=2$.`,
    }),
    q('2', 0.25, ['geo.2', 'alg.2'], L`Déterminer l'affixe de l'image du point $A$ d'affixe 2.`, {
      answer: cx(2, 2),
      hints: [L`Remplace $z$ par 2 dans l'écriture de $r$.`],
      solution: L`$z'=2i+2$ : l'image de $A$ a pour affixe $2+2i$.`,
    }),
    q('3', 1, ['geo.2', 'alg.2'], L`Soit $h$ l'homothétie de centre $O$ et de rapport 2. Écrire $h\circ r$ sous la forme $z'=az+c$, puis déterminer l'affixe $\omega$ de son centre.`, {
      answer: cx('4/5', '8/5'),
      hints: [L`$h\circ r(z)=2(iz+2)$.`, L`Le centre vérifie $\omega=2i\omega+4$ ; multiplie par le conjugué pour diviser.`],
      solution: L`$h\circ r(z)=2iz+4$. Le centre vérifie $\omega(1-2i)=4$, d'où $\omega=\dfrac{4}{1-2i}=\dfrac{4(1+2i)}{5}=\dfrac45+\dfrac85i$.`,
    }),
    q('4', 0.5, ['geo.2', 'alg.3'], L`Préciser la nature de $h\circ r$ : donner son rapport et son angle.`, {
      answer: nbs(['rapport', 'angle'], [2, 'pi/2']),
      hints: [L`$z'=az+c$ avec $a\neq1$ : similitude directe de rapport $|a|$ et d'angle $\arg a$.`],
      solution: L`$a=2i=2e^{i\pi/2}$ : $h\circ r$ est la similitude directe de centre $\omega$, de rapport 2 et d'angle $\frac\pi2$.`,
    }),
    q('5', 0.5, ['geo.2', 'geo.5'], L`Déterminer l'image par $h\circ r$ du cercle $\Gamma$ de centre $\Omega$ et de rayon 1 : donner les coordonnées de son centre et son rayon.`, {
      answer: nbs(['abscisse du centre', 'ordonnée du centre', 'rayon'], [2, 2, 2]),
      hints: [L`Une similitude de rapport $k$ transforme un cercle de rayon $R$ en un cercle de rayon $kR$, de centre l'image du centre.`],
      solution: L`$r(\Omega)=\Omega$ puis $h(\Omega)$ a pour affixe $2(1+i)=2+2i$. L'image de $\Gamma$ est le cercle de centre $(2\,;2)$ et de rayon $2\times1=2$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`On considère le polynôme $P(x)=2x^3-3x^2-3x+2$.`, [
    q('1', 0.25, ['alg.1'], L`Calculer $P(2)$.`, {
      answer: nb(0),
      hints: [L`Remplace $x$ par 2.`],
      solution: L`$P(2)=16-12-6+2=0$ : 2 est racine de $P$.`,
    }),
    q('2', 0.75, ['alg.1'], L`Déterminer les réels $a$, $b$, $c$ tels que $P(x)=(x-2)(ax^2+bx+c)$.`, {
      answer: nbs(['$a=$', '$b=$', '$c=$'], [2, 1, -1]),
      hints: [L`Développe et identifie les coefficients de $x^3$, $x^2$ et la constante.`],
      solution: L`$(x-2)(ax^2+bx+c)=ax^3+(b-2a)x^2+(c-2b)x-2c$. On identifie : $a=2$, $b-4=-3$ donc $b=1$, $-2c=2$ donc $c=-1$ (et $c-2b=-3$ ✓).`,
    }),
    q('3', 0.75, ['alg.1'], L`Résoudre l'équation $P(x)=0$.`, {
      answer: nbs(['', '', ''], [-1, '1/2', 2], true),
      hints: [L`Résous $2x^2+x-1=0$ avec le discriminant.`],
      solution: L`$2x^2+x-1=0$ : $\Delta=9$, $x=\frac{-1\pm3}{4}$, soit $\frac12$ et $-1$. $S=\left\{-1\,;\frac12\,;2\right\}$.`,
    }),
    q('4', 0.75, ['alg.1', 'ana.3'], L`En déduire les solutions de l'équation $2e^{3x}-3e^{2x}-3e^{x}+2=0$.`, {
      answer: nbs(['', ''], ['-ln(2)', 'ln(2)'], true),
      hints: [L`Pose $X=e^x$ : l'équation devient $P(X)=0$ avec $X>0$.`],
      solution: L`Avec $X=e^x>0$ : $P(X)=0$ et $X\in\left\{\frac12\,;2\right\}$ ($-1$ est exclu). Donc $x=\ln\frac12=-\ln2$ ou $x=\ln2$.`,
    }),
    q('5', 0.5, ['alg.1'], L`Résoudre l'inéquation $P(x)\le0$.`, {
      answer: choix([L`$]-\infty\,;-1]\cup\left[\frac12\,;2\right]$`, L`$\left[-1\,;\frac12\right]\cup[2\,;+\infty[$`, L`$[-1\,;2]$`], 0),
      hints: [L`Dresse le tableau de signes de $(x-2)(2x^2+x-1)=(x-2)(x+1)(2x-1)$.`],
      solution: L`$P(x)=(x+1)(2x-1)(x-2)$ ; le tableau de signes donne $P(x)\le0$ sur $]-\infty\,;-1]\cup\left[\frac12\,;2\right]$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $]1\,;+\infty[$ par $f(x)=\dfrac{x^2-x+1}{x-1}$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.25, ['ana.1'], L`Vérifier que $f(x)=x+\dfrac{1}{x-1}$, puis déterminer la limite de $f$ en 1.`, {
        answer: choix([L`$+\infty$`, L`$-\infty$`, '1'], 0),
        hints: [L`Réduis $x+\frac1{x-1}$ au même dénominateur. Quand $x\to1^+$, $x-1\to0^+$.`],
        solution: L`$x+\dfrac1{x-1}=\dfrac{x(x-1)+1}{x-1}=\dfrac{x^2-x+1}{x-1}$. Quand $x\to1^+$, $\frac1{x-1}\to+\infty$ : $\lim f=+\infty$, la droite $x=1$ est asymptote.`,
      }),
      q('A.2', 0.75, ['ana.1', 'ana.6'], L`Montrer que $\mathcal C$ admet en $+\infty$ une asymptote oblique $\Delta$ ; donner son équation $y=\ldots$`, {
        answer: expr('x', { label: '$y=$' }),
        hints: [L`Calcule $f(x)-x$ et sa limite en $+\infty$.`],
        solution: L`$f(x)-x=\dfrac1{x-1}\to0$ en $+\infty$ : la droite $\Delta$ d'équation $y=x$ est asymptote à $\mathcal C$.`,
      }),
      q('A.3', 1, ['ana.2'], L`Montrer que $f'(x)=\dfrac{x(x-2)}{(x-1)^2}$.`, {
        answer: expr('x(x-2)/(x-1)^2', { domain: [1.5, 5], label: "$f'(x)=$" }),
        hints: [L`Dérive $x+\frac1{x-1}$, puis réduis au même dénominateur.`],
        solution: L`$f'(x)=1-\dfrac1{(x-1)^2}=\dfrac{(x-1)^2-1}{(x-1)^2}=\dfrac{(x-2)x}{(x-1)^2}$.`,
      }),
      q('A.4', 1, ['ana.6'], L`Dresser le tableau de variations de $f$ et donner son minimum.`, {
        answer: nb(3),
        hints: [L`Sur $]1\,;+\infty[$, $x>0$ : $f'(x)$ a le signe de $x-2$.`],
        solution: L`$f$ est décroissante sur $]1\,;2]$, croissante sur $[2\,;+\infty[$ ; son minimum est $f(2)=2+1=3$.`,
      }),
      q('A.5', 0.25, ['ana.6'], L`Étudier la position de $\mathcal C$ par rapport à $\Delta$.`, {
        answer: choix([L`$\mathcal C$ est au-dessus de $\Delta$`, L`$\mathcal C$ est au-dessous de $\Delta$`, L`$\mathcal C$ coupe $\Delta$ en $x=2$`], 0),
        hints: [L`Signe de $f(x)-x=\frac1{x-1}$ sur $]1\,;+\infty[$.`],
        solution: L`$f(x)-x=\frac1{x-1}>0$ : $\mathcal C$ est au-dessus de $\Delta$.`,
      }),
      q('A.6', 0.75, ['ana.2'], L`Déterminer une équation de la tangente à $\mathcal C$ au point d'abscisse 3. Donner $y=\ldots$`, {
        answer: expr('3/4*(x-3)+7/2', { label: '$y=$' }),
        hints: [L`Calcule $f(3)$ et $f'(3)$.`],
        solution: L`$f(3)=3+\frac12=\frac72$ et $f'(3)=\frac{3\times1}{4}=\frac34$ : $y=\frac34(x-3)+\frac72$.`,
      }),
      q('A.7', 0.5, ['ana.6'], L`Tracer $\Delta$, la tangente de la question A.6 et $\mathcal C$.`, {
        solution: L`Asymptote verticale $x=1$, asymptote oblique $\Delta$ : $y=x$ (courbe au-dessus), minimum $(2\,;3)$ avec tangente horizontale, tangente au point $\left(3\,;\frac72\right)$ de pente $\frac34$.`,
      }),
      q('B.1', 1, ['ana.4', 'ana.3'], L`Calculer l'aire, en unités d'aire, du domaine limité par $\mathcal C$, $\Delta$ et les droites $x=2$ et $x=1+e$.`, {
        answer: nb(1),
        hints: [L`L'aire vaut $\displaystyle\int_2^{1+e}\frac1{x-1}\,dx$.`],
        solution: L`$\mathcal A=\displaystyle\int_2^{1+e}\left(f(x)-x\right)dx=\left[\ln(x-1)\right]_2^{1+e}=\ln e-\ln1=1$ u.a.`,
      }),
      q('B.2', 0.5, ['ana.4', 'ana.1'], L`Pour $t>2$, on note $\mathcal A(t)$ l'aire entre $\mathcal C$ et $\Delta$ sur $[2\,;t]$. Quelle est la limite de $\mathcal A(t)$ en $+\infty$ ?`, {
        answer: choix([L`$+\infty$`, '1', '0'], 0),
        hints: [L`Exprime $\mathcal A(t)$ comme en B.1, avec $t$ à la place de $1+e$.`],
        solution: L`$\mathcal A(t)=\ln(t-1)\to+\infty$ : bien que $\mathcal C$ se rapproche de $\Delta$, l'aire entre elles est infinie.`,
      }),
      q('B.3', 0.75, ['ana.3'], L`Déterminer $t$ tel que $\mathcal A(t)=2$.`, {
        answer: nb('1+e^2'),
        hints: [L`Résous $\ln(t-1)=2$.`],
        solution: L`$\ln(t-1)=2\iff t-1=e^2\iff t=1+e^2\approx8{,}39$.`,
      }),
      q('C.1', 0.5, ['alg.4'], L`On définit la suite $(u_n)$ par $u_0=2$ et $u_{n+1}=f(u_n)$. Calculer $u_1$ et $u_2$.`, {
        answer: nbs(['$u_1=$', '$u_2=$'], [3, '7/2']),
        hints: [L`$u_1=f(2)$, puis $u_2=f(u_1)$.`],
        solution: L`$u_1=f(2)=3$ et $u_2=f(3)=\frac72$.`,
      }),
      q('C.2', 1, ['alg.4', 'ana.6'], L`Démontrer par récurrence que, pour tout $n$, $u_n$ existe et $u_n\ge2$.`, {
        solution: L`$u_0=2\ge2$. Si $u_n\ge2$, alors $u_n\in]1\,;+\infty[$, donc $u_{n+1}=f(u_n)$ existe et $f(u_n)\ge3\ge2$ (le minimum de $f$ est 3). La propriété est héréditaire.`,
      }),
      q('C.3', 0.5, ['alg.4'], L`Montrer que la suite $(u_n)$ est croissante.`, {
        solution: L`$u_{n+1}-u_n=f(u_n)-u_n=\dfrac1{u_n-1}>0$ car $u_n\ge2$.`,
      }),
      q('C.4', 1.25, ['alg.4', 'ana.1'], L`On suppose que $(u_n)$ converge vers un réel $\ell$. Montrer que c'est impossible ; en déduire la limite de $(u_n)$.`, {
        answer: choix([L`$+\infty$`, '3', '2'], 0),
        hints: [L`Si $u_n\to\ell$ (avec $\ell\ge2$), la continuité de $f$ donne $f(\ell)=\ell$.`],
        solution: L`Si $u_n\to\ell$, alors $\ell\ge2$ et, $f$ étant continue en $\ell$, $f(\ell)=\ell$, soit $\frac1{\ell-1}=0$ : impossible. La suite, croissante et non convergente, n'est pas majorée : elle tend vers $+\infty$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 7: 'Partie B : aires', 10: 'Partie C : une suite récurrente' },
  ),
])
