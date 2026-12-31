import { L, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S099 = sujet(99, 'Bac blanc : nombres z + 1/z et une ellipse, entiers premiers avec 1 000, sphère passant par quatre points et fonction x − 1 + 4/(eˣ + 1)', 2, [
  partie('Exercice 1', 4, L`Le plan complexe est rapporté à un repère orthonormé direct. Pour $z\ne0$, on pose $Z=z+\dfrac1z$.`, [
    q('1', 0.75, ['alg.2', 'alg.3'], L`On écrit $z=re^{i\theta}$ avec $r>0$. Démontrer que $Z$ est réel si et seulement si $z$ est réel ou $|z|=1$. Décrire l'ensemble des points correspondants.`, {
      hints: [L`Calcule la partie imaginaire de $re^{i\theta}+\frac1re^{-i\theta}$.`],
      solution: L`$\operatorname{Im}Z=\left(r-\frac1r\right)\sin\theta$, nul si et seulement si $\sin\theta=0$ ($z$ réel) ou $r=\frac1r$, soit $r=1$. Ensemble : l'axe des réels privé de $O$, réuni avec le cercle de centre $O$ et de rayon 1.`,
    }),
    q('2', 0.5, ['alg.3'], L`Pour $z=e^{i\theta}$, exprimer $Z$ en fonction de $\theta$ ; donner $Z$ pour $\theta=\frac\pi4$.`, {
      answer: nb('sqrt(2)'),
      hints: [L`$e^{i\theta}+e^{-i\theta}=2\cos\theta$.`],
      solution: L`$Z=2\cos\theta$ ; pour $\theta=\frac\pi4$, $Z=\sqrt2$.`,
    }),
    q('3', 0.5, ['alg.3', 'geo.6'], L`On prend $z=2e^{i\theta}$. Démontrer que $Z=\frac52\cos\theta+\frac32i\sin\theta$ ; donner la partie réelle de $Z$ pour $\theta=0$.`, {
      answer: nb('5/2'),
      hints: [L`$\frac1z=\frac12e^{-i\theta}$.`],
      solution: L`$Z=2(\cos\theta+i\sin\theta)+\frac12(\cos\theta-i\sin\theta)=\frac52\cos\theta+\frac32i\sin\theta$ ; pour $\theta=0$, $Z=\frac52$.`,
    }),
    q('4', 0.75, ['geo.6'], L`En déduire que, lorsque $M$ décrit le cercle de centre $O$ et de rayon 2, le point d'affixe $Z$ décrit une ellipse $\mathcal E$ dont on donnera une équation et les demi-axes.`, {
      answer: nbs(['$a=$', '$b=$'], ['5/2', '3/2']),
      hints: [L`$\cos^2\theta+\sin^2\theta=1$.`],
      solution: L`$X=\frac52\cos\theta$, $Y=\frac32\sin\theta$ : $\frac{X^2}{25/4}+\frac{Y^2}{9/4}=1$, et tout point de cette ellipse est atteint (on trouve $\theta$). Demi-axes $a=\frac52$, $b=\frac32$.`,
    }),
    q('5', 0.5, ['geo.6'], L`Déterminer les foyers de $\mathcal E$ ; donner l'abscisse positive.`, {
      answer: nb(2),
      hints: [L`$c^2=a^2-b^2$.`],
      solution: L`$c^2=\frac{25}4-\frac94=4$ : foyers $(\pm2\,;0)$.`,
    }),
    q('6', 0.5, ['geo.6', 'alg.2'], L`Démontrer que l'image du cercle de centre $O$ et de rayon $\frac12$ est la même ellipse.`, {
      hints: [L`Si $|z|=\frac12$, alors $\left|\frac1z\right|=2$.`],
      solution: L`$z+\frac1z$ ne change pas quand on remplace $z$ par $\frac1z$, et $z\mapsto\frac1z$ échange les deux cercles : mêmes images.`,
    }),
    q('7', 0.5, ['geo.6', 'alg.3'], L`Plus généralement, pour $r>0$, $r\ne1$, démontrer que l'image du cercle de centre $O$ et de rayon $r$ est une ellipse de demi-axes $r+\frac1r$ et $\left|r-\frac1r\right|$, dont les foyers sont toujours $(\pm2\,;0)$.`, {
      hints: [L`Reprends le calcul de la question 3 avec $z=re^{i\theta}$, puis calcule $a^2-b^2$.`],
      solution: L`$Z=\left(r+\frac1r\right)\cos\theta+i\left(r-\frac1r\right)\sin\theta$ : ellipse de demi-axes $a=r+\frac1r$ et $b=\left|r-\frac1r\right|$. $a^2-b^2=4$ : $c=2$, foyers $(\pm2\,;0)$ quel que soit $r$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Namaké veut compter les entiers $n$ compris entre 1 et 1 000 qui sont premiers avec 1 000.`, [
    q('1', 0.5, ['arith.4', 'arith.2'], L`Décomposer 1 000 en facteurs premiers et démontrer que $\operatorname{PGCD}(n,1\,000)=1$ si et seulement si $n$ n'est divisible ni par 2 ni par 5.`, {
      hints: [L`Un diviseur commun supérieur à 1 a un facteur premier, qui divise 1 000.`],
      solution: L`$1\,000=2^3\times5^3$. Si $d=\operatorname{PGCD}>1$, un facteur premier de $d$ divise 1 000 : c'est 2 ou 5, qui divise alors $n$. Réciproquement, si 2 ou 5 divise $n$, le PGCD n'est pas 1.`,
    }),
    q('2', 0.5, ['arith.1'], L`Entre 1 et 1 000, combien y a-t-il de multiples de 2, de multiples de 5, et de multiples de 10 ?`, {
      answer: nbs(['de 2', 'de 5', 'de 10'], [500, 200, 100]),
      hints: [L`Les multiples de $k$ entre 1 et 1 000 sont $k$, $2k$, …, $qk$ avec $q$ quotient de 1 000 par $k$.`],
      solution: L`$\frac{1000}2=500$, $\frac{1000}5=200$, $\frac{1000}{10}=100$ (un multiple de 2 et de 5 est multiple de 10, car 2 et 5 sont premiers entre eux).`,
    }),
    q('3', 0.5, ['arith.1', 'arith.2'], L`En déduire le nombre d'entiers de $[1\,;1\,000]$ premiers avec 1 000.`, {
      answer: nb(400),
      hints: [L`Les multiples de 10 sont comptés deux fois parmi les multiples de 2 ou de 5.`],
      solution: L`Multiples de 2 ou de 5 : $500+200-100=600$. Premiers avec 1 000 : $1\,000-600=400$.`,
    }),
    q('4', 0.5, ['arith.4', 'arith.1'], L`Sachant que 1 013 est premier, déterminer de même le nombre d'entiers de $[1\,;2\,026]$ premiers avec 2 026.`, {
      answer: nb(1012),
      hints: [L`$2\,026=2\times1\,013$.`],
      solution: L`Multiples de 2 : 1 013 ; de 1 013 : 2 ; de 2 026 : 1. Il en reste $2\,026-(1\,013+2-1)=1\,012$.`,
    }),
    q('5', 0.5, ['arith.2', 'arith.1'], L`Démontrer que $n$ est premier avec 1 000 si et seulement si $1\,000-n$ l'est, et en déduire la somme des entiers de $[1\,;1\,000]$ premiers avec 1 000.`, {
      answer: nb(200000),
      hints: [L`Regroupe ces entiers par paires $\{n\,;1\,000-n\}$.`],
      solution: L`Un diviseur commun à $n$ et 1 000 divise $1\,000-n$, et réciproquement : $\operatorname{PGCD}(n,1000)=\operatorname{PGCD}(1000-n,1000)$. Les 400 entiers se répartissent en 200 paires de somme 1 000 ($n\ne500$) : somme $200\,000$.`,
    }),
    q('6', 0.5, ['arith.2', 'arith.1'], L`Combien de multiples de 3 compris entre 1 et 1 000 sont premiers avec 1 000 ?`, {
      answer: nb(134),
      hints: [L`Parmi les 333 multiples de 3, retire ceux divisibles par 2 ou par 5.`],
      solution: L`Multiples de 3 : 333 ; de 6 : 166 ; de 15 : 66 ; de 30 : 33. Il reste $333-166-66+33=134$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`L'espace est muni d'un repère orthonormé d'origine $O$. On considère $A(2\,;0\,;0)$, $B(0\,;4\,;0)$ et $C(0\,;0\,;6)$.`, [
    q('1', 0.5, ['geo.3', 'geo.1'], L`Démontrer que l'ensemble des points équidistants de $O$ et de $A$ est le plan d'équation $x=1$. Donner de même les plans équidistants de $O$ et $B$, puis de $O$ et $C$.`, {
      hints: [L`$MO^2=MA^2$ ; développe.`],
      solution: L`$x^2+y^2+z^2=(x-2)^2+y^2+z^2\iff4x=4\iff x=1$. De même $y=2$ et $z=3$.`,
    }),
    q('2', 0.5, ['geo.3'], L`En déduire qu'il existe un unique point $\Omega$ équidistant de $O$, $A$, $B$, $C$ ; donner ses coordonnées.`, {
      answer: nbs(['$x=$', '$y=$', '$z=$'], [1, 2, 3]),
      hints: [L`Intersection des trois plans.`],
      solution: L`$\Omega$ est sur les trois plans : $\Omega(1\,;2\,;3)$, seul point commun.`,
    }),
    q('3', 0.5, ['geo.3'], L`Déterminer une équation de la sphère $\mathcal S$ passant par $O$, $A$, $B$, $C$, et son rayon.`, {
      answer: nb('sqrt(14)'),
      hints: [L`Le rayon est $\Omega O$.`],
      solution: L`$R=\Omega O=\sqrt{1+4+9}=\sqrt{14}$ ; $(x-1)^2+(y-2)^2+(z-3)^2=14$, soit $x^2+y^2+z^2-2x-4y-6z=0$.`,
    }),
    q('4', 0.5, ['geo.3'], L`Soit $D(2\,;4\,;6)$. Démontrer que $[OD]$ est un diamètre de $\mathcal S$. Quelle est la nature du triangle $OAD$ ?`, {
      hints: [L`Compare $\Omega$ au milieu de $[OD]$ ; un angle inscrit dans un demi-cercle…`],
      solution: L`Le milieu de $[OD]$ est $(1\,;2\,;3)=\Omega$ : $[OD]$ est un diamètre. $A\in\mathcal S$ : $\overrightarrow{AO}\cdot\overrightarrow{AD}=(-2)(0)+0\times4+0\times6=0$, le triangle $OAD$ est rectangle en $A$.`,
    }),
    q('5', 0.5, ['geo.3', 'geo.5'], L`Vérifier que le plan $(ABC)$ a pour équation $6x+3y+2z=12$. Calculer la distance de $\Omega$ à ce plan, puis le rayon du cercle circonscrit au triangle $ABC$.`, {
      answer: nb('5*sqrt(26)/7'),
      hints: [L`Le cercle circonscrit est l'intersection de $\mathcal S$ et du plan $(ABC)$.`],
      solution: L`$A$, $B$, $C$ vérifient l'équation. $d=\frac{|6+6+6-12|}{\sqrt{36+9+4}}=\frac67$. Rayon : $\sqrt{14-\frac{36}{49}}=\sqrt{\frac{650}{49}}=\frac{5\sqrt{26}}7\approx3{,}64$.`,
    }),
    q('6', 0.5, ['geo.3'], L`Calculer le volume du tétraèdre $OABC$.`, {
      answer: nb(8),
      hints: [L`Prends pour base le triangle $OAB$, rectangle en $O$.`],
      solution: L`$V=\frac13\times\frac{2\times4}2\times6=8$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $\mathbb R$ par $f(x)=x-1+\dfrac4{e^x+1}$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.5, ['ana.3'], L`Démontrer que pour tout réel $x$, $f(-x)+f(x)=2$. Interpréter graphiquement.`, {
        hints: [L`$\frac4{e^{-x}+1}=\frac{4e^x}{1+e^x}$.`],
        solution: L`$f(-x)+f(x)=-2+\frac{4e^x}{e^x+1}+\frac4{e^x+1}=-2+4=2$ : le point $I(0\,;1)$ est centre de symétrie de $\mathcal C$.`,
      }),
      q('A.2', 0.75, ['ana.1', 'ana.3'], L`Démontrer que la droite $\Delta$ d'équation $y=x-1$ est asymptote à $\mathcal C$ en $+\infty$, et que $\Delta'$ d'équation $y=x+3$ l'est en $-\infty$. Préciser les positions relatives.`, {
        hints: [L`En $-\infty$, écris $\frac4{e^x+1}-4=-\frac{4e^x}{e^x+1}$.`],
        solution: L`$f(x)-(x-1)=\frac4{e^x+1}\to0$ en $+\infty$, et $>0$ : $\mathcal C$ au-dessus de $\Delta$. $f(x)-(x+3)=-\frac{4e^x}{e^x+1}\to0$ en $-\infty$, et $<0$ : $\mathcal C$ au-dessous de $\Delta'$.`,
      }),
      q('A.3', 0.5, ['ana.2'], L`Démontrer que $f'(x)=\left(\dfrac{e^x-1}{e^x+1}\right)^2$ et en déduire le sens de variation de $f$.`, {
        hints: [L`$f'(x)=1-\frac{4e^x}{(e^x+1)^2}$ ; mets au même dénominateur.`],
        solution: L`$f'(x)=\frac{(e^x+1)^2-4e^x}{(e^x+1)^2}=\frac{(e^x-1)^2}{(e^x+1)^2}\ge0$, nul seulement en 0 : $f$ est strictement croissante, avec une tangente horizontale en $I(0\,;1)$.`,
      }),
      q('A.4', 0.75, ['ana.6'], L`Démontrer que $f''(x)=\dfrac{4e^x\left(e^x-1\right)}{\left(e^x+1\right)^3}$ et en déduire que $I$ est un point d'inflexion de $\mathcal C$.`, {
        hints: [L`Dérive $f'(x)=1-\frac{4e^x}{(e^x+1)^2}$.`],
        solution: L`$f''(x)=-\frac{4e^x(e^x+1)^2-4e^x\times2e^x(e^x+1)}{(e^x+1)^4}=-\frac{4e^x(e^x+1-2e^x)}{(e^x+1)^3}=\frac{4e^x(e^x-1)}{(e^x+1)^3}$, du signe de $e^x-1$ : il change de signe en 0, donc $I(0\,;1)$ est un point d'inflexion.`,
      }),
      q('A.5', 0.5, ['ana.6'], L`Tracer $\mathcal C$ et ses asymptotes.`, {
        solution: L`$\mathcal C$ longe $y=x+3$ par-dessous en $-\infty$, traverse $I(0\,;1)$ avec une tangente horizontale, puis longe $y=x-1$ par-dessus.`,
      }),
      q('A.6', 0.5, ['ana.1'], L`Démontrer que l'équation $f(x)=0$ admet une unique solution $\alpha$, et donner $\alpha$ arrondi à $10^{-2}$.`, {
        answer: nb('-2.76'),
        hints: [L`Calcule $f(-3)$ et $f(-2)$, puis procède par balayage.`],
        solution: L`$f$ continue, strictement croissante de $-\infty$ à $+\infty$ : une unique solution. $f(-3)\approx-0{,}19<0<0{,}52\approx f(-2)$, puis $f(-2{,}765)<0<f(-2{,}76)$ : $\alpha\approx-2{,}76$.`,
      }),
      q('B.1', 0.75, ['ana.4', 'ana.3'], L`Démontrer que $\dfrac4{e^x+1}=\dfrac{4e^{-x}}{1+e^{-x}}$, puis calculer, pour $\lambda>0$, l'aire $\mathcal A(\lambda)$ du domaine compris entre $\mathcal C$, $\Delta$ et les droites $x=0$ et $x=\lambda$ (dans la réponse, écrire $x$ à la place de $\lambda$).`, {
        answer: expr('4*ln(2)-4*ln(1+e^(-x))', { variable: 'x', domain: [0.5, 4], label: '$\\mathcal A(x)=$' }),
        hints: [L`$\frac{e^{-x}}{1+e^{-x}}$ est de la forme $-\frac{u'}u$.`],
        solution: L`On divise par $e^x$. $\mathcal A(\lambda)=\int_0^\lambda\frac{4e^{-x}}{1+e^{-x}}dx=\left[-4\ln\left(1+e^{-x}\right)\right]_0^\lambda=4\ln2-4\ln\left(1+e^{-\lambda}\right)$.`,
      }),
      q('B.2', 0.5, ['ana.1', 'ana.4'], L`Déterminer la limite de $\mathcal A(\lambda)$ quand $\lambda\to+\infty$.`, {
        answer: nb('4*ln(2)'),
        hints: [L`$e^{-\lambda}\to0$.`],
        solution: L`$\ln\left(1+e^{-\lambda}\right)\to0$ : la limite vaut $4\ln2\approx2{,}77$ u.a.`,
      }),
      q('B.3', 0.5, ['ana.4', 'ana.3'], L`Par symétrie, en déduire l'aire du domaine illimité compris entre $\mathcal C$, $\Delta'$ et l'axe des ordonnées, pour $x\le0$.`, {
        answer: nb('4*ln(2)'),
        hints: [L`La symétrie de centre $I$ envoie $\Delta$ sur $\Delta'$ et conserve les aires.`],
        solution: L`Le symétrique de $\Delta$ ($y=x-1$) par rapport à $I(0\,;1)$ est $y=x+3$, soit $\Delta'$ ; l'axe $x=0$ est conservé. La symétrie conserve les aires : $4\ln2$.`,
      }),
      q('B.4', 0.5, ['ana.3', 'ana.4'], L`Calculer la valeur exacte de $\mathcal A(\ln3)$, sous la forme $4\ln q$ avec $q$ rationnel.`, {
        answer: nb('4*ln(3/2)'),
        hints: [L`$1+e^{-\ln3}=\frac43$.`],
        solution: L`$\mathcal A(\ln3)=4\ln2-4\ln\frac43=4\ln\frac32\approx1{,}62$.`,
      }),
      q('B.5', 0.5, ['ana.3', 'ana.1'], L`Déterminer le réel $\lambda>0$ tel que $\mathcal A(\lambda)=2$ (valeur exacte, puis arrondi à $10^{-2}$).`, {
        answer: nb('1/2-ln(2-sqrt(e))'),
        hints: [L`On obtient $1+e^{-\lambda}=\frac2{\sqrt e}$.`],
        solution: L`$4\ln2-4\ln\left(1+e^{-\lambda}\right)=2\iff\ln\left(1+e^{-\lambda}\right)=\ln2-\frac12\iff e^{-\lambda}=\frac2{\sqrt e}-1$, d'où $\lambda=-\ln\left(\frac2{\sqrt e}-1\right)=\frac12-\ln\left(2-\sqrt e\right)\approx1{,}55$.`,
      }),
      q('C.1', 0.75, ['ana.2', 'ana.3'], L`Démontrer que $\mathcal C$ admet exactement deux tangentes de coefficient directeur $\frac12$, aux points d'abscisses $\pm x_0$ avec $x_0=2\ln\left(1+\sqrt2\right)$. Donner $x_0$ arrondi à $10^{-2}$.`, {
        answer: nb('1.76'),
        hints: [L`$f'(x)=\frac12\iff\frac{e^x-1}{e^x+1}=\pm\frac1{\sqrt2}$ ; résous en $e^x$.`],
        solution: L`$\frac{e^x-1}{e^x+1}=\frac1{\sqrt2}\iff e^x(\sqrt2-1)=\sqrt2+1\iff e^x=\frac{\sqrt2+1}{\sqrt2-1}=\left(1+\sqrt2\right)^2$, soit $x=x_0$ ; l'autre signe donne $e^x=\left(\sqrt2-1\right)^2$, soit $x=-x_0$. $x_0\approx1{,}76$.`,
      }),
      q('C.2', 0.75, ['ana.3', 'ana.6'], L`Démontrer que $f(x_0)=x_0+1-\sqrt2$, et que les points de contact sont symétriques par rapport à $I$.`, {
        hints: [L`$e^{x_0}+1=4+2\sqrt2$.`],
        solution: L`$\frac4{e^{x_0}+1}=\frac4{4+2\sqrt2}=\frac2{2+\sqrt2}=2-\sqrt2$, donc $f(x_0)=x_0-1+2-\sqrt2=x_0+1-\sqrt2$. Les abscisses sont opposées et $I$ est centre de symétrie de $\mathcal C$ (A.1).`,
      }),
      q('C.3', 0.75, ['ana.2'], L`Déterminer l'équation réduite de la tangente au point d'abscisse $x_0$.`, {
        answer: expr('x/2+ln(1+sqrt(2))+1-sqrt(2)', { label: '$y=$' }),
        hints: [L`$y=\frac12(x-x_0)+f(x_0)$.`],
        solution: L`$y=\frac12(x-x_0)+x_0+1-\sqrt2=\frac x2+\ln\left(1+\sqrt2\right)+1-\sqrt2$.`,
      }),
      q('C.4', 0.75, ['ana.3', 'ana.4'], L`Démontrer que pour tout $x\ge0$, $2e^{-x}\le\dfrac4{e^x+1}\le4e^{-x}$. En déduire, en intégrant sur $[0\,;\lambda]$ puis en faisant tendre $\lambda$ vers $+\infty$, un encadrement de $4\ln2$ par deux entiers.`, {
        answer: nbs(['minorant', 'majorant'], [2, 4]),
        hints: [L`Pour $x\ge0$, $e^x\le e^x+1\le2e^x$.`],
        solution: L`$e^x\le e^x+1\le2e^x$ donne $\frac2{e^x}\le\frac4{e^x+1}\le\frac4{e^x}$. En intégrant : $2\left(1-e^{-\lambda}\right)\le\mathcal A(\lambda)\le4\left(1-e^{-\lambda}\right)$, et à la limite $2\le4\ln2\le4$.`,
      }),
      q('C.5', 0.75, ['ana.1', 'ana.2'], L`Soit $h(x)=f(x)-\dfrac x2$. À l'aide de C.1 et C.2, étudier les variations de $h$ et démontrer que l'équation $f(x)=\dfrac x2$ admet une unique solution $\delta$, que l'on donnera arrondie à $10^{-2}$.`, {
        answer: nb('-5.98'),
        hints: [L`$h'(x)=f'(x)-\frac12$ s'annule en $\pm x_0$ ; calcule $h(x_0)$ et la limite de $h$ en $-\infty$.`],
        solution: L`$f'$ décroît puis croît : $f'(x)<\frac12$ sur $]-x_0\,;x_0[$ et $>\frac12$ ailleurs. $h$ croît sur $]-\infty\,;-x_0]$, décroît sur $[-x_0\,;x_0]$, croît ensuite. $h(x_0)=\frac{x_0}2+1-\sqrt2\approx0{,}47>0$ : $h>0$ sur $[-x_0\,;+\infty[$. En $-\infty$, $h(x)=\frac x2-1+\frac4{e^x+1}\to-\infty$ : une unique solution $\delta$ dans $]-\infty\,;-x_0[$. $h(-5{,}98)<0<h(-5{,}975)$ : $\delta\approx-5{,}98$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 6: 'Partie B : aires', 11: 'Partie C : tangentes de pente 1/2 et encadrement' },
  ),
])
