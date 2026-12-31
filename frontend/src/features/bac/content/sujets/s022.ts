import { L, cx, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S022 = sujet(22, 'Bac blanc : cosinus de 7π/12, régression prix-demande, cercle et corde, intégrales de xⁿ ln x', 2, [
  partie('Exercice 1', 4, L`On considère les nombres complexes $z_1=1+i\sqrt3$ et $z_2=1-i$.`, [
    q('1', 0.5, ['alg.3'], L`Déterminer le module et l'argument principal de $z_1$.`, {
      answer: nbs(['module', 'argument'], [2, 'pi/3']),
      hints: [L`Mets 2 en facteur : $z_1=2\left(\frac12+i\frac{\sqrt3}2\right)$.`],
      solution: L`$|z_1|=\sqrt{1+3}=2$ et $z_1=2\left(\cos\frac\pi3+i\sin\frac\pi3\right)=2e^{i\pi/3}$.`,
    }),
    q('2', 0.5, ['alg.3'], L`Déterminer le module et l'argument principal de $z_2$.`, {
      answer: nbs(['module', 'argument'], ['sqrt(2)', '-pi/4']),
      hints: [L`$z_2=\sqrt2\left(\frac{\sqrt2}2-i\frac{\sqrt2}2\right)$.`],
      solution: L`$|z_2|=\sqrt2$ et $z_2=\sqrt2e^{-i\pi/4}$.`,
    }),
    q('3', 0.5, ['alg.3'], L`En déduire la forme exponentielle de $Z=\dfrac{z_1}{z_2}$. Donner son argument principal.`, {
      answer: nb('7pi/12'),
      hints: [L`Les modules se divisent et les arguments se soustraient.`],
      solution: L`$Z=\dfrac2{\sqrt2}e^{i(\pi/3+\pi/4)}=\sqrt2e^{7i\pi/12}$.`,
    }),
    q('4', 1, ['alg.2'], L`Déterminer la forme algébrique de $Z$.`, {
      answer: cx('(1-sqrt(3))/2', '(1+sqrt(3))/2'),
      hints: [L`Multiplie par le conjugué $1+i$ de $z_2$.`],
      solution: L`$Z=\dfrac{(1+i\sqrt3)(1+i)}{2}=\dfrac{1-\sqrt3}2+i\dfrac{1+\sqrt3}2$.`,
    }),
    q('5', 0.75, ['alg.3'], L`En déduire la valeur exacte de $\cos\dfrac{7\pi}{12}$.`, {
      answer: nb('(sqrt(2)-sqrt(6))/4'),
      hints: [L`Identifie les parties réelles : $\sqrt2\cos\frac{7\pi}{12}=\frac{1-\sqrt3}2$.`],
      solution: L`$\cos\dfrac{7\pi}{12}=\dfrac{1-\sqrt3}{2\sqrt2}=\dfrac{\sqrt2-\sqrt6}4\approx-0{,}259$.`,
    }),
    q('6', 0.75, ['alg.3', 'arith.1'], L`Déterminer le plus petit entier $n>0$ tel que $Z^n$ soit un nombre réel.`, {
      answer: nb(12),
      hints: [L`$Z^n$ est réel si et seulement si un argument de $Z^n$ est multiple de $\pi$.`],
      solution: L`$Z^n=(\sqrt2)^ne^{7in\pi/12}$ est réel si et seulement si $\frac{7n}{12}$ est entier, c'est-à-dire 12 divise $7n$ ; comme $\operatorname{PGCD}(7,12)=1$, 12 divise $n$ (Gauss). Le plus petit est $n=12$ ($Z^{12}=2^6e^{7i\pi}=-64$).`,
    }),
  ]),

  partie('Exercice 2', 3, L`Une boutique étudie la demande $y$ (nombre d'articles vendus par jour) en fonction du prix $x$ (en centaines de F CFA) :

Prix $x_i$ : 10, 20, 30, 40, 50
Demande $y_i$ : 52 ; 47 ; 41 ; 38 ; 32`, [
    q('1', 0.5, ['alg.6'], L`Calculer les coordonnées du point moyen $G$.`, {
      answer: nbs(['$\\bar x=$', '$\\bar y=$'], [30, 42]),
      hints: [L`Fais la moyenne de chaque ligne.`],
      solution: L`$\bar x=\frac{150}5=30$ et $\bar y=\frac{210}5=42$.`,
    }),
    q('2', 1, ['alg.6'], L`Calculer $V(x)$ et $\operatorname{cov}(x,y)$, puis déterminer l'équation $y=ax+b$ de la droite de régression de $y$ en $x$.`, {
      answer: nbs(['$a=$', '$b=$'], ['-0.49', '56.7']),
      hints: [L`$\operatorname{cov}(x,y)=\frac15\sum(x_i-\bar x)(y_i-\bar y)$ ; puis $a=\frac{\operatorname{cov}(x,y)}{V(x)}$ et $b=\bar y-a\bar x$.`],
      solution: L`$V(x)=\frac{400+100+0+100+400}5=200$, $\operatorname{cov}(x,y)=\frac{-200-50+0-40-200}5=-98$. $a=-0{,}49$ et $b=42+0{,}49\times30=56{,}7$.`,
    }),
    q('3', 0.75, ['alg.6'], L`On donne $V(y)=48{,}4$. Calculer le coefficient de corrélation linéaire $r$ (arrondi à $10^{-3}$).`, {
      answer: nb('-0.996'),
      hints: [L`$r=\dfrac{\operatorname{cov}(x,y)}{\sqrt{V(x)V(y)}}$.`],
      solution: L`$r=\dfrac{-98}{\sqrt{200\times48{,}4}}\approx-0{,}996$ : forte corrélation négative, l'ajustement affine est justifié.`,
    }),
    q('4', 0.75, ['alg.6'], L`Déterminer la valeur de $x$ (en centaines de F CFA, arrondie à $10^{-1}$) pour laquelle la demande tomberait à 25 articles par jour. Que penser de cette estimation ?`, {
      answer: nb('64.7'),
      hints: [L`Résous $-0{,}49x+56{,}7=25$.`],
      solution: L`$x=\dfrac{56{,}7-25}{0{,}49}\approx64{,}7$, soit environ 6 470 F CFA. Cette valeur sort de l'intervalle des données $[10\,;50]$ : l'extrapolation est à prendre avec prudence.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Dans un repère orthonormé, on considère l'ensemble $\mathcal C$ des points $M(x\,;y)$ tels que $x^2+y^2+2x-6y-15=0$, et la droite $D$ d'équation $4x-3y+3=0$.`, [
    q('1', 1, ['geo.5'], L`Montrer que $\mathcal C$ est un cercle ; donner les coordonnées de son centre $\Omega$ et son rayon $R$.`, {
      answer: nbs(['$x_\\Omega=$', '$y_\\Omega=$', '$R=$'], [-1, 3, 5]),
      hints: [L`Écris $x^2+2x=(x+1)^2-1$ et $y^2-6y=(y-3)^2-9$.`],
      solution: L`$(x+1)^2+(y-3)^2=1+9+15=25$ : cercle de centre $\Omega(-1\,;3)$ et de rayon 5.`,
    }),
    q('2', 0.75, ['geo.5'], L`Calculer la distance de $\Omega$ à la droite $D$. Que peut-on en déduire ?`, {
      answer: nb(2),
      hints: [L`$d=\dfrac{|4x_\Omega-3y_\Omega+3|}{\sqrt{4^2+3^2}}$.`],
      solution: L`$d=\dfrac{|-4-9+3|}5=2<5$ : $D$ coupe $\mathcal C$ en deux points.`,
    }),
    q('3', 0.75, ['geo.5', 'geo.1'], L`Calculer la longueur de la corde découpée par $D$ sur $\mathcal C$.`, {
      answer: nb('2sqrt(21)'),
      hints: [L`Le projeté $H$ de $\Omega$ sur $D$ est le milieu de la corde ; utilise Pythagore dans le triangle $\Omega HP$, où $P$ est une extrémité de la corde.`],
      solution: L`$HP^2=R^2-d^2=25-4=21$ : la corde mesure $2\sqrt{21}\approx9{,}17$.`,
    }),
    q('4', 0.5, ['geo.5', 'geo.1'], L`Vérifier que $A(2\,;7)$ appartient à $\mathcal C$ et déterminer une équation de la tangente à $\mathcal C$ en $A$. Donner $y=\ldots$`, {
      answer: expr('-3x/4+17/2', { label: '$y=$' }),
      hints: [L`La tangente en $A$ est perpendiculaire au rayon : $\overrightarrow{\Omega A}$ est un vecteur normal.`],
      solution: L`$(2+1)^2+(7-3)^2=25$ : $A\in\mathcal C$. $\overrightarrow{\Omega A}(3\,;4)$ est normal à la tangente : $3(x-2)+4(y-7)=0$, soit $y=-\frac34x+\frac{17}2$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $]0\,;+\infty[$ par $f(x)=x^2\ln x$ et, pour tout entier naturel $n$, $I_n=\displaystyle\int_1^ex^n\ln x\,dx$.`,
    [
      q('A.1', 0.25, ['ana.1', 'ana.3'], L`Déterminer la limite de $f$ en 0.`, {
        answer: nb(0),
        hints: [L`Croissances comparées : $\lim_{x\to0}x^\alpha\ln x=0$ pour $\alpha>0$.`],
        solution: L`$x^2\ln x=x\times(x\ln x)\to0\times0=0$.`,
      }),
      q('A.2', 0.75, ['ana.2', 'ana.3'], L`Calculer $f'(x)$ et l'écrire sous forme factorisée.`, {
        answer: expr('x(2ln(x)+1)', { domain: [0.3, 4], label: "$f'(x)=$" }),
        hints: [L`Dérive le produit $x^2\times\ln x$ puis mets $x$ en facteur.`],
        solution: L`$f'(x)=2x\ln x+x^2\times\frac1x=x(2\ln x+1)$.`,
      }),
      q('A.3', 1, ['ana.6', 'ana.3'], L`Dresser le tableau de variations de $f$ et donner les coordonnées de son minimum.`, {
        answer: nbs(['abscisse', 'minimum'], ['e^(-1/2)', '-1/(2e)']),
        hints: [L`$2\ln x+1\ge0\iff x\ge e^{-1/2}$.`],
        solution: L`$f$ décroît sur $\left]0\,;e^{-1/2}\right]$ et croît ensuite. Minimum : $f\left(e^{-1/2}\right)=e^{-1}\times\left(-\frac12\right)=-\frac1{2e}$.`,
      }),
      q('A.4', 0.75, ['ana.2'], L`Déterminer une équation de la tangente à la courbe de $f$ au point d'abscisse 1. Donner $y=\ldots$`, {
        answer: expr('x-1', { label: '$y=$' }),
        hints: [L`$f(1)=0$ et $f'(1)=1$.`],
        solution: L`$y=x-1$.`,
      }),
      q('A.5', 0.5, ['ana.6'], L`Tracer la courbe de $f$ et sa tangente au point d'abscisse 1.`, {
        solution: L`La courbe part de l'origine (limite 0, prolongement), descend jusqu'au minimum $\left(e^{-1/2}\,;-\frac1{2e}\right)\approx(0{,}61\,;-0{,}18)$, recoupe l'axe en 1 avec la tangente $y=x-1$, puis croît vers $+\infty$.`,
      }),
      q('A.6', 1, ['ana.1', 'ana.6'], L`Montrer que l'équation $f(x)=1$ admet une unique solution $\beta$ sur $]0\,;+\infty[$ et que $1{,}5<\beta<1{,}6$.`, {
        solution: L`Sur $]0\,;1]$, $\ln x\le0$ donc $f(x)\le0<1$ : pas de solution. Sur $[1\,;+\infty[$, $f$ est continue et strictement croissante de $0$ à $+\infty$ : une unique solution $\beta$. $f(1{,}5)\approx0{,}912<1$ et $f(1{,}6)\approx1{,}203>1$, donc $1{,}5<\beta<1{,}6$.`,
      }),
      q('B.1', 0.5, ['ana.4'], L`À l'aide d'une intégration par parties, calculer $I_2=\displaystyle\int_1^ex^2\ln x\,dx$.`, {
        answer: nb('(2e^3+1)/9'),
        hints: [L`Pose $u=\ln x$ et $v'=x^2$.`],
        solution: L`$I_2=\left[\frac{x^3}3\ln x\right]_1^e-\displaystyle\int_1^e\frac{x^2}3dx=\frac{e^3}3-\frac{e^3-1}9=\frac{2e^3+1}9\approx4{,}57$.`,
      }),
      q('B.2', 1, ['ana.4', 'ana.1'], L`Pour $0<\lambda<1$, calculer $\displaystyle\int_\lambda^1f(x)\,dx$, puis en déduire l'aire du domaine limité par la courbe, l'axe des abscisses et les droites $x=\lambda$, $x=1$ quand $\lambda\to0$.`, {
        answer: nb('1/9'),
        hints: [L`Une primitive de $f$ est $F(x)=\frac{x^3}3\ln x-\frac{x^3}9$.`],
        solution: L`$\displaystyle\int_\lambda^1f=-\frac19-\frac{\lambda^3}3\ln\lambda+\frac{\lambda^3}9\to-\frac19$. Comme $f\le0$ sur $]0\,;1]$, l'aire tend vers $\frac19$ u.a.`,
      }),
      q('B.3', 0.5, ['ana.4'], L`Calculer la valeur moyenne de $f$ sur $[1\,;e]$ (arrondie à $10^{-2}$).`, {
        answer: nb('(2e^3+1)/(9(e-1))'),
        hints: [L`$\mu=\dfrac{I_2}{e-1}$.`],
        solution: L`$\mu=\dfrac{2e^3+1}{9(e-1)}\approx2{,}66$.`,
      }),
      q('C.1', 0.5, ['ana.4'], L`Calculer $I_0$.`, {
        answer: nb(1),
        hints: [L`Une primitive de $\ln x$ est $x\ln x-x$.`],
        solution: L`$I_0=\left[x\ln x-x\right]_1^e=0-(-1)=1$.`,
      }),
      q('C.2', 1.25, ['ana.4', 'alg.4'], L`À l'aide d'une intégration par parties, montrer que $I_n=\dfrac{ne^{n+1}+1}{(n+1)^2}$.`, {
        answer: expr('(ne^(n+1)+1)/(n+1)^2', { variable: 'n', domain: [0, 5], label: '$I_n=$' }),
        hints: [L`Pose $u=\ln x$ et $v'=x^n$, donc $v=\frac{x^{n+1}}{n+1}$.`],
        solution: L`$I_n=\left[\frac{x^{n+1}}{n+1}\ln x\right]_1^e-\displaystyle\int_1^e\frac{x^n}{n+1}dx=\frac{e^{n+1}}{n+1}-\frac{e^{n+1}-1}{(n+1)^2}=\frac{ne^{n+1}+1}{(n+1)^2}$.`,
      }),
      q('C.3', 0.25, ['ana.4'], L`Vérifier la cohérence avec les résultats des questions B.1 et C.1.`, {
        solution: L`Pour $n=0$ : $\frac{0+1}1=1=I_0$. Pour $n=2$ : $\frac{2e^3+1}9=I_2$.`,
      }),
      q('C.4', 1, ['alg.4', 'ana.1'], L`Déterminer la limite de $\dfrac{(n+1)I_n}{e^{n+1}}$ quand $n\to+\infty$.`, {
        answer: nb(1),
        hints: [L`Remplace $I_n$ par son expression et sépare en deux fractions.`],
        solution: L`$\dfrac n{n+1}\to1$ et $\dfrac1{(n+1)e^{n+1}}\to0$ : la limite vaut 1, c'est-à-dire $I_n\sim\dfrac{e^{n+1}}{n+1}$.`,
      }),
      q('C.5', 0.75, ['alg.4', 'ana.4'], L`Montrer, sans calcul de $I_n$, que la suite $(I_n)$ est croissante.`, {
        solution: L`Sur $[1\,;e]$, $x^{n+1}\ge x^n$ et $\ln x\ge0$, donc $x^{n+1}\ln x\ge x^n\ln x$. Par croissance de l'intégrale, $I_{n+1}\ge I_n$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 6: 'Partie B : aires', 9: 'Partie C : la suite (Iₙ)' },
  ),
])
