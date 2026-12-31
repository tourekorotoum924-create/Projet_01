import { L, choix, cx, expr, nb, partie, q, sujet } from '../outils'

export const S061 = sujet(61, 'Bac blanc : matrices qui commutent avec (1 1 ; 0 1), triangle équilatéral et nombre j, PPCM − PGCD = 187, fonction x / (eˣ − 1)', 2, [
  partie('Exercice 1', 4, L`On considère $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$, $N=A-I_2$, et on cherche les matrices $M=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ telles que $AM=MA$.`, [
    q('1', 0.75, ['alg.5'], L`Calculer $AM$ et $MA$.`, {
      solution: L`$AM=\begin{pmatrix}a+c&b+d\\c&d\end{pmatrix}$ et $MA=\begin{pmatrix}a&a+b\\c&c+d\end{pmatrix}$.`,
    }),
    q('2', 1, ['alg.5'], L`Démontrer que $AM=MA$ si et seulement si $c=0$ et $d=a$, c'est-à-dire $M=aI_2+bN$.`, {
      solution: L`En identifiant : $a+c=a$, $b+d=a+b$, $d=c+d$, soit $c=0$ et $d=a$. Alors $M=\begin{pmatrix}a&b\\0&a\end{pmatrix}=aI_2+bN$.`,
    }),
    q('3', 0.75, ['alg.5', 'alg.4'], L`Calculer $N^2$ et démontrer par récurrence que $A^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}$.`, {
      solution: L`$N^2=0$. $A^1$ convient ; si $A^n=I+nN$, alors $A^{n+1}=(I+nN)(I+N)=I+(n+1)N+nN^2=I+(n+1)N$.`,
    }),
    q('4', 0.75, ['alg.5'], L`Résoudre $A^{10}X=\begin{pmatrix}25\\2\end{pmatrix}$ ; donner la première coordonnée de $X$.`, {
      answer: nb(5),
      hints: [L`$A^{-10}=\begin{pmatrix}1&-10\\0&1\end{pmatrix}$.`],
      solution: L`$X=\begin{pmatrix}25-20\\2\end{pmatrix}=\begin{pmatrix}5\\2\end{pmatrix}$.`,
    }),
    q('5', 0.75, ['alg.5', 'alg.1'], L`Combien y a-t-il de matrices $M$ qui commutent avec $A$ et vérifient $M^2=I_2$ ?`, {
      answer: nb(2),
      hints: [L`$(aI+bN)^2=a^2I+2abN$.`],
      solution: L`$a^2=1$ et $2ab=0$ : $b=0$ et $a=\pm1$. Deux matrices : $I_2$ et $-I_2$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Le plan complexe est rapporté à un repère orthonormé direct. On note $A(0)$, $B(4)$, $C$ l'image de $B$ par la rotation de centre $A$ et d'angle $\frac\pi3$, et $j=e^{2i\pi/3}$.`, [
    q('1', 0.5, ['geo.2', 'alg.3'], L`Calculer l'affixe $c$ de $C$. Quelle est la nature du triangle $ABC$ ?`, {
      answer: cx(2, '2*sqrt(3)'),
      hints: [L`$c=4e^{i\pi/3}$.`],
      solution: L`$c=4\left(\frac12+i\frac{\sqrt3}2\right)=2+2i\sqrt3$. $AB=AC$ et l'angle en $A$ vaut $\frac\pi3$ : $ABC$ est équilatéral.`,
    }),
    q('2', 0.75, ['geo.2', 'alg.2'], L`Calculer l'affixe $g$ du centre de gravité $G$ du triangle $ABC$.`, {
      answer: cx(2, '2*sqrt(3)/3'),
      hints: [L`$g=\frac{a+b+c}3$.`],
      solution: L`$g=\frac{6+2i\sqrt3}3=2+\frac{2\sqrt3}3i$.`,
    }),
    q('3', 0.75, ['geo.2', 'alg.3'], L`Démontrer que $\dfrac{b-g}{a-g}=j$. Interpréter à l'aide d'une rotation de centre $G$.`, {
      hints: [L`$a-g=-g$ ; calcule $j(a-g)$.`],
      solution: L`$j(a-g)=\left(-\frac12+i\frac{\sqrt3}2\right)\left(-2-\frac{2\sqrt3}3i\right)=1+1-\sqrt3i+\frac{\sqrt3}3i=2-\frac{2\sqrt3}3i=b-g$. La rotation de centre $G$ et d'angle $\frac{2\pi}3$ envoie $A$ sur $B$ (et de même $B$ sur $C$).`,
    }),
    q('4', 0.5, ['alg.3'], L`Démontrer que $1+j+j^2=0$ et vérifier que $a+jb+j^2c=0$.`, {
      solution: L`$1+j+j^2=\frac{1-j^3}{1-j}=0$. Ici $jb+j^2c=j(b+jc)$ et $jc=4e^{i\pi}=-4$, donc $b+jc=0$.`,
    }),
    q('5', 0.5, ['geo.1'], L`Calculer l'aire du triangle $ABC$.`, {
      answer: nb('4*sqrt(3)'),
      hints: [L`Aire d'un triangle équilatéral de côté $a$ : $\frac{\sqrt3}4a^2$.`],
      solution: L`$\frac{\sqrt3}4\times16=4\sqrt3$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`On cherche les couples d'entiers naturels non nuls $(a\,;b)$ avec $a\le b$ tels que $\operatorname{PPCM}(a,b)-\operatorname{PGCD}(a,b)=187$. On note $d=\operatorname{PGCD}(a,b)$, $a=da'$ et $b=db'$.`, [
    q('1', 0.75, ['arith.2', 'arith.3'], L`Justifier que $a'$ et $b'$ sont premiers entre eux, puis démontrer que $\operatorname{PPCM}(a,b)=da'b'$.`, {
      solution: L`Si $k$ divise $a'$ et $b'$, alors $dk$ divise $a$ et $b$, donc $dk\le d$ : $k=1$. Un multiple commun de $a$ et $b$ s'écrit $da'k=db'k'$ ; $a'$ divise $b'k'$ et est premier avec $b'$, donc divise $k'$ (Gauss). Le plus petit est $da'b'$.`,
    }),
    q('2', 0.5, ['arith.2', 'arith.4'], L`Démontrer que $d(a'b'-1)=187$. Décomposer 187 en facteurs premiers et donner les valeurs possibles de $d$.`, {
      hints: [L`Teste la divisibilité de 187 par 11.`],
      solution: L`$da'b'-d=187$. $187=11\times17$, donc $d$ est un diviseur de 187 : $d\in\{1\,;11\,;17\,;187\}$.`,
    }),
    q('3', 1, ['arith.2', 'arith.4'], L`Pour chaque valeur de $d$, déterminer les couples $(a'\,;b')$ premiers entre eux avec $a'\le b'$, puis les couples $(a\,;b)$. Combien y a-t-il de couples solutions ?`, {
      answer: nb(7),
      hints: [L`Pour chaque $d$, calcule $a'b'=\frac{187}d+1$ et décompose-le : $a'$ et $b'$ ne doivent avoir aucun facteur premier commun.`],
      solution: L`$d=1$ : $a'b'=188=2^2\times47$, d'où $(1\,;188)$, $(4\,;47)$. $d=11$ : $a'b'=18=2\times3^2$, d'où $(11\,;198)$, $(22\,;99)$. $d=17$ : $a'b'=12=2^2\times3$, d'où $(17\,;204)$, $(51\,;68)$. $d=187$ : $a'b'=2$, d'où $(187\,;374)$. Sept couples.`,
    }),
    q('4', 0.75, ['arith.2'], L`Lequel de ces couples vérifie $a+b=119$ ? Donner $a$, puis vérifier son PGCD par l'algorithme d'Euclide.`, {
      answer: nb(51),
      hints: [L`Calcule les sept sommes.`],
      solution: L`$51+68=119$ (les autres sommes sont 189, 51, 209, 121, 221 et 561). $68=1\times51+17$, $51=3\times17+0$ : le PGCD est 17, et le PPCM $\frac{51\times68}{17}=204$ ; $204-17=187$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $\mathbb R$ par $f(x)=\dfrac x{e^x-1}$ si $x\ne0$ et $f(0)=1$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.75, ['ana.1'], L`En reconnaissant un taux d'accroissement, démontrer que $f$ est continue en 0.`, {
        solution: L`$\frac{e^x-1}x=\frac{e^x-e^0}{x-0}\to\exp'(0)=1$, donc $f(x)\to1=f(0)$.`,
      }),
      q('A.2', 0.75, ['ana.1', 'ana.6'], L`Déterminer la limite de $f$ en $+\infty$. Démontrer que la droite $\Delta$ : $y=-x$ est asymptote à $\mathcal C$ en $-\infty$.`, {
        answer: expr('-x', { label: '$\\Delta$ : $y=$' }),
        hints: [L`Calcule $f(x)+x$ en réduisant au même dénominateur.`],
        solution: L`En $+\infty$ : $\frac x{e^x}\to0$ et $f(x)=\frac{x}{e^x}\times\frac1{1-e^{-x}}\to0$. Et $f(x)+x=\frac{xe^x}{e^x-1}\to\frac0{-1}=0$ en $-\infty$ (car $xe^x\to0$).`,
      }),
      q('A.3', 1, ['ana.2', 'ana.6'], L`Pour $x\ne0$, démontrer que $f'(x)=\dfrac{g(x)}{(e^x-1)^2}$ avec $g(x)=e^x-1-xe^x$. Étudier $g$ et en déduire que $f$ est décroissante.`, {
        hints: [L`$g'(x)=-xe^x$.`],
        solution: L`Dérivée d'un quotient. $g'(x)=-xe^x$ : $g$ croît sur $]-\infty\,;0]$ et décroît ensuite, maximum $g(0)=0$ : $g(x)<0$ pour $x\ne0$. Donc $f'<0$ sur $]-\infty\,;0[$ et sur $]0\,;+\infty[$, et $f$, continue, est strictement décroissante sur $\mathbb R$.`,
      }),
      q('A.4', 0.75, ['ana.6'], L`Démontrer que $f(-x)=f(x)+x$ pour tout réel $x$. En déduire que la fonction $h:x\mapsto f(x)+\frac x2$ est paire.`, {
        hints: [L`Multiplie numérateur et dénominateur de $f(-x)$ par $e^x$.`],
        solution: L`$f(-x)=\frac{-x}{e^{-x}-1}=\frac{-xe^x}{1-e^x}=\frac{xe^x}{e^x-1}=\frac{x(e^x-1)+x}{e^x-1}=x+f(x)$. Alors $h(-x)=f(x)+x-\frac x2=h(x)$.`,
      }),
      q('A.5', 0.5, ['ana.6'], L`Tracer $\Delta$ et $\mathcal C$.`, {
        solution: L`$\mathcal C$ longe $\Delta$ en $-\infty$, passe par $(0\,;1)$, décroît et tend vers 0 en $+\infty$ ; elle reste au-dessus de l'axe des abscisses.`,
      }),
      q('A.6', 0.5, ['ana.3'], L`Résoudre l'équation $f(x)=x$.`, {
        answer: nb('ln(2)'),
        hints: [L`$x=0$ n'est pas solution ; sinon simplifie par $x$.`],
        solution: L`$f(0)=1\ne0$. Pour $x\ne0$ : $\frac1{e^x-1}=1\iff e^x=2\iff x=\ln2$.`,
      }),
      q('B.1', 0.75, ['ana.6', 'ana.3'], L`Démontrer que $e^{-x}\le f(x)\le1$ pour tout $x\ge0$.`, {
        hints: [L`Utilise $e^t\ge1+t$ avec $t=-x$, et le sens de variation de $f$.`],
        solution: L`$f$ décroît et $f(0)=1$. Pour $x>0$ : $f(x)\ge e^{-x}\iff x\ge1-e^{-x}\iff e^{-x}\ge1-x$, vrai.`,
      }),
      q('B.2', 0.5, ['ana.4'], L`En déduire un encadrement de $\displaystyle\int_0^1f(x)\,dx$.`, {
        answer: choix([L`$1-\frac1e\le\int_0^1f\le1$`, L`$0\le\int_0^1f\le\frac1e$`, L`$1\le\int_0^1f\le e$`], 0),
        hints: [L`Intègre l'encadrement de B.1.`],
        solution: L`Par croissance de l'intégrale : $\int_0^1e^{-x}dx=1-\frac1e\le\int_0^1f\le1$.`,
      }),
      q('B.3', 1, ['ana.6', 'ana.2'], L`On pose $h(x)=f(x)+\dfrac x2$ (fonction paire d'après A.4). En étudiant $k(x)=xe^x+x-2e^x+2$ sur $[0\,;+\infty[$, démontrer que $h(x)\ge1$ pour tout $x\ge0$. En déduire que $f(x)\ge1-\dfrac x2$ pour tout réel $x$.`, {
        hints: [L`Pour $x>0$, $h(x)\ge1$ équivaut à $k(x)\ge0$ ; calcule $k'$ et $k''$ et leurs valeurs en 0. Pour $x<0$, utilise la parité de $h$.`],
        solution: L`Pour $x>0$ : $h(x)=\frac{x(e^x+1)}{2(e^x-1)}\ge1\iff x(e^x+1)\ge2(e^x-1)\iff k(x)\ge0$. $k'(x)=xe^x-e^x+1$ et $k''(x)=xe^x\ge0$ : $k'$ croît depuis $k'(0)=0$, donc $k'\ge0$, et $k$ croît depuis $k(0)=0$ : $k\ge0$. Avec $h(0)=1$ et la parité de $h$, $h\ge1$ sur $\mathbb R$, soit $f(x)\ge1-\frac x2$.`,
      }),
      q('B.4', 0.5, ['ana.4'], L`En déduire un minorant de $\displaystyle\int_0^1f(x)\,dx$ meilleur que celui de B.2.`, {
        answer: nb('0.75'),
        hints: [L`Intègre l'inégalité de B.3 entre 0 et 1.`],
        solution: L`$\int_0^1f\ge\int_0^1\left(1-\frac x2\right)dx=1-\frac14=\frac34$, et $\frac34>1-\frac1e\approx0{,}632$.`,
      }),
      q('B.5', 0.5, ['ana.1'], L`Justifier que l'équation $f(x)=2$ a une unique solution $\alpha$, et que $\alpha<0$.`, {
        solution: L`$f$ est continue, strictement décroissante, de $+\infty$ à 0 : bijection de $\mathbb R$ sur $]0\,;+\infty[$. Comme $f(0)=1<2$, $\alpha<0$.`,
      }),
      q('B.6', 0.5, ['ana.1'], L`Donner $\alpha$ à $10^{-3}$ près.`, {
        answer: nb('-1.594'),
        hints: [L`Commence par $f(-1{,}5)$ et $f(-1{,}6)$.`],
        solution: L`$f(-1{,}594)>2>f(-1{,}593)$ ($f$ décroît) : $\alpha\approx-1{,}594$.`,
      }),
      q('C.1', 0.75, ['ana.3', 'ana.6'], L`Démontrer que, pour $x\ge\ln2$, $e^x-1\ge\frac{e^x}2$, puis que $0\le f(x)\le2xe^{-x}$.`, {
        hints: [L`$e^x\ge2$.`],
        solution: L`$e^x-1-\frac{e^x}2=\frac{e^x}2-1\ge0$ pour $e^x\ge2$. Donc $f(x)=\frac x{e^x-1}\le\frac{2x}{e^x}$.`,
      }),
      q('C.2', 0.75, ['alg.4', 'ana.1'], L`On pose $u_n=f(n)$ pour $n\ge1$. Démontrer que $(u_n)$ converge vers 0, et que $n^2u_n$ tend aussi vers 0.`, {
        answer: nb(0),
        hints: [L`Utilise C.1 et les croissances comparées.`],
        solution: L`$0\le u_n\le2ne^{-n}$ et $0\le n^2u_n\le2n^3e^{-n}\to0$ : gendarmes.`,
      }),
      q('C.3', 0.5, ['alg.4'], L`À partir de quel rang l'encadrement de C.1 garantit-il $u_n<0{,}01$ ?`, {
        answer: nb(8),
        hints: [L`Calcule $2ne^{-n}$ pour $n=7$ et $n=8$, puis justifie que cette suite décroît.`],
        solution: L`$2\times7e^{-7}\approx0{,}013$ et $2\times8e^{-8}\approx0{,}005$ ; $x\mapsto xe^{-x}$ décroît sur $[1\,;+\infty[$ : à partir de $n=8$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 6: 'Partie B : encadrements et équation', 12: 'Partie C : décroissance rapide' },
  ),
])
