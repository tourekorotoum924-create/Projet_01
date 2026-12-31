import { L, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S064 = sujet(64, 'Bac blanc : semences de deux fournisseurs, n⁵ − n divisible par 30, triangle par Al-Kashi, fonction ln x / x et équation aᵇ = bᵃ', 2, [
  partie('Exercice 1', 4, L`Une coopérative achète ses sacs de semences chez deux fournisseurs : 70 % chez $F_1$ et 30 % chez $F_2$. 4 % des sacs de $F_1$ et 10 % des sacs de $F_2$ sont avariés. On choisit un sac au hasard dans le stock ; on note $A$ l'événement « le sac est avarié ».`, [
    q('1', 0.75, ['alg.7'], L`Construire un arbre pondéré et calculer $P(A)$.`, {
      answer: nb('0.058'),
      hints: [L`Formule des probabilités totales avec $F_1$ et $F_2$.`],
      solution: L`$P(A)=0{,}7\times0{,}04+0{,}3\times0{,}1=0{,}028+0{,}03=0{,}058$.`,
    }),
    q('2', 0.75, ['alg.7'], L`Le sac choisi est avarié. Calculer la probabilité qu'il provienne de $F_2$. Commenter, sachant que $F_2$ ne fournit que 30 % du stock.`, {
      answer: nb('15/29'),
      hints: [L`Utilise la définition d'une probabilité conditionnelle avec le résultat de la question 1.`],
      solution: L`$P_A(F_2)=\frac{0{,}03}{0{,}058}=\frac{15}{29}\approx0{,}517$ : plus de la moitié des sacs avariés viennent de $F_2$, qui fournit pourtant moins du tiers du stock.`,
    }),
    q('3', 0.75, ['alg.7'], L`On prélève 20 sacs ; le stock est assez grand pour assimiler ce prélèvement à 20 tirages indépendants. On note $X$ le nombre de sacs avariés. Justifier la loi de $X$ et calculer son espérance.`, {
      answer: nb('1.16'),
      hints: [L`Chaque sac est avarié ou non, avec la même probabilité, indépendamment des autres.`],
      solution: L`20 épreuves de Bernoulli identiques et indépendantes, de succès « avarié » de probabilité $0{,}058$ : $X$ suit $\mathcal B(20\,;0{,}058)$ et $E(X)=20\times0{,}058=1{,}16$.`,
    }),
    q('4', 0.75, ['alg.7'], L`Calculer $P(X\le1)$, arrondie à $10^{-3}$.`, {
      answer: nb('0.675'),
      hints: [L`$P(X\le1)=P(X=0)+P(X=1)$.`],
      solution: L`$0{,}942^{20}+20\times0{,}058\times0{,}942^{19}\approx0{,}675$.`,
    }),
    q('5', 1, ['alg.7', 'ana.3'], L`Déterminer le plus petit nombre $n$ de sacs à prélever pour que la probabilité d'obtenir au moins un sac avarié dépasse 0,95.`, {
      answer: nb(51),
      hints: [L`Passe à l'événement contraire, puis au logarithme ; attention au signe de $\ln0{,}942$.`],
      solution: L`$1-0{,}942^n\ge0{,}95\iff0{,}942^n\le0{,}05\iff n\ln0{,}942\le\ln0{,}05\iff n\ge\frac{\ln0{,}05}{\ln0{,}942}\approx50{,}1$ (on divise par $\ln0{,}942<0$). Donc $n=51$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`On démontre que, pour tout entier $n$, $n^5-n$ est divisible par 30.`, [
    q('1', 0.75, ['arith.4', 'arith.5'], L`À l'aide du petit théorème de Fermat, démontrer que 5 divise $n^5-n$.`, {
      solution: L`5 est premier : $n^5\equiv n\ [5]$ pour tout entier $n$ (si 5 ne divise pas $n$, $n^4\equiv1$, et sinon les deux membres sont nuls).`,
    }),
    q('2', 0.5, ['arith.1'], L`Vérifier que $n^5-n=(n-1)n(n+1)(n^2+1)$ et en déduire que 6 divise $n^5-n$.`, {
      solution: L`$n(n^4-1)=n(n^2-1)(n^2+1)$. Parmi trois entiers consécutifs, l'un est pair et l'un est multiple de 3 : 2 et 3 divisent le produit, donc 6 aussi.`,
    }),
    q('3', 0.5, ['arith.3'], L`En déduire que 30 divise $n^5-n$.`, {
      solution: L`$n^5-n=6a$ et 5 divise $6a$ avec $\operatorname{PGCD}(5,6)=1$ : 5 divise $a$ (Gauss), donc $30\mid n^5-n$.`,
    }),
    q('4', 0.75, ['arith.5', 'arith.7'], L`En déduire que $n^5$ et $n$ ont le même chiffre des unités. Donner le chiffre des unités de $2\,026^5$.`, {
      answer: nb(6),
      hints: [L`10 divise $n^5-n$.`],
      solution: L`10 divise 30, donc $n^5\equiv n\ [10]$. $2\,026^5$ se termine par 6.`,
    }),
    q('5', 0.5, ['arith.4', 'arith.5'], L`À l'aide du petit théorème de Fermat, déterminer le reste de $2^{100}$ dans la division par 7.`, {
      answer: nb(2),
      hints: [L`$2^6\equiv1\ [7]$ et $100=6\times16+4$.`],
      solution: L`$2^{100}=(2^6)^{16}\times2^4\equiv16\equiv2\ [7]$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Dans un triangle $ABC$, on a $AB=7$, $AC=5$ et $BC=8$. On note $I$ le milieu de $[BC]$.`, [
    q('1', 0.75, ['geo.1'], L`À l'aide de la formule d'Al-Kashi, calculer $\cos\widehat{BAC}$.`, {
      answer: nb('1/7'),
      hints: [L`$BC^2=AB^2+AC^2-2AB\times AC\cos\widehat A$.`],
      solution: L`$64=49+25-70\cos\widehat A$, d'où $\cos\widehat A=\frac{10}{70}=\frac17$.`,
    }),
    q('2', 0.5, ['geo.1'], L`En déduire $\overrightarrow{AB}\cdot\overrightarrow{AC}$.`, {
      answer: nb(5),
      hints: [L`$AB\times AC\times\cos\widehat A$.`],
      solution: L`$7\times5\times\frac17=5$.`,
    }),
    q('3', 0.75, ['geo.1'], L`Calculer $\sin\widehat{BAC}$ puis l'aire du triangle $ABC$.`, {
      answer: nbs(['$\\sin\\widehat{BAC}=$', 'aire'], ['4*sqrt(3)/7', '10*sqrt(3)']),
      hints: [L`$\sin^2+\cos^2=1$, l'angle étant compris entre 0 et $\pi$.`],
      solution: L`$\sin\widehat A=\sqrt{1-\frac1{49}}=\frac{4\sqrt3}7$. Aire $=\frac12\times7\times5\times\frac{4\sqrt3}7=10\sqrt3$.`,
    }),
    q('4', 0.5, ['geo.1'], L`Calculer la longueur $AI$.`, {
      answer: nb('sqrt(21)'),
      hints: [L`$\overrightarrow{AI}=\frac12\left(\overrightarrow{AB}+\overrightarrow{AC}\right)$.`],
      solution: L`$AI^2=\frac14(49+25+2\times5)=21$.`,
    }),
    q('5', 0.5, ['geo.1', 'geo.5'], L`On admet que le rayon $R$ du cercle circonscrit vérifie $BC=2R\sin\widehat A$. Calculer $R$.`, {
      answer: nb('7/sqrt(3)'),
      hints: [L`Utilise la question 3.`],
      solution: L`$R=\frac8{2\times\frac{4\sqrt3}7}=\frac7{\sqrt3}\approx4{,}04$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $h$ définie sur $]0\,;+\infty[$ par $h(x)=\dfrac{\ln x}x$, et on note $\mathcal H$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.75, ['ana.1', 'ana.3'], L`Déterminer les limites de $h$ en 0 et en $+\infty$. Interpréter graphiquement.`, {
        solution: L`En $0^+$ : $\ln x\to-\infty$ et $\frac1x\to+\infty$, $h\to-\infty$ (asymptote $x=0$). En $+\infty$ : $h\to0$ par croissances comparées (asymptote $y=0$).`,
      }),
      q('A.2', 0.75, ['ana.2', 'ana.3'], L`Étudier les variations de $h$ et donner son maximum.`, {
        answer: nb('1/e'),
        hints: [L`$h'(x)=\frac{1-\ln x}{x^2}$.`],
        solution: L`$h'$ a le signe de $1-\ln x$ : $h$ croît sur $]0\,;e]$ et décroît ensuite ; maximum $h(e)=\frac1e$.`,
      }),
      q('A.3', 0.5, ['ana.2'], L`Déterminer la tangente à $\mathcal H$ au point d'abscisse 1.`, {
        answer: expr('x-1', { label: '$y=$' }),
        hints: [L`$h(1)=0$ et $h'(1)=1$.`],
        solution: L`$y=h'(1)(x-1)+h(1)=x-1$.`,
      }),
      q('A.4', 0.5, ['ana.6'], L`Tracer $\mathcal H$ et cette tangente.`, {
        solution: L`$\mathcal H$ monte de $-\infty$ (près de l'axe des ordonnées), coupe l'axe des abscisses en 1 avec la pente 1, atteint $(e\,;\frac1e)\approx(2{,}72\,;0{,}37)$ puis redescend vers l'axe des abscisses par-dessus.`,
      }),
      q('B.1', 1, ['ana.1', 'ana.6'], L`On cherche les réels $0<a<b$ tels que $a^b=b^a$. Démontrer que cette égalité équivaut à $h(a)=h(b)$, puis que, pour tout $a\in\,]1\,;e[$, il existe un unique $b>e$ qui convient.`, {
        hints: [L`Prends le logarithme, puis applique le théorème des valeurs intermédiaires à $h$ sur $]e\,;+\infty[$.`],
        solution: L`$a^b=b^a\iff b\ln a=a\ln b\iff h(a)=h(b)$. Pour $a\in\,]1\,;e[$, $0<h(a)<\frac1e$ ; $h$ est continue strictement décroissante de $\frac1e$ à 0 sur $]e\,;+\infty[$ : un unique $b>e$ avec $h(b)=h(a)$.`,
      }),
      q('B.2', 0.75, ['ana.6', 'arith.1'], L`Vérifier que $2^4=4^2$, puis démontrer que $(2\,;4)$ est le seul couple d'entiers $2\le a<b$ tel que $a^b=b^a$.`, {
        hints: [L`$a<e<b$ nécessairement ; puis unicité de $b$.`],
        solution: L`$16=16$. $h$ est strictement monotone sur $]0\,;e]$ et sur $[e\,;+\infty[$, donc $h(a)=h(b)$ avec $a<b$ impose $a<e<b$. L'entier $a\ge2$ vaut donc 2, et $b$ est l'unique réel $>e$ tel que $h(b)=h(2)$ : c'est 4.`,
      }),
      q('B.3', 1, ['ana.3'], L`Pour $t>0$, on pose $a_t=\left(1+\frac1t\right)^t$ et $b_t=\left(1+\frac1t\right)^{t+1}$. Démontrer que $a_t<b_t$ et que $a_t^{\,b_t}=b_t^{\,a_t}$.`, {
        hints: [L`Exprime $\ln a_t$ et $\ln b_t$ à l'aide de $\ln\left(1+\frac1t\right)$, puis compare $b_t\ln a_t$ et $a_t\ln b_t$ en utilisant $b_t=a_t\left(1+\frac1t\right)$.`],
        solution: L`$b_t=a_t\left(1+\frac1t\right)>a_t$. Avec $\ell=\ln\left(1+\frac1t\right)$ : $b_t\ln a_t=a_t\left(1+\frac1t\right)t\ell=a_t(t+1)\ell=a_t\ln b_t$. Donc $a_t^{\,b_t}=b_t^{\,a_t}$.`,
      }),
      q('B.4', 0.5, ['ana.3'], L`Calculer $a_t$ et $b_t$ pour $t=1$, puis pour $t=2$.`, {
        answer: nbs(['$a_2=$', '$b_2=$'], ['9/4', '27/8']),
        hints: [L`$1+\frac12=\frac32$.`],
        solution: L`$t=1$ : $a_1=2$, $b_1=4$ (le couple de B.2). $t=2$ : $a_2=\left(\frac32\right)^2=\frac94$ et $b_2=\left(\frac32\right)^3=\frac{27}8$.`,
      }),
      q('B.5', 0.75, ['ana.1', 'ana.3'], L`Déterminer les limites de $a_t$ et de $b_t$ quand $t\to+\infty$.`, {
        answer: nb('e'),
        hints: [L`Pose $u=\frac1t$ et utilise $\lim\limits_{u\to0}\frac{\ln(1+u)}u=1$.`],
        solution: L`$\ln a_t=t\ln\left(1+\frac1t\right)=\frac{\ln(1+u)}u\to1$, donc $a_t\to e$. Puis $b_t=a_t\left(1+\frac1t\right)\to e$. Les deux limites valent $e$.`,
      }),
      q('B.6', 1, ['ana.6', 'ana.3'], L`Démontrer que $a_t<e<b_t$ pour tout $t>0$ de deux façons : à l'aide de B.2 et B.3, puis directement à l'aide de l'inégalité $\ln(1+u)<u<(1+u)\ln(1+u)$ pour $u>0$ (admise).`, {
        hints: [L`Première façon : où se trouvent $a$ et $b$ quand $h(a)=h(b)$ avec $a<b$ ? Seconde façon : prends $u=\frac1t$.`],
        solution: L`(1) $h(a_t)=h(b_t)$ avec $a_t<b_t$ impose $a_t<e<b_t$ (B.2). (2) Avec $u=\frac1t$ : $\ln a_t=\frac{\ln(1+u)}u<1$ et $\ln b_t=\frac{(1+u)\ln(1+u)}u>1$.`,
      }),
      q('C.1', 0.5, ['ana.2', 'ana.3'], L`On pose $f(x)=x^{1/x}=e^{h(x)}$ pour $x>0$. Démontrer que $f'(x)=h'(x)f(x)$ et en déduire le maximum de $f$.`, {
        answer: nb('e^(1/e)'),
        hints: [L`Dérivée de $e^u$ : $u'e^u$.`],
        solution: L`$f'=h'e^h$ a le signe de $h'$ : $f$ croît sur $]0\,;e]$ et décroît ensuite ; maximum $f(e)=e^{1/e}\approx1{,}44$.`,
      }),
      q('C.2', 0.5, ['ana.3', 'ana.6'], L`À l'aide de l'inégalité $e^u\ge1+u$ (admise), démontrer que $f(x)\ge1+h(x)$ pour tout $x>0$.`, {
        solution: L`Avec $u=h(x)$ : $f(x)=e^{h(x)}\ge1+h(x)$.`,
      }),
      q('C.3', 0.5, ['ana.4'], L`Calculer $\displaystyle\int_1^eh(x)\,dx$.`, {
        answer: nb('0.5'),
        hints: [L`$h=u'u$ avec $u=\ln x$.`],
        solution: L`$\left[\frac{(\ln x)^2}2\right]_1^e=\frac12$.`,
      }),
      q('C.4', 1, ['ana.4', 'ana.6'], L`Démontrer que $e-\dfrac12\le\displaystyle\int_1^ef(x)\,dx\le(e-1)e^{1/e}$.`, {
        hints: [L`Intègre C.2 entre 1 et $e$, puis utilise le maximum de $f$.`],
        solution: L`$\int_1^ef\ge\int_1^e(1+h)=(e-1)+\frac12=e-\frac12\approx2{,}22$. Et $f\le e^{1/e}$ sur $[1\,;e]$ : $\int_1^ef\le(e-1)e^{1/e}\approx2{,}48$.`,
      }),
    ],
    { 0: 'Partie A : étude de h', 4: 'Partie B : l’équation aᵇ = bᵃ', 10: 'Partie C : la fonction x^(1/x)' },
  ),
])
