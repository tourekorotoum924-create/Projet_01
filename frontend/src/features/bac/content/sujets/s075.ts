import { L, cx, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S075 = sujet(75, 'Bac blanc : symétrie glissée z ↦ i z̄ + 2, stylos et cahiers (17x + 5y = 200), ajustement affine d’une production et famille de fonctions (x + m)e⁻ˣ', 2, [
  partie('Exercice 1', 4, L`Le plan complexe est rapporté à un repère orthonormé direct. On considère la transformation $s$ d'écriture complexe $z'=i\bar z+2$.`, [
    q('1', 0.75, ['geo.7', 'alg.2'], L`Justifier que $s$ est une similitude indirecte de rapport 1 (elle conserve les distances). Démontrer que $s$ n'a aucun point invariant.`, {
      hints: [L`Pose $z=x+iy$ dans l'équation $z=i\bar z+2$.`],
      solution: L`$|i|=1$ : similitude indirecte de rapport 1. $x+iy=i(x-iy)+2=(y+2)+ix$ donne $x=y+2$ et $y=x$, d'où $x=x+2$ : impossible. Aucun point invariant.`,
    }),
    q('2', 0.75, ['geo.7', 'geo.2'], L`Démontrer que $s\circ s$ est une translation et donner l'affixe de son vecteur.`, {
      answer: cx(2, 2),
      hints: [L`$\overline{i\bar z+2}=-iz+2$.`],
      solution: L`$s(s(z))=i\left(-iz+2\right)+2=z+2+2i$ : translation de vecteur d'affixe $2+2i$.`,
    }),
    q('3', 1, ['geo.7', 'geo.2'], L`Soit $D$ la droite d'équation $y=x-1$ et $\sigma$ la transformation $z\mapsto i\bar z+1-i$. Démontrer que $\sigma$ fixe chaque point de $D$ (c'est la réflexion d'axe $D$), puis que $s=t\circ\sigma$, où $t$ est la translation de vecteur $\vec u$ d'affixe $1+i$. Que remarque-t-on sur $\vec u$ ?`, {
      hints: [L`Un point de $D$ a pour affixe $t+i(t-1)$, $t$ réel.`],
      solution: L`Pour $z=t+i(t-1)$ : $i\bar z+1-i=it+t-1+1-i=t+i(t-1)=z$. $t(\sigma(z))=i\bar z+1-i+1+i=i\bar z+2=s(z)$. Le vecteur $\vec u(1\,;1)$ dirige $D$ : $s$ est une symétrie glissée d'axe $D$.`,
    }),
    q('4', 0.75, ['geo.7'], L`Calculer les images de $A(1)$ et de $B(3+2i)$ ; donner celle de $B$. Vérifier que le milieu de $[AA']$ est sur $D$.`, {
      answer: cx(4, 3),
      hints: [L`$\overline{3+2i}=3-2i$.`],
      solution: L`$s(1)=i+2$ ; $s(3+2i)=i(3-2i)+2=4+3i$. Milieu de $[AA']$ : $\left(\frac32\,;\frac12\right)$, et $\frac12=\frac32-1$.`,
    }),
    q('5', 0.75, ['geo.7', 'geo.5'], L`Déterminer l'image par $s$ de la droite $\Delta$ d'équation $y=x$.`, {
      answer: expr('x-2', { label: '$y=$' }),
      hints: [L`Un point de $\Delta$ a pour affixe $t(1+i)$.`],
      solution: L`$i\,t(1-i)+2=(t+2)+it$ : $x'=t+2$, $y'=t=x'-2$. L'image est la droite $y=x-2$, parallèle à $\Delta$ et à $D$.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Kamissa dépense exactement 2 000 F pour acheter $x$ stylos à 170 F et $y$ cahiers à 50 F.`, [
    q('1', 0.5, ['arith.6'], L`Démontrer que $17x+5y=200$.`, {
      solution: L`$170x+50y=2\,000$ ; on divise par 10.`,
    }),
    q('2', 0.75, ['arith.6', 'arith.3'], L`Démontrer que 5 divise $x$, puis résoudre l'équation $17x+5y=200$ dans $\mathbb Z^2$.`, {
      hints: [L`$17x=5(40-y)$ et 5 est premier avec 17.`],
      solution: L`$17x=5(40-y)$ : 5 divise $17x$ et est premier avec 17, donc divise $x$ (Gauss). Avec $x=5k$ : $85k=5(40-y)$, $y=40-17k$. Réciproquement, ces couples conviennent : $(5k\,;40-17k)$, $k\in\mathbb Z$.`,
    }),
    q('3', 1, ['arith.6'], L`Kamissa achète au moins un stylo et au moins un cahier. Combien d'achats sont possibles ?`, {
      answer: nb(2),
      hints: [L`Écris les conditions $5k\ge1$ et $40-17k\ge1$.`],
      solution: L`$k\ge1$ et $17k\le39$, soit $k\in\{1\,;2\}$ : $(5\,;23)$ ou $(10\,;6)$. Deux achats.`,
    }),
    q('4', 0.75, ['arith.6'], L`Elle veut plus de stylos que de cahiers. Combien achète-t-elle de stylos et de cahiers ?`, {
      answer: nbs(['stylos', 'cahiers'], [10, 6]),
      hints: [L`Compare $x$ et $y$ pour les deux achats possibles.`],
      solution: L`$(5\,;23)$ ne convient pas, $(10\,;6)$ convient : 10 stylos et 6 cahiers ($1\,700+300=2\,000$).`,
    }),
  ]),

  partie('Exercice 3', 3, L`Une coopérative relève sa production $y$ (en tonnes) au cours de six années :

Rang $x_i$ : 1, 2, 3, 4, 5, 6
Production $y_i$ : 40 ; 43 ; 47 ; 48 ; 53 ; 57`, [
    q('1', 0.75, ['alg.6'], L`Calculer les coordonnées du point moyen $G$ du nuage.`, {
      answer: nbs(['$\\bar x=$', '$\\bar y=$'], ['3.5', '48']),
      hints: [L`$\sum y_i=288$.`],
      solution: L`$\bar x=\frac{21}6=3{,}5$ et $\bar y=\frac{288}6=48$.`,
    }),
    q('2', 0.75, ['alg.6'], L`Calculer la variance $V(x)$ et la covariance $\operatorname{cov}(x,y)$.`, {
      answer: nbs(['$V(x)=$', '$\\operatorname{cov}(x,y)=$'], ['35/12', '29/3']),
      hints: [L`$\sum x_i^2=91$ et $\sum x_iy_i=1\,066$.`],
      solution: L`$V(x)=\frac{91}6-3{,}5^2=\frac{35}{12}$. $\operatorname{cov}(x,y)=\frac{1\,066}6-3{,}5\times48=\frac{1\,066-1\,008}6=\frac{29}3$.`,
    }),
    q('3', 0.75, ['alg.6'], L`Déterminer la droite de régression de $y$ en $x$ par la méthode des moindres carrés ; donner ses coefficients arrondis à $10^{-2}$.`, {
      answer: nbs(['$a=$', '$b=$'], ['3.31', '36.4']),
      hints: [L`$a=\frac{\operatorname{cov}(x,y)}{V(x)}$ et la droite passe par $G$.`],
      solution: L`$a=\frac{29/3}{35/12}=\frac{116}{35}\approx3{,}31$ et $b=\bar y-a\bar x=48-\frac{116}{35}\times\frac72=48-11{,}6=36{,}4$ : $y=3{,}31x+36{,}4$.`,
    }),
    q('4', 0.75, ['alg.6'], L`Sachant que $V(y)=\frac{98}3$, calculer le coefficient de corrélation $r$ (arrondi à $10^{-3}$) et justifier l'ajustement. Estimer la production de l'année de rang 8, arrondie à la tonne.`, {
      answer: nbs(['$r=$', 'production'], ['0.990', 63]),
      hints: [L`$r=\frac{\operatorname{cov}(x,y)}{\sqrt{V(x)V(y)}}$.`],
      solution: L`$r=\frac{29/3}{\sqrt{\frac{35}{12}\times\frac{98}3}}\approx0{,}990$, très proche de 1 : l'ajustement affine est justifié. $3{,}31\times8+36{,}4\approx62{,}9$, soit environ 63 t.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`Pour tout réel $m$, on considère la fonction $f_m$ définie sur $\mathbb R$ par $f_m(x)=(x+m)e^{-x}$, et on note $\mathcal C_m$ sa courbe dans un repère orthonormé. On note $\Gamma$ la courbe de $x\mapsto e^{-x}$.`,
    [
      q('A.1', 0.25, ['ana.1', 'ana.3'], L`Déterminer les limites de $f_m$ en $-\infty$ et en $+\infty$.`, {
        hints: [L`En $+\infty$, écris $f_m(x)=\frac x{e^x}+\frac m{e^x}$.`],
        solution: L`En $-\infty$ : $x+m\to-\infty$ et $e^{-x}\to+\infty$, donc $f_m\to-\infty$. En $+\infty$ : $\frac x{e^x}\to0$ (croissances comparées) et $\frac m{e^x}\to0$ : $f_m\to0$.`,
      }),
      q('A.2', 0.75, ['ana.2', 'ana.3'], L`Démontrer que $f_m'(x)=(1-m-x)e^{-x}$ et dresser le tableau de variations de $f_m$. Donner le maximum de $f_2$.`, {
        answer: nb('e'),
        hints: [L`Le maximum de $f_m$ est atteint en $1-m$.`],
        solution: L`$f_m'(x)=e^{-x}-(x+m)e^{-x}=(1-m-x)e^{-x}$ : $f_m$ croît sur $]-\infty\,;1-m]$, décroît ensuite. Maximum $f_m(1-m)=e^{m-1}$ ; pour $m=2$ : $e$.`,
      }),
      q('A.3', 0.75, ['ana.6', 'ana.3'], L`On note $S_m$ le point de $\mathcal C_m$ où $f_m$ atteint son maximum. Démontrer que, lorsque $m$ décrit $\mathbb R$, $S_m$ décrit la courbe $\Gamma$ tout entière.`, {
        hints: [L`Exprime l'ordonnée de $S_m$ en fonction de son abscisse $x=1-m$.`],
        solution: L`$S_m\left(1-m\,;e^{m-1}\right)$ : avec $x=1-m$, l'ordonnée vaut $e^{-x}$, donc $S_m\in\Gamma$. Réciproquement, le point de $\Gamma$ d'abscisse $x$ est $S_{1-x}$.`,
      }),
      q('A.4', 0.5, ['ana.6'], L`Démontrer que $f_m''(x)=(x+m-2)e^{-x}$. Déterminer le point d'inflexion $I_m$ de $\mathcal C_m$ et la courbe sur laquelle il se trouve.`, {
        hints: [L`Même méthode qu'en A.3.`],
        solution: L`$f_m''(x)=-e^{-x}-(1-m-x)e^{-x}=(x+m-2)e^{-x}$, qui change de signe en $2-m$ : $I_m\left(2-m\,;2e^{m-2}\right)$, situé sur la courbe $y=2e^{-x}$.`,
      }),
      q('A.5', 0.5, ['ana.6'], L`Démontrer que, pour $m\ne p$, les courbes $\mathcal C_m$ et $\mathcal C_p$ n'ont aucun point commun, et préciser leur position relative.`, {
        hints: [L`Calcule $f_m(x)-f_p(x)$.`],
        solution: L`$f_m(x)-f_p(x)=(m-p)e^{-x}$ ne s'annule jamais et a le signe de $m-p$ : si $m>p$, $\mathcal C_m$ est strictement au-dessus de $\mathcal C_p$.`,
      }),
      q('A.6', 0.75, ['ana.2'], L`Déterminer la tangente $T_m$ à $\mathcal C_m$ au point d'abscisse 0, et démontrer que toutes les droites $T_m$ passent par un même point $K$.`, {
        answer: nbs(['$x_K=$', '$y_K=$'], [1, 1]),
        hints: [L`Écris $T_m$ : $y=f_m'(0)x+f_m(0)$, puis cherche un point dont les coordonnées vérifient l'équation pour tout $m$.`],
        solution: L`$f_m(0)=m$, $f_m'(0)=1-m$ : $T_m$ : $y=(1-m)x+m=x+m(1-x)$. Pour $x=1$, $y=1$ quel que soit $m$ : $K(1\,;1)$.`,
      }),
      q('A.7', 0.5, ['ana.6'], L`Tracer $\Gamma$, $\mathcal C_0$ et $\mathcal C_1$ dans le même repère.`, {
        solution: L`$\mathcal C_0$ passe par l'origine, atteint son maximum en $(1\,;e^{-1})$ ; $\mathcal C_1$ est au-dessus, passe par $(-1\,;0)$ et $(0\,;1)$, son maximum, où elle coupe $\Gamma$. Toutes deux tendent vers 0 en $+\infty$ et vers $-\infty$ en $-\infty$.`,
      }),
      q('B.1', 0.5, ['ana.4'], L`Démontrer que $F_m:x\mapsto-(x+m+1)e^{-x}$ est une primitive de $f_m$.`, {
        solution: L`$F_m'(x)=-e^{-x}+(x+m+1)e^{-x}=(x+m)e^{-x}=f_m(x)$.`,
      }),
      q('B.2', 0.75, ['ana.4', 'ana.1'], L`Soit $m\ge0$. Pour $\lambda>0$, calculer l'aire du domaine compris entre $\mathcal C_m$, l'axe des abscisses et les droites $x=0$ et $x=\lambda$, puis sa limite quand $\lambda\to+\infty$. Donner cette limite pour $m=2$.`, {
        answer: nb(3),
        hints: [L`$f_m\ge0$ sur $[0\,;+\infty[$ quand $m\ge0$.`],
        solution: L`$\int_0^\lambda f_m=F_m(\lambda)-F_m(0)=m+1-(\lambda+m+1)e^{-\lambda}\to m+1$ (croissances comparées). Pour $m=2$ : 3.`,
      }),
      q('B.3', 0.5, ['ana.4'], L`Pour $m>p$, calculer l'aire du domaine compris entre $\mathcal C_m$, $\mathcal C_p$ et les droites $x=0$ et $x=\lambda$, et sa limite quand $\lambda\to+\infty$.`, {
        hints: [L`Utilise A.5.`],
        solution: L`$\int_0^\lambda(m-p)e^{-x}dx=(m-p)\left(1-e^{-\lambda}\right)\to m-p$.`,
      }),
      q('B.4', 0.75, ['ana.3', 'ana.6'], L`En utilisant le maximum de $f_m$, démontrer que $e^t\ge et$ pour tout réel $t$.`, {
        hints: [L`Choisis une valeur de $m$ et utilise le maximum de $f_m$ ; pose ensuite un changement de variable.`],
        solution: L`Avec $m=1$ : $f_1(x)\le f_1(0)=1$, soit $(x+1)e^{-x}\le1$. Pour $x=t-1$ : $te^{1-t}\le1$, c'est-à-dire $et\le e^t$.`,
      }),
      q('C.1', 1, ['ana.1', 'ana.2'], L`On considère l'équation $(x+1)e^{-x}=x$ sur $[0\,;+\infty[$. Démontrer qu'elle admet une unique solution $\alpha$, et que $0<\alpha<1$.`, {
        hints: [L`Étudie $g(x)=(x+1)e^{-x}-x$ sur $[0\,;+\infty[$ : $g'(x)=-xe^{-x}-1$.`],
        solution: L`$g'(x)=-xe^{-x}-1<0$ sur $[0\,;+\infty[$ : $g$ est strictement décroissante, $g(0)=1>0$ et $g(1)=\frac2e-1<0$ ; par continuité, $g$ s'annule une seule fois, en $\alpha\in\,]0\,;1[$ (et $g<0$ au-delà de 1).`,
      }),
      q('C.2', 0.5, ['ana.1'], L`Donner $\alpha$ arrondi à $10^{-2}$.`, {
        answer: nb('0.81'),
        hints: [L`Calcule $g(0{,}805)$ et $g(0{,}81)$.`],
        solution: L`$g(0{,}805)\approx0{,}002>0>g(0{,}81)\approx-0{,}005$ : $\alpha\approx0{,}81$.`,
      }),
      q('C.3', 0.5, ['ana.3'], L`Démontrer que $\alpha=\ln\left(1+\dfrac1\alpha\right)$.`, {
        hints: [L`Isole $e^\alpha$ dans l'égalité $g(\alpha)=0$.`],
        solution: L`$(\alpha+1)e^{-\alpha}=\alpha$ donne $e^\alpha=\frac{\alpha+1}\alpha=1+\frac1\alpha$, puis on prend le logarithme.`,
      }),
      q('C.4', 1, ['ana.1', 'ana.2'], L`Plus généralement, pour $m\ge0$, démontrer que l'équation $f_m(x)=x$ admet une unique solution $\alpha_m$ dans $[0\,;+\infty[$.`, {
        hints: [L`Étudie $g_m(x)=f_m(x)-x$ : majore $g_m'(x)=(1-m-x)e^{-x}-1$, puis calcule $g_m(0)$ et la limite en $+\infty$.`],
        solution: L`Pour $x\ge0$ : $(1-m-x)e^{-x}\le e^{-x}\le1$, avec égalité seulement si $x=0$ et $m=0$ ; donc $g_m'<0$ sur $]0\,;+\infty[$ et $g_m$ est strictement décroissante. $g_m(0)=m\ge0$ et $g_m(x)\to-\infty$ en $+\infty$ : une unique solution (qui vaut 0 si $m=0$).`,
      }),
      q('C.5', 0.5, ['ana.1', 'ana.3'], L`Démontrer que $\alpha_me^{\alpha_m}=\alpha_m+m$, puis que $\alpha_m\to+\infty$ quand $m\to+\infty$.`, {
        hints: [L`Si $\alpha_m$ restait inférieur à un réel $A$, que dire de $\alpha_me^{\alpha_m}-\alpha_m$ ?`],
        solution: L`$(\alpha_m+m)e^{-\alpha_m}=\alpha_m$ donne l'égalité. Alors $m=\alpha_m\left(e^{\alpha_m}-1\right)$. La fonction $t\mapsto t(e^t-1)$ est croissante sur $[0\,;+\infty[$ ; si $\alpha_m\le A$, on aurait $m\le A(e^A-1)$. Donc, pour $m>A(e^A-1)$, $\alpha_m>A$ : $\alpha_m\to+\infty$.`,
      }),
    ],
    { 0: 'Partie A : la famille de courbes', 7: 'Partie B : aires', 11: 'Partie C : une équation' },
  ),
])
