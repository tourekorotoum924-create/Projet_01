import { L, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S085 = sujet(85, 'Bac blanc : minimum d’une somme pondérée de carrés de distances, matrices de projection P² = P, carrelage et bus (PGCD et PPCM), fonction ln x + 1/x', 2, [
  partie('Exercice 1', 4, L`Dans un repère orthonormé, on considère $A(0\,;0)$, $B(6\,;0)$, $C(0\,;3)$ et, pour tout point $M$, $\varphi(M)=2MA^2+MB^2+MC^2$. On cherche où $\varphi$ est la plus petite.`, [
    q('1', 0.75, ['geo.4'], L`Déterminer les coordonnées du barycentre $G$ de $(A,2)$, $(B,1)$, $(C,1)$.`, {
      answer: nbs(['$x_G=$', '$y_G=$'], ['1.5', '0.75']),
      hints: [L`Utilise la définition du barycentre coordonnée par coordonnée.`],
      solution: L`$x_G=\frac64=1{,}5$ et $y_G=\frac34=0{,}75$.`,
    }),
    q('2', 1, ['geo.4', 'geo.1'], L`Démontrer que $\varphi(M)=4MG^2+\varphi(G)$, puis calculer $\varphi(G)$.`, {
      answer: nb('33.75'),
      hints: [L`Introduis $G$ dans chaque vecteur ; $2\overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}=\vec0$.`],
      solution: L`$\varphi(M)=4MG^2+2\overrightarrow{MG}\cdot\left(2\overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}\right)+\varphi(G)=4MG^2+\varphi(G)$. $GA^2=2{,}8125$, $GB^2=20{,}8125$, $GC^2=7{,}3125$ : $\varphi(G)=5{,}625+20{,}8125+7{,}3125=33{,}75$.`,
    }),
    q('3', 0.75, ['geo.4'], L`En déduire le point où $\varphi$ atteint son minimum, et la valeur de ce minimum.`, {
      hints: [L`$4MG^2\ge0$.`],
      solution: L`$\varphi(M)\ge\varphi(G)$, avec égalité si et seulement si $M=G$ : le minimum, $33{,}75$, est atteint en $G$ seulement.`,
    }),
    q('4', 0.75, ['geo.4', 'geo.5'], L`Déterminer l'ensemble des points $M$ tels que $\varphi(M)=37{,}75$ et donner son rayon. Le point $A$ est-il à l'intérieur de cet ensemble ?`, {
      answer: nb(1),
      hints: [L`Utilise la question 2.`],
      solution: L`$MG^2=1$ : cercle de centre $G$ et de rayon 1. $AG^2=2{,}8125>1$ : $A$ est à l'extérieur.`,
    }),
    q('5', 0.75, ['geo.4', 'geo.1'], L`Déterminer le point $M$ de la droite $(AB)$ où $\varphi$ est minimale, et ce minimum ; donner le minimum.`, {
      answer: nb(36),
      hints: [L`Sur $(AB)$, $MG$ est minimal au projeté orthogonal de $G$.`],
      solution: L`Il faut minimiser $MG$ pour $M\in(AB)$ : c'est le projeté $H(1{,}5\,;0)$, avec $HG^2=0{,}5625$. Minimum $4\times0{,}5625+33{,}75=36$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`On considère les matrices $P=\dfrac12\begin{pmatrix}1&1\\1&1\end{pmatrix}$, $Q=I-P$ (où $I$ est la matrice unité) et $A=\begin{pmatrix}3&1\\1&3\end{pmatrix}$.`, [
    q('1', 0.75, ['alg.5'], L`Démontrer que $P^2=P$, $Q^2=Q$ et $PQ=QP=0$.`, {
      hints: [L`$Q=\frac12\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$.`],
      solution: L`$P^2=\frac14\begin{pmatrix}2&2\\2&2\end{pmatrix}=P$. $Q^2=I-2P+P^2=I-P=Q$. $PQ=P-P^2=0$ et de même $QP=0$.`,
    }),
    q('2', 0.75, ['alg.5'], L`Vérifier que $A=4P+2Q$.`, {
      solution: L`$4P+2Q=2I+2P=\begin{pmatrix}2&0\\0&2\end{pmatrix}+\begin{pmatrix}1&1\\1&1\end{pmatrix}=A$.`,
    }),
    q('3', 0.75, ['alg.5', 'alg.4'], L`Démontrer par récurrence que $A^n=4^nP+2^nQ$ pour tout $n\ge0$. Donner le coefficient de la première ligne et de la première colonne de $A^5$.`, {
      answer: nb(528),
      hints: [L`Développe $(4^nP+2^nQ)(4P+2Q)$ grâce à la question 1.`],
      solution: L`$A^0=I=P+Q$. Si $A^n=4^nP+2^nQ$ : $A^{n+1}=4^{n+1}P^2+2\times4^nPQ+4\times2^nQP+2^{n+1}Q^2=4^{n+1}P+2^{n+1}Q$. Le coefficient vaut $\frac{4^n+2^n}2$, soit $\frac{1\,024+32}2=528$ pour $n=5$.`,
    }),
    q('4', 0.75, ['alg.5'], L`Démontrer que $A$ est inversible, d'inverse $\frac14P+\frac12Q$. Donner les coefficients de la première ligne de $A^{-1}$.`, {
      answer: nbs(['ligne 1, colonne 1', 'ligne 1, colonne 2'], ['3/8', '-1/8']),
      hints: [L`Calcule $(4P+2Q)\left(\frac14P+\frac12Q\right)$.`],
      solution: L`$(4P+2Q)\left(\frac14P+\frac12Q\right)=P^2+2PQ+\frac12QP+Q^2=P+Q=I$. $A^{-1}=\frac18\begin{pmatrix}1&1\\1&1\end{pmatrix}+\frac14\begin{pmatrix}1&-1\\-1&1\end{pmatrix}=\begin{pmatrix}\frac38&-\frac18\\-\frac18&\frac38\end{pmatrix}$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Abdoulaye veut carreler une pièce rectangulaire de 360 cm sur 276 cm avec des dalles carrées identiques, sans découpe. Il prend ensuite le bus.`, [
    q('1', 0.75, ['arith.2'], L`Calculer $\operatorname{PGCD}(360\,;276)$ par l'algorithme d'Euclide.`, {
      answer: nb(12),
      hints: [L`$360=1\times276+84$.`],
      solution: L`$360=1\times276+84$ ; $276=3\times84+24$ ; $84=3\times24+12$ ; $24=2\times12$ : le PGCD est 12.`,
    }),
    q('2', 0.75, ['arith.2'], L`Quelle est la plus grande dalle possible, et combien en faut-il ?`, {
      answer: nbs(['côté (cm)', 'nombre de dalles'], [12, 690]),
      hints: [L`Le côté de la dalle doit diviser 360 et 276.`],
      solution: L`Le côté divise 360 et 276 : au plus 12 cm. Il faut $\frac{360}{12}\times\frac{276}{12}=30\times23=690$ dalles.`,
    }),
    q('3', 0.75, ['arith.2', 'arith.4'], L`Deux bus partent ensemble de la gare à 7 h. L'un repasse toutes les 18 minutes, l'autre toutes les 24 minutes. Au bout de combien de minutes repartent-ils à nouveau ensemble ?`, {
      answer: nb(72),
      hints: [L`Cherche le plus petit multiple commun de 18 et 24.`],
      solution: L`$18=2\times3^2$ et $24=2^3\times3$ : $\operatorname{PPCM}=2^3\times3^2=72$ minutes, soit à 8 h 12.`,
    }),
    q('4', 0.75, ['arith.2'], L`Vérifier la relation $\operatorname{PGCD}(a,b)\times\operatorname{PPCM}(a,b)=ab$ pour $a=18$, $b=24$, puis l'utiliser pour calculer $\operatorname{PPCM}(360\,;276)$.`, {
      answer: nb(8280),
      hints: [L`$\operatorname{PGCD}(18,24)=6$.`],
      solution: L`$6\times72=432=18\times24$. $\operatorname{PPCM}(360\,;276)=\frac{360\times276}{12}=8\,280$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $]0\,;+\infty[$ par $f(x)=\ln x+\dfrac1x$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.5, ['ana.1', 'ana.3'], L`Déterminer les limites de $f$ en 0 et en $+\infty$, et la limite de $\dfrac{f(x)}x$ en $+\infty$. Interpréter.`, {
        hints: [L`En 0, écris $f(x)=\frac{x\ln x+1}x$.`],
        solution: L`En $0^+$ : $x\ln x+1\to1$ et $x\to0^+$, donc $f\to+\infty$ (asymptote $x=0$). En $+\infty$ : $f\to+\infty$ et $\frac{f(x)}x=\frac{\ln x}x+\frac1{x^2}\to0$ : branche parabolique de direction $(Ox)$.`,
      }),
      q('A.2', 0.75, ['ana.2'], L`Étudier les variations de $f$ et donner son minimum.`, {
        answer: nb(1),
        hints: [L`$f'(x)=\frac{x-1}{x^2}$.`],
        solution: L`$f'(x)=\frac1x-\frac1{x^2}=\frac{x-1}{x^2}$ : $f$ décroît sur $]0\,;1]$, croît ensuite. Minimum $f(1)=1$.`,
      }),
      q('A.3', 0.5, ['ana.3', 'ana.6'], L`En déduire que $\ln x\ge1-\dfrac1x$ pour tout $x>0$.`, {
        hints: [L`$f(x)\ge f(1)$.`],
        solution: L`$\ln x+\frac1x\ge1$ pour tout $x>0$.`,
      }),
      q('A.4', 0.75, ['ana.6'], L`Calculer $f''(x)$ et déterminer le point d'inflexion de $\mathcal C$.`, {
        answer: nbs(['abscisse', 'ordonnée'], [2, 'ln(2)+1/2']),
        hints: [L`Dérive $f'(x)=\frac1x-\frac1{x^2}$ terme à terme.`],
        solution: L`$f''(x)=-\frac1{x^2}+\frac2{x^3}=\frac{2-x}{x^3}$ change de signe en 2 : inflexion en $\left(2\,;\ln2+\frac12\right)$.`,
      }),
      q('A.5', 0.25, ['ana.2'], L`Déterminer la tangente à $\mathcal C$ au point d'abscisse $e$.`, {
        answer: expr('(e-1)*x/e^2+2/e', { label: '$y=$' }),
        hints: [L`Utilise $y=f'(e)(x-e)+f(e)$.`],
        solution: L`$y=\frac{e-1}{e^2}(x-e)+1+\frac1e=\frac{e-1}{e^2}x+\frac2e$.`,
      }),
      q('A.6', 0.5, ['ana.6'], L`Tracer $\mathcal C$.`, {
        solution: L`$\mathcal C$ descend depuis $+\infty$ le long de l'axe des ordonnées jusqu'à $(1\,;1)$, puis remonte lentement ; inflexion en $(2\,;1{,}19)$.`,
      }),
      q('A.7', 0.75, ['ana.6', 'ana.2'], L`Déterminer la tangente $T$ à $\mathcal C$ en son point d'inflexion. En étudiant $d(x)=f(x)-\left(\frac x4+\ln2\right)$, préciser la position de $\mathcal C$ par rapport à $T$.`, {
        answer: expr('x/4+ln(2)', { label: '$T$ : $y=$' }),
        hints: [L`$d'(x)=\frac1x-\frac1{x^2}-\frac14$ ; écris-le comme un carré au signe près.`],
        solution: L`$f'(2)=\frac14$ et $f(2)=\ln2+\frac12$ : $T$ : $y=\frac14(x-2)+\ln2+\frac12=\frac x4+\ln2$. $d'(x)=\frac{4x-4-x^2}{4x^2}=-\frac{(x-2)^2}{4x^2}\le0$ : $d$ décroît, et $d(2)=0$. $\mathcal C$ est au-dessus de $T$ pour $x<2$ et au-dessous pour $x>2$ : elle la traverse au point d'inflexion.`,
      }),
      q('B.1', 1, ['ana.1'], L`Démontrer que l'équation $f(x)=2$ admet exactement deux solutions $\alpha$ et $\beta$, avec $0{,}3<\alpha<0{,}4$ et $e<\beta<e^2$.`, {
        hints: [L`Calcule $f(0{,}3)$, $f(0{,}4)$, $f(e)$ et $f(e^2)$.`],
        solution: L`Sur $]0\,;1]$, $f$ décroît strictement de $+\infty$ à 1 : une solution $\alpha$, et $f(0{,}3)\approx2{,}13>2>1{,}58\approx f(0{,}4)$. Sur $[1\,;+\infty[$, $f$ croît strictement de 1 à $+\infty$ : une solution $\beta$, et $f(e)=1+\frac1e<2<2+\frac1{e^2}=f(e^2)$.`,
      }),
      q('B.2', 0.5, ['ana.1'], L`Donner $\alpha$ arrondi à $10^{-2}$.`, {
        answer: nb('0.32'),
        hints: [L`Calcule $f(0{,}315)$ et $f(0{,}325)$.`],
        solution: L`$f(0{,}315)\approx2{,}019>2>1{,}953\approx f(0{,}325)$ : $\alpha\approx0{,}32$.`,
      }),
      q('B.3', 0.5, ['ana.1'], L`Donner $\beta$ arrondi à $10^{-3}$.`, {
        answer: nb('6.305'),
        hints: [L`Calcule $f(6{,}3045)$ et $f(6{,}3055)$.`],
        solution: L`$f(6{,}3045)<2<f(6{,}3055)$ : $\beta\approx6{,}305$.`,
      }),
      q('B.4', 0.75, ['ana.3'], L`Démontrer que $\ln\dfrac\beta\alpha=\dfrac{\beta-\alpha}{\alpha\beta}$.`, {
        hints: [L`Écris $f(\alpha)=f(\beta)$.`],
        solution: L`$\ln\alpha+\frac1\alpha=\ln\beta+\frac1\beta$, donc $\ln\beta-\ln\alpha=\frac1\alpha-\frac1\beta=\frac{\beta-\alpha}{\alpha\beta}$.`,
      }),
      q('C.1', 0.5, ['ana.4'], L`Calculer $\displaystyle\int_1^ef(x)\,dx$.`, {
        answer: nb(2),
        hints: [L`Une primitive de $\ln$ est $x\ln x-x$.`],
        solution: L`$\left[x\ln x-x+\ln x\right]_1^e=(e-e+1)-(0-1+0)=2$.`,
      }),
      q('C.2', 1, ['ana.1', 'ana.3'], L`Pour $m>1$, l'équation $f(x)=m$ a deux solutions $x_1<1<x_2$ (on l'admet, comme en B.1). Démontrer que $x_1\le\dfrac1m$, et en déduire la limite de $x_1$ quand $m\to+\infty$.`, {
        hints: [L`$\frac1{x_1}=m-\ln x_1$ et $\ln x_1<0$.`],
        solution: L`$\frac1{x_1}=m-\ln x_1\ge m$ car $\ln x_1<0$ ; d'où $0<x_1\le\frac1m\to0$.`,
      }),
      q('C.3', 0.5, ['ana.1', 'ana.3'], L`Déterminer la limite de $mx_1$ quand $m\to+\infty$.`, {
        answer: nb(1),
        hints: [L`Multiplie l'égalité $f(x_1)=m$ par $x_1$.`],
        solution: L`$mx_1=x_1\ln x_1+1$, et $x_1\ln x_1\to0$ car $x_1\to0$ : $mx_1\to1$.`,
      }),
      q('C.4', 0.5, ['ana.3'], L`Démontrer que $x_2\ge e^{m-1}$.`, {
        hints: [L`$\ln x_2=m-\frac1{x_2}$ et $x_2>1$.`],
        solution: L`$x_2>1$ donne $\frac1{x_2}<1$, donc $\ln x_2=m-\frac1{x_2}>m-1$ et $x_2>e^{m-1}$.`,
      }),
      q('C.5', 0.75, ['ana.1', 'ana.3'], L`Démontrer que $x_2\le e^m$, puis déterminer la limite de $\dfrac{\ln x_2}m$ quand $m\to+\infty$.`, {
        answer: nb(1),
        hints: [L`$\ln x_2=m-\frac1{x_2}<m$ ; utilise aussi C.4.`],
        solution: L`$\ln x_2=m-\frac1{x_2}<m$, d'où $x_2<e^m$. Avec C.4 : $m-1\le\ln x_2\le m$, donc $1-\frac1m\le\frac{\ln x_2}m\le1$ : la limite vaut 1.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 7: 'Partie B : l’équation f(x) = 2', 11: 'Partie C : intégrale et équations f(x) = m' },
  ),
])
