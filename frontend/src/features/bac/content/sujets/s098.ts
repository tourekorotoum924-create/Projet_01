import { L, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S098 = sujet(98, 'Bac blanc : puissance d’un point et axe radical de deux cercles, clé de contrôle modulo 97, densité 2e⁻ˣ sur [0 ; ln 2] et suites (1 + 1/n)ⁿ et (1 + 1/n)ⁿ⁺¹ encadrant e', 2, [
  partie('Exercice 1', 4, L`Dans un repère orthonormé d'origine $O$, on considère le cercle $\mathcal C$ de centre $\Omega(2\,;1)$ passant par $O$, et le point $P(6\,;4)$. Pour tout point $M$, on appelle puissance de $M$ par rapport à $\mathcal C$ le nombre $p(M)=M\Omega^2-r^2$, où $r$ est le rayon de $\mathcal C$.`, [
    q('1', 0.5, ['geo.5'], L`Démontrer que $\mathcal C$ a pour équation $x^2+y^2-4x-2y=0$.`, {
      hints: [L`Le rayon est $\Omega O$.`],
      solution: L`$r^2=\Omega O^2=5$ ; $(x-2)^2+(y-1)^2=5\iff x^2+y^2-4x-2y=0$.`,
    }),
    q('2', 0.5, ['geo.5', 'geo.1'], L`Démontrer que pour $M(x\,;y)$, $p(M)=x^2+y^2-4x-2y$. Calculer $p(P)$.`, {
      answer: nb(20),
      hints: [L`Développe $M\Omega^2$.`],
      solution: L`$M\Omega^2-5=(x-2)^2+(y-1)^2-5=x^2+y^2-4x-2y$. $p(P)=36+16-24-8=20$.`,
    }),
    q('3', 0.75, ['geo.5', 'geo.1'], L`La droite $(PO)$ recoupe $\mathcal C$ en un point $B$. Déterminer les coordonnées de $B$, puis vérifier que $\overrightarrow{PO}\cdot\overrightarrow{PB}=p(P)$.`, {
      answer: nbs(['$x_B=$', '$y_B=$'], ['48/13', '32/13']),
      hints: [L`$(PO)$ a pour équation $y=\frac23x$ ; remplace dans l'équation de $\mathcal C$.`],
      solution: L`$x^2+\frac49x^2-4x-\frac43x=0\iff\frac{13}9x^2-\frac{16}3x=0$ : $x=0$ (point $O$) ou $x=\frac{48}{13}$, $y=\frac{32}{13}$. $\overrightarrow{PO}=(-6\,;-4)$, $\overrightarrow{PB}=\left(-\frac{30}{13}\,;-\frac{20}{13}\right)$ : produit scalaire $\frac{180+80}{13}=20$.`,
    }),
    q('4', 0.5, ['geo.5', 'geo.1'], L`Soit $T$ un point de $\mathcal C$ tel que $(PT)$ soit tangente à $\mathcal C$. Démontrer que $PT^2=p(P)$ et donner $PT$.`, {
      answer: nb('2*sqrt(5)'),
      hints: [L`Le triangle $P T\Omega$ est rectangle en $T$.`],
      solution: L`Pythagore : $PT^2=P\Omega^2-\Omega T^2=p(P)=20$, $PT=2\sqrt5$.`,
    }),
    q('5', 0.75, ['geo.5'], L`Soit $\mathcal C'$ le cercle de centre $\Omega'(6\,;0)$ et de rayon 4. Démontrer que l'ensemble des points ayant la même puissance par rapport à $\mathcal C$ et à $\mathcal C'$ est une droite $\Delta$ (axe radical), dont on donnera l'équation réduite.`, {
      answer: expr('4*x-10', { label: '$y=$' }),
      hints: [L`Écris la puissance par rapport à $\mathcal C'$ sous la forme $x^2+y^2+\ldots$, puis égale les deux expressions.`],
      solution: L`$p'(M)=(x-6)^2+y^2-16=x^2+y^2-12x+20$. $p(M)=p'(M)\iff-4x-2y=-12x+20\iff y=4x-10$ : c'est une droite, perpendiculaire à $(\Omega\Omega')$.`,
    }),
    q('6', 0.5, ['geo.5'], L`Le point $P$ appartient-il à $\mathcal C'$ ? Les points communs à $\mathcal C$ et $\mathcal C'$ sont-ils sur $\Delta$ ? Justifier.`, {
      hints: [L`Calcule $P\Omega'$ ; un point commun aux deux cercles a une puissance nulle par rapport à chacun.`],
      solution: L`$P\Omega'=4$ : $P\in\mathcal C'$. Un point commun a une puissance nulle par rapport aux deux cercles : il est sur $\Delta$.`,
    }),
    q('7', 0.5, ['geo.5'], L`Déterminer les abscisses des points communs à $\mathcal C$ et $\mathcal C'$ (arrondies à $10^{-2}$).`, {
      answer: nbs(['$x_1$', '$x_2$'], ['2.19', '3.22'], true),
      hints: [L`Ils sont sur $\Delta$ : remplace $y$ par $4x-10$ dans l'équation de $\mathcal C$.`],
      solution: L`$x^2+(4x-10)^2-4x-2(4x-10)=0\iff17x^2-92x+120=0$, de discriminant 304 : $x=\frac{46\pm2\sqrt{19}}{17}$, soit environ 2,19 et 3,22.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Pour contrôler un numéro $N$, Binta lui ajoute une clé $K=97-r$, où $r$ est le reste de la division de $N$ par 97 (97 est premier).`, [
    q('1', 0.5, ['arith.5'], L`Démontrer que $10^2\equiv3\ [97]$ et en déduire le reste de $10^4$ dans la division par 97.`, {
      answer: nb(9),
      hints: [L`$100=97+3$.`],
      solution: L`$100=97+3$, donc $10^4\equiv3^2=9\ [97]$.`,
    }),
    q('2', 0.75, ['arith.5', 'arith.1'], L`Calculer le reste de 2 026 dans la division par 97, puis celui de $N=20\,262\,026$.`, {
      answer: nbs(['reste de 2 026', 'reste de $N$'], [86, 84]),
      hints: [L`$N=2\,026\times\left(10^4+1\right)$.`],
      solution: L`$2\,026=20\times97+86$. $N=2\,026(10^4+1)\equiv86\times10=860\equiv860-8\times97=84\ [97]$.`,
    }),
    q('3', 0.5, ['arith.5'], L`Donner la clé de $N$, et vérifier que $N+K$ est divisible par 97.`, {
      answer: nb(13),
      hints: [L`$K=97-r$.`],
      solution: L`$K=97-84=13$ ; $N+K\equiv84+13=97\equiv0\ [97]$.`,
    }),
    q('4', 0.75, ['arith.5', 'arith.3'], L`Un employé recopie $N$ en se trompant sur un seul chiffre. Démontrer que le reste change, donc que l'erreur est détectée.`, {
      hints: [L`L'erreur modifie $N$ de $d\times10^k$ avec $1\le|d|\le9$.`],
      solution: L`Le nombre recopié vaut $N+d\times10^k$ avec $1\le|d|\le9$. 97 est premier, ne divise ni $d$ ni $10^k$ : il ne divise pas $d\times10^k$ (Gauss, ou lemme d'Euclide), donc les restes diffèrent.`,
    }),
    q('5', 0.5, ['arith.5', 'arith.3'], L`Démontrer que l'échange de deux chiffres voisins distincts est lui aussi détecté.`, {
      hints: [L`Si $a$ (rang $k+1$) et $b$ (rang $k$) sont échangés, la différence vaut $(a-b)\left(10^{k+1}-10^k\right)$.`],
      solution: L`La différence vaut $9(a-b)10^k$, avec $1\le|a-b|\le9$ ; 97 premier ne divise ni 9, ni $a-b$, ni $10^k$ : elle n'est pas multiple de 97.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Soit $k$ un réel et $f$ la fonction définie sur $[0\,;\ln2]$ par $f(x)=ke^{-x}$. On veut que $f$ soit la densité d'une variable aléatoire $X$.`, [
    q('1', 0.5, ['alg.9', 'ana.4'], L`Déterminer $k$.`, {
      answer: nb(2),
      hints: [L`L'intégrale de $f$ sur $[0\,;\ln2]$ doit valoir 1.`],
      solution: L`$\int_0^{\ln2}ke^{-x}dx=k\left(1-\frac12\right)=\frac k2=1$ : $k=2$ (et $f\ge0$).`,
    }),
    q('2', 0.5, ['alg.9'], L`Calculer $P\left(X\le\ln\frac32\right)$.`, {
      answer: nb('2/3'),
      hints: [L`$P(X\le t)=2\left(1-e^{-t}\right)$.`],
      solution: L`$2\left(1-\frac23\right)=\frac23$.`,
    }),
    q('3', 0.5, ['alg.9', 'ana.3'], L`Déterminer la médiane $m$ de $X$, c'est-à-dire le réel tel que $P(X\le m)=\frac12$.`, {
      answer: nb('ln(4/3)'),
      hints: [L`Résous $2\left(1-e^{-m}\right)=\frac12$.`],
      solution: L`$1-e^{-m}=\frac14\iff e^{-m}=\frac34\iff m=\ln\frac43\approx0{,}288$.`,
    }),
    q('4', 0.5, ['alg.9', 'ana.4'], L`Calculer l'espérance $E(X)=\displaystyle\int_0^{\ln2}2xe^{-x}\,dx$. Comparer à la médiane.`, {
      answer: nb('1-ln(2)'),
      hints: [L`Intégration par parties avec $u=x$.`],
      solution: L`$\int_0^{\ln2}2xe^{-x}dx=2\left[-(x+1)e^{-x}\right]_0^{\ln2}=2\left(1-\frac{\ln2+1}2\right)=1-\ln2\approx0{,}307$, un peu plus que la médiane.`,
    }),
    q('5', 0.5, ['alg.9', 'ana.6'], L`Exprimer la fonction de répartition $F(t)=P(X\le t)$ pour $t\in[0\,;\ln2]$, et la tracer sur $\mathbb R$ (elle vaut 0 avant 0 et 1 après $\ln2$).`, {
      hints: [L`$F(t)=\int_0^t2e^{-x}dx$.`],
      solution: L`$F(t)=2\left(1-e^{-t}\right)$ sur $[0\,;\ln2]$, croissante et concave, de $F(0)=0$ à $F(\ln2)=1$ ; $F=0$ sur $]-\infty\,;0]$ et $F=1$ sur $[\ln2\,;+\infty[$ ; la médiane se lit en $F(m)=\frac12$.`,
    }),
    q('6', 0.5, ['alg.9', 'ana.4'], L`À l'aide de deux intégrations par parties, calculer $E\left(X^2\right)=\displaystyle\int_0^{\ln2}2x^2e^{-x}\,dx$ (arrondi à $10^{-3}$), puis la variance de $X$.`, {
      answer: nbs(['$E(X^2)$', '$V(X)$'], ['0.133', '0.039']),
      hints: [L`Pose $u=x^2$, $v'=e^{-x}$ ; la seconde intégration par parties est celle de la question 4.`],
      solution: L`$E(X^2)=2\left[-(x^2+2x+2)e^{-x}\right]_0^{\ln2}=4-\left((\ln2)^2+2\ln2+2\right)=2-2\ln2-(\ln2)^2\approx0{,}133$. $V(X)=E(X^2)-E(X)^2\approx0{,}133-0{,}094\approx0{,}039$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $]0\,;+\infty[$ par $f(x)=\left(1+\dfrac1x\right)^x=e^{x\ln\left(1+\frac1x\right)}$, et pour $n\ge1$ les suites $u_n=\left(1+\frac1n\right)^n$ et $v_n=\left(1+\frac1n\right)^{n+1}$.`,
    [
      q('A.1', 1, ['ana.4', 'ana.3'], L`Soit $x>0$. En écrivant $\ln\left(1+\dfrac1x\right)=\displaystyle\int_x^{x+1}\dfrac{dt}t$, démontrer que $\dfrac1{x+1}<\ln\left(1+\dfrac1x\right)<\dfrac1x$.`, {
        hints: [L`Sur $[x\,;x+1]$, encadre $\frac1t$ entre $\frac1{x+1}$ et $\frac1x$, puis intègre.`],
        solution: L`$\int_x^{x+1}\frac{dt}t=\ln(x+1)-\ln x=\ln\left(1+\frac1x\right)$. Pour $t\in\,]x\,;x+1[$, $\frac1{x+1}<\frac1t<\frac1x$ ; en intégrant sur un intervalle de longueur 1 (fonctions continues, inégalités strictes sauf aux bornes) : $\frac1{x+1}<\ln\left(1+\frac1x\right)<\frac1x$.`,
      }),
      q('A.2', 0.75, ['ana.2'], L`On pose $g(x)=\ln\left(1+\dfrac1x\right)-\dfrac1{x+1}$. Démontrer que $f'(x)=f(x)\,g(x)$ et en déduire le sens de variation de $f$.`, {
        hints: [L`Dérive $x\ln\left(1+\frac1x\right)$ comme un produit.`],
        solution: L`$\left(x\ln\left(1+\frac1x\right)\right)'=\ln\left(1+\frac1x\right)+x\times\frac{-1/x^2}{1+1/x}=\ln\left(1+\frac1x\right)-\frac1{x+1}=g(x)$, d'où $f'=fg>0$ d'après A.1 : $f$ est strictement croissante.`,
      }),
      q('A.3', 0.75, ['ana.1', 'ana.3'], L`En posant $h=\frac1x$, déterminer la limite de $f$ en $+\infty$.`, {
        answer: nb('e'),
        hints: [L`$\frac{\ln(1+h)}h\to1$ quand $h\to0$ (nombre dérivé).`],
        solution: L`$x\ln\left(1+\frac1x\right)=\frac{\ln(1+h)}h\to\ln'(1)=1$, donc $f(x)\to e$ : asymptote $y=e$.`,
      }),
      q('A.4', 0.5, ['ana.1', 'ana.3'], L`Déterminer la limite de $f$ en $0^+$.`, {
        answer: nb(1),
        hints: [L`$x\ln\left(1+\frac1x\right)=x\ln(x+1)-x\ln x$.`],
        solution: L`$x\ln(x+1)\to0$ et $x\ln x\to0$ : l'exposant tend vers 0 et $f\to1$.`,
      }),
      q('A.5', 0.5, ['ana.6'], L`Tracer la courbe de $f$ et son asymptote.`, {
        solution: L`La courbe part du point $(0\,;1)$ (non atteint), croît en passant par $(1\,;2)$ et $(10\,;2{,}59)$, et s'approche de la droite $y=e$ par-dessous.`,
      }),
      q('A.6', 0.75, ['ana.3', 'ana.6'], L`Démontrer que $\ln(1+t)\ge t-\dfrac{t^2}2$ pour tout $t\ge0$, et en déduire que $u_n\ge e^{1-\frac1{2n}}$ pour tout $n\ge1$.`, {
        hints: [L`Étudie $k(t)=\ln(1+t)-t+\frac{t^2}2$ ; puis prends $t=\frac1n$ et multiplie par $n$.`],
        solution: L`$k'(t)=\frac1{1+t}-1+t=\frac{t^2}{1+t}\ge0$ et $k(0)=0$ : $k\ge0$. Avec $t=\frac1n$ : $n\ln\left(1+\frac1n\right)\ge1-\frac1{2n}$, d'où $u_n\ge e^{1-\frac1{2n}}$ par croissance de l'exponentielle.`,
      }),
      q('B.1', 0.75, ['ana.2', 'ana.3'], L`Soit $\varphi(x)=(x+1)\ln\left(1+\frac1x\right)$. Démontrer que $\varphi'(x)=\ln\left(1+\frac1x\right)-\frac1x<0$, et que $\varphi(x)\to1$ en $+\infty$. En déduire que $(v_n)$ est décroissante et converge vers $e$.`, {
        hints: [L`Dérive $(x+1)\ln\left(1+\frac1x\right)$ comme un produit, puis utilise A.1.`],
        solution: L`$\varphi'(x)=\ln\left(1+\frac1x\right)+(x+1)\left(\frac1{x+1}-\frac1x\right)=\ln\left(1+\frac1x\right)-\frac1x<0$ d'après A.1. $\varphi(x)=x\ln\left(1+\frac1x\right)+\ln\left(1+\frac1x\right)\to1+0$. Donc $v_n=e^{\varphi(n)}$ décroît et tend vers $e$.`,
      }),
      q('B.2', 0.75, ['alg.4'], L`Démontrer que $(u_n)$ et $(v_n)$ sont adjacentes et que $u_n\le e\le v_n$ pour tout $n\ge1$.`, {
        hints: [L`$u_n=f(n)$ ; calcule $v_n-u_n$.`],
        solution: L`$u_n=f(n)$ est croissante (A.2), $(v_n)$ décroissante, et $v_n-u_n=\frac{u_n}n\le\frac{v_1}n=\frac4n\to0$ : elles sont adjacentes, de limite commune $e$, d'où $u_n\le e\le v_n$.`,
      }),
      q('B.3', 0.5, ['alg.4'], L`Calculer $u_{10}$ et $v_{10}$ (arrondis à $10^{-3}$).`, {
        answer: nbs(['$u_{10}$', '$v_{10}$'], ['2.594', '2.853']),
        hints: [L`$u_{10}=1{,}1^{10}$.`],
        solution: L`$u_{10}=1{,}1^{10}\approx2{,}594$ et $v_{10}=1{,}1^{11}\approx2{,}853$ : $2{,}594\le e\le2{,}853$.`,
      }),
      q('B.4', 0.75, ['alg.4'], L`En utilisant $v_n-u_n=\frac{u_n}n<\frac3n$, déterminer un entier $n$ pour lequel l'encadrement $u_n\le e\le v_n$ a une amplitude inférieure à $10^{-2}$ (le plus petit que garantit cette majoration).`, {
        answer: nb(300),
        hints: [L`$u_n<e<3$.`],
        solution: L`$\frac3n\le10^{-2}\iff n\ge300$ : $n=300$ convient (la convergence est lente).`,
      }),
      q('B.5', 0.5, ['alg.4', 'ana.3'], L`En déduire que $0\le e-u_n\le\dfrac e{2n}$. Pour quel rang cette majoration garantit-elle $e-u_n\le10^{-2}$ ?`, {
        answer: nb(136),
        hints: [L`$e-u_n\le e\left(1-e^{-\frac1{2n}}\right)$ et $1-e^{-s}\le s$.`],
        solution: L`$e-u_n\le e-e^{1-\frac1{2n}}=e\left(1-e^{-\frac1{2n}}\right)\le\frac e{2n}$ (car $e^{-s}\ge1-s$). $\frac e{2n}\le10^{-2}\iff n\ge50e\approx135{,}9$ : $n=136$.`,
      }),
      q('C.1', 1, ['alg.4', 'arith.1'], L`Démontrer que pour tout $n\ge1$ : $u_1u_2\cdots u_n=\dfrac{(n+1)^n}{n!}$ et $v_1v_2\cdots v_n=\dfrac{(n+1)^{n+1}}{n!}$.`, {
        hints: [L`$u_k=\frac{(k+1)^k}{k^k}$ ; raisonne par récurrence, ou observe les simplifications.`],
        solution: L`Par récurrence : vrai pour $n=1$ ($2$ et $4$). Si $u_1\cdots u_n=\frac{(n+1)^n}{n!}$, alors $u_1\cdots u_{n+1}=\frac{(n+1)^n}{n!}\cdot\frac{(n+2)^{n+1}}{(n+1)^{n+1}}=\frac{(n+2)^{n+1}}{(n+1)!}$. Même calcul pour les $v_k=\frac{(k+1)^{k+1}}{k^{k+1}}$.`,
      }),
      q('C.2', 0.75, ['alg.4', 'ana.3'], L`En déduire que $\left(\dfrac{n+1}e\right)^n<n!<\dfrac{(n+1)^{n+1}}{e^n}$ pour tout $n\ge1$.`, {
        hints: [L`Multiplie les inégalités strictes $u_k<e<v_k$ pour $k=1,\dots,n$.`],
        solution: L`Les inégalités sont strictes ($u_k<u_{k+1}\le e$, idem pour $v_k$). En multipliant ces nombres positifs : $\frac{(n+1)^n}{n!}<e^n<\frac{(n+1)^{n+1}}{n!}$, ce qui donne l'encadrement.`,
      }),
      q('C.3', 0.75, ['alg.4', 'ana.1'], L`En déduire la limite de $\dfrac{\sqrt[n]{n!}}n$.`, {
        answer: nb('1/e'),
        hints: [L`Élève l'encadrement à la puissance $\frac1n$ puis divise par $n$ ; $(n+1)^{1/n}\to1$.`],
        solution: L`$\frac{n+1}{en}<\frac{(n!)^{1/n}}n<\frac{(n+1)^{1+1/n}}{en}$ ; $(n+1)^{1/n}=e^{\frac{\ln(n+1)}n}\to1$ : les deux bornes tendent vers $\frac1e$.`,
      }),
    ],
    { 0: 'Partie A : la fonction (1 + 1/x)ˣ', 6: 'Partie B : deux suites adjacentes', 11: 'Partie C : un encadrement de n!' },
  ),
])
