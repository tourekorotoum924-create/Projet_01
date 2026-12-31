import { L, choix, cx, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S047 = sujet(47, 'Bac blanc : système 3 × 3 de déterminant nul, carrés de Vecten, racine double et suite uₙ₊₁ = sin uₙ', 2, [
  partie('Exercice 1', 4, L`Pour tout réel $m$, on considère le système $(S_m)$ : $\begin{cases}x+y+z=1\\x+2y+4z=m\\x+4y+10z=m^2\end{cases}$ et sa matrice $M=\begin{pmatrix}1&1&1\\1&2&4\\1&4&10\end{pmatrix}$.`, [
    q('1', 0.75, ['alg.8'], L`Calculer le déterminant de $M$. Que peut-on en déduire ?`, {
      answer: nb(0),
      hints: [L`Développe selon la première ligne.`],
      solution: L`$\det M=1\times(20-16)-1\times(10-4)+1\times(4-2)=0$ : $M$ n'est pas inversible ; le système n'a jamais une solution unique.`,
    }),
    q('2', 1, ['alg.8', 'alg.1'], L`Par la méthode du pivot ($L_2-L_1$, $L_3-L_1$, puis élimination de $y$), démontrer que $(S_m)$ a des solutions si et seulement si $m^2-3m+2=0$. Donner les valeurs de $m$.`, {
      answer: nbs(['', ''], [1, 2], true),
      hints: [L`Après $L_2-L_1$ et $L_3-L_1$ : $y+3z=m-1$ et $3y+9z=m^2-1$.`],
      solution: L`On obtient $y+3z=m-1$ et $3y+9z=m^2-1$. La seconde moins trois fois la première donne $0=m^2-1-3m+3=m^2-3m+2$. Le système est compatible si et seulement si $(m-1)(m-2)=0$ : $m=1$ ou $m=2$.`,
    }),
    q('3', 0.75, ['alg.8'], L`Pour $m=2$, résoudre $(S_2)$ en exprimant $x$ et $y$ en fonction de $z$. Donner $x$.`, {
      answer: expr('2z', { variable: 'z', domain: [-3, 3], label: '$x=$' }),
      hints: [L`$y=1-3z$, puis $x=1-y-z$.`],
      solution: L`$y=m-1-3z=1-3z$ et $x=1-y-z=2z$ : solutions $(2z\,;1-3z\,;z)$, $z\in\mathbb R$.`,
    }),
    q('4', 0.5, ['alg.8'], L`Combien de solutions $(S_3)$ admet-il ?`, {
      answer: nb(0),
      hints: [L`Utilise la condition de compatibilité.`],
      solution: L`$9-9+2=2\ne0$ : aucune solution.`,
    }),
    q('5', 0.5, ['alg.8', 'geo.3'], L`Interpréter géométriquement le cas $m=2$ (chaque équation définit un plan de l'espace).`, {
      solution: L`Les trois plans ont en commun la droite passant par $(0\,;1\,;0)$ et dirigée par $(2\,;-3\,;1)$ : ils forment un « faisceau » de plans.`,
    }),
    q('6', 0.5, ['alg.8'], L`Pour $m=1$, résoudre $(S_1)$ ; exprimer $x$ en fonction de $z$.`, {
      answer: expr('1+2z', { variable: 'z', domain: [-3, 3], label: '$x=$' }),
      hints: [L`Reprends les équations obtenues à la question 2 avec $m=1$.`],
      solution: L`$y+3z=0$, donc $y=-3z$, et $x=1-y-z=1+2z$ : solutions $(1+2z\,;-3z\,;z)$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Le plan complexe est rapporté à un repère orthonormé direct. On considère $A(0)$, $B(4)$, $C(1+3i)$. On construit à l'extérieur du triangle $ABC$ le carré $ABDE$ et le carré $ACFG$ : $E$ est l'image de $B$ par la rotation de centre $A$ et d'angle $-\frac\pi2$, et $G$ l'image de $C$ par la rotation de centre $A$ et d'angle $\frac\pi2$.`, [
    q('1', 0.5, ['geo.2', 'alg.2'], L`Calculer les affixes $e$ et $g$ de $E$ et $G$. Donner $g$.`, {
      answer: cx(-3, 1),
      hints: [L`Une rotation de centre $O$ et d'angle $\theta$ multiplie l'affixe par $e^{i\theta}$.`],
      solution: L`$e=-i\times4=-4i$ et $g=i(1+3i)=-3+i$.`,
    }),
    q('2', 1, ['geo.2', 'alg.2'], L`Calculer $\dfrac{e-c}{g-b}$.`, {
      answer: cx(0, 1),
      hints: [L`Multiplie par le conjugué du dénominateur.`],
      solution: L`$e-c=-1-7i$ et $g-b=-7+i$. $\frac{(-1-7i)(-7-i)}{50}=\frac{7+i+49i-7}{50}=i$.`,
    }),
    q('3', 0.75, ['geo.2'], L`En déduire que les segments $[CE]$ et $[BG]$ ont la même longueur et sont perpendiculaires.`, {
      solution: L`$|e-c|=|i|\,|g-b|$ donne $CE=BG$, et $\arg\frac{e-c}{g-b}=\frac\pi2$ donne $(\overrightarrow{BG},\overrightarrow{CE})=\frac\pi2$ : les droites sont perpendiculaires.`,
    }),
    q('4', 0.75, ['geo.2', 'alg.2'], L`Démontrer que ce résultat est vrai pour des points $B(b)$ et $C(c)$ quelconques (avec $A$ à l'origine et les mêmes constructions).`, {
      solution: L`$e=-ib$ et $g=ic$. Alors $i(g-b)=-c-ib=e-c$ : on a toujours $e-c=i(g-b)$, d'où la même conclusion.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Pour tout réel $m$, on considère $P(x)=x^3-(m+2)x^2+(2m+1)x-m$.`, [
    q('1', 0.5, ['alg.1'], L`Vérifier que 1 est racine de $P$ pour tout $m$.`, {
      solution: L`$P(1)=1-(m+2)+(2m+1)-m=0$.`,
    }),
    q('2', 1, ['alg.1'], L`Factoriser $P(x)$ en produit de facteurs du premier degré.`, {
      solution: L`$P(x)=(x-1)\left(x^2-(m+1)x+m\right)=(x-1)(x-1)(x-m)=(x-1)^2(x-m)$ (développement et identification).`,
    }),
    q('3', 0.5, ['alg.1'], L`Pour $m=3$, résoudre $P(x)\le0$.`, {
      answer: choix([L`$]-\infty\,;3]$`, L`$[1\,;3]$`, L`$[3\,;+\infty[$`], 0),
      hints: [L`$(x-1)^2\ge0$.`],
      solution: L`$(x-1)^2(x-3)\le0\iff x=1$ ou $x\le3$, soit $x\le3$.`,
    }),
    q('4', 0.5, ['alg.1'], L`Pour quelle valeur de $m$ le polynôme $P$ a-t-il une racine triple ?`, {
      answer: nb(1),
      hints: [L`Utilise la factorisation.`],
      solution: L`Racine triple si et seulement si $m=1$ : $P(x)=(x-1)^3$.`,
    }),
    q('5', 0.5, ['alg.1'], L`Déterminer le plus grand réel $m$ tel que $P(x)\ge0$ pour tout $x\ge1$.`, {
      answer: nb(1),
      hints: [L`Étudie le signe de $x-m$ sur $[1\,;+\infty[$.`],
      solution: L`$(x-1)^2\ge0$ ; il faut $x-m\ge0$ pour tout $x>1$, soit $m\le1$. Le plus grand est $m=1$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $\mathbb R$ par $f(x)=x-\sin x$, et la suite $(u_n)$ définie par $u_0=1$ et $u_{n+1}=\sin u_n$.`,
    [
      q('A.1', 0.75, ['ana.6', 'ana.2'], L`Étudier le sens de variation de $f$ et en déduire que, pour tout $x\ge0$, $\sin x\le x$.`, {
        solution: L`$f'(x)=1-\cos x\ge0$ : $f$ est croissante sur $\mathbb R$, et $f(0)=0$, donc $f(x)\ge0$ pour $x\ge0$.`,
      }),
      q('A.2', 1, ['ana.6', 'ana.2'], L`On pose $g(x)=\sin x-x+\dfrac{x^3}6$. Calculer $g'$ et $g''$, puis démontrer que $g(x)\ge0$ pour tout $x\ge0$.`, {
        solution: L`$g'(x)=\cos x-1+\frac{x^2}2$ et $g''(x)=-\sin x+x\ge0$ pour $x\ge0$ (A.1). $g'$ est croissante sur $[0\,;+\infty[$ avec $g'(0)=0$, donc $g'\ge0$ ; puis $g$ est croissante avec $g(0)=0$, donc $g\ge0$.`,
      }),
      q('A.3', 0.75, ['ana.1'], L`En déduire que $x-\dfrac{x^3}6\le\sin x\le x$ pour $x\ge0$, puis la limite de $\dfrac{\sin x}x$ quand $x\to0^+$.`, {
        answer: nb(1),
        hints: [L`Divise l'encadrement par $x>0$.`],
        solution: L`$1-\frac{x^2}6\le\frac{\sin x}x\le1$ ; par les gendarmes, la limite vaut 1.`,
      }),
      q('A.4', 0.75, ['ana.6', 'ana.2'], L`Sur $[0\,;2\pi]$, démontrer que la courbe $\mathcal C$ de $f$ a un point d'inflexion en $\pi$ et donner la tangente en ce point. Donner $y=\ldots$`, {
        answer: expr('2x-pi', { label: '$y=$' }),
        hints: [L`$f''(x)=\sin x$.`],
        solution: L`$f''(x)=\sin x$ change de signe en $\pi$. $f(\pi)=\pi$ et $f'(\pi)=2$ : $y=2(x-\pi)+\pi=2x-\pi$.`,
      }),
      q('A.5', 0.5, ['ana.6'], L`Tracer $\mathcal C$ sur $[0\,;2\pi]$ avec la droite $y=x$ et cette tangente.`, {
        solution: L`$\mathcal C$ part de $O$ avec une tangente horizontale, reste sous $y=x$ sur $]0\,;\pi[$, la croise en $\pi$ avec la pente 2, puis est au-dessus jusqu'en $(2\pi\,;2\pi)$, où elle la retouche avec une tangente horizontale.`,
      }),
      q('A.6', 0.75, ['ana.4', 'ana.6'], L`En intégrant l'inégalité de A.1 entre 0 et $x$, démontrer que $\cos x\ge1-\dfrac{x^2}2$ pour tout $x\ge0$.`, {
        solution: L`Pour $t\ge0$, $\sin t\le t$. Par croissance de l'intégrale sur $[0\,;x]$ : $\int_0^x\sin t\,dt\le\int_0^xt\,dt$, soit $1-\cos x\le\frac{x^2}2$.`,
      }),
      q('B.1', 0.5, ['alg.4'], L`Démontrer par récurrence que, pour tout $n$, $0<u_n\le1$.`, {
        solution: L`$u_0=1$. Si $0<u_n\le1<\pi$, alors $\sin u_n>0$ et $\sin u_n\le u_n\le1$.`,
      }),
      q('B.2', 0.5, ['alg.4'], L`Démontrer que $(u_n)$ est décroissante.`, {
        solution: L`$u_{n+1}-u_n=\sin u_n-u_n=-f(u_n)\le0$ car $u_n\ge0$.`,
      }),
      q('B.3', 0.75, ['alg.4', 'ana.1'], L`En déduire que $(u_n)$ converge et déterminer sa limite $\ell$.`, {
        answer: nb(0),
        hints: [L`$\sin\ell=\ell$ avec $\ell\in[0\,;1]$.`],
        solution: L`Décroissante et minorée par 0 : elle converge vers $\ell\in[0\,;1]$, et $\sin\ell=\ell$ par continuité. Or $f(x)=x-\sin x>0$ pour $x\in\,]0\,;\pi[$ ($f$ est strictement croissante car $f'>0$ sauf en des points isolés), donc $\ell=0$.`,
      }),
      q('B.4', 0.75, ['alg.4'], L`Démontrer que $u_{n+1}\ge u_n-\dfrac{u_n^3}6$ et expliquer pourquoi la suite décroît lentement quand $u_n$ est petit.`, {
        solution: L`D'après A.2, $\sin u_n\ge u_n-\frac{u_n^3}6$. Quand $u_n$ est petit, l'écart $\frac{u_n^3}6$ est minuscule : la suite décroît très lentement.`,
      }),
      q('B.5', 0.75, ['alg.4'], L`À l'aide de A.2, démontrer que $u_{n+1}\ge\frac56u_n$, puis par récurrence que $u_n\ge\left(\dfrac56\right)^n$ pour tout $n$.`, {
        solution: L`$u_{n+1}=\sin u_n\ge u_n-\frac{u_n^3}6=u_n\left(1-\frac{u_n^2}6\right)\ge\frac56u_n$ car $0<u_n\le1$. Puis $u_0=1$ et $u_{n+1}\ge\frac56u_n\ge\left(\frac56\right)^{n+1}$.`,
      }),
      q('C.1', 0.75, ['ana.4'], L`Calculer $\displaystyle\int_0^\pi f(x)\,dx$.`, {
        answer: nb('pi^2/2-2'),
        hints: [L`Primitive : $\frac{x^2}2+\cos x$.`],
        solution: L`$\left[\frac{x^2}2+\cos x\right]_0^\pi=\frac{\pi^2}2-1-1=\frac{\pi^2}2-2$.`,
      }),
      q('C.2', 0.75, ['ana.4'], L`Calculer l'aire du domaine compris entre la droite $y=x$, la courbe de $\sin$ et les droites $x=0$ et $x=\frac\pi2$.`, {
        answer: nb('pi^2/8-1'),
        hints: [L`$x-\sin x\ge0$.`],
        solution: L`$\displaystyle\int_0^{\pi/2}(x-\sin x)\,dx=\frac{\pi^2}8-1\approx0{,}234$ u.a.`,
      }),
      q('C.3', 0.75, ['alg.4'], L`À l'aide de la calculatrice, déterminer le plus petit entier $n$ tel que $u_n<0{,}5$.`, {
        answer: nb(9),
        hints: [L`Calcule les termes successifs (en radians).`],
        solution: L`$u_8\approx0{,}502$ et $u_9\approx0{,}481$ : $n=9$.`,
      }),
    ],
    { 0: 'Partie A : encadrements de sin x', 6: 'Partie B : la suite uₙ₊₁ = sin uₙ', 11: 'Partie C : intégrales et calculs' },
  ),
])
