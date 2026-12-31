import { L, choix, cx, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S009 = sujet(9, 'Racines cubiques, matrice de transition et logarithme', 2, [
  partie('Exercice 1', 5, L`Le plan complexe est rapporté à un repère orthonormé direct. On cherche les solutions de l'équation $(E)$ : $z^3=8i$.`, [
    q('1', 1, ['alg.3'], L`Écrire $8i$ sous forme exponentielle : donner son module et son argument principal (dans $]-\pi\,;\pi]$).`, {
      answer: nbs(['module', 'argument'], [8, 'pi/2']),
      hints: [L`$8i$ est un imaginaire pur positif : où est son image dans le plan ?`],
      solution: L`$8i=8e^{i\pi/2}$ : module 8, argument $\frac\pi2$.`,
    }),
    q('2', 0.5, ['alg.3'], L`Quel est le module de chaque solution de $(E)$ ?`, {
      answer: nb(2),
      hints: [L`Si $z=re^{i\theta}$, $|z^3|=r^3$.`],
      solution: L`$r^3=8$ avec $r>0$ : $r=2$.`,
    }),
    q('3', 2, ['alg.3', 'alg.2'], L`Résoudre $(E)$ : écrire ses solutions sous forme exponentielle, puis donner sous forme algébrique la solution $z_0$ d'argument $\frac\pi6$.`, {
      answer: cx('sqrt(3)', 1),
      hints: [L`Pose $z=2e^{i\theta}$ : $z^3=8e^{3i\theta}$ ; identifie les arguments à $2k\pi$ près.`, L`$\cos\frac\pi6=\frac{\sqrt3}2$ et $\sin\frac\pi6=\frac12$.`],
      solution: L`Avec $z=2e^{i\theta}$ : $8e^{3i\theta}=8e^{i\pi/2}\iff3\theta=\frac\pi2+2k\pi\iff\theta=\frac\pi6+\frac{2k\pi}3$. Les solutions sont $z_k=2e^{i\left(\frac\pi6+\frac{2k\pi}3\right)}$, $k\in\{0,1,2\}$.
$z_0=2\left(\cos\frac\pi6+i\sin\frac\pi6\right)=\sqrt3+i$. De même $z_1=2e^{5i\pi/6}=-\sqrt3+i$ et $z_2=2e^{3i\pi/2}=-2i$.`,
    }),
    q('4', 0.5, ['alg.2'], L`Calculer la somme $z_0+z_1+z_2$.`, {
      answer: cx(0, 0),
      hints: [L`Additionne les formes algébriques des trois solutions.`],
      solution: L`$(\sqrt3+i)+(-\sqrt3+i)+(-2i)=0$.`,
    }),
    q('5', 1, ['geo.2', 'alg.3'], L`Les images $A_0$, $A_1$, $A_2$ des solutions forment un triangle équilatéral inscrit dans le cercle de centre $O$ et de rayon 2. Calculer l'aire de ce triangle.`, {
      answer: nb('3sqrt(3)'),
      hints: [L`Côté : $A_0A_1=|z_1-z_0|$. Aire d'un triangle équilatéral de côté $c$ : $\frac{\sqrt3}4c^2$.`],
      solution: L`$A_0A_1=|-2\sqrt3|=2\sqrt3$. L'aire vaut $\dfrac{\sqrt3}4\times(2\sqrt3)^2=\dfrac{\sqrt3}4\times12=3\sqrt3\approx5{,}20$.`,
    }),
  ]),

  partie('Exercice 2', 5, L`Chaque semaine, un élève révise soit les mathématiques (M), soit la physique (P). S'il a révisé les maths une semaine, il les révise encore la semaine suivante avec la probabilité 0,8 ; s'il a révisé la physique, il révise les maths la semaine suivante avec la probabilité 0,3. On note $a_n$ et $b_n$ les probabilités de réviser M et P la semaine $n$, $X_n=\begin{pmatrix}a_n\\b_n\end{pmatrix}$, et l'on admet que $X_{n+1}=MX_n$ avec $M=\begin{pmatrix}0{,}8&0{,}3\\0{,}2&0{,}7\end{pmatrix}$ et $X_0=\begin{pmatrix}1\\0\end{pmatrix}$.`, [
    q('1', 0.5, ['alg.5'], L`Calculer $X_1$.`, {
      answer: nbs(['$a_1=$', '$b_1=$'], ['0.8', '0.2']),
      hints: [L`Effectue le produit ligne × colonne de $M$ par $X_0$.`],
      solution: L`$X_1=MX_0=\begin{pmatrix}0{,}8\\0{,}2\end{pmatrix}$.`,
    }),
    q('2', 1, ['alg.5'], L`Calculer $X_2$.`, {
      answer: nbs(['$a_2=$', '$b_2=$'], ['0.7', '0.3']),
      hints: [L`$a_2=0{,}8a_1+0{,}3b_1$ et $b_2=0{,}2a_1+0{,}7b_1$.`],
      solution: L`$a_2=0{,}64+0{,}06=0{,}7$ et $b_2=0{,}16+0{,}14=0{,}3$.`,
    }),
    q('3', 0.5, ['alg.5'], L`Calculer le déterminant de $M$.`, {
      answer: nb('0.5'),
      hints: [L`$\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc$.`],
      solution: L`$\det M=0{,}8\times0{,}7-0{,}3\times0{,}2=0{,}56-0{,}06=0{,}5$.`,
    }),
    q('4', 1.5, ['alg.5'], L`Déterminer l'état stable : le vecteur $X=\begin{pmatrix}a\\b\end{pmatrix}$ tel que $MX=X$ et $a+b=1$.`, {
      answer: nbs(['$a=$', '$b=$'], ['0.6', '0.4']),
      hints: [L`$0{,}8a+0{,}3b=a$ donne une relation entre $a$ et $b$ ; utilise $a+b=1$.`],
      solution: L`$0{,}8a+0{,}3b=a\iff0{,}3b=0{,}2a\iff a=1{,}5b$. Avec $a+b=1$ : $2{,}5b=1$, $b=0{,}4$ et $a=0{,}6$.`,
    }),
    q('5', 1.5, ['alg.4', 'alg.5'], L`Montrer que $a_{n+1}=0{,}5a_n+0{,}3$, puis exprimer $a_n$ en fonction de $n$.`, {
      answer: expr('0.6+0.4*0.5^n', { variable: 'n', domain: [0, 8], label: '$a_n=$' }),
      hints: [L`$b_n=1-a_n$ ; puis étudie la suite $a_n-0{,}6$.`],
      solution: L`$a_{n+1}=0{,}8a_n+0{,}3(1-a_n)=0{,}5a_n+0{,}3$. La suite $(a_n-0{,}6)$ est géométrique de raison 0,5 et de premier terme $0{,}4$ : $a_n=0{,}6+0{,}4\times0{,}5^n$, qui tend vers 0,6.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`Soit $f$ la fonction définie sur $\mathbb R$ par $f(x)=\ln(x^2+1)-x$, et $\mathcal C$ sa courbe.`,
    [
      q('1', 0.5, ['ana.3'], L`Calculer $f(0)$.`, {
        answer: nb(0),
        hints: [L`$\ln1=0$.`],
        solution: L`$f(0)=\ln1-0=0$.`,
      }),
      q('2', 1, ['ana.2', 'ana.3'], L`Calculer $f'(x)$ et montrer que $f'(x)=-\dfrac{(x-1)^2}{x^2+1}$.`, {
        answer: expr('-(x-1)^2/(x^2+1)', { label: "$f'(x)=$" }),
        hints: [L`$(\ln u)'=\dfrac{u'}u$, puis réduis au même dénominateur.`],
        solution: L`$f'(x)=\dfrac{2x}{x^2+1}-1=\dfrac{2x-x^2-1}{x^2+1}=-\dfrac{(x-1)^2}{x^2+1}$.`,
      }),
      q('3', 0.5, ['ana.6'], L`En déduire le sens de variation de $f$.`, {
        answer: choix([L`$f$ est strictement décroissante sur $\mathbb R$`, L`$f$ est croissante sur $\mathbb R$`, L`$f$ admet un minimum en 1`], 0),
        hints: [L`Quel est le signe de $f'(x)$ ? Où s'annule-t-elle ?`],
        solution: L`$f'(x)\le0$ et ne s'annule qu'en $x=1$ : $f$ est strictement décroissante sur $\mathbb R$.`,
      }),
      q('4', 1.5, ['ana.1', 'ana.3'], L`Déterminer les limites de $f$ en $-\infty$ et en $+\infty$ (on admet que $\dfrac{\ln(x^2+1)}{x}\to0$ en $\pm\infty$).`, {
        answer: choix([L`$+\infty$ en $-\infty$ et $-\infty$ en $+\infty$`, L`$-\infty$ en $-\infty$ et $+\infty$ en $+\infty$`, L`$+\infty$ des deux côtés`], 0),
        hints: [L`En $-\infty$ : les deux termes tendent vers $+\infty$. En $+\infty$ : écris $f(x)=x\left(\frac{\ln(x^2+1)}{x}-1\right)$.`],
        solution: L`En $-\infty$ : $\ln(x^2+1)\to+\infty$ et $-x\to+\infty$, donc $f\to+\infty$. En $+\infty$ : $f(x)=x\left(\frac{\ln(x^2+1)}x-1\right)$ avec la parenthèse qui tend vers $-1$ : $f\to-\infty$.`,
      }),
      q('5', 1, ['ana.1', 'ana.6'], L`Résoudre l'équation $f(x)=0$.`, {
        answer: nb(0),
        hints: [L`$f$ est strictement monotone : combien de fois peut-elle s'annuler ?`],
        solution: L`$f$ est continue et strictement décroissante : elle s'annule au plus une fois, et $f(0)=0$. La seule solution est $x=0$.`,
      }),
      q('6', 1, ['ana.6', 'ana.3'], L`En déduire que, pour tout $x\ge0$, $\ln(x^2+1)\le x$.`, {
        solution: L`$f$ est décroissante et $f(0)=0$ : pour $x\ge0$, $f(x)\le f(0)=0$, soit $\ln(x^2+1)\le x$ (avec égalité seulement en 0).`,
      }),
      q('7', 1, ['ana.2'], L`Déterminer une équation de la tangente à $\mathcal C$ au point d'abscisse 1. Donner $y=\ldots$`, {
        answer: expr('ln(2)-1', { label: '$y=$' }),
        hints: [L`$f'(1)=0$ : la tangente est horizontale.`],
        solution: L`$f'(1)=0$ et $f(1)=\ln2-1$ : la tangente est horizontale, d'équation $y=\ln2-1$. Comme $f''=g''$ change de signe en 1 (question 8), $\mathcal C$ traverse sa tangente : c'est un point d'inflexion.`,
      }),
      q('8', 1, ['ana.6'], L`On pose $g(x)=\ln(x^2+1)$. On admet que $g''(x)=\dfrac{2(1-x^2)}{(x^2+1)^2}$. Donner les abscisses des points d'inflexion de la courbe de $g$.`, {
        answer: nbs(['', ''], [-1, 1], true),
        hints: [L`Cherche où $g''$ s'annule en changeant de signe.`],
        solution: L`$g''(x)$ a le signe de $1-x^2$ : elle change de signe en $-1$ et en 1. La courbe de $g$ a deux points d'inflexion, d'abscisses $-1$ et 1.`,
      }),
      q('9', 1, ['ana.4', 'ana.3'], L`Calculer $\displaystyle\int_0^1\frac{x}{x^2+1}\,dx$.`, {
        answer: nb('ln(2)/2'),
        hints: [L`$\dfrac{x}{x^2+1}=\dfrac12\times\dfrac{u'}u$ avec $u=x^2+1$.`],
        solution: L`Une primitive est $\frac12\ln(x^2+1)$ : $\displaystyle\int_0^1\frac{x}{x^2+1}\,dx=\frac12\ln2\approx0{,}347$.`,
      }),
      q('10', 1, ['alg.4', 'ana.6'], L`On définit $u_0=1$ et $u_{n+1}=\ln(u_n^2+1)$. On admet que $u_n>0$ pour tout $n$. Montrer que $(u_n)$ est décroissante.`, {
        solution: L`D'après la question 6, pour $x>0$, $\ln(x^2+1)<x$ (égalité seulement en 0). Avec $x=u_n>0$ : $u_{n+1}<u_n$. La suite est décroissante.`,
      }),
      q('11', 0.5, ['alg.4', 'ana.1'], L`En déduire que $(u_n)$ converge et donner sa limite.`, {
        answer: nb(0),
        hints: [L`La limite $\ell\ge0$ vérifie $\ell=\ln(\ell^2+1)$, soit $f(\ell)=0$.`],
        solution: L`$(u_n)$ est décroissante et minorée par 0 : elle converge vers $\ell\ge0$. Par continuité, $\ell=\ln(\ell^2+1)$, soit $f(\ell)=0$, donc $\ell=0$.`,
      }),
    ],
  ),
], 120)
