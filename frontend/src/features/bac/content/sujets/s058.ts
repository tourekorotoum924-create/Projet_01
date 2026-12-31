import { L, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S058 = sujet(58, 'Bac blanc : p⁴ − 1 divisible par 240, dé truqué en progression arithmétique, ellipse paramétrée et équation y′ + y = 1/(1 + eˣ)', 2, [
  partie('Exercice 1', 4, L`Soit $p$ un nombre premier supérieur ou égal à 7. On veut démontrer que $p^4-1$ est divisible par 240.`, [
    q('1', 1, ['arith.4', 'arith.1'], L`Démontrer que $p^2-1=(p-1)(p+1)$ est divisible par 8.`, {
      solution: L`$p$ est impair, donc $p-1$ et $p+1$ sont deux entiers pairs consécutifs : l'un d'eux est multiple de 4. Leur produit est donc divisible par $2\times4=8$.`,
    }),
    q('2', 0.5, ['arith.4', 'arith.1'], L`Démontrer que $p^2-1$ est divisible par 3.`, {
      solution: L`Parmi les trois entiers consécutifs $p-1$, $p$, $p+1$, l'un est multiple de 3. Ce n'est pas $p$, premier et différent de 3. Donc 3 divise $p-1$ ou $p+1$.`,
    }),
    q('3', 0.75, ['arith.1', 'arith.4'], L`En écrivant $p^4-1=(p^2-1)(p^2+1)$, démontrer que $p^4-1$ est divisible par 16.`, {
      hints: [L`Quelle est la parité de $p^2+1$ ?`],
      solution: L`$p$ est impair, donc $p^2+1$ est pair : $p^2+1=2k$. Avec $p^2-1=8m$ (question 1), $p^4-1=16mk$.`,
    }),
    q('4', 0.75, ['arith.4', 'arith.5'], L`À l'aide du petit théorème de Fermat, démontrer que 5 divise $p^4-1$. Le résultat reste-t-il vrai pour $p=5$ ?`, {
      solution: L`5 est premier et ne divise pas $p$ (premier, différent de 5) : $p^4\equiv1\ [5]$. Pour $p=5$, $5^4-1=624$ n'est pas divisible par 5 : c'est pourquoi on a supposé $p\ge7$ (2 et 3 sont exclus par les questions 1 et 2).`,
    }),
    q('5', 0.5, ['arith.3'], L`En déduire que 240 divise $p^4-1$.`, {
      solution: L`16, 3 et 5 divisent $p^4-1$ (3 divise $p^2-1$) et sont premiers entre eux deux à deux : par le théorème de Gauss appliqué deux fois, $16\times3\times5=240$ divise $p^4-1$.`,
    }),
    q('6', 0.5, ['arith.5'], L`Le nombre 2 027 est premier (on l'admet). Donner le reste de $2\,027^4$ dans la division par 240, puis démontrer que 240 divise $p^4-q^4$ pour tous nombres premiers $p,q\ge7$.`, {
      answer: nb(1),
      hints: [L`Utilise la question 5.`],
      solution: L`$2\,027^4\equiv1\ [240]$ : le reste est 1. De même $p^4\equiv q^4\equiv1$, donc $p^4-q^4\equiv0\ [240]$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Un dé à six faces est truqué : les probabilités $p_1,\dots,p_6$ d'obtenir les faces $1,\dots,6$ forment une suite arithmétique, et $p_6=3p_1$. On note $X$ le numéro obtenu.`, [
    q('1', 0.75, ['alg.7', 'alg.4'], L`Démontrer que $p_k=\dfrac{2k+3}{60}$ pour $k=1,\dots,6$. Donner $p_6$.`, {
      answer: nb('0.25'),
      hints: [L`Écris $p_k=p_1+(k-1)r$ ; utilise $p_6=3p_1$, puis la somme des probabilités.`],
      solution: L`$p_1+5r=3p_1$ donne $r=\frac{2p_1}5$. $\sum p_k=6p_1+15r=12p_1=1$ : $p_1=\frac1{12}=\frac5{60}$, $r=\frac1{30}=\frac2{60}$, d'où $p_k=\frac{5+2(k-1)}{60}=\frac{2k+3}{60}$. $p_6=\frac{15}{60}=\frac14$.`,
    }),
    q('2', 0.5, ['alg.7'], L`Calculer la probabilité d'obtenir un numéro pair.`, {
      answer: nb('0.55'),
      hints: [L`Additionne $p_2$, $p_4$ et $p_6$.`],
      solution: L`$\frac{7+11+15}{60}=\frac{33}{60}=0{,}55$.`,
    }),
    q('3', 0.75, ['alg.7'], L`Calculer l'espérance et la variance de $X$.`, {
      answer: nbs(['$E(X)=$', '$V(X)=$'], ['49/12', '371/144']),
      hints: [L`$\sum k=21$, $\sum k^2=91$, $\sum k^3=441$ pour $k$ de 1 à 6.`],
      solution: L`$E(X)=\frac{2\times91+3\times21}{60}=\frac{245}{60}=\frac{49}{12}$. $E(X^2)=\frac{2\times441+3\times91}{60}=\frac{1155}{60}=\frac{77}4$, d'où $V(X)=\frac{77}4-\frac{2401}{144}=\frac{371}{144}\approx2{,}58$.`,
    }),
    q('4', 1, ['alg.7', 'ana.3'], L`On lance ce dé $n$ fois de suite, de façon indépendante. Déterminer le plus petit entier $n$ tel que la probabilité d'obtenir au moins un 6 dépasse 0,9.`, {
      answer: nb(9),
      hints: [L`Passe à l'événement contraire, puis au logarithme ; vérifie ensuite la valeur obtenue avec soin.`],
      solution: L`$1-\left(\frac34\right)^n\ge0{,}9\iff n\ln\frac34\le\ln0{,}1\iff n\ge\frac{\ln0{,}1}{\ln0{,}75}\approx8{,}004$ (on divise par $\ln0{,}75<0$). Donc $n=9$ : en effet $0{,}75^8\approx0{,}1001>0{,}1$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Dans un repère orthonormé, on considère l'ellipse $\mathcal E$ d'équation $\dfrac{x^2}{25}+\dfrac{y^2}{16}=1$.`, [
    q('1', 0.5, ['geo.6'], L`Préciser les foyers et l'excentricité de $\mathcal E$.`, {
      answer: nb('0.6'),
      hints: [L`$c^2=a^2-b^2$.`],
      solution: L`$a=5$, $b=4$, $c=3$ : foyers $F(3\,;0)$, $F'(-3\,;0)$ ; $e=\frac35$.`,
    }),
    q('2', 0.5, ['geo.6'], L`Vérifier que, pour tout réel $t$, le point $M(5\cos t\,;4\sin t)$ appartient à $\mathcal E$. Donner les coordonnées de $M_0$ obtenu pour $t=\frac\pi3$.`, {
      answer: nbs(['$x_0=$', '$y_0=$'], ['2.5', '2*sqrt(3)']),
      hints: [L`$\cos^2t+\sin^2t=1$.`],
      solution: L`$\cos^2t+\sin^2t=1$. $M_0\left(\frac52\,;2\sqrt3\right)$.`,
    }),
    q('3', 0.75, ['geo.6'], L`On admet que la tangente en $M_0(x_0\,;y_0)$ a pour équation $\dfrac{xx_0}{25}+\dfrac{yy_0}{16}=1$. L'écrire pour $M_0$ sous la forme $y=\ldots$`, {
      answer: expr('8*(1-x/10)/sqrt(3)', { label: '$y=$' }),
      hints: [L`Remplace $x_0$ et $y_0$ dans l'équation admise, puis isole $y$.`],
      solution: L`$\frac x{10}+\frac{\sqrt3y}8=1\iff y=\frac8{\sqrt3}\left(1-\frac x{10}\right)$.`,
    }),
    q('4', 0.75, ['geo.6'], L`Démontrer que, pour $M(x\,;y)\in\mathcal E$, $MF^2=\left(5-\frac35x\right)^2$, puis que $MF+MF'=10$.`, {
      hints: [L`Remplace $y^2$ par $16-\frac{16}{25}x^2$ dans $MF^2=(x-3)^2+y^2$.`],
      solution: L`$MF^2=x^2-6x+9+16-\frac{16}{25}x^2=\frac9{25}x^2-6x+25=\left(5-\frac35x\right)^2$. Comme $|x|\le5$, $5-\frac35x>0$ : $MF=5-\frac35x$, de même $MF'=5+\frac35x$, d'où la somme 10.`,
    }),
    q('5', 0.5, ['geo.6'], L`Calculer $MF$ pour $M=M_0$.`, {
      answer: nb('3.5'),
      hints: [L`Utilise la question 4 avec $x=\frac52$.`],
      solution: L`$5-\frac35\times\frac52=5-\frac32=\frac72$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère l'équation différentielle $(E)$ : $y'+y=\dfrac1{1+e^x}$.`,
    [
      q('A.1', 0.75, ['ana.5', 'ana.2'], L`Soit $y$ une fonction dérivable sur $\mathbb R$ et $z=e^xy$. Démontrer que $y$ est solution de $(E)$ si et seulement si $z'(x)=\dfrac{e^x}{1+e^x}$.`, {
        solution: L`$z'=e^xy+e^xy'=e^x(y'+y)$, qui vaut $\frac{e^x}{1+e^x}$ si et seulement si $y'+y=\frac1{1+e^x}$.`,
      }),
      q('A.2', 0.75, ['ana.5', 'ana.4'], L`En déduire les solutions de $(E)$.`, {
        solution: L`$z(x)=\ln(1+e^x)+C$ (primitive de $\frac{u'}u$), donc $y(x)=e^{-x}\left(\ln(1+e^x)+C\right)$, $C\in\mathbb R$.`,
      }),
      q('A.3', 0.75, ['ana.5'], L`Déterminer la solution $f$ telle que $f(0)=\ln2$.`, {
        answer: expr('e^(-x)*ln(1+e^x)', { label: '$f(x)=$' }),
        hints: [L`$f(0)=\ln2+C$.`],
        solution: L`$C=0$ : $f(x)=e^{-x}\ln(1+e^x)$.`,
      }),
      q('B.1', 0.5, ['ana.1'], L`On note $\mathcal C$ la courbe de $f$. En posant $X=e^x$, déterminer la limite de $f$ en $-\infty$.`, {
        answer: nb(1),
        hints: [L`$f(x)=\frac{\ln(1+X)}X$ avec $X\to0$.`],
        solution: L`$\frac{\ln(1+X)}X\to1$ (taux d'accroissement de $\ln(1+X)$ en 0) : asymptote $y=1$ en $-\infty$.`,
      }),
      q('B.2', 0.5, ['ana.1', 'ana.3'], L`Démontrer que $f(x)=xe^{-x}+e^{-x}\ln\left(1+e^{-x}\right)$ et en déduire la limite de $f$ en $+\infty$.`, {
        solution: L`$\ln(1+e^x)=x+\ln(1+e^{-x})$. Les deux termes tendent vers 0 : $f\to0$ (asymptote $y=0$).`,
      }),
      q('B.3', 1, ['ana.2', 'ana.6'], L`Démontrer que $f'(x)=e^{-x}\varphi(e^x)$ avec $\varphi(u)=\dfrac u{1+u}-\ln(1+u)$. Étudier $\varphi$ sur $]0\,;+\infty[$ et en déduire le sens de variation de $f$.`, {
        hints: [L`$\varphi'(u)=\frac1{(1+u)^2}-\frac1{1+u}$.`],
        solution: L`$f'(x)=-e^{-x}\ln(1+e^x)+e^{-x}\frac{e^x}{1+e^x}$. $\varphi'(u)=\frac{-u}{(1+u)^2}<0$ et $\varphi(0)=0$ : $\varphi<0$ sur $]0\,;+\infty[$. Donc $f'<0$ : $f$ est strictement décroissante.`,
      }),
      q('B.4', 0.5, ['ana.2'], L`Déterminer la tangente à $\mathcal C$ au point d'abscisse 0.`, {
        answer: expr('(0.5-ln(2))*x+ln(2)', { label: '$y=$' }),
        hints: [L`Utilise $(E)$ : $f'(0)=\frac12-f(0)$.`],
        solution: L`$f'(0)=\frac12-\ln2$ : $y=\left(\frac12-\ln2\right)x+\ln2$.`,
      }),
      q('B.5', 0.75, ['ana.6'], L`En déduire que $0<f(x)<1$ pour tout réel $x$.`, {
        solution: L`$f$ est strictement décroissante, de limite 1 en $-\infty$ et 0 en $+\infty$ : ses valeurs sont strictement comprises entre 0 et 1.`,
      }),
      q('B.6', 0.5, ['ana.1', 'ana.6'], L`Démontrer que l'équation $f(x)=\dfrac12$ admet une unique solution $\alpha$ dans $\mathbb R$. Donner $\alpha$ arrondi à $10^{-2}$.`, {
        answer: nb('0.92'),
        hints: [L`$f$ est continue et strictement décroissante ; compare $\frac12$ à ses limites, puis procède par balayage.`],
        solution: L`$f$ est continue, strictement décroissante, de limites 1 et 0 : elle réalise une bijection de $\mathbb R$ sur $]0\,;1[$, qui contient $\frac12$. $f(0{,}915)>\frac12>f(0{,}925)$ : $\alpha\approx0{,}92$.`,
      }),
      q('B.7', 1, ['ana.6', 'ana.3'], L`Démontrer que $f(x)\le(x+\ln2)e^{-x}$ pour tout $x\ge0$.`, {
        hints: [L`$\ln(1+e^x)=x+\ln(1+e^{-x})$ et $e^{-x}\le1$.`],
        solution: L`Pour $x\ge0$, $1+e^{-x}\le2$, donc $\ln(1+e^x)\le x+\ln2$ ; on multiplie par $e^{-x}>0$.`,
      }),
      q('B.8', 0.5, ['ana.6'], L`Tracer $\mathcal C$, ses asymptotes et sa tangente en 0.`, {
        solution: L`$\mathcal C$ décroît de l'asymptote $y=1$ (en $-\infty$) vers l'axe des abscisses (en $+\infty$), en passant par $(0\,;\ln2)$.`,
      }),
      q('C.1', 1, ['ana.4'], L`En écrivant $\dfrac1{1+e^x}=1-\dfrac{e^x}{1+e^x}$, calculer $\displaystyle\int_0^1\frac{dx}{1+e^x}$.`, {
        answer: nb('1+ln(2)-ln(1+e)'),
        hints: [L`Une primitive de $\frac{e^x}{1+e^x}$ est $\ln(1+e^x)$.`],
        solution: L`$\left[x-\ln(1+e^x)\right]_0^1=1-\ln(1+e)+\ln2$.`,
      }),
      q('C.2', 1, ['ana.4', 'ana.5'], L`En intégrant l'égalité $f=\dfrac1{1+e^x}-f'$ entre 0 et 1, calculer $\displaystyle\int_0^1f(x)\,dx$.`, {
        answer: nb('2*ln(2)+1-ln(1+e)*(1+1/e)'),
        hints: [L`$\int_0^1f'=f(1)-f(0)$.`],
        solution: L`$\int_0^1f=1+\ln2-\ln(1+e)-\left(e^{-1}\ln(1+e)-\ln2\right)=1+2\ln2-\left(1+\frac1e\right)\ln(1+e)\approx0{,}590$.`,
      }),
      q('C.3', 0.5, ['ana.4'], L`Vérifier ce résultat à l'aide de l'encadrement $f(1)\le f(x)\le f(0)$ sur $[0\,;1]$.`, {
        solution: L`$f$ décroît : $e^{-1}\ln(1+e)\approx0{,}483\le\int_0^1f\le\ln2\approx0{,}693$, et $0{,}590$ est bien dans cet intervalle.`,
      }),
    ],
    { 0: 'Partie A : l’équation différentielle', 3: 'Partie B : étude de f', 11: 'Partie C : une intégrale' },
  ),
])
