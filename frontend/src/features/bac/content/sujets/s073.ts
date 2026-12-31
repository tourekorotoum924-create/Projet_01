import { L, cx, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S073 = sujet(73, 'Bac blanc : lignes de niveau du produit scalaire MA·MB, un nombre écrit abc en base six et cba en base neuf, quatre points cocycliques, fonction x(ln x)² et primitive par deux intégrations par parties', 2, [
  partie('Exercice 1', 4, L`Dans un repère orthonormé, on considère les points $A(-1\,;0)$, $B(3\,;0)$ et le milieu $I$ de $[AB]$. Pour tout réel $k$, on note $\mathcal E_k$ l'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=k$.`, [
    q('1', 0.75, ['geo.1'], L`Démontrer que, pour tout point $M$, $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-4$.`, {
      hints: [L`Introduis $I$ dans les deux vecteurs ; $\overrightarrow{IB}=-\overrightarrow{IA}$.`],
      solution: L`$\overrightarrow{MA}\cdot\overrightarrow{MB}=\left(\overrightarrow{MI}+\overrightarrow{IA}\right)\cdot\left(\overrightarrow{MI}-\overrightarrow{IA}\right)=MI^2-IA^2=MI^2-4$, car $IA=2$.`,
    }),
    q('2', 1, ['geo.1', 'geo.5'], L`Discuter suivant les valeurs de $k$ la nature de $\mathcal E_k$.`, {
      hints: [L`Compare $k+4$ à 0.`],
      solution: L`$M\in\mathcal E_k\iff MI^2=k+4$. Si $k<-4$ : ensemble vide ; $k=-4$ : $\{I\}$ ; $k>-4$ : cercle de centre $I(1\,;0)$ et de rayon $\sqrt{k+4}$ ($k=0$ donne le cercle de diamètre $[AB]$).`,
    }),
    q('3', 0.75, ['geo.5'], L`Pour $k=5$, donner une équation de $\mathcal E_5$ et les ordonnées de ses points d'intersection avec l'axe des ordonnées.`, {
      answer: nbs(['$y=$', '$y=$'], ['2*sqrt(2)', '-2*sqrt(2)'], true),
      hints: [L`Le rayon vaut $\sqrt{k+4}$.`],
      solution: L`$(x-1)^2+y^2=9$ ; pour $x=0$ : $y^2=8$, $y=\pm2\sqrt2$.`,
    }),
    q('4', 0.75, ['geo.4', 'geo.1'], L`Soit $G$ le barycentre de $(A,1)$ et $(B,3)$. Démontrer que $\left(\overrightarrow{MA}+3\overrightarrow{MB}\right)\cdot\left(\overrightarrow{MA}-\overrightarrow{MB}\right)=4\overrightarrow{MG}\cdot\overrightarrow{BA}$, puis déterminer l'ensemble des points $M$ tels que ce produit soit nul ; donner son équation $x=c$.`, {
      answer: nb(2),
      hints: [L`Réduis chaque facteur ; l'ensemble est une droite perpendiculaire à $(AB)$.`],
      solution: L`$\overrightarrow{MA}+3\overrightarrow{MB}=4\overrightarrow{MG}$ et $\overrightarrow{MA}-\overrightarrow{MB}=\overrightarrow{BA}$. Le produit est nul si et seulement si $(MG)\perp(AB)$ (ou $M=G$) : c'est la perpendiculaire à $(AB)$ en $G\left(\frac{-1+9}4\,;0\right)=(2\,;0)$, d'équation $x=2$.`,
    }),
    q('5', 0.75, ['geo.5'], L`Pour quelle valeur de $k$ le cercle $\mathcal E_k$ est-il tangent à la droite d'équation $x=2$ ?`, {
      answer: nb(-3),
      hints: [L`La distance de $I$ à cette droite doit être égale au rayon.`],
      solution: L`$d(I,D)=1=\sqrt{k+4}$, soit $k=-3$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`On cherche un entier naturel $N$ qui s'écrit $\overline{abc}$ en base six et $\overline{cba}$ en base neuf, avec $a\ne0$ et $c\ne0$.`, [
    q('1', 0.75, ['arith.7'], L`Préciser les valeurs possibles des chiffres $a$, $b$, $c$, puis démontrer que $35a=3b+80c$.`, {
      hints: [L`Écris $N$ de deux façons à l'aide des puissances de 6 et de 9.`],
      solution: L`Ce sont des chiffres de la base six : $a,b,c\in\{0,\dots,5\}$, avec $a,c\ge1$. $N=36a+6b+c=81c+9b+a$, d'où $35a=3b+80c$.`,
    }),
    q('2', 0.75, ['arith.3', 'arith.7'], L`En déduire que 5 divise $b$, puis que $b=0$ ou $b=5$.`, {
      hints: [L`$3b=35a-80c$ ; 5 est premier avec 3.`],
      solution: L`$3b=5(7a-16c)$ : 5 divise $3b$ et est premier avec 3, donc divise $b$ (Gauss). Comme $0\le b\le5$, $b\in\{0\,;5\}$.`,
    }),
    q('3', 1, ['arith.7', 'arith.1', 'arith.3'], L`Étudier les deux cas et déterminer $N$.`, {
      answer: nb(212),
      hints: [L`Pour $b=5$, l'égalité devient $7a=3+16c$ ; essaie les valeurs de $c$.`],
      solution: L`$b=0$ : $7a=16c$, donc 16 divise $a$ (Gauss), impossible pour $1\le a\le5$. $b=5$ : $7a=3+16c$ ; $c=1$ donne $7a=19$, impossible ; $c=2$ donne $a=5$ ; $c\ge3$ donne $7a\ge51$, impossible. Donc $a=5$, $b=5$, $c=2$ et $N=36\times5+30+2=212$.`,
    }),
    q('4', 0.5, ['arith.7'], L`Vérifier le résultat en écrivant $N$ en base six et en base neuf.`, {
      solution: L`$212=5\times36+5\times6+2$ : $\overline{552}_6$. $212=2\times81+5\times9+5$ : $\overline{255}_9$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Le plan complexe est rapporté à un repère orthonormé direct. On considère les points $A$, $B$, $C$, $D$ d'affixes $a=6+2i$, $b=4+6i$, $c=-2+6i$ et $d=-4+2i$. On admet que quatre points distincts non alignés sont sur un même cercle si et seulement si le quotient $\dfrac{c-a}{c-b}\div\dfrac{d-a}{d-b}$ est réel.`, [
    q('1', 0.75, ['alg.2'], L`Calculer $\dfrac{c-a}{c-b}$ et $\dfrac{d-a}{d-b}$ sous forme algébrique ; donner le premier.`, {
      answer: cx('4/3', '-2/3'),
      hints: [L`$c-b=-6$ ; pour le second, multiplie par le conjugué du dénominateur.`],
      solution: L`$\frac{-8+4i}{-6}=\frac43-\frac23i$. $\frac{-10}{-8-4i}=\frac{10(8-4i)}{80}=1-\frac12i$.`,
    }),
    q('2', 0.75, ['alg.2', 'alg.3'], L`Calculer le quotient de ces deux nombres, et en déduire que $A$, $B$, $C$, $D$ sont sur un même cercle $\Gamma$.`, {
      answer: nb('4/3'),
      hints: [L`Factorise $\frac43-\frac23i$ par $\frac23$.`],
      solution: L`$\frac43-\frac23i=\frac23(2-i)$ et $1-\frac12i=\frac12(2-i)$ : le quotient vaut $\frac43$, réel. Les points ne sont pas alignés ($A$, $B$, $C$ ne le sont pas), donc ils sont cocycliques.`,
    }),
    q('3', 0.75, ['alg.3', 'geo.2'], L`Interpréter géométriquement l'égalité des arguments obtenue : que peut-on dire des angles $\left(\overrightarrow{CB},\overrightarrow{CA}\right)$ et $\left(\overrightarrow{DB},\overrightarrow{DA}\right)$ ?`, {
      hints: [L`$\arg\frac{c-a}{c-b}$ est une mesure de $\left(\overrightarrow{CB},\overrightarrow{CA}\right)$.`],
      solution: L`Le quotient est réel positif : $\arg\frac{c-a}{c-b}=\arg\frac{d-a}{d-b}$, donc les angles orientés $\left(\overrightarrow{CB},\overrightarrow{CA}\right)$ et $\left(\overrightarrow{DB},\overrightarrow{DA}\right)$ sont égaux : $C$ et $D$ voient le segment $[AB]$ sous le même angle (angles inscrits).`,
    }),
    q('4', 0.75, ['alg.2', 'geo.5'], L`Vérifier que le point $\Omega$ d'affixe $1+2i$ est équidistant de $A$, $B$, $C$, $D$. Donner le rayon de $\Gamma$.`, {
      answer: nb(5),
      hints: [L`Calcule les quatre modules $|z-(1+2i)|$.`],
      solution: L`$|5|=|3+4i|=|-3+4i|=|-5|=5$ : $\Gamma$ a pour centre $\Omega$ et pour rayon 5.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $]0\,;+\infty[$ par $f(x)=x(\ln x)^2$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.5, ['ana.1', 'ana.3'], L`En remarquant que $f(x)=\left(\sqrt x\ln x\right)^2$ et que $\sqrt x\ln x=2X\ln X$ avec $X=\sqrt x$, déterminer la limite de $f$ en 0. En déduire que $f$ se prolonge par continuité en 0. Déterminer la limite de $f$ en $+\infty$.`, {
        hints: [L`$X\ln X\to0$ quand $X\to0^+$.`],
        solution: L`$\ln x=2\ln X$, donc $\sqrt x\ln x=2X\ln X\to0$ et $f(x)\to0$ : on pose $f(0)=0$. En $+\infty$, $x\to+\infty$ et $(\ln x)^2\to+\infty$ : $f\to+\infty$.`,
      }),
      q('A.2', 0.5, ['ana.1', 'ana.2'], L`Étudier les limites de $\dfrac{f(x)}x$ en 0 et en $+\infty$. Interpréter graphiquement chacun des résultats.`, {
        hints: [L`$\frac{f(x)}x=(\ln x)^2$.`],
        solution: L`$\frac{f(x)-f(0)}{x-0}=(\ln x)^2\to+\infty$ en $0^+$ : $f$ n'est pas dérivable en 0, et $\mathcal C$ a une demi-tangente verticale à l'origine. En $+\infty$, $(\ln x)^2\to+\infty$ : branche parabolique de direction $(Oy)$.`,
      }),
      q('A.3', 1, ['ana.2', 'ana.3'], L`Démontrer que $f'(x)=\ln x\,(\ln x+2)$ pour $x>0$, et dresser le tableau de variations de $f$. Donner le maximum local de $f$.`, {
        answer: nb('4/e^2'),
        hints: [L`$f'$ s'annule en $e^{-2}$ et en 1 ; étudie le signe du produit.`],
        solution: L`$f'(x)=(\ln x)^2+x\times\frac{2\ln x}x=\ln x(\ln x+2)$. Positif sur $]0\,;e^{-2}[$, négatif sur $]e^{-2}\,;1[$, positif sur $]1\,;+\infty[$. Maximum local $f(e^{-2})=e^{-2}\times4=\frac4{e^2}\approx0{,}54$ ; minimum $f(1)=0$.`,
      }),
      q('A.4', 0.75, ['ana.6'], L`Démontrer que $f''(x)=\dfrac{2(\ln x+1)}x$. En déduire le point d'inflexion de $\mathcal C$.`, {
        answer: nbs(['abscisse', 'ordonnée'], ['1/e', '1/e']),
        hints: [L`Dérive $(\ln x)^2+2\ln x$.`],
        solution: L`$f''(x)=\frac{2\ln x}x+\frac2x=\frac{2(\ln x+1)}x$, qui change de signe en $e^{-1}$ : point d'inflexion $\left(\frac1e\,;\frac1e\right)$, car $f\left(e^{-1}\right)=e^{-1}\times1$.`,
      }),
      q('A.5', 0.25, ['ana.2'], L`Déterminer la tangente à $\mathcal C$ au point d'abscisse $e$.`, {
        answer: expr('3x-2e', { label: '$y=$' }),
        hints: [L`Utilise $y=f'(e)(x-e)+f(e)$.`],
        solution: L`$y=3(x-e)+e=3x-2e$.`,
      }),
      q('A.6', 0.5, ['ana.6'], L`Tracer $\mathcal C$ et cette tangente.`, {
        solution: L`$\mathcal C$ part verticalement de l'origine, monte jusqu'à $(0{,}14\,;0{,}54)$, redescend jusqu'à $(1\,;0)$ où elle touche l'axe des abscisses, puis remonte rapidement ; inflexion en $(0{,}37\,;0{,}37)$ ; elle passe par $(e\,;e)$.`,
      }),
      q('A.7', 1, ['ana.3', 'ana.6'], L`En étudiant $u(x)=\ln x-1+\dfrac1x$, démontrer que $\ln x\ge1-\dfrac1x$ pour tout $x>0$. En déduire que $f(x)\ge\dfrac{(x-1)^2}x$ pour tout $x\ge1$.`, {
        hints: [L`$u'(x)=\frac{x-1}{x^2}$ ; pour $x\ge1$, les deux membres de l'inégalité sont positifs.`],
        solution: L`$u$ décroît sur $]0\,;1]$ et croît ensuite : $u\ge u(1)=0$. Pour $x\ge1$, $0\le1-\frac1x=\frac{x-1}x\le\ln x$, donc $(\ln x)^2\ge\frac{(x-1)^2}{x^2}$ et $f(x)=x(\ln x)^2\ge\frac{(x-1)^2}x$.`,
      }),
      q('B.1', 1, ['ana.4', 'ana.3'], L`À l'aide de deux intégrations par parties successives, déterminer une primitive $F$ de $f$ sur $]0\,;+\infty[$.`, {
        answer: expr('x^2/2*ln(x)^2-x^2/2*ln(x)+x^2/4', { domain: [0.5, 3], label: '$F(x)=$', upToConstant: true }),
        hints: [L`Commence par dériver $(\ln x)^2$ et intégrer $x$ ; il reste à intégrer $x\ln x$, de la même façon.`],
        solution: L`$\int x(\ln x)^2=\frac{x^2}2(\ln x)^2-\int\frac{x^2}2\times\frac{2\ln x}x=\frac{x^2}2(\ln x)^2-\int x\ln x$, et $\int x\ln x=\frac{x^2}2\ln x-\int\frac x2=\frac{x^2}2\ln x-\frac{x^2}4$. D'où $F(x)=\frac{x^2}2(\ln x)^2-\frac{x^2}2\ln x+\frac{x^2}4$.`,
      }),
      q('B.2', 0.5, ['ana.4'], L`Calculer l'aire du domaine limité par $\mathcal C$, l'axe des abscisses et les droites $x=1$ et $x=e$.`, {
        answer: nb('(e^2-1)/4'),
        hints: [L`$f\ge0$ ; calcule $F(e)-F(1)$.`],
        solution: L`$F(e)-F(1)=\left(\frac{e^2}2-\frac{e^2}2+\frac{e^2}4\right)-\frac14=\frac{e^2-1}4\approx1{,}60$ u.a.`,
      }),
      q('B.3', 1, ['ana.4', 'ana.1'], L`Pour $0<\lambda<1$, calculer $\displaystyle\int_\lambda^1f(x)\,dx$, puis sa limite quand $\lambda\to0$. Interpréter.`, {
        answer: nb('0.25'),
        hints: [L`$\lambda^2\ln\lambda=\lambda\times\lambda\ln\lambda\to0$, et de même $\lambda^2(\ln\lambda)^2=(\lambda\ln\lambda)^2\to0$.`],
        solution: L`$F(1)-F(\lambda)=\frac14-\frac{\lambda^2}2(\ln\lambda)^2+\frac{\lambda^2}2\ln\lambda-\frac{\lambda^2}4\to\frac14$. C'est l'aire du domaine compris entre $\mathcal C$ et l'axe des abscisses sur $[0\,;1]$.`,
      }),
      q('B.4', 0.25, ['ana.4'], L`Comparer les deux aires obtenues en B.2 et B.3.`, {
        hints: [L`$\frac{e^2-1}4\approx1{,}60$.`],
        solution: L`L'aire sur $[1\,;e]$ (environ 1,60) vaut $e^2-1\approx6{,}4$ fois celle sur $[0\,;1]$ (0,25).`,
      }),
      q('B.5', 1, ['ana.1'], L`Démontrer que l'équation $f(x)=0{,}5$ a une unique solution $\beta$ dans $[1\,;+\infty[$, et donner $\beta$ arrondi à $10^{-2}$.`, {
        answer: nb('1.72'),
        hints: [L`$f$ croît strictement sur $[1\,;+\infty[$ ; calcule $f(1{,}715)$ et $f(1{,}72)$.`],
        solution: L`Sur $[1\,;+\infty[$, $f$ est continue, strictement croissante de 0 à $+\infty$ : une unique solution. $f(1{,}715)\approx0{,}499<0{,}5<0{,}506\approx f(1{,}72)$ : $\beta\approx1{,}72$.`,
      }),
      q('C.1', 0.75, ['ana.1', 'ana.6'], L`Discuter suivant les valeurs du réel $m>0$ le nombre de solutions de l'équation $f(x)=m$ dans $]0\,;+\infty[$. Donner ce nombre pour $m=0{,}5$.`, {
        answer: nb(3),
        hints: [L`Compare $m$ au maximum local $\frac4{e^2}\approx0{,}54$, en raisonnant sur chacun des trois intervalles de monotonie.`],
        solution: L`Sur $]0\,;e^{-2}]$, $f$ croît de 0 (exclu) à $\frac4{e^2}$ ; sur $[e^{-2}\,;1]$, elle décroît de $\frac4{e^2}$ à 0 ; sur $[1\,;+\infty[$, elle croît de 0 à $+\infty$. Si $0<m<\frac4{e^2}$ : trois solutions ; $m=\frac4{e^2}$ : deux ; $m>\frac4{e^2}$ : une. Pour $m=0{,}5$ : trois.`,
      }),
      q('C.2', 0.75, ['ana.1'], L`Pour $m=0{,}5$, donner arrondie à $10^{-2}$ la solution de $f(x)=m$ située dans $[e^{-2}\,;1]$.`, {
        answer: nb('0.23'),
        hints: [L`$f$ est décroissante sur cet intervalle ; calcule $f(0{,}225)$ et $f(0{,}23)$.`],
        solution: L`$f(0{,}225)\approx0{,}501>0{,}5>0{,}498\approx f(0{,}23)$ : la solution vaut environ 0,23.`,
      }),
      q('C.3', 0.25, ['ana.1'], L`Résoudre l'équation $f(x)=e$.`, {
        answer: nb('e'),
        hints: [L`Sur $]0\,;1]$, $f$ ne dépasse pas $\frac4{e^2}$.`],
        solution: L`Sur $]0\,;1]$, $f\le\frac4{e^2}<e$ : pas de solution. Sur $[1\,;+\infty[$, $f$ est strictement croissante et $f(e)=e$ : l'unique solution est $e$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 7: 'Partie B : primitive, aires et équation', 12: 'Partie C : une équation' },
  ),
])
