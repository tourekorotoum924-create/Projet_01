import { L, nb, nbs, partie, q, sujet } from '../outils'

export const S083 = sujet(83, 'Bac blanc : barycentres de poids variable et médiane, nombre de chiffres de 2¹⁰⁰, lettres dans des enveloppes et encadrements de e par la fonction (x − 2)eˣ + x + 2', 2, [
  partie('Exercice 1', 4, L`Dans un repère orthonormé, on considère $A(0\,;0)$, $B(4\,;0)$, $C(0\,;4)$ et le milieu $J$ de $[AC]$. Pour tout réel $m\ne-2$, on note $G_m$ le barycentre de $(A,1)$, $(B,m)$, $(C,1)$.`, [
    q('1', 0.75, ['geo.4'], L`Justifier l'existence de $G_m$ et calculer ses coordonnées en fonction de $m$.`, {
      hints: [L`La somme des coefficients vaut $m+2$.`],
      solution: L`$m+2\ne0$ : $G_m$ existe. $x=\frac{4m}{m+2}$ et $y=\frac4{m+2}$.`,
    }),
    q('2', 1, ['geo.4', 'geo.5'], L`Démontrer que $G_m$ appartient à la droite $\Delta$ d'équation $x+2y=4$, et que $\Delta$ est la médiane du triangle $ABC$ issue de $B$.`, {
      hints: [L`Calcule $x+2y$ ; vérifie ensuite que $B$ et $J$ sont sur $\Delta$.`],
      solution: L`$x+2y=\frac{4m+8}{m+2}=4$. $B(4\,;0)$ et $J(0\,;2)$ vérifient $x+2y=4$ : $\Delta=(BJ)$, médiane issue de $B$.`,
    }),
    q('3', 0.75, ['geo.4'], L`Démontrer, par associativité, que $G_m$ est le barycentre de $(J,2)$ et $(B,m)$. Quel point de $\Delta$ n'est jamais atteint ?`, {
      hints: [L`$J$ est le barycentre de $(A,1)$ et $(C,1)$ ; regarde l'ordonnée de $G_m$.`],
      solution: L`On remplace $(A,1)$, $(C,1)$ par $(J,2)$. L'ordonnée $\frac4{m+2}$ ne s'annule jamais : le point $B$ n'est jamais atteint (il est la limite de $G_m$ quand $m\to\pm\infty$).`,
    }),
    q('4', 0.75, ['geo.4'], L`Déterminer $m$ pour que $G_m$ soit le point $(2\,;1)$.`, {
      answer: nb(2),
      hints: [L`Utilise l'ordonnée.`],
      solution: L`$\frac4{m+2}=1$ : $m=2$, et alors $x=\frac84=2$.`,
    }),
    q('5', 0.75, ['geo.4', 'geo.5'], L`Pour $m=2$, déterminer l'ensemble des points $M$ tels que $\left\|\overrightarrow{MA}+2\overrightarrow{MB}+\overrightarrow{MC}\right\|=AB$, et donner son rayon.`, {
      answer: nb(1),
      hints: [L`Réduis le membre de gauche à l'aide de $G_2$.`],
      solution: L`$\overrightarrow{MA}+2\overrightarrow{MB}+\overrightarrow{MC}=4\overrightarrow{MG_2}$ : $4MG_2=4$, cercle de centre $G_2(2\,;1)$ et de rayon 1.`,
    }),
  ]),

  partie('Exercice 2', 3, L`On s'intéresse à l'écriture décimale de $N=2^{100}$. On donne $\ln2\approx0{,}693147$ et $\ln10\approx2{,}302585$.`, [
    q('1', 0.75, ['arith.7'], L`Démontrer qu'un entier $N\ge1$ s'écrit avec $n$ chiffres en base dix si et seulement si $10^{n-1}\le N<10^n$.`, {
      solution: L`Avec $n$ chiffres et un premier chiffre non nul : $N\ge10^{n-1}$, et $N\le9\times(1+10+\cdots+10^{n-1})=10^n-1$. Réciproquement, un entier de $[10^{n-1}\,;10^n[$ a exactement $n$ chiffres (ni plus, ni moins, par ce qui précède).`,
    }),
    q('2', 0.75, ['arith.7', 'ana.3'], L`En utilisant le logarithme, déterminer le nombre de chiffres de $2^{100}$.`, {
      answer: nb(31),
      hints: [L`$10^{n-1}\le2^{100}<10^n\iff n-1\le\frac{100\ln2}{\ln10}<n$.`],
      solution: L`$\frac{100\ln2}{\ln10}\approx30{,}10$ : $n-1=30$, soit 31 chiffres.`,
    }),
    q('3', 0.75, ['arith.7', 'ana.3'], L`En écrivant $2^{100}=10^{30}\times10^{0{,}10\ldots}$, déterminer le premier chiffre de $2^{100}$.`, {
      answer: nb(1),
      hints: [L`$10^{0{,}103}=e^{0{,}103\ln10}$.`],
      solution: L`$2^{100}=10^{30{,}103}=10^{30}\times10^{0{,}103}$, et $10^{0{,}103}\approx1{,}27$ : le premier chiffre est 1.`,
    }),
    q('4', 0.75, ['arith.5'], L`Déterminer le dernier chiffre de $2^{100}$.`, {
      answer: nb(6),
      hints: [L`Cherche la période des derniers chiffres de $2^n$ pour $n\ge1$.`],
      solution: L`Les derniers chiffres de $2^n$ ($n\ge1$) sont 2, 4, 8, 6, de période 4, car $2^{n+4}=16\times2^n\equiv6\times2^n$ et $6\times2^n\equiv2^n\ [10]$ pour $n\ge1$ ($5\times2^n\equiv0$). $100\equiv0\ [4]$ : le dernier chiffre est 6.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Fanta glisse au hasard quatre lettres, adressées à quatre personnes différentes, dans les quatre enveloppes correspondantes (une lettre par enveloppe ; les 24 répartitions sont équiprobables). On note $X$ le nombre de lettres placées dans la bonne enveloppe.`, [
    q('1', 0.75, ['alg.7'], L`Calculer $P(X=4)$ et justifier que $P(X=3)=0$.`, {
      answer: nb('1/24'),
      hints: [L`Si trois lettres sont bien placées, où est la quatrième ?`],
      solution: L`Une seule répartition est entièrement correcte : $P(X=4)=\frac1{24}$. Si trois lettres sont bien placées, il ne reste qu'une enveloppe pour la quatrième, qui est la bonne : $X=3$ est impossible.`,
    }),
    q('2', 0.75, ['alg.7'], L`Calculer $P(X=2)$.`, {
      answer: nb('0.25'),
      hints: [L`Dénombre les répartitions où exactement deux lettres sont bien placées.`],
      solution: L`$\binom42=6$ choix des lettres bien placées, et une seule façon de mal placer les deux autres (les échanger) : $P(X=2)=\frac6{24}=\frac14$.`,
    }),
    q('3', 0.75, ['alg.7'], L`Calculer $P(X=1)$ et en déduire $P(X=0)$.`, {
      answer: nbs(['$P(X=1)=$', '$P(X=0)=$'], ['1/3', '3/8']),
      hints: [L`Trois lettres peuvent être toutes mal placées de deux façons.`],
      solution: L`4 choix de la lettre bien placée, puis 2 façons de mal placer les trois autres : $\frac8{24}=\frac13$. $P(X=0)=1-\frac1{24}-0-\frac6{24}-\frac8{24}=\frac9{24}=\frac38$.`,
    }),
    q('4', 0.75, ['alg.7'], L`Calculer l'espérance de $X$.`, {
      answer: nb(1),
      hints: [L`$E(X)=\sum kP(X=k)$.`],
      solution: L`$E(X)=\frac{1\times8+2\times6+4\times1}{24}=\frac{24}{24}=1$ : en moyenne, une lettre est bien placée.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $\mathbb R$ par $f(x)=(x-2)e^x+x+2$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.5, ['ana.1', 'ana.6'], L`Déterminer les limites de $f$ en $-\infty$ et en $+\infty$. Démontrer que la droite $\Delta$ : $y=x+2$ est asymptote à $\mathcal C$ en $-\infty$, et préciser leur position pour $x<2$.`, {
        hints: [L`$f(x)-(x+2)=(x-2)e^x$, et $xe^x\to0$ en $-\infty$.`],
        solution: L`En $-\infty$ : $(x-2)e^x=xe^x-2e^x\to0$, donc $f(x)-(x+2)\to0$ et $f\to-\infty$ : $\Delta$ est asymptote. Pour $x<2$, $(x-2)e^x<0$ : $\mathcal C$ est au-dessous de $\Delta$. En $+\infty$, $f\to+\infty$.`,
      }),
      q('A.2', 0.5, ['ana.2'], L`Calculer $f'(x)$ et $f''(x)$.`, {
        hints: [L`Dérive le produit $(x-2)e^x$.`],
        solution: L`$f'(x)=e^x+(x-2)e^x+1=(x-1)e^x+1$ et $f''(x)=e^x+(x-1)e^x=xe^x$.`,
      }),
      q('A.3', 0.75, ['ana.2', 'ana.6'], L`Étudier le signe de $f''$, en déduire le sens de variation de $f'$ puis son signe. Démontrer que $f$ est strictement croissante sur $\mathbb R$ et donner le signe de $f(x)$.`, {
        hints: [L`$f'(0)=0$ et $f(0)=0$.`],
        solution: L`$f''$ a le signe de $x$ : $f'$ décroît sur $]-\infty\,;0]$ et croît ensuite, de minimum $f'(0)=0$. Donc $f'\ge0$, nul seulement en 0 : $f$ est strictement croissante. Comme $f(0)=0$, $f<0$ sur $]-\infty\,;0[$ et $f>0$ sur $]0\,;+\infty[$.`,
      }),
      q('A.4', 0.25, ['ana.6'], L`Que peut-on dire du point $O$ pour la courbe $\mathcal C$ ?`, {
        hints: [L`Regarde $f(0)$, $f'(0)$ et le changement de signe de $f''$.`],
        solution: L`$f(0)=0$, $f'(0)=0$ et $f''$ change de signe en 0 : $O$ est un point d'inflexion à tangente horizontale (l'axe des abscisses), que $\mathcal C$ traverse.`,
      }),
      q('A.5', 0.5, ['ana.6'], L`Tracer $\Delta$ et $\mathcal C$.`, {
        solution: L`$\mathcal C$ longe $\Delta$ par-dessous en $-\infty$, croît, traverse l'axe des abscisses à l'origine avec une tangente horizontale, puis monte de plus en plus vite ; $f(1)=3-e\approx0{,}28$.`,
      }),
      q('A.6', 0.75, ['ana.1'], L`Démontrer que l'équation $f(x)=1$ admet une unique solution $\alpha$ et en donner une valeur arrondie à $10^{-2}$.`, {
        answer: nb('1.41'),
        hints: [L`$f$ est une bijection de $\mathbb R$ sur $\mathbb R$ ; calcule $f(1{,}405)$ et $f(1{,}415)$.`],
        solution: L`$f$ est continue, strictement croissante, de limites $-\infty$ et $+\infty$ : bijection de $\mathbb R$ sur $\mathbb R$, d'où une unique solution. $f(1{,}405)\approx0{,}980<1<1{,}007\approx f(1{,}415)$ : $\alpha\approx1{,}41$.`,
      }),
      q('A.7', 1, ['ana.6', 'ana.2'], L`En étudiant $h(x)=f(x)-\dfrac{x^3}6$ et ses deux premières dérivées, démontrer que $f(x)\ge\dfrac{x^3}6$ pour tout $x\ge0$.`, {
        hints: [L`$h''(x)=x\left(e^x-1\right)$ ; utilise $h'(0)$ et $h(0)$.`],
        solution: L`$h'(x)=(x-1)e^x+1-\frac{x^2}2$ et $h''(x)=xe^x-x=x(e^x-1)\ge0$ sur $[0\,;+\infty[$. $h'$ croît depuis $h'(0)=0$, donc $h'\ge0$ ; $h$ croît depuis $h(0)=0$, donc $h\ge0$.`,
      }),
      q('B.1', 0.75, ['ana.6', 'ana.3'], L`Déduire de A.3 que $e^x\le\dfrac{2+x}{2-x}$ pour tout $x\in[0\,;2[$.`, {
        hints: [L`$f(x)\ge0$ s'écrit $(2-x)e^x\le x+2$.`],
        solution: L`Pour $0\le x<2$ : $f(x)\ge0\iff(2-x)e^x\le2+x$, et on divise par $2-x>0$.`,
      }),
      q('B.2', 0.5, ['ana.6'], L`Démontrer que $e^x\ge1+x+\dfrac{x^2}2$ pour tout $x\ge0$.`, {
        hints: [L`Étudie $k(x)=e^x-1-x-\frac{x^2}2$ et ses deux premières dérivées.`],
        solution: L`$k''(x)=e^x-1\ge0$ sur $[0\,;+\infty[$ : $k'$ croît depuis $k'(0)=0$, donc $k'\ge0$ ; $k$ croît depuis $k(0)=0$, donc $k\ge0$.`,
      }),
      q('B.3', 1, ['ana.6', 'ana.3'], L`Avec $x=1$, encadrer $e$. Avec $x=0{,}1$, encadrer $e^{0{,}1}$, puis en déduire $e$ à $10^{-2}$ près ; donner les bornes obtenues, arrondies à $10^{-3}$.`, {
        answer: nbs(['minorant', 'majorant'], ['2.714', '2.721']),
        hints: [L`$e=\left(e^{0{,}1}\right)^{10}$ et $t\mapsto t^{10}$ est croissante sur $[0\,;+\infty[$.`],
        solution: L`$x=1$ : $2{,}5\le e\le3$. $x=0{,}1$ : $1{,}105\le e^{0{,}1}\le\frac{2{,}1}{1{,}9}=\frac{21}{19}$. À la puissance 10 : $1{,}105^{10}\approx2{,}714\le e\le\left(\frac{21}{19}\right)^{10}\approx2{,}721$, d'où $e\approx2{,}72$ à $10^{-2}$ près.`,
      }),
      q('B.4', 0.5, ['ana.3'], L`Déduire de B.1 que $\ln\dfrac53\ge\dfrac12$.`, {
        hints: [L`Prends $x=\frac12$ et passe au logarithme.`],
        solution: L`$e^{1/2}\le\frac{5/2}{3/2}=\frac53$ ; $\ln$ étant croissante, $\frac12\le\ln\frac53$.`,
      }),
      q('C.1', 1, ['ana.4'], L`Vérifier que $x\mapsto(x-3)e^x$ est une primitive de $x\mapsto(x-2)e^x$, puis calculer $I=\displaystyle\int_0^1f(x)\,dx$.`, {
        answer: nb('11/2-2*e'),
        hints: [L`Ajoute une primitive de $x+2$.`],
        solution: L`$\left((x-3)e^x\right)'=e^x+(x-3)e^x=(x-2)e^x$. $I=\left[(x-3)e^x+\frac{x^2}2+2x\right]_0^1=-2e+\frac52+3=\frac{11}2-2e\approx0{,}063$.`,
      }),
      q('C.2', 0.5, ['ana.4'], L`En utilisant le signe de $f$, en déduire un nouveau majorant de $e$.`, {
        hints: [L`$f>0$ sur $]0\,;1]$, donc $I>0$.`],
        solution: L`$I>0$ donne $2e<\frac{11}2$, soit $e<\frac{11}4=2{,}75$.`,
      }),
      q('C.3', 0.5, ['ana.4', 'ana.1'], L`Pour $\lambda<0$, calculer l'aire du domaine compris entre $\Delta$, $\mathcal C$ et les droites $x=\lambda$ et $x=0$, puis sa limite quand $\lambda\to-\infty$.`, {
        answer: nb(3),
        hints: [L`L'écart vaut $(2-x)e^x$, de primitive $(3-x)e^x$.`],
        solution: L`$\int_\lambda^0(2-x)e^xdx=\left[(3-x)e^x\right]_\lambda^0=3-(3-\lambda)e^\lambda\to3$.`,
      }),
      q('C.4', 1, ['ana.1', 'ana.2'], L`Démontrer que $\mathcal C$ coupe la droite $y=x$ en exactement deux points : l'origine et un point d'abscisse $\delta\in\,]1\,;2[$. Donner $\delta$ arrondi à $10^{-2}$.`, {
        answer: nb('1.59'),
        hints: [L`$f(x)=x\iff k(x)=(x-2)e^x+2=0$ ; étudie $k$ (minimum en 1).`],
        solution: L`$k'(x)=(x-1)e^x$ : $k$ décroît sur $]-\infty\,;1]$ de 2 (limite en $-\infty$) à $k(1)=2-e<0$, puis croît vers $+\infty$. $k(0)=0$ : seule solution sur $]-\infty\,;1]$. Sur $[1\,;+\infty[$, une solution $\delta$, avec $k(2)=2>0$. $k(1{,}59)<0<k(1{,}595)$ : $\delta\approx1{,}59$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 7: 'Partie B : encadrements de e', 11: 'Partie C : intégrales et intersection' },
  ),
])
