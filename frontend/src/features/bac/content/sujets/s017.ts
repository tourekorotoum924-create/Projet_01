import { L, choix, cx, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S017 = sujet(17, 'Bac blanc : équation du troisième degré, durée de vie, numération et logarithme d’un quotient', 2, [
  partie('Exercice 1', 4, L`On considère le polynôme $P(z)=z^3-5z^2+11z-15$, où $z$ est un nombre complexe. Le plan complexe est rapporté à un repère orthonormé direct.`, [
    q('1', 1, ['alg.2', 'alg.1'], L`Calculer $P(3)$, puis déterminer les réels $a$ et $b$ tels que $P(z)=(z-3)(z^2+az+b)$.`, {
      answer: nbs(['$a=$', '$b=$'], [-2, 5]),
      hints: [L`Développe $(z-3)(z^2+az+b)$ et identifie les coefficients de $z^2$ et le terme constant.`],
      solution: L`$P(3)=27-45+33-15=0$. $(z-3)(z^2+az+b)=z^3+(a-3)z^2+(b-3a)z-3b$ : $a-3=-5$ donne $a=-2$, $-3b=-15$ donne $b=5$ (et $b-3a=11$ convient).`,
    }),
    q('2', 0.75, ['alg.2', 'alg.1'], L`Résoudre dans $\mathbb C$ l'équation $z^2-2z+5=0$. Donner la solution de partie imaginaire positive.`, {
      answer: cx(1, 2),
      hints: [L`$\Delta=4-20=-16=(4i)^2$.`],
      solution: L`$\Delta=-16=(4i)^2$ : $z=\frac{2\pm4i}2=1\pm2i$. Les solutions de $P(z)=0$ sont $3$, $1+2i$ et $1-2i$.`,
    }),
    q('3', 1, ['alg.2'], L`On note $A$, $B$, $C$ les points d'affixes $z_A=1+2i$, $z_B=1-2i$ et $z_C=3$. Calculer $\dfrac{z_A-z_C}{z_B-z_C}$ sous forme algébrique.`, {
      answer: cx(0, -1),
      hints: [L`Multiplie numérateur et dénominateur par le conjugué du dénominateur.`],
      solution: L`$\dfrac{-2+2i}{-2-2i}=\dfrac{(-2+2i)(-2+2i)}{(-2)^2+2^2}=\dfrac{4-8i-4}{8}=-i$.`,
    }),
    q('4', 0.75, ['alg.2', 'geo.2'], L`En déduire la nature du triangle $ABC$.`, {
      answer: choix(['rectangle isocèle en $C$', 'équilatéral', 'rectangle en $A$ non isocèle'], 0),
      hints: [L`Interprète le module et un argument de $-i$.`],
      solution: L`$\left|\frac{z_A-z_C}{z_B-z_C}\right|=1$ donc $CA=CB$, et un argument de $-i$ est $-\frac\pi2$ : $(\overrightarrow{CB},\overrightarrow{CA})=-\frac\pi2$. $ABC$ est rectangle isocèle en $C$.`,
    }),
    q('5', 0.5, ['alg.2'], L`Déterminer l'affixe du point $D$ tel que $ACBD$ soit un carré.`, {
      answer: cx(-1, 0),
      hints: [L`Un carré est un parallélogramme : $\overrightarrow{AD}=\overrightarrow{CB}$.`],
      solution: L`$z_D=z_A+z_B-z_C=2-3=-1$. $ACBD$ est un parallélogramme avec un angle droit et deux côtés consécutifs égaux en $C$ : c'est un carré.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Binta achète une lampe dont la durée de vie $T$, en heures, suit la loi exponentielle de paramètre $\lambda=0{,}0005$ : pour tout $t\ge0$, $P(T\le t)=1-e^{-\lambda t}$. Les résultats seront arrondis à $10^{-4}$.`, [
    q('1', 0.5, ['alg.9'], L`Calculer la probabilité que la lampe tombe en panne avant 1 000 heures.`, {
      answer: nb('1-e^(-0.5)'),
      hints: [L`$P(T\le1\,000)=1-e^{-0{,}0005\times1\,000}$.`],
      solution: L`$P(T\le1\,000)=1-e^{-0{,}5}\approx0{,}3935$.`,
    }),
    q('2', 0.5, ['alg.9'], L`Quelle est la durée de vie moyenne de la lampe ?`, {
      answer: nb(2000),
      hints: [L`Pour une loi exponentielle, $E(T)=\frac1\lambda$.`],
      solution: L`$E(T)=\frac1{0{,}0005}=2\,000$ heures.`,
    }),
    q('3', 1.25, ['alg.9', 'alg.7'], L`Démontrer que, pour tous réels $s,t\ge0$, $P_{T\ge s}(T\ge s+t)=P(T\ge t)$. La lampe a déjà fonctionné 1 000 heures : calculer la probabilité qu'elle fonctionne encore au moins 1 500 heures de plus.`, {
      answer: nb('e^(-0.75)'),
      hints: [L`Calcule $P_{T\ge1\,000}(T\ge2\,500)=\dfrac{P(T\ge2\,500)}{P(T\ge1\,000)}$.`],
      solution: L`$P(T\ge u)=e^{-\lambda u}$, donc $P_{T\ge s}(T\ge s+t)=\dfrac{P(T\ge s+t)}{P(T\ge s)}=\dfrac{e^{-\lambda(s+t)}}{e^{-\lambda s}}=e^{-\lambda t}=P(T\ge t)$. Ici : $\dfrac{e^{-1{,}25}}{e^{-0{,}5}}=e^{-0{,}75}\approx0{,}4724$. C'est aussi $P(T\ge1\,500)$ : la loi exponentielle est « sans vieillissement ».`,
    }),
    q('4', 0.75, ['alg.9', 'ana.3'], L`Déterminer la durée $t_0$, arrondie à l'heure, telle que $P(T>t_0)=0{,}9$.`, {
      answer: nb(211),
      hints: [L`Résous $e^{-0{,}0005t}=0{,}9$ à l'aide du logarithme.`],
      solution: L`$-0{,}0005t_0=\ln0{,}9$, donc $t_0=\dfrac{-\ln0{,}9}{0{,}0005}\approx210{,}7$, soit environ 211 heures.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Questions de numération. On note $\overline{abc}_b$ l'écriture d'un entier en base $b$.`, [
    q('1', 0.75, ['arith.7'], L`Écrire 2 026 en base 2.`, {
      answer: nb('11111101010'),
      hints: [L`Divise successivement par 2 et lis les restes de bas en haut, ou décompose $2\,026$ en puissances de 2.`],
      solution: L`$2\,026=1\,024+512+256+128+64+32+8+2$, donc $2\,026=\overline{11111101010}_2$.`,
    }),
    q('2', 0.5, ['arith.7'], L`Écrire en base 10 l'entier $\overline{3021}_4$.`, {
      answer: nb(201),
      hints: [L`$\overline{3021}_4=3\times4^3+0\times4^2+2\times4+1$.`],
      solution: L`$3\times64+2\times4+1=201$.`,
    }),
    q('3', 0.75, ['arith.7', 'alg.1'], L`Déterminer la base $b$ telle que $\overline{132}_b=56$.`, {
      answer: nb(6),
      hints: [L`$\overline{132}_b=b^2+3b+2$, avec $b>3$ puisque le chiffre 3 apparaît.`],
      solution: L`$b^2+3b+2=56\iff b^2+3b-54=0\iff(b-6)(b+9)=0$. Avec $b>3$ : $b=6$. Vérification : $36+18+2=56$.`,
    }),
    q('4', 1, ['arith.7', 'arith.5'], L`Un entier s'écrit $\overline{acca}$ en base 10 ($a\ne0$). Montrer qu'il est divisible par 11, puis déterminer combien de ces entiers sont divisibles par 7.`, {
      answer: nb(18),
      hints: [L`$\overline{acca}=1\,001a+110c$ et $1\,001=7\times11\times13$.`],
      solution: L`$\overline{acca}=1\,001a+110c=11(91a+10c)$ : divisible par 11. Modulo 7 : $1\,001\equiv0$ et $110\equiv5$, donc $7\mid\overline{acca}\iff7\mid5c\iff c\in\{0,7\}$. Avec $a\in\{1,\dots,9\}$ : $9\times2=18$ entiers.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $D=]-\infty\,;-1[\,\cup\,]1\,;+\infty[$ par $f(x)=\ln\left(\dfrac{x-1}{x+1}\right)$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.75, ['ana.6'], L`Justifier que $f$ est bien définie sur $D$ et montrer qu'elle est impaire.`, {
        solution: L`$\frac{x-1}{x+1}>0\iff x<-1$ ou $x>1$ (tableau de signes). Pour $x\in D$, $-x\in D$ et $f(-x)=\ln\left(\frac{-x-1}{-x+1}\right)=\ln\left(\frac{x+1}{x-1}\right)=-f(x)$ : $f$ est impaire, on l'étudie sur $]1\,;+\infty[$.`,
      }),
      q('A.2', 0.25, ['ana.1', 'ana.3'], L`Déterminer la limite de $f$ en $+\infty$.`, {
        answer: nb(0),
        hints: [L`$\frac{x-1}{x+1}\to1$ et $\ln1=0$.`],
        solution: L`$\frac{x-1}{x+1}\to1$, donc $f(x)\to\ln1=0$ : la droite $y=0$ est asymptote.`,
      }),
      q('A.3', 0.25, ['ana.1', 'ana.3'], L`Déterminer la limite de $f$ en 1 (à droite).`, {
        answer: choix([L`$-\infty$`, L`$+\infty$`, '0'], 0),
        hints: [L`Quand $x\to1^+$, $\frac{x-1}{x+1}\to0^+$.`],
        solution: L`$\frac{x-1}{x+1}\to0^+$ et $\lim_{X\to0^+}\ln X=-\infty$ : $\lim_{1^+}f=-\infty$, la droite $x=1$ est asymptote.`,
      }),
      q('A.4', 1, ['ana.2', 'ana.3'], L`Calculer $f'(x)$ pour $x\in D$.`, {
        answer: expr('2/(x^2-1)', { domain: [1.5, 5], label: "$f'(x)=$" }),
        hints: [L`Sur $]1\,;+\infty[$, $f(x)=\ln(x-1)-\ln(x+1)$.`],
        solution: L`$f'(x)=\dfrac1{x-1}-\dfrac1{x+1}=\dfrac{2}{x^2-1}$ (formule valable sur tout $D$ avec $\frac{u'}u$).`,
      }),
      q('A.5', 0.25, ['ana.6'], L`Dresser le tableau de variations de $f$ sur $]1\,;+\infty[$.`, {
        solution: L`Sur $]1\,;+\infty[$, $x^2-1>0$ donc $f'(x)>0$ : $f$ croît de $-\infty$ à $0$ (limite). En particulier $f(x)<0$ sur $]1\,;+\infty[$.`,
      }),
      q('A.6', 0.75, ['ana.3'], L`Résoudre l'équation $f(x)=-1$ sur $]1\,;+\infty[$.`, {
        answer: nb('(e+1)/(e-1)'),
        hints: [L`$f(x)=-1\iff\dfrac{x-1}{x+1}=e^{-1}$.`],
        solution: L`$e(x-1)=x+1\iff x(e-1)=e+1\iff x=\dfrac{e+1}{e-1}\approx2{,}164$ (qui est bien supérieur à 1).`,
      }),
      q('A.7', 0.5, ['ana.6'], L`Tracer $\mathcal C$ (les deux branches) en utilisant l'imparité de $f$.`, {
        solution: L`Sur $]1\,;+\infty[$ : $f$ croît de $-\infty$ (asymptote $x=1$) vers 0 (asymptote $y=0$), courbe sous l'axe ; elle passe par $\left(\frac{e+1}{e-1}\,;-1\right)\approx(2{,}16\,;-1)$. Par symétrie de centre $O$, on obtient la branche de $]-\infty\,;-1[$, au-dessus de l'axe, avec l'asymptote $x=-1$.`,
      }),
      q('B.1', 1, ['ana.4', 'ana.2'], L`On pose, pour $x>1$, $G(x)=(x-1)\ln(x-1)-(x+1)\ln(x+1)$. Montrer que $G$ est une primitive de $f$ sur $]1\,;+\infty[$.`, {
        solution: L`$G'(x)=\ln(x-1)+1-\ln(x+1)-1=\ln(x-1)-\ln(x+1)=f(x)$.`,
      }),
      q('B.2', 1, ['ana.4'], L`Calculer l'aire, en unités d'aire, du domaine limité par $\mathcal C$, l'axe des abscisses et les droites $x=2$ et $x=3$.`, {
        answer: nb('6ln(2)-3ln(3)'),
        hints: [L`$f<0$ sur cet intervalle : l'aire vaut $-\displaystyle\int_2^3f(x)\,dx=G(2)-G(3)$.`],
        solution: L`$G(3)=2\ln2-4\ln4=-6\ln2$ et $G(2)=-3\ln3$. Aire : $G(2)-G(3)=6\ln2-3\ln3\approx0{,}863$ u.a.`,
      }),
      q('B.3', 0.5, ['ana.2'], L`Déterminer une équation de la tangente à $\mathcal C$ au point d'abscisse 3. Donner $y=\ldots$`, {
        answer: expr('x/4-3/4-ln(2)', { label: '$y=$' }),
        hints: [L`Calcule $f(3)$ et $f'(3)$ (question A.4).`],
        solution: L`$y=\frac14(x-3)-\ln2=\frac x4-\frac34-\ln2$.`,
      }),
      q('C.1', 0.25, ['alg.4', 'ana.3'], L`Pour tout entier $n\ge2$, on pose $S_n=f(2)+f(3)+\dots+f(n)$. Calculer $S_2$.`, {
        answer: nb('-ln(3)'),
        hints: [L`$S_2=f(2)$.`],
        solution: L`$S_2=f(2)=\ln\frac13=-\ln3$.`,
      }),
      q('C.2', 1.25, ['alg.4', 'ana.3'], L`Montrer que $S_n=\ln\left(\dfrac{2}{n(n+1)}\right)$.`, {
        answer: expr('ln(2/(n(n+1)))', { variable: 'n', domain: [2, 6], label: '$S_n=$' }),
        hints: [L`$S_n=\ln\left(\dfrac13\times\dfrac24\times\dfrac35\times\dots\times\dfrac{n-1}{n+1}\right)$ : beaucoup de facteurs se simplifient.`, L`Tu peux aussi raisonner par récurrence.`],
        solution: L`$S_n=\ln\displaystyle\prod_{k=2}^n\frac{k-1}{k+1}=\ln\frac{1\times2\times\dots\times(n-1)}{3\times4\times\dots\times(n+1)}=\ln\frac{1\times2}{n(n+1)}$.`,
      }),
      q('C.3', 0.5, ['alg.4', 'ana.1'], L`Déterminer la limite de $(S_n)$.`, {
        answer: choix([L`$-\infty$`, '0', L`$-\ln3$`], 0),
        hints: [L`$\frac2{n(n+1)}\to0^+$.`],
        solution: L`$\frac2{n(n+1)}\to0^+$, donc $S_n\to-\infty$.`,
      }),
      q('C.4', 1, ['alg.4', 'ana.3'], L`Déterminer le plus petit entier $n$ tel que $S_n<-5$.`, {
        answer: nb(17),
        hints: [L`$S_n<-5\iff n(n+1)>2e^5\approx296{,}8$.`],
        solution: L`$S_n<-5\iff\frac2{n(n+1)}<e^{-5}\iff n(n+1)>2e^5\approx296{,}8$. $16\times17=272$ et $17\times18=306$ : $n=17$.`,
      }),
      q('C.5', 0.75, ['ana.3', 'ana.6'], L`On admet que, pour tout réel $u>-1$, $\ln(1+u)\le u$. Montrer que, pour tout $x>1$, $f(x)\le-\dfrac2{x+1}$.`, {
        solution: L`Pour $x>1$, $\dfrac{x-1}{x+1}=1-\dfrac2{x+1}$ et $u=-\dfrac2{x+1}\in\,]-1\,;0[$. Donc $f(x)=\ln(1+u)\le u=-\dfrac2{x+1}$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 7: 'Partie B : aire et tangente', 10: 'Partie C : une somme télescopique' },
  ),
])
