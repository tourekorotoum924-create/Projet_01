import { L, choix, cx, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S024 = sujet(24, 'Bac blanc : homothétie et rotation, lancers francs, bases de numération et la solution de x + ln x = 0', 2, [
  partie('Exercice 1', 4, L`Le plan complexe est rapporté à un repère orthonormé direct. On considère la transformation $f$ d'écriture complexe $z'=-2z+3i$ et la rotation $r$ de centre $O$ et d'angle $\frac\pi2$.`, [
    q('1', 0.75, ['geo.2'], L`Préciser la nature de $f$ et l'affixe $\omega$ de son centre.`, {
      answer: cx(0, 1),
      hints: [L`$z'=az+b$ avec $a$ réel différent de 1 : c'est une homothétie de rapport $a$ ; son centre est l'unique point invariant.`],
      solution: L`$f$ est l'homothétie de rapport $-2$ ; son centre vérifie $\omega=-2\omega+3i$, soit $\omega=i$.`,
    }),
    q('2', 0.5, ['geo.2', 'alg.2'], L`Déterminer l'affixe de l'image par $f$ du point $A$ d'affixe $1+i$.`, {
      answer: cx(-2, 1),
      hints: [L`Remplace $z$ par $1+i$.`],
      solution: L`$-2(1+i)+3i=-2+i$.`,
    }),
    q('3', 1, ['geo.2', 'alg.3'], L`Déterminer l'écriture complexe de $g=r\circ f$. Montrer que $g$ est une similitude directe de rapport 2 et donner son angle (argument principal).`, {
      answer: nb('-pi/2'),
      hints: [L`$r$ : $z\mapsto iz$. Écris $-2i$ sous forme exponentielle.`],
      solution: L`$g$ : $z'=i(-2z+3i)=-2iz-3$. Or $-2i=2e^{-i\pi/2}$ : $g$ est la similitude directe de rapport 2 et d'angle $-\frac\pi2$.`,
    }),
    q('4', 1, ['geo.2', 'alg.2'], L`Déterminer l'affixe du centre de $g$ sous forme algébrique.`, {
      answer: cx('-3/5', '6/5'),
      hints: [L`Résous $z=-2iz-3$, puis multiplie par le conjugué du dénominateur.`],
      solution: L`$z(1+2i)=-3\iff z=\dfrac{-3}{1+2i}=\dfrac{-3(1-2i)}5=-\dfrac35+\dfrac65i$.`,
    }),
    q('5', 0.75, ['geo.2', 'geo.5'], L`Déterminer l'image par $g$ du cercle $\Gamma$ de centre $O$ et de rayon 1 : donner l'abscisse de son centre et son rayon. Justifier.`, {
      answer: nbs(['abscisse du centre', 'rayon'], [-3, 2]),
      hints: [L`$|g(z)-g(0)|=|-2i|\times|z-0|$.`],
      solution: L`$g(z)-g(0)=-2iz$, donc $|z'-(-3)|=2|z|$. Si $|z|=1$, $z'$ est sur le cercle de centre $-3$ et de rayon 2 ; réciproquement, tout point de ce cercle est l'image d'un point de $\Gamma$ ($g$ est bijective). L'image est le cercle de centre $(-3\,;0)$ et de rayon 2.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Au basket, Kamissa réussit chaque lancer franc avec la probabilité 0,7, indépendamment des autres. Elle tire 8 lancers francs ; on note $X$ le nombre de réussites. Les résultats seront arrondis à $10^{-4}$.`, [
    q('1', 0.75, ['alg.7'], L`Justifier que $X$ suit une loi binomiale et calculer $P(X=8)$.`, {
      answer: nb('0.7^8'),
      hints: [L`8 épreuves de Bernoulli indépendantes de paramètre 0,7.`],
      solution: L`$X\sim\mathcal B(8\,;0{,}7)$ et $P(X=8)=0{,}7^8\approx0{,}0576$.`,
    }),
    q('2', 0.75, ['alg.7'], L`Calculer la probabilité qu'elle réussisse au moins 7 lancers.`, {
      answer: nb('8*0.7^7*0.3+0.7^8'),
      hints: [L`$P(X\ge7)=P(X=7)+P(X=8)$, avec $P(X=7)=\binom87\,0{,}7^7\times0{,}3$.`],
      solution: L`$P(X\ge7)=8\times0{,}7^7\times0{,}3+0{,}7^8\approx0{,}1977+0{,}0576=0{,}2553$.`,
    }),
    q('3', 0.5, ['alg.7'], L`Calculer $E(X)$.`, {
      answer: nb('5.6'),
      hints: [L`$E(X)=np$.`],
      solution: L`$E(X)=8\times0{,}7=5{,}6$.`,
    }),
    q('4', 1, ['alg.7', 'ana.3'], L`Combien de lancers doit-elle tirer au minimum pour que la probabilité de réussir au moins un lancer soit supérieure ou égale à 0,999 ?`, {
      answer: nb(6),
      hints: [L`Résous $1-0{,}3^n\ge0{,}999$ à l'aide du logarithme (attention au signe de $\ln0{,}3$).`],
      solution: L`$0{,}3^n\le0{,}001\iff n\ln0{,}3\le\ln0{,}001\iff n\ge\dfrac{\ln0{,}001}{\ln0{,}3}\approx5{,}74$ (on divise par $\ln0{,}3<0$). Il faut au moins 6 lancers.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Questions de numération (les questions sont indépendantes).`, [
    q('1', 0.5, ['arith.7'], L`Écrire 345 en base 8.`, {
      answer: nb(531),
      hints: [L`$8^2=64$ : cherche combien de fois 64 est contenu dans 345.`],
      solution: L`$345=5\times64+3\times8+1$, donc $345=\overline{531}_8$.`,
    }),
    q('2', 0.5, ['arith.7'], L`Écrire en base 10 le nombre $\overline{1011011}_2$.`, {
      answer: nb(91),
      hints: [L`Additionne les puissances de 2 correspondant aux chiffres 1.`],
      solution: L`$64+16+8+2+1=91$.`,
    }),
    q('3', 1, ['arith.7', 'arith.1'], L`Déterminer les entiers de trois chiffres qui s'écrivent $\overline{a4b}$ en base 10 et sont divisibles par 45.`, {
      answer: nbs(['', ''], [540, 945], true),
      hints: [L`$45=5\times9$ avec $\operatorname{PGCD}(5,9)=1$ : critère de divisibilité par 5 pour $b$, par 9 pour la somme des chiffres.`],
      solution: L`Divisible par 5 : $b\in\{0,5\}$. Par 9 : $a+4+b\equiv0\ [9]$. Si $b=0$, $a=5$ : 540. Si $b=5$, $a=9$ : 945.`,
    }),
    q('4', 0.5, ['arith.7', 'alg.1'], L`Déterminer la base $b$ dans laquelle $\left(\overline{13}_b\right)^2=\overline{171}_b$.`, {
      answer: nb(8),
      hints: [L`$(b+3)^2=b^2+7b+1$, avec $b>7$ puisque le chiffre 7 apparaît.`],
      solution: L`$b^2+6b+9=b^2+7b+1\iff b=8$, qui convient ($8>7$). Vérification : $11^2=121=64+56+1$.`,
    }),
    q('5', 0.5, ['arith.7', 'arith.5'], L`Démontrer qu'un entier naturel est divisible par 7 si et seulement si la somme de ses chiffres en base 8 est divisible par 7. Vérifier sur $345=\overline{531}_8$.`, {
      solution: L`$8\equiv1\ [7]$, donc $8^k\equiv1\ [7]$ et $n=\sum a_k8^k\equiv\sum a_k\ [7]$ : $n$ et la somme de ses chiffres ont le même reste modulo 7. Pour 345 : $5+3+1=9\equiv2\ [7]$ et $345=7\times49+2$ ; 345 n'est pas divisible par 7.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $h$ définie sur $]0\,;+\infty[$ par $h(x)=x+\ln x$, puis la fonction $f$ définie sur $]0\,;+\infty[$ par $f(x)=\dfrac{x^2}2+x\ln x-x$.`,
    [
      q('A.1', 0.75, ['ana.1', 'ana.6'], L`Étudier les variations de $h$ et ses limites aux bornes de son ensemble de définition.`, {
        solution: L`$h'(x)=1+\frac1x>0$ : $h$ est strictement croissante. $\lim_{0^+}h=-\infty$ et $\lim_{+\infty}h=+\infty$.`,
      }),
      q('A.2', 1.5, ['ana.1'], L`Montrer que l'équation $h(x)=0$ admet une unique solution $\alpha$, et que $0{,}56<\alpha<0{,}57$. Donner une valeur approchée de $\alpha$ à $10^{-3}$ près.`, {
        answer: nb('0.567'),
        hints: [L`Théorème de la bijection (valeurs intermédiaires + stricte monotonie) ; calcule $h(0{,}56)$ et $h(0{,}57)$.`],
        solution: L`$h$ est continue et strictement croissante de $]0\,;+\infty[$ sur $\mathbb R$, qui contient 0 : $h(x)=0$ a une unique solution $\alpha$. $h(0{,}56)\approx-0{,}020<0$ et $h(0{,}57)\approx0{,}008>0$, donc $0{,}56<\alpha<0{,}57$ ; plus précisément $\alpha\approx0{,}567$.`,
      }),
      q('A.3', 0.5, ['ana.6'], L`En déduire le signe de $h(x)$ selon les valeurs de $x$.`, {
        solution: L`$h$ étant croissante : $h(x)<0$ sur $]0\,;\alpha[$, $h(\alpha)=0$, $h(x)>0$ sur $]\alpha\,;+\infty[$.`,
      }),
      q('B.1', 0.25, ['ana.1', 'ana.3'], L`Déterminer la limite de $f$ en 0.`, {
        answer: nb(0),
        hints: [L`$\lim_{x\to0}x\ln x=0$.`],
        solution: L`$\frac{x^2}2\to0$, $x\ln x\to0$ et $x\to0$ : $\lim_{0}f=0$.`,
      }),
      q('B.2', 0.5, ['ana.1', 'ana.3'], L`Déterminer la limite de $f$ en $+\infty$.`, {
        answer: choix([L`$+\infty$`, '0', L`$-\infty$`], 0),
        hints: [L`Écris $f(x)=x\left(\frac x2+\ln x-1\right)$.`],
        solution: L`$f(x)=x\left(\frac x2+\ln x-1\right)$ : produit de deux facteurs tendant vers $+\infty$.`,
      }),
      q('B.3', 0.5, ['ana.2', 'ana.3'], L`Calculer $f'(x)$ et l'exprimer à l'aide de $h$.`, {
        answer: expr('x+ln(x)', { domain: [0.3, 4], label: "$f'(x)=$" }),
        hints: [L`$(x\ln x)'=\ln x+1$.`],
        solution: L`$f'(x)=x+\ln x+1-1=x+\ln x=h(x)$.`,
      }),
      q('B.4', 1.25, ['ana.6', 'ana.3'], L`Dresser le tableau de variations de $f$. En utilisant $\ln\alpha=-\alpha$, montrer que $f(\alpha)=-\dfrac{\alpha(\alpha+2)}2$, puis en donner une valeur approchée à $10^{-3}$ près.`, {
        answer: nb('-0.728'),
        hints: [L`Remplace $\ln\alpha$ par $-\alpha$ dans $f(\alpha)$, puis prends pour $\alpha$ la valeur approchée $0{,}5671$ (calculatrice).`],
        solution: L`$f$ décroît sur $]0\,;\alpha]$ et croît sur $[\alpha\,;+\infty[$. $f(\alpha)=\frac{\alpha^2}2-\alpha^2-\alpha=-\frac{\alpha^2}2-\alpha=-\frac{\alpha(\alpha+2)}2\approx-0{,}728$.`,
      }),
      q('B.5', 1.25, ['ana.4'], L`Calculer $\displaystyle\int_1^ef(x)\,dx$ (on pourra utiliser une intégration par parties pour $\displaystyle\int_1^ex\ln x\,dx$).`, {
        answer: nb('(e^3-1)/6+(3-e^2)/4'),
        hints: [L`Pour $\displaystyle\int_1^ex\ln x\,dx$, pose $u=\ln x$ et $v'=x$.`],
        solution: L`$\displaystyle\int_1^e\frac{x^2}2=\frac{e^3-1}6$, $\displaystyle\int_1^ex\ln x=\left[\frac{x^2}2\ln x\right]_1^e-\int_1^e\frac x2=\frac{e^2+1}4$, $\displaystyle\int_1^ex=\frac{e^2-1}2$. Total : $\frac{e^3-1}6+\frac{3-e^2}4\approx2{,}08$.`,
      }),
      q('B.6', 0.5, ['ana.6'], L`Tracer la courbe de $f$ sur $]0\,;3]$.`, {
        solution: L`La courbe part de l'origine (limite 0), descend jusqu'au minimum $(\alpha\,;f(\alpha))\approx(0{,}57\,;-0{,}73)$, puis croît ; elle recoupe l'axe des abscisses entre 1 et 2 ($f(1)=-\frac12$, $f(2)=2\ln2>0$).`,
      }),
      q('C.1', 0.5, ['ana.3'], L`On pose $\varphi(x)=e^{-x}$. Montrer que $\varphi(\alpha)=\alpha$.`, {
        solution: L`$\ln\alpha=-\alpha$ donne $\alpha=e^{-\alpha}=\varphi(\alpha)$.`,
      }),
      q('C.2', 0.25, ['alg.4'], L`On définit la suite $(u_n)$ par $u_0=0{,}5$ et $u_{n+1}=\varphi(u_n)$. Calculer $u_1$ (valeur exacte).`, {
        answer: nb('e^(-0.5)'),
        hints: [L`$u_1=e^{-u_0}$.`],
        solution: L`$u_1=e^{-0{,}5}\approx0{,}6065$.`,
      }),
      q('C.3', 1, ['alg.4', 'ana.2'], L`On admet que, pour tout $n$, $u_n\in\left[\frac12\,;1\right]$. Montrer que $|u_{n+1}-\alpha|\le e^{-1/2}|u_n-\alpha|$.`, {
        solution: L`Sur $\left[\frac12\,;1\right]$, $|\varphi'(x)|=e^{-x}\le e^{-1/2}$. D'après l'inégalité des accroissements finis appliquée entre $u_n$ et $\alpha$ (tous deux dans cet intervalle), $|\varphi(u_n)-\varphi(\alpha)|\le e^{-1/2}|u_n-\alpha|$, soit $|u_{n+1}-\alpha|\le e^{-1/2}|u_n-\alpha|$.`,
      }),
      q('C.4', 1.25, ['alg.4', 'ana.3'], L`En déduire que $|u_n-\alpha|\le\dfrac12e^{-n/2}$, que $(u_n)$ converge vers $\alpha$, et déterminer le plus petit $n$ tel que $\dfrac12e^{-n/2}<10^{-3}$.`, {
        answer: nb(13),
        hints: [L`Par récurrence, avec $|u_0-\alpha|\le\frac12$ ; puis résous $e^{-n/2}<0{,}002$.`],
        solution: L`Récurrence : $|u_0-\alpha|=|0{,}5-\alpha|\le\frac12$ ; si $|u_n-\alpha|\le\frac12e^{-n/2}$, alors $|u_{n+1}-\alpha|\le e^{-1/2}\times\frac12e^{-n/2}=\frac12e^{-(n+1)/2}$. Comme $e^{-n/2}\to0$, $u_n\to\alpha$. $e^{-n/2}<0{,}002\iff n>2\ln500\approx12{,}4$ : $n=13$, et $u_{13}$ est une valeur approchée de $\alpha$ à $10^{-3}$ près.`,
      }),
    ],
    { 0: 'Partie A : une fonction auxiliaire', 3: 'Partie B : étude de f', 9: 'Partie C : approximation de α' },
  ),
])
