import { L, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S070 = sujet(70, 'Bac blanc : lignes de niveau à coefficients de somme nulle, prix de céréales par une matrice 3 × 3, irrationalité de √2 et constante d’Euler', 2, [
  partie('Exercice 1', 4, L`Dans un repère orthonormé, on considère $A(0\,;0)$, $B(6\,;0)$, $C(0\,;4)$, et pour tout point $M$, $\varphi(M)=2MA^2-MB^2-MC^2$ (somme des coefficients nulle).`, [
    q('1', 0.75, ['geo.1'], L`Pour $M(x\,;y)$, démontrer que $\varphi(M)=12x+8y-52$.`, {
      solution: L`$2(x^2+y^2)-\left((x-6)^2+y^2\right)-\left(x^2+(y-4)^2\right)=12x-36+8y-16$.`,
    }),
    q('2', 0.75, ['geo.1', 'geo.5'], L`Déterminer l'ensemble des points $M$ tels que $\varphi(M)=0$ ; en donner une équation.`, {
      answer: expr('(13-3x)/2', { label: '$y=$' }),
      hints: [L`$12x+8y=52$.`],
      solution: L`La droite $3x+2y=13$, soit $y=\frac{13-3x}2$.`,
    }),
    q('3', 1, ['geo.4', 'geo.1'], L`Démontrer vectoriellement que $\varphi(M)=2\overrightarrow{AM}\cdot\vec u-AB^2-AC^2$ avec $\vec u=\overrightarrow{AB}+\overrightarrow{AC}$. En déduire que les ensembles $\varphi(M)=k$ sont des droites orthogonales à $\vec u$.`, {
      hints: [L`Écris $\overrightarrow{MB}=\overrightarrow{MA}+\overrightarrow{AB}$ et $\overrightarrow{MC}=\overrightarrow{MA}+\overrightarrow{AC}$.`],
      solution: L`$MB^2=MA^2+2\overrightarrow{MA}\cdot\overrightarrow{AB}+AB^2$ et de même pour $C$ : les termes en $MA^2$ s'annulent : $\varphi(M)=-2\overrightarrow{MA}\cdot\vec u-AB^2-AC^2=2\overrightarrow{AM}\cdot\vec u-AB^2-AC^2$. Donc $\varphi(M)=k\iff\overrightarrow{AM}\cdot\vec u=\frac{k+AB^2+AC^2}2$ : droite orthogonale à $\vec u(6\,;4)$.`,
    }),
    q('4', 0.75, ['geo.1'], L`Pour quelle valeur de $k$ la droite $\varphi(M)=k$ passe-t-elle par $A$ ?`, {
      answer: nb(-52),
      hints: [L`Calcule $\varphi(A)$.`],
      solution: L`$\varphi(A)=-36-16=-52$.`,
    }),
    q('5', 0.75, ['geo.4'], L`Pourquoi ne peut-on pas utiliser ici un barycentre de $(A,2)$, $(B,-1)$, $(C,-1)$ ?`, {
      solution: L`La somme des coefficients est nulle : ce barycentre n'existe pas. Le vecteur $2\overrightarrow{MA}-\overrightarrow{MB}-\overrightarrow{MC}$ est constant, égal à $-\vec u$, ce qui explique qu'on obtienne des droites et non des cercles.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Un sac de mil coûte $x$ F, un sac de sorgho $y$ F et un sac de maïs $z$ F. Binta achète un sac de chaque pour 900 F, Kamissa deux sacs de mil et un de sorgho pour 850 F, Fanta un sac de mil et deux de maïs pour 1 000 F. On note $A=\begin{pmatrix}1&1&1\\2&1&0\\1&0&2\end{pmatrix}$.`, [
    q('1', 0.5, ['alg.8'], L`Écrire le problème sous la forme $AX=Y$ et calculer $\det A$.`, {
      answer: nb(-3),
      hints: [L`Développe selon la troisième colonne.`],
      solution: L`$Y=\begin{pmatrix}900\\850\\1000\end{pmatrix}$ ; $\det A=1\times(0-1)-0+2\times(1-2)=-3$.`,
    }),
    q('2', 0.75, ['alg.8'], L`On donne $B=\begin{pmatrix}2&-2&-1\\-4&1&2\\-1&1&-1\end{pmatrix}$. Vérifier que $AB=-3I_3$ et en déduire $A^{-1}$.`, {
      solution: L`Calcul ligne par colonne : $AB=-3I_3$, donc $A^{-1}=-\frac13B$.`,
    }),
    q('3', 0.75, ['alg.8'], L`Déterminer le prix de chaque sac.`, {
      answer: nbs(['$x=$', '$y=$', '$z=$'], [300, 250, 350]),
      hints: [L`$X=-\frac13BY$.`],
      solution: L`$-\frac13\begin{pmatrix}1800-1700-1000\\-3600+850+2000\\-900+850-1000\end{pmatrix}=\begin{pmatrix}300\\250\\350\end{pmatrix}$.`,
    }),
    q('4', 1, ['alg.8', 'alg.1'], L`Fanta paie maintenant $m$ F au lieu de 1 000 F. Exprimer $x$, $y$, $z$ en fonction de $m$ et déterminer les valeurs de $m$ pour lesquelles les trois prix sont strictement positifs.`, {
      answer: nbs(['borne inférieure', 'borne supérieure'], [100, 1375]),
      hints: [L`$X=-\frac13B\begin{pmatrix}900\\850\\m\end{pmatrix}$.`],
      solution: L`$X=-\frac13B\begin{pmatrix}900\\850\\m\end{pmatrix}$ donne $x=\frac{m-100}3$, $y=\frac{2\,750-2m}3$, $z=\frac{m+50}3$. Tous positifs si et seulement si $100<m<1\,375$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Applications du théorème de Gauss.`, [
    q('1', 0.75, ['arith.3', 'arith.4'], L`On suppose que $\sqrt2=\dfrac pq$ avec $p$ et $q$ entiers naturels premiers entre eux. Démontrer que $p$ est pair, puis que $q$ est pair, et conclure.`, {
      solution: L`$p^2=2q^2$ : 2 divise $p^2$, et 2 premier divise $p$. Alors $p=2p'$ et $q^2=2p'^2$ : $q$ est pair aussi. C'est impossible car $p$ et $q$ sont premiers entre eux : $\sqrt2$ est irrationnel.`,
    }),
    q('2', 0.5, ['arith.3'], L`Démontrer de même que $\sqrt3$ est irrationnel.`, {
      solution: L`$p^2=3q^2$ ; 3 est premier, donc divise $p$ ; puis $q^2=3p'^2$ et 3 divise $q$ : contradiction.`,
    }),
    q('3', 0.75, ['arith.3', 'ana.3'], L`Démontrer que $\dfrac{\ln2}{\ln3}$ est irrationnel.`, {
      hints: [L`Suppose $\frac{\ln2}{\ln3}=\frac pq$ avec $p,q$ entiers naturels non nuls ; transforme en une égalité entre puissances entières, puis regarde la parité.`],
      solution: L`Si $\frac{\ln2}{\ln3}=\frac pq$ ($p,q\ge1$, car le quotient est positif), alors $q\ln2=p\ln3$, soit $2^q=3^p$. Or $2^q$ est pair et $3^p$ est impair : contradiction. Le quotient est irrationnel.`,
    }),
    q('4', 0.5, ['arith.1'], L`Déterminer les entiers naturels $n\ge1$ tels que $n$ divise $n^2+5$. Combien y en a-t-il ?`, {
      answer: nb(2),
      hints: [L`$n$ divise $n^2$.`],
      solution: L`$n$ divise $n^2+5-n\times n=5$ : $n\in\{1\,;5\}$, deux entiers.`,
    }),
    q('5', 0.5, ['arith.2'], L`Démontrer que $\operatorname{PGCD}(n,n+5)$ vaut 1 ou 5. Combien d'entiers $n$ de 1 à 50 donnent la valeur 5 ?`, {
      answer: nb(10),
      hints: [L`Un diviseur commun divise la différence.`],
      solution: L`Un diviseur commun divise 5. Le PGCD vaut 5 si et seulement si $5\mid n$ : dix entiers.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $]0\,;+\infty[$ par $f(x)=\dfrac1x-\ln\left(1+\dfrac1x\right)$, et les suites définies pour $n\ge1$ par $H_n=1+\frac12+\cdots+\frac1n$, $\gamma_n=H_n-\ln n$ et $\delta_n=H_n-\ln(n+1)$.`,
    [
      q('A.1', 0.75, ['ana.1', 'ana.3'], L`Déterminer la limite de $f$ en $+\infty$. En écrivant $f(x)=\frac1x+\ln x-\ln(1+x)$, déterminer sa limite en 0.`, {
        solution: L`En $+\infty$ : les deux termes tendent vers 0. En $0^+$ : $\frac1x+\ln x=\frac{1+x\ln x}x$ et $x\ln x\to0$, donc $\frac1x+\ln x\to+\infty$, et $\ln(1+x)\to0$ : $f\to+\infty$.`,
      }),
      q('A.2', 1, ['ana.2'], L`Démontrer que $f'(x)=-\dfrac1{x^2(x+1)}$. En déduire que $f(x)>0$ pour tout $x>0$.`, {
        hints: [L`La dérivée de $-\ln\left(1+\frac1x\right)$ est $\frac1{x(x+1)}$.`],
        solution: L`$f'(x)=-\frac1{x^2}+\frac1{x(x+1)}=\frac{-(x+1)+x}{x^2(x+1)}<0$. $f$ décroît strictement vers 0 : $f>0$.`,
      }),
      q('A.3', 0.75, ['ana.3'], L`En déduire que, pour tout entier $k\ge1$, $\ln(k+1)-\ln k<\dfrac1k$.`, {
        solution: L`$f(k)>0$ s'écrit $\ln\left(1+\frac1k\right)<\frac1k$, et $\ln\left(1+\frac1k\right)=\ln(k+1)-\ln k$.`,
      }),
      q('A.4', 0.25, ['ana.2'], L`Déterminer la tangente à la courbe de $f$ au point d'abscisse 1.`, {
        answer: expr('-x/2+1.5-ln(2)', { label: '$y=$' }),
        hints: [L`$f(1)=1-\ln2$ et $f'(1)=-\frac12$.`],
        solution: L`$y=-\frac12(x-1)+1-\ln2=-\frac x2+\frac32-\ln2$.`,
      }),
      q('A.5', 0.25, ['ana.6'], L`Tracer la courbe de $f$ et cette tangente.`, {
        solution: L`Courbe décroissante, de $+\infty$ (asymptote $x=0$) vers 0 (asymptote $y=0$), passant par $(1\,;0{,}31)$.`,
      }),
      q('B.1', 0.75, ['alg.4', 'ana.3'], L`Calculer $\gamma_1$ et $\gamma_2$.`, {
        answer: nbs(['$\\gamma_1=$', '$\\gamma_2=$'], [1, '1.5-ln(2)']),
        hints: [L`$H_2=\frac32$.`],
        solution: L`$\gamma_1=1$ et $\gamma_2=\frac32-\ln2\approx0{,}807$.`,
      }),
      q('B.2', 1, ['alg.4'], L`Démontrer que $\delta_{n+1}-\delta_n=f(n+1)$ et en déduire que $(\delta_n)$ est croissante.`, {
        solution: L`$\delta_{n+1}-\delta_n=\frac1{n+1}-\ln(n+2)+\ln(n+1)=\frac1{n+1}-\ln\left(1+\frac1{n+1}\right)=f(n+1)>0$.`,
      }),
      q('B.3', 1, ['alg.4', 'ana.6'], L`En étudiant $k(x)=\ln\left(1+\frac1x\right)-\frac1{x+1}$, démontrer que $k(x)>0$ pour $x>0$, puis que $(\gamma_n)$ est décroissante.`, {
        hints: [L`$k'(x)=-\frac1{x(x+1)^2}$ et $k\to0$ en $+\infty$.`],
        solution: L`$k'<0$ et $k\to0$ : $k>0$. Or $\gamma_n-\gamma_{n+1}=\ln(n+1)-\ln n-\frac1{n+1}=k(n)>0$.`,
      }),
      q('B.4', 0.75, ['alg.4', 'ana.1'], L`Démontrer que $\gamma_n-\delta_n$ tend vers 0. En déduire que $(\gamma_n)$ et $(\delta_n)$ convergent vers une même limite $\gamma$, et que $\delta_n\le\gamma\le\gamma_n$.`, {
        hints: [L`$\gamma_n-\delta_n=\ln\left(1+\frac1n\right)$.`],
        solution: L`$\gamma_n-\delta_n=\ln\left(1+\frac1n\right)\to0$. $(\delta_n)$ croît, $(\gamma_n)$ décroît et $\delta_n\le\gamma_n$ : $(\delta_n)$ est majorée par $\gamma_1$ et $(\gamma_n)$ minorée par $\delta_1$, toutes deux convergent, et la différence tend vers 0 : même limite $\gamma$, comprise entre $\delta_n$ et $\gamma_n$.`,
      }),
      q('B.5', 0.5, ['alg.4'], L`Calculer $\gamma_{10}$ à $10^{-3}$ près.`, {
        answer: nb('0.626'),
        hints: [L`$H_{10}\approx2{,}929$.`],
        solution: L`$\gamma_{10}=H_{10}-\ln10\approx2{,}9290-2{,}3026\approx0{,}626$.`,
      }),
      q('C.1', 0.5, ['alg.4', 'ana.3'], L`Quelle est l'amplitude de l'encadrement $\delta_{10}\le\gamma\le\gamma_{10}$ ? (à $10^{-3}$ près)`, {
        answer: nb('ln(1.1)'),
        hints: [L`$\gamma_{10}-\delta_{10}=\ln\frac{11}{10}$.`],
        solution: L`$\ln1{,}1\approx0{,}095$.`,
      }),
      q('C.2', 0.75, ['alg.4', 'ana.3'], L`À partir de quel rang $n$ l'amplitude $\gamma_n-\delta_n$ est-elle inférieure à 0,01 ?`, {
        answer: nb(100),
        hints: [L`$\ln\left(1+\frac1n\right)<0{,}01\iff n>\frac1{e^{0{,}01}-1}$.`],
        solution: L`$\frac1{e^{0{,}01}-1}\approx99{,}5$ : $n=100$.`,
      }),
      q('C.3', 0.75, ['alg.4'], L`On admet que $\gamma\approx0{,}577$. Donner une valeur approchée de $H_{1\,000}$ à $10^{-2}$ près (7,48 ou 7,49 conviennent), en justifiant par l'encadrement $\delta_n\le\gamma\le\gamma_n$.`, {
        answer: nb('7.49'),
        hints: [L`$\ln1\,000+\gamma\le H_{1\,000}\le\ln1\,001+\gamma$.`],
        solution: L`$\gamma_{1000}\ge\gamma$ et $\delta_{1000}\le\gamma$ donnent $\ln1\,000+\gamma\le H_{1\,000}\le\ln1\,001+\gamma$, soit $7{,}484\le H_{1\,000}\le7{,}486$ : $H_{1\,000}\approx7{,}49$.`,
      }),
      q('C.4', 1, ['alg.4'], L`Démontrer que $\left|\gamma-\dfrac{\gamma_n+\delta_n}2\right|\le\dfrac12\ln\left(1+\dfrac1n\right)$. Calculer $\dfrac{\gamma_{10}+\delta_{10}}2$ à $10^{-3}$ près.`, {
        answer: nb('0.579'),
        hints: [L`$\gamma$ est entre $\delta_n$ et $\gamma_n$ ; $\delta_{10}=H_{10}-\ln11$.`],
        solution: L`Le milieu d'un intervalle est à une distance au plus égale à la demi-longueur de chacun de ses points. $\delta_{10}\approx0{,}531$ : milieu $\approx0{,}579$, à moins de $0{,}048$ de $\gamma$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 5: 'Partie B : deux suites qui encadrent γ', 10: 'Partie C : la constante d’Euler' },
  ),
])
