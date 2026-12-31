import { L, choix, cx, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S067 = sujet(67, 'Bac blanc : réflexion z ↦ j z̄ + 1 − j, nombres parfaits, équation 9x − 14y = 2 et fonction définie par une intégrale', 2, [
  partie('Exercice 1', 4, L`Le plan complexe est rapporté à un repère orthonormé direct. On note $j=e^{2i\pi/3}$, $r$ la transformation $z\mapsto j\bar z$ et $s$ la transformation $z\mapsto j\bar z+1-j$.`, [
    q('1', 0.75, ['geo.2', 'geo.7'], L`Démontrer que $r$ est la composée de la réflexion d'axe $(Ox)$ suivie de la rotation de centre $O$ et d'angle $\frac{2\pi}3$. Conserve-t-elle les distances ?`, {
      answer: choix(['oui', 'non'], 0),
      hints: [L`La réflexion d'axe $(Ox)$ s'écrit $z\mapsto\bar z$.`],
      solution: L`On applique $z\mapsto\bar z$, puis $w\mapsto jw$. $|r(z)-r(z')|=|j|\,|\bar z-\bar z'|=|z-z'|$ : c'est une isométrie (qui renverse les angles).`,
    }),
    q('2', 0.75, ['geo.7', 'alg.3'], L`Démontrer que les points de la droite passant par $O$ et dirigée par $e^{i\pi/3}$ sont invariants par $r$. Donner l'équation de cette droite.`, {
      answer: expr('sqrt(3)*x', { label: '$y=$' }),
      hints: [L`Calcule $r\left(te^{i\pi/3}\right)$ pour $t$ réel.`],
      solution: L`$r\left(te^{i\pi/3}\right)=e^{2i\pi/3}te^{-i\pi/3}=te^{i\pi/3}$ : $r$ est la réflexion d'axe $y=\sqrt3x$.`,
    }),
    q('3', 1, ['geo.7', 'alg.2'], L`Démontrer que $s\circ s$ est l'identité, et que $s(1)=1$.`, {
      hints: [L`$\overline{j\bar z+1-j}=\bar jz+1-\bar j$ et $j\bar j=1$.`],
      solution: L`$s(s(z))=j\left(\bar jz+1-\bar j\right)+1-j=z+j-1+1-j=z$. Et $s(1)=j+1-j=1$.`,
    }),
    q('4', 0.75, ['geo.7', 'alg.3'], L`On admet que $s$ est la réflexion d'axe la droite passant par le point d'affixe 1 et parallèle à celle de la question 2. Donner l'équation de cet axe.`, {
      answer: expr('sqrt(3)*(x-1)', { label: '$y=$' }),
      hints: [L`Même pente, passage par $(1\,;0)$.`],
      solution: L`$y=\sqrt3(x-1)$.`,
    }),
    q('5', 0.75, ['geo.7', 'alg.2'], L`Déterminer l'image de $O$ par $s$ et vérifier que le milieu de $O$ et de son image est sur l'axe.`, {
      answer: cx('1.5', '-sqrt(3)/2'),
      hints: [L`$s(0)=1-j$.`],
      solution: L`$1-j=\frac32-\frac{\sqrt3}2i$. Milieu $\left(\frac34\,;-\frac{\sqrt3}4\right)$ : $\sqrt3\left(\frac34-1\right)=-\frac{\sqrt3}4$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Un entier $N\ge2$ est dit parfait s'il est égal à la somme de ses diviseurs positifs autres que lui-même.`, [
    q('1', 0.5, ['arith.4'], L`Décomposer 496 en facteurs premiers, donner la liste de ses diviseurs positifs et calculer leur somme $\sigma(496)$. 496 est-il parfait ?`, {
      answer: nb(992),
      hints: [L`Commence par décomposer 496 en facteurs premiers.`],
      solution: L`Diviseurs : 1, 2, 4, 8, 16, 31, 62, 124, 248, 496. Leur somme vaut $31+31\times31=992=2\times496$ : sans 496, on obtient 496, qui est donc parfait.`,
    }),
    q('2', 1, ['arith.4', 'alg.4'], L`Soit $p\ge2$ tel que $q=2^p-1$ soit premier, et $N=2^{p-1}q$. Démontrer que la somme de tous les diviseurs positifs de $N$ vaut $(1+2+\cdots+2^{p-1})(1+q)$, puis que $N$ est parfait.`, {
      hints: [L`Les diviseurs de $N$ sont les $2^k$ et les $2^kq$, $0\le k\le p-1$.`],
      solution: L`La somme vaut $(1+2+\cdots+2^{p-1})+q(1+2+\cdots+2^{p-1})=(2^p-1)\times2^p=2N$. Sans $N$ lui-même, on obtient $N$.`,
    }),
    q('3', 0.75, ['arith.5', 'arith.4'], L`Calculer les restes de $2^5$ et de $2^{10}$ modulo 23, puis démontrer que $2^{11}\equiv1\ [23]$. En déduire que $2^{11}-1$ n'est pas premier, alors que 11 l'est ; donner l'autre facteur.`, {
      answer: nb(89),
      hints: [L`Calcule $2^5=32$, puis élève au carré, en réduisant modulo 23 à chaque étape.`],
      solution: L`$2^5\equiv9$, $2^{10}\equiv81\equiv12$, $2^{11}\equiv24\equiv1\ [23]$. Donc 23 divise $2^{11}-1=2\,047=23\times89$ : $p$ premier ne suffit pas pour que $2^p-1$ soit premier.`,
    }),
    q('4', 0.75, ['arith.4'], L`Les quatre premiers nombres parfaits pairs correspondent à $p=2$, 3, 5, 7. Donner le quatrième.`, {
      answer: nb(8128),
      hints: [L`$2^7-1=127$ est premier.`],
      solution: L`$2^6\times127=64\times127=8\,128$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`On considère l'équation $(E)$ : $9x-14y=2$, d'inconnues entières.`, [
    q('1', 0.5, ['arith.3'], L`Vérifier que $9\times(-3)-14\times(-2)=1$.`, {
      solution: L`$-27+28=1$ ; 9 et 14 sont premiers entre eux.`,
    }),
    q('2', 0.5, ['arith.6'], L`En multipliant par 2, en déduire une solution particulière $(x_0\,;y_0)$ de $(E)$.`, {
      answer: nbs(['$x_0=$', '$y_0=$'], [-6, -4]),
      hints: [L`Multiplie par 2.`],
      solution: L`$9\times(-6)-14\times(-4)=2$ : $(-6\,;-4)$.`,
    }),
    q('3', 1, ['arith.6', 'arith.3'], L`Résoudre $(E)$ à partir de cette solution ; écrire $x$ sous la forme $x=-6+14k$ ; donner la valeur de $x$ pour $k=1$.`, {
      answer: nb(8),
      hints: [L`Soustrais et applique le théorème de Gauss.`],
      solution: L`$9(x+6)=14(y+4)$ ; 14 divise $9(x+6)$ et est premier avec 9, donc divise $x+6$ : $x=-6+14k$, puis $y=-4+9k$. Réciproquement, ces couples conviennent.`,
    }),
    q('4', 0.5, ['arith.6'], L`Combien y a-t-il de solutions avec $0<x<50$ ?`, {
      answer: nb(3),
      hints: [L`$0<-6+14k<50$.`],
      solution: L`$k\in\{1,2,3\}$ : $x=8$, $22$, $36$.`,
    }),
    q('5', 0.5, ['arith.6', 'arith.1'], L`Démontrer que, pour toute solution, $x$ est pair. Le retrouver directement à partir de l'équation.`, {
      solution: L`$x=-6+14k=2(7k-3)$. Directement : $9x=2+14y$ est pair, et 9 est impair, donc $x$ est pair (Gauss).`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $F$ définie sur $]0\,;+\infty[$ par $F(x)=\displaystyle\int_x^{2x}\frac{e^{-t}}t\,dt$, et $\mathcal C$ sa courbe dans un repère orthonormé. On note $G$ une primitive de $t\mapsto\frac{e^{-t}}t$ sur $]0\,;+\infty[$, de sorte que $F(x)=G(2x)-G(x)$.`,
    [
      q('A.1', 0.5, ['ana.4'], L`Justifier que $F(x)>0$ pour tout $x>0$.`, {
        solution: L`Sur $[x\,;2x]$, $\frac{e^{-t}}t>0$ et $x<2x$ : l'intégrale est strictement positive.`,
      }),
      q('A.2', 0.5, ['ana.4', 'ana.2'], L`Démontrer que $F'(x)=\dfrac{e^{-2x}-e^{-x}}x$ et en déduire le sens de variation de $F$.`, {
        hints: [L`$F'(x)=2G'(2x)-G'(x)$.`],
        solution: L`$F'(x)=2\frac{e^{-2x}}{2x}-\frac{e^{-x}}x=\frac{e^{-2x}-e^{-x}}x<0$ car $e^{-2x}<e^{-x}$ : $F$ est strictement décroissante.`,
      }),
      q('A.3', 1, ['ana.4', 'ana.6'], L`Démontrer que $e^{-2x}\ln2\le F(x)\le e^{-x}\ln2$ pour tout $x>0$.`, {
        hints: [L`Sur $[x\,;2x]$, $e^{-2x}\le e^{-t}\le e^{-x}$, et $\int_x^{2x}\frac{dt}t=\ln2$.`],
        solution: L`On multiplie par $\frac1t>0$ et on intègre : $e^{-2x}\int_x^{2x}\frac{dt}t\le F(x)\le e^{-x}\int_x^{2x}\frac{dt}t$, avec $\int_x^{2x}\frac{dt}t=\ln2$.`,
      }),
      q('A.4', 0.75, ['ana.1'], L`En déduire les limites de $F$ en 0 et en $+\infty$ ; donner la limite en 0.`, {
        answer: nb('ln(2)'),
        hints: [L`Théorème des gendarmes.`],
        solution: L`Les deux bornes tendent vers $\ln2$ en 0 et vers 0 en $+\infty$ : $F\to\ln2$ en 0 et $F\to0$ en $+\infty$.`,
      }),
      q('A.5', 1, ['ana.1', 'ana.2'], L`En reconnaissant un taux d'accroissement, déterminer la limite de $F'(x)$ quand $x\to0$.`, {
        answer: nb(-1),
        hints: [L`$F'(x)=\frac{u(x)-u(0)}x$ avec $u(x)=e^{-2x}-e^{-x}$.`],
        solution: L`$u(0)=0$ et $u'(x)=-2e^{-2x}+e^{-x}$, $u'(0)=-1$ : $F'(x)\to-1$.`,
      }),
      q('A.6', 1, ['ana.4', 'ana.6'], L`En écrivant $F(x)=\ln2-\displaystyle\int_x^{2x}\frac{1-e^{-t}}t\,dt$ et en admettant que $0\le\frac{1-e^{-t}}t\le1$ pour $t>0$, démontrer que $F(x)\ge\ln2-x$.`, {
        solution: L`$\frac{e^{-t}}t=\frac1t-\frac{1-e^{-t}}t$ donne l'écriture. L'intégrale retranchée est comprise entre 0 et $\int_x^{2x}1\,dt=x$.`,
      }),
      q('A.7', 0.5, ['ana.6'], L`Tracer $\mathcal C$ (prolongée par $F(0)=\ln2$, avec une tangente de pente $-1$ à l'origine de la courbe).`, {
        solution: L`$\mathcal C$ part de $(0\,;\ln2)$ avec la pente $-1$, décroît et tend vers l'axe des abscisses, entre les courbes de $e^{-2x}\ln2$ et $e^{-x}\ln2$.`,
      }),
      q('B.1', 1, ['ana.1'], L`Démontrer que l'équation $F(x)=\frac12$ a une unique solution $\alpha$, puis, à l'aide de A.3 et A.6, que $\ln2-\frac12\le\alpha\le\ln(2\ln2)$. Donner le majorant obtenu.`, {
        answer: nb('ln(2*ln(2))'),
        hints: [L`Applique les encadrements en $x=\alpha$.`],
        solution: L`$F$ est continue strictement décroissante de $\ln2>\frac12$ vers 0 : unique $\alpha$. $\frac12\le e^{-\alpha}\ln2$ donne $\alpha\le\ln(2\ln2)\approx0{,}327$, et $\frac12\ge\ln2-\alpha$ donne $\alpha\ge\ln2-\frac12\approx0{,}193$.`,
      }),
      q('B.2', 0.5, ['ana.1'], L`Plus généralement, démontrer que $F$ réalise une bijection de $]0\,;+\infty[$ sur $]0\,;\ln2[$.`, {
        hints: [L`Continuité, stricte monotonie et limites (A.2 et A.4).`],
        solution: L`$F$ est dérivable donc continue, strictement décroissante (A.2), de limite $\ln2$ en 0 et 0 en $+\infty$ (A.4) : elle réalise une bijection de $]0\,;+\infty[$ sur $]0\,;\ln2[$.`,
      }),
      q('B.3', 0.75, ['ana.1', 'ana.3'], L`Pour $0<m<\ln2$, on note $x_m$ l'unique solution de $F(x)=m$. À l'aide de A.3, démontrer que $\dfrac12\ln\dfrac{\ln2}m\le x_m\le\ln\dfrac{\ln2}m$, puis déterminer la limite de $x_m$ quand $m\to0$.`, {
        hints: [L`Applique les deux inégalités de A.3 en $x=x_m$, puis prends le logarithme.`],
        solution: L`$m=F(x_m)\le e^{-x_m}\ln2$ donne $e^{x_m}\le\frac{\ln2}m$, soit $x_m\le\ln\frac{\ln2}m$. $m\ge e^{-2x_m}\ln2$ donne $2x_m\ge\ln\frac{\ln2}m$. Quand $m\to0$, $\ln\frac{\ln2}m\to+\infty$, donc $x_m\to+\infty$ (minorant).`,
      }),
      q('C.1', 1, ['alg.4', 'ana.1'], L`On pose $u_n=F(n)$ et $S_n=u_1+\cdots+u_n$. Démontrer que $(S_n)$ est croissante et que $S_n\le\dfrac{\ln2}{e-1}$. En déduire que $(S_n)$ converge.`, {
        hints: [L`$u_k\le\ln2\,e^{-k}$ et somme géométrique.`],
        solution: L`$u_k>0$. $S_n\le\ln2\sum_{k=1}^ne^{-k}\le\ln2\frac{e^{-1}}{1-e^{-1}}=\frac{\ln2}{e-1}$. Croissante et majorée : $(S_n)$ converge.`,
      }),
      q('C.2', 1, ['alg.4'], L`Démontrer que la limite de $(S_n)$ est au moins $\dfrac{\ln2}{e^2-1}$.`, {
        hints: [L`$u_k\ge\ln2\,e^{-2k}$.`],
        solution: L`$S_n\ge\ln2\sum_{k=1}^ne^{-2k}=\ln2\frac{e^{-2}\left(1-e^{-2n}\right)}{1-e^{-2}}\to\frac{\ln2}{e^2-1}$.`,
      }),
      q('C.3', 0.5, ['ana.3', 'ana.6'], L`À partir de quelle valeur de $x$ l'encadrement de A.3 garantit-il $F(x)\le0{,}01$ ?`, {
        answer: nb('ln(100*ln(2))'),
        hints: [L`$e^{-x}\ln2\le0{,}01$.`],
        solution: L`$e^{-x}\le\frac{0{,}01}{\ln2}\iff x\ge\ln(100\ln2)\approx4{,}24$.`,
      }),
    ],
    { 0: 'Partie A : étude de F', 7: 'Partie B : des équations F(x) = m', 10: 'Partie C : une somme' },
  ),
])
