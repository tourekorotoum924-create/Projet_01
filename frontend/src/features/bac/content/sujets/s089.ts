import { L, cx, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S089 = sujet(89, 'Bac blanc : entiers de la forme 3a + 5b, composées d’homothéties, loi triangulaire sur [0 ; 2] et fonction x√(4 − x²)', 2, [
  partie('Exercice 1', 4, L`On cherche quels entiers naturels $n$ s'écrivent $n=3a+5b$ avec $a$ et $b$ entiers naturels (par exemple pour payer $n$ francs avec des pièces de 3 F et de 5 F).`, [
    q('1', 0.75, ['arith.6', 'arith.1'], L`Démontrer que 7 ne s'écrit pas sous cette forme.`, {
      hints: [L`Les valeurs possibles de $b$ sont 0 et 1.`],
      solution: L`$5b\le7$ impose $b\in\{0\,;1\}$ ; il faudrait $3a=7$ ou $3a=2$, impossible.`,
    }),
    q('2', 0.75, ['arith.6'], L`Écrire 8, 9 et 10 sous cette forme.`, {
      hints: [L`Une seule pièce de 5 F suffit pour 8.`],
      solution: L`$8=3+5$, $9=3\times3$, $10=2\times5$.`,
    }),
    q('3', 0.75, ['arith.6', 'alg.4'], L`Démontrer que si $n$ s'écrit sous cette forme, alors $n+3$ aussi. En déduire que tout entier $n\ge8$ s'écrit sous cette forme.`, {
      hints: [L`Raisonne par récurrence, en avançant de 3 en 3 à partir de 8, 9 et 10.`],
      solution: L`$n+3=3(a+1)+5b$. Tout entier $n\ge8$ s'écrit $n=r+3k$ avec $r=8+\rho$, où $\rho\in\{0\,;1\,;2\}$ est le reste de $n-8$ modulo 3, et $k\ge0$ ; par récurrence sur $k$ à partir de la question 2, $n$ s'écrit sous la forme voulue.`,
    }),
    q('4', 0.75, ['arith.6', 'arith.3'], L`Vérifier que $(2\,;404)$ est solution de $3a+5b=2\,026$, puis résoudre cette équation dans $\mathbb Z^2$.`, {
      hints: [L`Soustrais l'égalité particulière et utilise le théorème de Gauss.`],
      solution: L`$6+2\,020=2\,026$. $3(a-2)=5(404-b)$ : 5 divise $3(a-2)$ et est premier avec 3, donc $a=2+5k$, puis $b=404-3k$, $k\in\mathbb Z$ (réciproque immédiate).`,
    }),
    q('5', 0.5, ['arith.6'], L`Combien y a-t-il de façons de payer 2 026 F avec des pièces de 3 F et de 5 F ?`, {
      answer: nb(135),
      hints: [L`Écris les conditions $a\ge0$ et $b\ge0$ sur $k$.`],
      solution: L`$2+5k\ge0$ donne $k\ge0$ ; $404-3k\ge0$ donne $k\le134$ : 135 valeurs de $k$.`,
    }),
    q('6', 0.5, ['arith.6', 'arith.1'], L`Démontrer que les entiers naturels non nuls qui ne s'écrivent pas $3a+5b$ (avec $a$, $b$ entiers naturels) sont exactement 1, 2, 4 et 7.`, {
      hints: [L`Pour un entier $n\le7$, il n'y a que peu de valeurs possibles de $b$.`],
      solution: L`3, 5, 6 conviennent ; pour $n\in\{1,2,4,7\}$ : si $b=0$, $n$ n'est pas multiple de 3 ; si $b=1$, $n-5\in\{-4,-3,-1,2\}$ n'est pas un multiple positif ou nul de 3 ; $b\ge2$ donne $5b>n$. Tous les $n\ge8$ conviennent (question 3).`,
    }),
  ]),

  partie('Exercice 2', 3, L`Le plan complexe est rapporté à un repère orthonormé direct d'origine $O$. On note $h_1$ l'homothétie de centre $O$ et de rapport 2, $h_2$ celle de centre $B$ d'affixe 3 et de rapport $\frac12$, et $h_3$ celle de centre $C$ d'affixe $1+i$ et de rapport 3.`, [
    q('1', 0.5, ['geo.2'], L`Donner les écritures complexes de $h_1$ et $h_2$, puis démontrer que $h_2\circ h_1$ est une translation. Donner l'affixe de son vecteur.`, {
      answer: nb('3/2'),
      hints: [L`L'homothétie de centre $\Omega$ et de rapport $k$ s'écrit $z'-\omega=k(z-\omega)$.`],
      solution: L`$h_1(z)=2z$ et $h_2(z)=3+\frac12(z-3)=\frac12z+\frac32$. $h_2\circ h_1(z)=z+\frac32$ : translation de vecteur d'affixe $\frac32$.`,
    }),
    q('2', 0.75, ['geo.2'], L`Déterminer de même $h_1\circ h_2$. Les deux composées sont-elles égales ?`, {
      answer: nb(3),
      hints: [L`Calcule $2\left(\frac12z+\frac32\right)$.`],
      solution: L`$h_1\circ h_2(z)=z+3$ : translation de vecteur d'affixe 3. Les composées sont différentes : la composition n'est pas commutative.`,
    }),
    q('3', 0.75, ['geo.2', 'alg.2'], L`Démontrer que $h_3\circ h_1$ est une homothétie, dont on donnera le rapport et l'affixe du centre $\Omega$.`, {
      answer: cx('2/5', '2/5'),
      hints: [L`Écris $h_3\circ h_1(z)$ sous la forme $az+b$ et cherche son point fixe.`],
      solution: L`$h_3(z)=1+i+3(z-1-i)=3z-2-2i$, donc $h_3\circ h_1(z)=6z-2-2i$. Rapport 6, centre : $\omega=6\omega-2-2i$, soit $\omega=\frac{2+2i}5$.`,
    }),
    q('4', 0.5, ['geo.2', 'geo.1'], L`Démontrer que $\Omega$ appartient à la droite $(OC)$ des deux centres.`, {
      hints: [L`Compare $\omega$ et l'affixe de $C$.`],
      solution: L`$\omega=\frac25(1+i)$ : $\overrightarrow{O\Omega}=\frac25\overrightarrow{OC}$, donc $\Omega\in(OC)$.`,
    }),
    q('5', 0.5, ['geo.2'], L`Démontrer que $h_1\circ h_3$ est aussi une homothétie de rapport 6, et donner l'affixe de son centre. Est-elle égale à $h_3\circ h_1$ ?`, {
      answer: cx('4/5', '4/5'),
      hints: [L`Calcule $2\left(3z-2-2i\right)$ et cherche le point fixe.`],
      solution: L`$h_1\circ h_3(z)=6z-4-4i$ : rapport 6, centre $\omega'=\frac{4+4i}5$, différent de $\Omega$ : $h_1\circ h_3\ne h_3\circ h_1$.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Une variable aléatoire $X$ suit la loi de densité $f$ définie sur $[0\,;2]$ par $f(x)=x$ si $0\le x\le1$ et $f(x)=2-x$ si $1\le x\le2$ (loi « triangulaire »).`, [
    q('1', 0.5, ['alg.9'], L`Vérifier que $f$ est bien une densité de probabilité sur $[0\,;2]$.`, {
      hints: [L`L'intégrale de $f$ est l'aire d'un triangle.`],
      solution: L`$f$ est continue et positive, et $\int_0^2f=\frac12\times2\times1=1$ (aire du triangle de sommets $(0\,;0)$, $(1\,;1)$, $(2\,;0)$).`,
    }),
    q('2', 0.75, ['alg.9', 'ana.4'], L`Calculer $P\left(X\le\frac12\right)$ et $P\left(\frac12\le X\le\frac32\right)$ ; donner la première.`, {
      answer: nb('1/8'),
      hints: [L`Par symétrie, $P\left(X\ge\frac32\right)=P\left(X\le\frac12\right)$.`],
      solution: L`$\int_0^{1/2}x\,dx=\frac18$ ; par symétrie de $f$ par rapport à $x=1$, $P\left(\frac12\le X\le\frac32\right)=1-2\times\frac18=\frac34$.`,
    }),
    q('3', 0.5, ['alg.9', 'ana.4'], L`Calculer l'espérance $E(X)=\displaystyle\int_0^2xf(x)\,dx$.`, {
      answer: nb(1),
      hints: [L`Sépare l'intégrale en deux, sur $[0\,;1]$ et sur $[1\,;2]$.`],
      solution: L`$\int_0^1x^2dx+\int_1^2(2x-x^2)dx=\frac13+\left(3-\frac73\right)=\frac13+\frac23=1$ (cohérent avec la symétrie).`,
    }),
    q('4', 0.75, ['alg.9', 'alg.1'], L`Déterminer le réel $a\in[1\,;2]$ tel que $P(X\le a)=0{,}98$.`, {
      answer: nb('1.8'),
      hints: [L`$P(X>a)=\frac{(2-a)^2}2$ (aire d'un petit triangle).`],
      solution: L`$\frac{(2-a)^2}2=0{,}02$, $(2-a)^2=0{,}04$, $2-a=0{,}2$ : $a=1{,}8$.`,
    }),
    q('5', 0.5, ['alg.9', 'ana.4'], L`Calculer $E\left(X^2\right)$, puis la variance de $X$.`, {
      answer: nbs(['$E(X^2)$', '$V(X)$'], ['7/6', '1/6']),
      hints: [L`Découpe l'intégrale de $x^2f(x)$ en $[0\,;1]$ et $[1\,;2]$.`],
      solution: L`$E(X^2)=\int_0^1x^3dx+\int_1^2x^2(2-x)dx=\frac14+\left(\frac{14}3-\frac{15}4\right)=\frac76$, d'où $V(X)=\frac76-1=\frac16$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie sur $[-2\,;2]$ par $f(x)=x\sqrt{4-x^2}$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.5, ['ana.6'], L`Justifier que $f$ est définie sur $[-2\,;2]$ et qu'elle est impaire.`, {
        solution: L`$4-x^2\ge0\iff-2\le x\le2$. L'intervalle est symétrique et $f(-x)=-x\sqrt{4-x^2}=-f(x)$.`,
      }),
      q('A.2', 0.5, ['ana.1', 'ana.2'], L`Étudier la limite de $\dfrac{f(x)-f(2)}{x-2}$ quand $x\to2^-$. $f$ est-elle dérivable en 2 ? Interpréter graphiquement.`, {
        hints: [L`$4-x^2=(2-x)(2+x)$ ; écris $\frac{\sqrt{2-x}}{x-2}=-\frac1{\sqrt{2-x}}$.`],
        solution: L`$\frac{x\sqrt{(2-x)(2+x)}}{x-2}=-\frac{x\sqrt{2+x}}{\sqrt{2-x}}\to-\infty$. $f$ n'est pas dérivable en 2 : demi-tangente verticale en $(2\,;0)$ (de même en $-2$ par imparité).`,
      }),
      q('A.3', 0.5, ['ana.2'], L`Démontrer que $f'(x)=\dfrac{4-2x^2}{\sqrt{4-x^2}}$ sur $]-2\,;2[$, et dresser le tableau de variations de $f$. Donner son maximum.`, {
        answer: nb(2),
        hints: [L`Dérivée de $\sqrt u$ : $\frac{u'}{2\sqrt u}$.`],
        solution: L`$f'(x)=\sqrt{4-x^2}+x\times\frac{-2x}{2\sqrt{4-x^2}}=\frac{4-x^2-x^2}{\sqrt{4-x^2}}$. Positive sur $]-\sqrt2\,;\sqrt2[$, négative ailleurs : $f$ décroît sur $[-2\,;-\sqrt2]$, croît sur $[-\sqrt2\,;\sqrt2]$, décroît sur $[\sqrt2\,;2]$. Maximum $f(\sqrt2)=\sqrt2\times\sqrt2=2$, minimum $-2$.`,
      }),
      q('A.4', 0.5, ['ana.2'], L`Déterminer la tangente $T$ à $\mathcal C$ à l'origine.`, {
        answer: expr('2x', { label: '$y=$' }),
        hints: [L`Utilise $y=f'(0)x+f(0)$.`],
        solution: L`$f'(0)=2$ : $y=2x$.`,
      }),
      q('A.5', 0.75, ['ana.6'], L`Étudier la position de $\mathcal C$ par rapport à $T$.`, {
        hints: [L`Factorise $f(x)-2x$ par $x$ et compare $\sqrt{4-x^2}$ à 2.`],
        solution: L`$f(x)-2x=x\left(\sqrt{4-x^2}-2\right)$, et $\sqrt{4-x^2}\le2$ : le facteur est négatif ou nul. $\mathcal C$ est au-dessous de $T$ pour $x>0$ et au-dessus pour $x<0$.`,
      }),
      q('A.6', 0.75, ['ana.6'], L`On admet que $f''(x)=\dfrac{2x\left(x^2-6\right)}{\left(4-x^2\right)^{3/2}}$ sur $]-2\,;2[$. Étudier la convexité de $f$ et préciser le point d'inflexion de $\mathcal C$.`, {
        hints: [L`Sur $]-2\,;2[$, $x^2-6<0$.`],
        solution: L`$x^2-6<0$ et $\left(4-x^2\right)^{3/2}>0$ : $f''$ est du signe de $-x$. $f$ est convexe sur $]-2\,;0]$, concave sur $[0\,;2[$ ; $f''$ change de signe en 0 : l'origine est un point d'inflexion (ce qui est cohérent avec A.5).`,
      }),
      q('A.7', 0.5, ['ana.6'], L`Tracer $T$ et $\mathcal C$.`, {
        solution: L`Courbe symétrique par rapport à $O$ : elle part verticalement de $(-2\,;0)$, descend jusqu'à $(-\sqrt2\,;-2)$, traverse $T$ à l'origine, monte jusqu'à $(\sqrt2\,;2)$ et redescend verticalement en $(2\,;0)$.`,
      }),
      q('B.1', 0.5, ['ana.4'], L`Démontrer que $F(x)=-\dfrac13\left(4-x^2\right)^{3/2}$ est une primitive de $f$ sur $]-2\,;2[$, et que $\displaystyle\int_0^2f(x)\,dx=F(2)-F(0)$ en posant $F(2)=0$.`, {
        answer: expr('-(4-x^2)^(3/2)/3', { domain: [-1.5, 1.5], label: '$F(x)=$', upToConstant: true }),
        hints: [L`$\left(u^{3/2}\right)'=\frac32u'u^{1/2}$.`],
        solution: L`$F'(x)=-\frac13\times\frac32\times(-2x)\left(4-x^2\right)^{1/2}=x\sqrt{4-x^2}$. Pour $t<2$, $\int_0^tf=F(t)-F(0)$ ; quand $t\to2$, $f$ étant continue sur $[0\,;2]$ et $F(t)\to0$, on obtient $\int_0^2f=F(2)-F(0)$.`,
      }),
      q('B.2', 0.75, ['ana.4'], L`Calculer l'aire du domaine compris entre $\mathcal C$ et l'axe des abscisses sur $[0\,;2]$.`, {
        answer: nb('8/3'),
        hints: [L`$F$ se prolonge par continuité en 2, avec $F(2)=0$.`],
        solution: L`$F(2)-F(0)=0+\frac13\times8=\frac83$ u.a.`,
      }),
      q('B.3', 0.5, ['ana.1', 'alg.1'], L`Résoudre l'équation $f(x)=1$ sur $[0\,;2]$. (On pourra poser $X=x^2$.)`, {
        answer: nbs(['$x_1=$', '$x_2=$'], ['sqrt(2-sqrt(3))', 'sqrt(2+sqrt(3))'], true),
        hints: [L`Pour $x\ge0$, $f(x)=1\iff x^2(4-x^2)=1$.`],
        solution: L`$X(4-X)=1\iff X^2-4X+1=0\iff X=2\pm\sqrt3$, toutes deux dans $[0\,;4]$ : $x=\sqrt{2-\sqrt3}\approx0{,}52$ et $x=\sqrt{2+\sqrt3}\approx1{,}93$.`,
      }),
      q('B.4', 0.75, ['ana.1', 'ana.6'], L`Discuter suivant les valeurs du réel $m$ le nombre de solutions de $f(x)=m$ dans $[-2\,;2]$.`, {
        hints: [L`Utilise le tableau de variations et l'imparité.`],
        solution: L`$|m|>2$ : aucune ; $m=\pm2$ : une ; $m=0$ : trois ($-2$, 0, 2) ; $0<|m|<2$ : deux (pour $0<m<2$, une dans $]0\,;\sqrt2[$ et une dans $]\sqrt2\,;2[$).`,
      }),
      q('B.5', 0.75, ['ana.6', 'ana.3'], L`Étudier la position de $\mathcal C$ par rapport à la droite $\Delta$ d'équation $y=x$ sur $[-2\,;2]$. Donner l'abscisse positive de leur point d'intersection.`, {
        answer: nb('sqrt(3)'),
        hints: [L`$f(x)-x=x\left(\sqrt{4-x^2}-1\right)$ ; discute suivant le signe de $x$ et celui de $\sqrt{4-x^2}-1$.`],
        solution: L`$\sqrt{4-x^2}-1>0\iff x^2<3$. Sur $]0\,;\sqrt3[$ : $f(x)>x$ ; sur $]\sqrt3\,;2]$ : $f(x)<x$ ; sur $]-\sqrt3\,;0[$ : $f(x)<x$ ; sur $[-2\,;-\sqrt3[$ : $f(x)>x$. Points communs d'abscisses $-\sqrt3$, 0, $\sqrt3$.`,
      }),
      q('C.1', 0.75, ['ana.6', 'geo.5'], L`Pour $x\in\,]0\,;2[$, on considère le rectangle de sommets $(\pm x\,;\pm\sqrt{4-x^2})$, inscrit dans le cercle de centre $O$ et de rayon 2. Exprimer son aire en fonction de $f(x)$, et en déduire le rectangle d'aire maximale. Donner cette aire.`, {
        answer: nb(8),
        hints: [L`Les côtés mesurent $2x$ et $2\sqrt{4-x^2}$.`],
        solution: L`Aire $=4x\sqrt{4-x^2}=4f(x)$, maximale pour $x=\sqrt2$ : c'est le carré de côté $2\sqrt2$, d'aire 8.`,
      }),
      q('C.2', 0.5, ['ana.6'], L`Retrouver, sans dérivée, que $f(x)\le2$ pour $x\in[0\,;2]$.`, {
        hints: [L`Pour $a,b\ge0$, $\sqrt{ab}\le\frac{a+b}2$, avec $a=x^2$ et $b=4-x^2$.`],
        solution: L`$f(x)=\sqrt{x^2(4-x^2)}\le\frac{x^2+4-x^2}2=2$, avec égalité si $x^2=4-x^2$, soit $x=\sqrt2$. (L'inégalité vient de $\left(\sqrt a-\sqrt b\right)^2\ge0$.)`,
      }),
      q('C.3', 0.75, ['ana.4'], L`À l'aide d'une intégration par parties (avec $u(x)=x^2$ et $v'(x)=x\sqrt{4-x^2}$), calculer $\displaystyle\int_0^2x^3\sqrt{4-x^2}\,dx$.`, {
        answer: nb('64/15'),
        hints: [L`Une primitive de $x\sqrt{4-x^2}$ est $F$ (B.1) ; une primitive de $x\left(4-x^2\right)^{3/2}$ est $-\frac15\left(4-x^2\right)^{5/2}$.`],
        solution: L`$\int_0^2x^3\sqrt{4-x^2}\,dx=\left[x^2F(x)\right]_0^2-\int_0^22xF(x)\,dx=0+\frac23\int_0^2x\left(4-x^2\right)^{3/2}dx=\frac23\left[-\frac15\left(4-x^2\right)^{5/2}\right]_0^2=\frac23\times\frac{32}5=\frac{64}{15}$.`,
      }),
      q('C.4', 0.75, ['ana.2', 'geo.5'], L`On s'intéresse maintenant au périmètre $P(x)=4x+4\sqrt{4-x^2}$ du rectangle de C.1, pour $x\in[0\,;2]$. Étudier les variations de $P$ et déterminer son maximum.`, {
        answer: nb('8*sqrt(2)'),
        hints: [L`$P'(x)=4-\frac{4x}{\sqrt{4-x^2}}$ ; résous $\sqrt{4-x^2}=x$.`],
        solution: L`Sur $[0\,;2[$, $P'(x)=\frac{4\left(\sqrt{4-x^2}-x\right)}{\sqrt{4-x^2}}$, du signe de $\sqrt{4-x^2}-x$, positif tant que $4-x^2>x^2$, soit $x<\sqrt2$. $P$ croît sur $[0\,;\sqrt2]$ puis décroît : maximum $P(\sqrt2)=8\sqrt2$, atteint pour le carré.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 7: 'Partie B : aire et équations', 12: 'Partie C : un rectangle inscrit' },
  ),
])
