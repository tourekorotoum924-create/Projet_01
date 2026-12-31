import { L, choix, cx, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S071 = sujet(71, 'Bac blanc : similitude indirecte z ↦ 2i z̄ + 3 − 3i, PGCD de n² + 2n et n² + 3n + 2, somme de deux jetons et fonction x − ln(1 + x²)', 2, [
  partie('Exercice 1', 4, L`Le plan complexe est rapporté à un repère orthonormé direct. On considère la transformation $s$ qui, au point $M$ d'affixe $z$, associe le point $M'$ d'affixe $z'=2i\bar z+3-3i$.`, [
    q('1', 0.5, ['geo.7'], L`Justifier que $s$ est une similitude indirecte et donner son rapport.`, {
      answer: nb(2),
      hints: [L`L'écriture complexe est de la forme $z'=a\bar z+b$.`],
      solution: L`$s$ s'écrit $z'=a\bar z+b$ avec $a=2i\ne0$ : c'est une similitude indirecte, de rapport $|a|=2$.`,
    }),
    q('2', 0.75, ['geo.7', 'alg.2'], L`En posant $z=x+iy$, déterminer l'affixe $\omega$ du centre $\Omega$ de $s$.`, {
      answer: cx(1, -1),
      hints: [L`Écris $z=2i\bar z+3-3i$ et sépare parties réelle et imaginaire.`],
      solution: L`$x+iy=2i(x-iy)+3-3i=(2y+3)+i(2x-3)$, d'où $x=2y+3$ et $y=2x-3$. Alors $x=4x-3$ : $x=1$, $y=-1$, $\omega=1-i$.`,
    }),
    q('3', 1, ['geo.7'], L`Soit $\Delta$ la droite d'équation $y=x-2$. Vérifier que $\Omega\in\Delta$, puis démontrer que pour tout point $M$ de $\Delta$, d'affixe $z=\omega+t(1+i)$ avec $t$ réel, on a $z'-\omega=2(z-\omega)$. Que représente $\Delta$ pour $s$ ?`, {
      hints: [L`Calcule $\bar z$, puis $2i\bar z$, et regroupe les termes.`],
      solution: L`$-1=1-2$. $\bar z=1+i+t(1-i)$, donc $2i\bar z=2i-2+t(2+2i)$ et $z'=1-i+2t(1+i)=\omega+2(z-\omega)$. Les points de $\Delta$ sont envoyés sur $\Delta$ par l'homothétie de centre $\Omega$ et de rapport 2 : $\Delta$ est l'axe de $s$, et $s$ est la composée de la réflexion d'axe $\Delta$ et de cette homothétie.`,
    }),
    q('4', 0.75, ['geo.7', 'geo.2'], L`Démontrer que $s\circ s$ a pour écriture complexe $z''=4z+c$ et donner $c$. Préciser la nature et les éléments de $s\circ s$.`, {
      answer: cx(-3, 3),
      hints: [L`Remplace $z$ par $z'$ dans l'écriture de $s$ ; $\overline{2i\bar z}=-2iz$.`],
      solution: L`$z''=2i\overline{z'}+3-3i=2i\left(-2iz+3+3i\right)+3-3i=4z+6i-6+3-3i=4z-3+3i$. C'est l'homothétie de rapport 4 et de centre $\Omega$ (point fixe : $3z=3-3i$, $z=1-i$).`,
    }),
    q('5', 0.5, ['geo.7'], L`Déterminer l'affixe de l'image $A'$ du point $A$ d'affixe $i$.`, {
      answer: cx(5, -3),
      hints: [L`$\bar i=-i$.`],
      solution: L`$2i\times(-i)+3-3i=2+3-3i=5-3i$.`,
    }),
    q('6', 0.5, ['geo.7', 'geo.5'], L`Déterminer l'image par $s$ du cercle $\mathcal C$ de centre $O$ et de rayon 1.`, {
      answer: nbs(['centre : partie réelle', 'centre : partie imaginaire', 'rayon'], [3, -3, 2]),
      hints: [L`Une similitude de rapport $k$ transforme un cercle en un cercle ; cherche l'image du centre.`],
      solution: L`L'image de $O$ a pour affixe $3-3i$ ; les distances sont multipliées par 2 : c'est le cercle de centre $3-3i$ et de rayon 2.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Pour tout entier naturel $n\ge1$, on pose $a=n^2+2n$ et $b=n^2+3n+2$.`, [
    q('1', 0.75, ['arith.1', 'alg.1'], L`Factoriser $a$ et $b$.`, {
      hints: [L`Cherche les racines du trinôme $n^2+3n+2$.`],
      solution: L`$a=n(n+2)$ et $b=(n+1)(n+2)$.`,
    }),
    q('2', 1, ['arith.2', 'arith.3'], L`Démontrer que $n$ et $n+1$ sont premiers entre eux, puis que $\operatorname{PGCD}(a,b)=n+2$.`, {
      hints: [L`Un diviseur commun de $n$ et $n+1$ divise leur différence ; utilise ensuite $\operatorname{PGCD}(ka,kb)=k\operatorname{PGCD}(a,b)$.`],
      solution: L`Un diviseur commun de $n$ et $n+1$ divise $(n+1)-n=1$. Donc $\operatorname{PGCD}(a,b)=(n+2)\operatorname{PGCD}(n,n+1)=n+2$.`,
    }),
    q('3', 0.75, ['arith.2', 'arith.1'], L`En déduire $\operatorname{PPCM}(a,b)$, et démontrer qu'il est divisible par 6.`, {
      hints: [L`$\operatorname{PGCD}\times\operatorname{PPCM}=ab$ ; parmi trois entiers consécutifs…`],
      solution: L`$\operatorname{PPCM}=\frac{ab}{n+2}=n(n+1)(n+2)$. Parmi trois entiers consécutifs, l'un est pair et l'un est multiple de 3 : 2 et 3, premiers entre eux, divisent le produit, donc 6 aussi.`,
    }),
    q('4', 0.5, ['arith.2'], L`Pour $n=2\,026$, donner $\operatorname{PGCD}(a,b)$.`, {
      answer: nb(2028),
      hints: [L`Utilise la question 2.`],
      solution: L`$n+2=2\,028$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Un sac contient quatre jetons indiscernables au toucher, numérotés 1, 1, 2 et 3. Binta tire simultanément deux jetons et note $X$ la somme des deux numéros.`, [
    q('1', 0.75, ['alg.7'], L`Déterminer la loi de $X$. Donner $P(X=3)$ et $P(X=4)$.`, {
      answer: nbs(['$P(X=3)=$', '$P(X=4)=$'], ['1/3', '1/3']),
      hints: [L`Il y a $\binom42=6$ tirages équiprobables ; distingue les deux jetons numérotés 1.`],
      solution: L`Tirages : $\{1,1\}$ (somme 2), deux tirages $\{1,2\}$ (somme 3), deux tirages $\{1,3\}$ (somme 4), $\{2,3\}$ (somme 5). $P(X=2)=P(X=5)=\frac16$, $P(X=3)=P(X=4)=\frac13$.`,
    }),
    q('2', 0.75, ['alg.7'], L`Calculer l'espérance et la variance de $X$.`, {
      answer: nbs(['$E(X)=$', '$V(X)=$'], ['3.5', '11/12']),
      hints: [L`$V(X)=E(X^2)-E(X)^2$.`],
      solution: L`$E(X)=\frac{2+6+8+5}6=\frac72$. $E(X^2)=\frac{4+18+32+25}6=\frac{79}6$, d'où $V(X)=\frac{79}6-\frac{49}4=\frac{11}{12}$.`,
    }),
    q('3', 0.75, ['alg.7'], L`Pour jouer, Binta paie une mise de $m$ francs et reçoit $X$ francs. Pour quelle valeur de $m$ le jeu est-il équitable ? Justifier.`, {
      answer: nb('3.5'),
      hints: [L`Le jeu est équitable quand l'espérance du gain algébrique est nulle.`],
      solution: L`Le gain algébrique est $X-m$, d'espérance $E(X)-m$. Le jeu est équitable si et seulement si $m=E(X)=3{,}5$ F.`,
    }),
    q('4', 0.75, ['alg.7'], L`Binta joue cinq parties indépendantes (elle remet les jetons après chaque partie). Calculer la probabilité, arrondie à $10^{-3}$, d'obtenir au moins une fois la somme 5.`, {
      answer: nb('0.598'),
      hints: [L`Passe à l'événement contraire.`],
      solution: L`Le nombre de sommes égales à 5 suit $\mathcal B\left(5\,;\frac16\right)$ ; $P=1-\left(\frac56\right)^5\approx0{,}598$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $\mathbb R$ par $f(x)=x-\ln(1+x^2)$, et $\mathcal C$ sa courbe dans un repère orthonormé. On note $\Delta$ la droite d'équation $y=x$.`,
    [
      q('A.1', 0.5, ['ana.1', 'ana.3'], L`Déterminer la limite de $f$ en $-\infty$. En écrivant $\ln(1+x^2)=2\ln x+\ln\left(1+\frac1{x^2}\right)$ pour $x>0$, déterminer la limite de $f$ en $+\infty$.`, {
        hints: [L`En $+\infty$, factorise $f(x)$ par $x$ et utilise $\frac{\ln x}x\to0$.`],
        solution: L`En $-\infty$ : $x\to-\infty$ et $-\ln(1+x^2)\to-\infty$, donc $f\to-\infty$. En $+\infty$ : $f(x)=x\left(1-\frac{2\ln x}x-\frac{\ln(1+1/x^2)}x\right)$ et la parenthèse tend vers 1 : $f\to+\infty$.`,
      }),
      q('A.2', 0.75, ['ana.2'], L`Démontrer que $f'(x)=\dfrac{(x-1)^2}{1+x^2}$ et en déduire le sens de variation de $f$.`, {
        hints: [L`Réduis $1-\frac{2x}{1+x^2}$ au même dénominateur.`],
        solution: L`$f'(x)=1-\frac{2x}{1+x^2}=\frac{x^2-2x+1}{1+x^2}=\frac{(x-1)^2}{1+x^2}\ge0$, nulle seulement en 1 : $f$ est strictement croissante sur $\mathbb R$.`,
      }),
      q('A.3', 0.5, ['ana.1', 'ana.6'], L`Déterminer les limites de $\dfrac{f(x)}x$ et de $f(x)-x$ en $+\infty$. Interpréter graphiquement, et préciser la position de $\mathcal C$ par rapport à $\Delta$.`, {
        answer: choix([L`branche parabolique de direction $\Delta$`, L`asymptote $\Delta$`, L`branche parabolique de direction $(Oy)$`], 0),
        hints: [L`Utilise le calcul de A.1 ; $f(x)-x=-\ln(1+x^2)$.`],
        solution: L`$\frac{f(x)}x\to1$ mais $f(x)-x=-\ln(1+x^2)\to-\infty$ : branche parabolique de direction $\Delta$. Comme $\ln(1+x^2)\ge0$, $\mathcal C$ est au-dessous de $\Delta$, avec un seul point commun, l'origine.`,
      }),
      q('A.4', 0.5, ['ana.2', 'ana.6'], L`Démontrer que $f''(x)=\dfrac{2(x^2-1)}{(1+x^2)^2}$. Étudier la convexité de $f$ et donner les abscisses des points d'inflexion.`, {
        answer: nbs(['abscisse', 'abscisse'], [-1, 1], true),
        hints: [L`Dérive le quotient de A.2 et factorise par $2(x-1)$.`],
        solution: L`$f''(x)=\frac{2(x-1)(1+x^2)-(x-1)^2\times2x}{(1+x^2)^2}=\frac{2(x-1)\left(1+x^2-x^2+x\right)}{(1+x^2)^2}=\frac{2(x-1)(x+1)}{(1+x^2)^2}$. $f$ est convexe sur $]-\infty\,;-1]$ et sur $[1\,;+\infty[$, concave sur $[-1\,;1]$ : inflexions en $-1$ et en 1.`,
      }),
      q('A.5', 0.5, ['ana.2'], L`Déterminer la tangente $T$ à $\mathcal C$ au point d'abscisse 1, et celle à l'origine. Donner l'équation $y=k$ de $T$.`, {
        answer: expr('1-ln(2)', { label: '$T$ : $y=$' }),
        hints: [L`$f'(1)=0$ ; $f'(0)=1$.`],
        solution: L`En 1 : tangente horizontale $y=1-\ln2\approx0{,}31$. À l'origine : $f'(0)=1$, la tangente est $\Delta$.`,
      }),
      q('A.6', 0.5, ['ana.6'], L`Tracer $\Delta$, $T$ et $\mathcal C$.`, {
        solution: L`$\mathcal C$ monte de $-\infty$, reste sous $\Delta$ en la touchant à l'origine, a des points d'inflexion en $(-1\,;-1{,}69)$ et en $(1\,;0{,}31)$, ce dernier avec une tangente horizontale, puis monte lentement sous $\Delta$.`,
      }),
      q('B.1', 0.5, ['ana.1'], L`Démontrer que $f$ réalise une bijection de $\mathbb R$ sur $\mathbb R$. Que peut-on dire de la courbe $\mathcal C'$ de sa bijection réciproque ?`, {
        hints: [L`Utilise A.1 et A.2 ; pense à la symétrie par rapport à $\Delta$.`],
        solution: L`$f$ est continue, strictement croissante, de limites $-\infty$ et $+\infty$ : bijection de $\mathbb R$ sur $\mathbb R$. $\mathcal C'$ est la symétrique de $\mathcal C$ par rapport à $\Delta$ ; comme $\mathcal C$ est tangente à $\Delta$ en $O$, $\mathcal C'$ l'est aussi. En $(1-\ln2\,;1)$, image du point à tangente horizontale, $\mathcal C'$ a une tangente verticale.`,
      }),
      q('B.2', 1, ['ana.1'], L`Démontrer que l'équation $f(x)=1$ admet une unique solution $\alpha$, avec $3<\alpha<4$, et donner $\alpha$ arrondi à $10^{-2}$.`, {
        answer: nb('3.67'),
        hints: [L`Calcule $f(3)$ et $f(4)$, puis procède par balayage.`],
        solution: L`Unicité par B.1. $f(3)=3-\ln10\approx0{,}70<1<1{,}17\approx4-\ln17=f(4)$. $f(3{,}67)\approx0{,}998<1<1{,}0005\approx f(3{,}675)$ : $\alpha\approx3{,}67$.`,
      }),
      q('B.3', 0.5, ['ana.2'], L`Déterminer les abscisses des points de $\mathcal C$ où la tangente est parallèle à la droite d'équation $y=\frac x2$.`, {
        answer: nbs(['$x=$', '$x=$'], ['2+sqrt(3)', '2-sqrt(3)'], true),
        hints: [L`Résous $f'(x)=\frac12$.`],
        solution: L`$\frac{(x-1)^2}{1+x^2}=\frac12\iff2x^2-4x+2=1+x^2\iff x^2-4x+1=0\iff x=2\pm\sqrt3$.`,
      }),
      q('B.4', 1, ['ana.1', 'ana.2'], L`On pose $g(x)=\frac x2-\ln(1+x^2)$. Étudier les variations de $g$ et démontrer que l'équation $f(x)=\frac x2$ a exactement trois solutions : 0, une solution $\beta_1\in\left]2-\sqrt3\,;2+\sqrt3\right[$ et une solution $\beta_2>2+\sqrt3$.`, {
        hints: [L`$f(x)=\frac x2\iff g(x)=0$ ; $g'$ s'annule aux abscisses trouvées en B.3. Calcule $g$ en ces points.`],
        solution: L`$g'(x)=\frac12-\frac{2x}{1+x^2}=\frac{x^2-4x+1}{2(1+x^2)}$ : $g$ croît sur $]-\infty\,;2-\sqrt3]$, décroît sur $[2-\sqrt3\,;2+\sqrt3]$, croît ensuite. $g(0)=0$ et $g$ strictement croissante avant $2-\sqrt3$ : seule solution 0 sur cet intervalle, et $g(2-\sqrt3)>0$. $g(2+\sqrt3)\approx1{,}87-2{,}70<0$ : une solution $\beta_1$ dans l'intervalle du milieu (TVI, stricte monotonie). Sur $[2+\sqrt3\,;+\infty[$, $g$ croît strictement vers $+\infty$ ($\frac{\ln(1+x^2)}x\to0$) : une solution $\beta_2$.`,
      }),
      q('C.1', 1.25, ['ana.3', 'ana.6'], L`Démontrer que $t-\dfrac{t^2}2\le\ln(1+t)\le t$ pour tout $t\ge0$.`, {
        hints: [L`Étudie les fonctions $t\mapsto t-\ln(1+t)$ et $t\mapsto\ln(1+t)-t+\frac{t^2}2$ sur $[0\,;+\infty[$.`],
        solution: L`$\varphi(t)=t-\ln(1+t)$ : $\varphi'(t)=\frac t{1+t}\ge0$ et $\varphi(0)=0$, donc $\varphi\ge0$. $\psi(t)=\ln(1+t)-t+\frac{t^2}2$ : $\psi'(t)=\frac1{1+t}-1+t=\frac{t^2}{1+t}\ge0$ et $\psi(0)=0$, donc $\psi\ge0$.`,
      }),
      q('C.2', 0.75, ['ana.4'], L`On note $I=\displaystyle\int_0^1\ln(1+x^2)\,dx$. Démontrer que $\dfrac7{30}\le I\le\dfrac13$, et interpréter $I$ comme une aire liée à $\mathcal C$ et $\Delta$.`, {
        answer: nbs(['minorant', 'majorant'], ['7/30', '1/3']),
        hints: [L`Applique C.1 avec $t=x^2$, puis intègre entre 0 et 1.`],
        solution: L`$x^2-\frac{x^4}2\le\ln(1+x^2)\le x^2$, d'où $\frac13-\frac1{10}=\frac7{30}\le I\le\frac13$. Comme $x-f(x)=\ln(1+x^2)\ge0$, $I$ est l'aire du domaine compris entre $\Delta$, $\mathcal C$ et les droites $x=0$ et $x=1$.`,
      }),
      q('C.3', 0.75, ['ana.4', 'ana.1'], L`Pour $a>0$, on note $\mathcal A(a)$ l'aire du domaine compris entre $\Delta$, $\mathcal C$ et les droites $x=0$ et $x=a$. Démontrer que $\dfrac{a^3}3-\dfrac{a^5}{10}\le\mathcal A(a)\le\dfrac{a^3}3$, puis déterminer la limite de $\dfrac{\mathcal A(a)}{a^3}$ quand $a\to0$.`, {
        answer: nb('1/3'),
        hints: [L`Même méthode qu'en C.2 entre 0 et $a$, puis gendarmes.`],
        solution: L`$\mathcal A(a)=\int_0^a\ln(1+x^2)dx$, encadrée par $\int_0^a\left(x^2-\frac{x^4}2\right)dx=\frac{a^3}3-\frac{a^5}{10}$ et $\int_0^ax^2dx=\frac{a^3}3$. Donc $\frac13-\frac{a^2}{10}\le\frac{\mathcal A(a)}{a^3}\le\frac13$ : la limite est $\frac13$.`,
      }),
      q('C.4', 0.5, ['ana.1'], L`Donner $\beta_2$ arrondi à $10^{-1}$.`, {
        answer: nb('8.7'),
        hints: [L`Calcule $g(8{,}6)$, $g(8{,}65)$ et $g(8{,}7)$.`],
        solution: L`$g(8{,}65)<0<g(8{,}7)$ : $\beta_2\approx8{,}7$ (valeur plus précise : 8,66).`,
      }),
      q('C.5', 0.5, ['ana.1'], L`Donner $\beta_1$ arrondi à $10^{-2}$.`, {
        answer: nb('0.58'),
        hints: [L`Calcule $g(0{,}575)$ et $g(0{,}585)$ ; $g$ est décroissante sur cet intervalle.`],
        solution: L`$g(0{,}575)\approx0{,}002>0>-0{,}002\approx g(0{,}585)$ : $\beta_1\approx0{,}58$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 6: 'Partie B : réciproque et équations', 10: 'Partie C : une aire et deux valeurs approchées' },
  ),
])
