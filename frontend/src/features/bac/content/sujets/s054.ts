import { L, nb, nbs, partie, q, sujet } from '../outils'

export const S054 = sujet(54, 'Bac blanc : nombres formés de 1, densité x e⁻ˣ, droite d’Euler et intégrales de Wallis', 2, [
  partie('Exercice 1', 4, L`Pour $n\ge1$, on note $R_n$ l'entier qui s'écrit en base dix avec $n$ chiffres tous égaux à 1 : $R_1=1$, $R_2=11$, $R_3=111$…`, [
    q('1', 0.5, ['arith.7', 'alg.4'], L`Démontrer que $9R_n=10^n-1$ et que $R_{n+1}=10R_n+1$.`, {
      solution: L`$R_n=1+10+\cdots+10^{n-1}=\frac{10^n-1}9$ (somme géométrique). Décaler les chiffres d'un rang et ajouter 1 donne $R_{n+1}=10R_n+1$.`,
    }),
    q('2', 0.75, ['arith.3', 'arith.2'], L`En déduire que $R_n$ et $R_{n+1}$ sont premiers entre eux.`, {
      solution: L`$R_{n+1}-10R_n=1$ : relation de Bézout, donc $\operatorname{PGCD}(R_n,R_{n+1})=1$.`,
    }),
    q('3', 0.75, ['arith.5', 'arith.1'], L`Démontrer que $R_n$ est divisible par 3 si et seulement si $n$ est multiple de 3. Quel est le plus petit $n$ tel que 9 divise $R_n$ ?`, {
      answer: nb(9),
      hints: [L`Utilise la somme des chiffres.`],
      solution: L`La somme des chiffres de $R_n$ vaut $n$, et $R_n\equiv n$ modulo 3 et modulo 9. Donc $3\mid R_n\iff3\mid n$, et le plus petit $n$ avec $9\mid R_n$ est 9.`,
    }),
    q('4', 0.75, ['arith.5'], L`Démontrer que 11 divise $R_n$ si et seulement si $n$ est pair.`, {
      solution: L`$10\equiv-1\ [11]$, donc $R_n\equiv1-1+1-\cdots$ : cette somme vaut 0 si $n$ est pair et 1 si $n$ est impair.`,
    }),
    q('5', 0.75, ['arith.5', 'arith.4'], L`En utilisant le petit théorème de Fermat, démontrer que 7 divise $R_6$. Donner le quotient.`, {
      answer: nb(15873),
      hints: [L`$10^6\equiv1\ [7]$, et 7 est premier avec 9.`],
      solution: L`7 est premier et ne divise pas 10, donc $10^6\equiv1\ [7]$ : 7 divise $9R_6$, et comme $\operatorname{PGCD}(7,9)=1$, 7 divise $R_6$ (Gauss). $111\,111=7\times15\,873$.`,
    }),
    q('6', 0.5, ['arith.4', 'arith.7'], L`Démontrer que si $n=ab$ avec $a,b\ge2$, alors $R_a$ divise $R_n$. En déduire que si $R_n$ est premier, alors $n$ est premier.`, {
      solution: L`$R_n=R_a\left(1+10^a+10^{2a}+\cdots+10^{(b-1)a}\right)$ (on découpe en $b$ blocs de $a$ chiffres 1), avec $1<R_a<R_n$. Donc $R_n$ n'est pas premier si $n$ est composé.`,
    }),
  ]),

  partie('Exercice 2', 3, L`La durée $X$ (en années) de fonctionnement d'une pompe suit la loi de densité $f(t)=kte^{-t}$ sur $[0\,;+\infty[$.`, [
    q('1', 0.75, ['alg.9', 'ana.4'], L`Vérifier que $F(t)=1-(1+t)e^{-t}$ a pour dérivée $te^{-t}$, puis déterminer $k$.`, {
      answer: nb(1),
      hints: [L`Calcule $\lim_{x\to+\infty}\int_0^xte^{-t}\,dt$.`],
      solution: L`$F'(t)=-e^{-t}+(1+t)e^{-t}=te^{-t}$. $\int_0^xte^{-t}dt=1-(1+x)e^{-x}\to1$ (croissances comparées), donc $k=1$.`,
    }),
    q('2', 0.5, ['alg.9'], L`Calculer $P(X\le1)$.`, {
      answer: nb('1-2/e'),
      hints: [L`$F(1)$.`],
      solution: L`$F(1)=1-\frac2e\approx0{,}264$.`,
    }),
    q('3', 0.5, ['alg.9'], L`Calculer $P(1\le X\le3)$.`, {
      answer: nb('2/e-4/e^3'),
      hints: [L`$F(3)-F(1)$.`],
      solution: L`$\frac2e-\frac4{e^3}\approx0{,}537$.`,
    }),
    q('4', 0.75, ['alg.9', 'ana.1'], L`La médiane $m$ vérifie $P(X\le m)=\frac12$. Démontrer que $m$ est l'unique solution de $(1+t)e^{-t}=\frac12$ et en donner l'arrondi au centième.`, {
      answer: nb('1.68'),
      hints: [L`Étudie $h(t)=(1+t)e^{-t}$ : $h'(t)=-te^{-t}$.`],
      solution: L`$h$ est continue, strictement décroissante sur $[0\,;+\infty[$, de $h(0)=1$ vers 0 : unique solution. $h(1{,}675)\approx0{,}501>\frac12>h(1{,}68)\approx0{,}4995$, donc $1{,}675<m<1{,}68$ et l'arrondi au centième est $1{,}68$.`,
    }),
    q('5', 0.5, ['alg.9', 'ana.4'], L`Vérifier que $(-t^2-2t-2)e^{-t}$ est une primitive de $t^2e^{-t}$. En déduire $E(X)=\displaystyle\lim_{x\to+\infty}\int_0^xt^2e^{-t}\,dt$.`, {
      answer: nb(2),
      hints: [L`Dérive le produit ; en $+\infty$, utilise les croissances comparées.`],
      solution: L`La dérivée vaut $(-2t-2)e^{-t}+(t^2+2t+2)e^{-t}=t^2e^{-t}$. $\int_0^x=2-(x^2+2x+2)e^{-x}\to2$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Dans un repère orthonormé, on considère le triangle $ABC$ avec $A(0\,;6)$, $B(-2\,;0)$, $C(4\,;0)$. On note $G$ son centre de gravité, $H$ son orthocentre et $\Omega$ le centre de son cercle circonscrit.`, [
    q('1', 0.5, ['geo.4'], L`Calculer les coordonnées de $G$.`, {
      answer: nbs(['$x_G=$', '$y_G=$'], ['2/3', 2]),
      hints: [L`$G$ est l'isobarycentre de $A$, $B$, $C$.`],
      solution: L`$G\left(\frac23\,;2\right)$.`,
    }),
    q('2', 0.75, ['geo.1', 'geo.5'], L`Déterminer les coordonnées de $H$ (intersection de la hauteur issue de $A$ et de la hauteur issue de $B$).`, {
      answer: nbs(['$x_H=$', '$y_H=$'], [0, '4/3']),
      hints: [L`La hauteur issue de $B$ est orthogonale à $\overrightarrow{AC}(4\,;-6)$.`],
      solution: L`Hauteur issue de $A$ : $x=0$. Hauteur issue de $B$ : $4(x+2)-6y=0$. En $x=0$ : $y=\frac43$. $H\left(0\,;\frac43\right)$.`,
    }),
    q('3', 0.75, ['geo.1', 'geo.5'], L`Déterminer les coordonnées de $\Omega$.`, {
      answer: nbs(['$x_\\Omega=$', '$y_\\Omega=$'], [1, '7/3']),
      hints: [L`$\Omega$ est sur la médiatrice $x=1$ de $[BC]$ et vérifie $\Omega A=\Omega B$.`],
      solution: L`$x=1$ et $1+(y-6)^2=9+y^2\iff28=12y$ : $\Omega\left(1\,;\frac73\right)$.`,
    }),
    q('4', 1, ['geo.4', 'geo.1'], L`Démontrer que $\overrightarrow{\Omega H}=3\overrightarrow{\Omega G}$. Que peut-on en déduire pour les points $\Omega$, $G$, $H$ ?`, {
      solution: L`$\overrightarrow{\Omega H}\left(-1\,;-1\right)$ et $\overrightarrow{\Omega G}\left(-\frac13\,;-\frac13\right)$ : $\overrightarrow{\Omega H}=3\overrightarrow{\Omega G}$. Les trois points sont alignés (droite d'Euler), $G$ étant au tiers de $[\Omega H]$ en partant de $\Omega$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`Pour tout entier $n\ge0$, on pose $W_n=\displaystyle\int_0^{\pi/2}\sin^nx\,dx$ (intégrales de Wallis).`,
    [
      q('A.1', 0.25, ['ana.4'], L`Calculer $W_0$ et $W_1$.`, {
        answer: nbs(['$W_0=$', '$W_1=$'], ['pi/2', 1]),
        hints: [L`Une primitive de $\sin$ est $-\cos$.`],
        solution: L`$W_0=\frac\pi2$ et $W_1=[-\cos x]_0^{\pi/2}=1$.`,
      }),
      q('A.2', 1, ['ana.4', 'alg.4'], L`Démontrer que $W_n>0$ et que la suite $(W_n)$ est décroissante.`, {
        solution: L`Sur $\left]0\,;\frac\pi2\right[$, $0<\sin x<1$, donc $\sin^nx>0$ et $\sin^{n+1}x\le\sin^nx$ ; par positivité et croissance de l'intégrale, $W_n>0$ et $W_{n+1}\le W_n$.`,
      }),
      q('A.3', 1.25, ['ana.4'], L`À l'aide d'une intégration par parties (avec $u=\sin^{n+1}x$ et $v'=\sin x$), démontrer que $W_{n+2}=\dfrac{n+1}{n+2}W_n$.`, {
        solution: L`$W_{n+2}=\left[-\cos x\sin^{n+1}x\right]_0^{\pi/2}+(n+1)\int_0^{\pi/2}\cos^2x\sin^nx\,dx$. Le crochet est nul ; avec $\cos^2=1-\sin^2$ : $W_{n+2}=(n+1)(W_n-W_{n+2})$, d'où $(n+2)W_{n+2}=(n+1)W_n$.`,
      }),
      q('A.4', 0.5, ['ana.4'], L`Calculer $W_2$, $W_3$ et $W_4$.`, {
        answer: nbs(['$W_2=$', '$W_3=$', '$W_4=$'], ['pi/4', '2/3', '3*pi/16']),
        hints: [L`Applique la relation avec $n=0$, 1 et 2.`],
        solution: L`$W_2=\frac12\times\frac\pi2=\frac\pi4$, $W_3=\frac23$, $W_4=\frac34\times\frac\pi4=\frac{3\pi}{16}$.`,
      }),
      q('A.5', 1, ['alg.4'], L`Démontrer par récurrence que $(n+1)W_{n+1}W_n=\dfrac\pi2$ pour tout $n\ge0$.`, {
        solution: L`Vrai pour $n=0$ : $1\times1\times\frac\pi2$. Si c'est vrai au rang $n$ : $(n+2)W_{n+2}W_{n+1}=(n+1)W_nW_{n+1}=\frac\pi2$.`,
      }),
      q('A.6', 0.75, ['alg.4', 'ana.1'], L`Démontrer que $\dfrac{n+1}{n+2}\le\dfrac{W_{n+1}}{W_n}\le1$ et en déduire la limite de $\dfrac{W_{n+1}}{W_n}$.`, {
        answer: nb(1),
        hints: [L`$W_{n+2}\le W_{n+1}\le W_n$ et $W_{n+2}=\frac{n+1}{n+2}W_n$.`],
        solution: L`On divise $W_{n+2}\le W_{n+1}\le W_n$ par $W_n>0$ : $\frac{n+1}{n+2}\le\frac{W_{n+1}}{W_n}\le1$, et le minorant tend vers 1.`,
      }),
      q('A.7', 1, ['alg.4', 'ana.1'], L`En déduire que $nW_n^2\to\dfrac\pi2$, puis la limite de $\sqrt nW_n$.`, {
        answer: nb('sqrt(pi/2)'),
        hints: [L`$nW_n^2=\frac{n}{n+1}\times(n+1)W_nW_{n+1}\times\frac{W_n}{W_{n+1}}$.`],
        solution: L`$nW_n^2=\frac n{n+1}\times\frac\pi2\times\frac{W_n}{W_{n+1}}\to\frac\pi2$. Comme $W_n>0$, $\sqrt nW_n\to\sqrt{\frac\pi2}\approx1{,}25$.`,
      }),
      q('B.1', 1, ['ana.6', 'ana.4'], L`Justifier que $\sin$ est concave sur $\left[0\,;\frac\pi2\right]$, en déduire que $\sin x\ge\frac{2x}\pi$ sur cet intervalle, puis que $W_n\ge\dfrac\pi{2(n+1)}$.`, {
        solution: L`$\sin''=-\sin\le0$ : la courbe est au-dessus de sa corde entre $(0\,;0)$ et $\left(\frac\pi2\,;1\right)$, d'équation $y=\frac{2x}\pi$. Donc $W_n\ge\int_0^{\pi/2}\left(\frac{2x}\pi\right)^ndx=\frac\pi2\times\frac1{n+1}$.`,
      }),
      q('B.2', 0.5, ['ana.6'], L`Tracer sur $\left[0\,;\frac\pi2\right]$ les courbes de $\sin$, $\sin^2$ et $\sin^4$, avec la corde $y=\frac{2x}\pi$.`, {
        solution: L`Les trois courbes partent de 0 et arrivent en $\left(\frac\pi2\,;1\right)$ ; $\sin^4\le\sin^2\le\sin$, et $\sin$ reste au-dessus de la corde. Les aires sous les courbes sont $W_1>W_2>W_4$.`,
      }),
      q('B.3', 0.75, ['alg.4', 'ana.4'], L`Démontrer par récurrence que $W_{2p}=\dfrac{1\times3\times\cdots\times(2p-1)}{2\times4\times\cdots\times2p}\times\dfrac\pi2$ pour $p\ge1$, et calculer $W_6$.`, {
        answer: nb('5*pi/32'),
        hints: [L`$W_{2p+2}=\frac{2p+1}{2p+2}W_{2p}$.`],
        solution: L`$W_2=\frac12\times\frac\pi2$. A.3 avec $n=2p$ multiplie par $\frac{2p+1}{2p+2}$ : hérédité. $W_6=\frac{1\times3\times5}{2\times4\times6}\times\frac\pi2=\frac{5\pi}{32}$.`,
      }),
      q('B.4', 1, ['ana.4', 'alg.4'], L`À l'aide de A.2 et A.5, démontrer que $W_n^2\le\dfrac\pi{2n}$ pour tout $n\ge1$. Donner la valeur exacte du majorant de $W_{100}$ obtenu.`, {
        answer: nb('sqrt(pi/200)'),
        hints: [L`Au rang $n-1$ : $nW_nW_{n-1}=\frac\pi2$ avec $W_n\le W_{n-1}$.`],
        solution: L`$nW_n^2\le nW_nW_{n-1}=\frac\pi2$, d'où $W_n\le\sqrt{\frac\pi{2n}}$. Pour $n=100$ : $W_{100}\le\sqrt{\frac\pi{200}}\approx0{,}125$ (et $W_{100}\ge\frac\pi{202}\approx0{,}016$ par B.1).`,
      }),
      q('B.5', 1, ['alg.4', 'ana.4'], L`Démontrer par récurrence que $W_{2p+1}=\dfrac{2\times4\times\cdots\times2p}{3\times5\times\cdots\times(2p+1)}$ pour $p\ge1$, puis calculer $W_7$.`, {
        answer: nb('16/35'),
        hints: [L`$W_{2p+3}=\frac{2p+2}{2p+3}W_{2p+1}$.`],
        solution: L`Pour $p=1$ : $W_3=\frac23$. Si la formule vaut au rang $p$, A.3 avec $n=2p+1$ la multiplie par $\frac{2p+2}{2p+3}$ : elle vaut au rang $p+1$. $W_7=\frac{2\times4\times6}{3\times5\times7}=\frac{16}{35}$.`,
      }),
    ],
    { 0: 'Partie A : la suite de Wallis', 7: 'Partie B : encadrement et calculs' },
  ),
])
