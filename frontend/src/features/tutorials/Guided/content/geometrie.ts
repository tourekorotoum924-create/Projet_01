/**
 * Géométrie : Terminale C — énoncés et étapes des exercices et défis du cours (exercices guidés).
 *
 * Fichier source, jamais inclus dans le site : `npm run export:guided` l'écrit dans
 * backend/app/data/guided_exercises.json, servi par l'API aux seuls comptes connectés
 * (GET /api/tutorials/guided/<chemin>). Les exercices tirés au hasard sont dans ../generators/geometrie.ts.
 */
import { cplx, num, nums, proof, qcm, type GuideContent } from '../types'

const L = String.raw

const produitScalaire: GuideContent = {
  path: 'geometrie/produit-scalaire',
  // Valeurs exactes exigées (ln 5, √2, 2π/3…) ; une étape peut faire exception avec { exact: false }
  exact: true,
  method: L`$\vec u\cdot\vec v=xx'+yy'=\|\vec u\|\|\vec v\|\cos\theta$. $\|\vec u+\vec v\|^2=\|\vec u\|^2+2\vec u\cdot\vec v+\|\vec v\|^2$. Al-Kashi : $c^2=a^2+b^2-2ab\cos\hat C$.`,
  problems: [
    {
      id: 'ex1',
      label: 'Exercice 1',
      statement: L`Angle entre $\vec u(1,1)$ et $\vec v(1,0)$.`,
      steps: [
        num(L`Calcule $\vec u\cdot\vec v$.`, 1, L`$1\times1+1\times0=1$`),
        nums(L`Calcule les normes.`, [L`$\|\vec u\|=$`, L`$\|\vec v\|=$`], ['sqrt(2)', 1], L`$\|\vec u\|=\sqrt2$ et $\|\vec v\|=1$`),
        num(L`Calcule $\cos\theta$.`, '1/sqrt(2)', L`$\cos\theta=\frac1{\sqrt2}=\frac{\sqrt2}2$`),
        num(L`Donne $\theta$ en degrés.`, 45, L`$\theta=45^\circ$`),
      ],
      conclusion: L`$\theta=45^\circ$.`,
    },
    {
      id: 'ex2',
      label: 'Exercice 2',
      statement: L`$\|\vec u\|=3$, $\|\vec v\|=4$ et $\vec u\cdot\vec v=6$. Calculer $\|\vec u+\vec v\|$.`,
      steps: [
        num(L`Calcule $\|\vec u+\vec v\|^2=\|\vec u\|^2+2\vec u\cdot\vec v+\|\vec v\|^2$.`, 37, L`$9+12+16=37$`),
        num(L`Déduis-en $\|\vec u+\vec v\|$.`, 'sqrt(37)', L`$\|\vec u+\vec v\|=\sqrt{37}$`),
      ],
      conclusion: L`$\|\vec u+\vec v\|=\sqrt{37}$.`,
    },
    {
      id: 'ex3',
      label: 'Exercice 3',
      statement: L`Triangle de côtés $a=6$, $b=7$, $c=8$. Calculer $\cos\hat C$ (angle opposé à $c$).`,
      steps: [
        qcm(L`Al-Kashi donne $\cos\hat C=$`, [L`$\dfrac{a^2+b^2-c^2}{2ab}$`, L`$\dfrac{a^2+c^2-b^2}{2ac}$`, L`$\dfrac{c^2-a^2-b^2}{2ab}$`], 0, L`$c^2=a^2+b^2-2ab\cos\hat C$`),
        num(L`Calcule $\cos\hat C$.`, '1/4', L`$\dfrac{36+49-64}{2\cdot6\cdot7}=\dfrac{21}{84}=\dfrac14$`),
      ],
      conclusion: L`$\cos\hat C=\frac14$.`,
    },
    {
      id: 'bronze',
      label: 'Défi Bronze',
      statement: L`Quel est l'ensemble des points $M$ tels que $MA=MB$ ?`,
      steps: [qcm(L`L'ensemble des points équidistants de $A$ et $B$ est…`, ['la médiatrice de [AB]', 'le cercle de diamètre [AB]', 'la droite (AB)', 'le milieu de [AB]'], 0, L`$MA^2-MB^2=0\iff\overrightarrow{MI}\cdot\overrightarrow{AB}=0$ ($I$ milieu) : c'est la médiatrice.`)],
      conclusion: L`C'est la médiatrice de $[AB]$.`,
    },
    {
      id: 'argent',
      label: 'Défi Argent',
      statement: L`Montrer que dans un parallélogramme $ABCD$, $AC^2+BD^2=2(AB^2+AD^2)$.`,
      steps: [
        qcm(L`Dans le parallélogramme, $\overrightarrow{AC}$ et $\overrightarrow{BD}$ valent…`, [L`$\overrightarrow{AB}+\overrightarrow{AD}$ et $\overrightarrow{AD}-\overrightarrow{AB}$`, L`$\overrightarrow{AB}-\overrightarrow{AD}$ et $\overrightarrow{AB}+\overrightarrow{AD}$`, L`$2\overrightarrow{AB}$ et $2\overrightarrow{AD}$`], 0, L`$\overrightarrow{AC}=\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AB}+\overrightarrow{AD}$ et $\overrightarrow{BD}=\overrightarrow{AD}-\overrightarrow{AB}$.`),
        proof(L`Développe $AC^2$ et $BD^2$ puis additionne.`, L`$AC^2+BD^2=(AB^2+2\,\overrightarrow{AB}\cdot\overrightarrow{AD}+AD^2)+(AD^2-2\,\overrightarrow{AB}\cdot\overrightarrow{AD}+AB^2)=2(AB^2+AD^2)$`),
      ],
      conclusion: L`$AC^2+BD^2=2(AB^2+AD^2)$ (théorème du parallélogramme).`,
    },
  ],
}

const espace: GuideContent = {
  path: 'geometrie/espace',
  // Valeurs exactes exigées (ln 5, √2, 2π/3…) ; une étape peut faire exception avec { exact: false }
  exact: true,
  method: L`Plan de vecteur normal $\vec n(a,b,c)$ : $ax+by+cz+d=0$. Distance de $A$ au plan : $\dfrac{|ax_A+by_A+cz_A+d|}{\sqrt{a^2+b^2+c^2}}$. Orthogonalité : produit scalaire nul.`,
  problems: [
    {
      id: 'ex1',
      label: 'Exercice 1',
      statement: L`Équation du plan passant par $A(1,2,3)$ de vecteur normal $\vec n(2,-1,1)$.`,
      steps: [
        qcm(L`Le plan a une équation de la forme…`, [L`$2x-y+z+d=0$`, L`$x+2y+3z+d=0$`, L`$2x-y+z=0$`], 0, L`Les coefficients de $x,y,z$ sont ceux de $\vec n$.`),
        num(L`$A$ est dans le plan : calcule $d$.`, -3, L`$2-2+3+d=0$ donne $d=-3$.`),
      ],
      conclusion: L`Le plan a pour équation $2x-y+z-3=0$.`,
    },
    {
      id: 'ex2',
      label: 'Exercice 2',
      statement: L`Distance du point $A(1,1,1)$ au plan $x+2y+2z-9=0$.`,
      steps: [
        num(L`Calcule $x_A+2y_A+2z_A-9$.`, -4, L`$1+2+2-9=-4$`),
        num(L`Calcule $\sqrt{1^2+2^2+2^2}$.`, 3, L`$\sqrt9=3$`),
        num(L`Déduis-en la distance.`, '4/3', L`$\dfrac{|-4|}{3}=\dfrac43$`),
      ],
      conclusion: L`La distance vaut $\frac43$.`,
    },
    {
      id: 'ex3',
      label: 'Exercice 3',
      statement: L`Intersection du plan $x+y+z=3$ et de la droite $(1+t,\ 2-t,\ t)$.`,
      steps: [
        num(L`Remplace dans l'équation du plan : $(1+t)+(2-t)+t=3$. Donne $t$.`, 0, L`$3+t=3$ donne $t=0$.`),
        nums(L`Coordonnées du point d'intersection ?`, ['$x=$', '$y=$', '$z=$'], [1, 2, 0], L`$t=0$ : le point $(1,2,0)$.`),
      ],
      conclusion: L`La droite coupe le plan au point $(1,2,0)$.`,
    },
    {
      id: 'bronze',
      label: 'Défi Bronze',
      statement: L`Les vecteurs $(1,2,3)$ et $(2,-1,0)$ sont-ils orthogonaux ?`,
      steps: [
        num(L`Calcule leur produit scalaire.`, 0, L`$2-2+0=0$`),
        qcm(L`Conclusion :`, ['Oui, ils sont orthogonaux', 'Non'], 0, L`Produit scalaire nul : orthogonaux.`),
      ],
      conclusion: L`Oui : leur produit scalaire est nul.`,
    },
    {
      id: 'argent',
      label: 'Défi Argent',
      statement: L`Dans un cube $ABCDEFGH$ d'arête 1, calculer l'angle entre la diagonale $[AG]$ et l'arête $[AB]$.`,
      steps: [
        nums(L`Dans le repère $(A;\overrightarrow{AB},\overrightarrow{AD},\overrightarrow{AE})$, donne les coordonnées de $\overrightarrow{AG}$.`, ['', '', ''], [1, 1, 1], L`$\overrightarrow{AG}(1,1,1)$ et $\overrightarrow{AB}(1,0,0)$`),
        nums(L`Calcule $\overrightarrow{AG}\cdot\overrightarrow{AB}$ et $AG$.`, [L`$\overrightarrow{AG}\cdot\overrightarrow{AB}=$`, '$AG=$'], [1, 'sqrt(3)'], L`Produit scalaire $1$ et $AG=\sqrt3$.`),
        num(L`Calcule $\cos\theta$.`, '1/sqrt(3)', L`$\cos\theta=\dfrac1{\sqrt3\times1}$`),
        num(L`Donne $\theta$ en degrés (une décimale).`, 54.7356, L`$\theta\approx54{,}7^\circ$`, { exact: false }),
      ],
      conclusion: L`$\cos\theta=\frac1{\sqrt3}$, soit $\theta\approx54{,}7^\circ$.`,
    },
  ],
}

const barycentres: GuideContent = {
  path: 'geometrie/barycentres',
  // Valeurs exactes exigées (ln 5, √2, 2π/3…) ; une étape peut faire exception avec { exact: false }
  exact: true,
  method: L`$G$ barycentre de $(A,a),(B,b)$ ($a+b\ne0$) : $\overrightarrow{AG}=\frac b{a+b}\overrightarrow{AB}$ et, pour tout $M$, $a\overrightarrow{MA}+b\overrightarrow{MB}=(a+b)\overrightarrow{MG}$.`,
  problems: [
    {
      id: 'ex1',
      label: 'Exercice 1',
      statement: L`Coordonnées du barycentre de $(A,2),(B,1)$ avec $A(1,2)$ et $B(5,6)$.`,
      steps: [nums(L`$x_G=\dfrac{2x_A+x_B}{3}$ et $y_G=\dfrac{2y_A+y_B}3$.`, ['$x_G=$', '$y_G=$'], ['7/3', '10/3'], L`$G=\left(\frac{2+5}{3},\frac{4+6}{3}\right)=\left(\frac73,\frac{10}3\right)$`)],
      conclusion: L`$G\left(\frac73,\frac{10}3\right)$.`,
    },
    {
      id: 'ex2',
      label: 'Exercice 2',
      statement: L`Quel est l'ensemble des points $M$ tels que $\|\overrightarrow{MA}+2\overrightarrow{MB}\|=3$ ?`,
      steps: [
        num(L`Avec $G$ barycentre de $(A,1),(B,2)$ : $\overrightarrow{MA}+2\overrightarrow{MB}=k\,\overrightarrow{MG}$. Donne $k$.`, 3, L`$k=1+2=3$`),
        num(L`$3MG=3$ : que vaut $MG$ ?`, 1, L`$MG=1$`),
        qcm(L`L'ensemble cherché est…`, ['le cercle de centre G et de rayon 1', 'la droite (AB)', 'le point G', 'le disque de centre G'], 0, L`$MG=1$ : cercle de centre $G$, rayon 1.`),
      ],
      conclusion: L`C'est le cercle de centre $G$ (barycentre de $(A,1),(B,2)$) et de rayon 1.`,
    },
    {
      id: 'ex3',
      label: 'Exercice 3',
      statement: L`$A(-1,0)$ et $B(1,0)$. Trouver l'ensemble des points $M$ tels que $MA^2+MB^2=6$.`,
      steps: [
        qcm(L`Avec $I$ milieu de $[AB]$ : $MA^2+MB^2=$`, [L`$2MI^2+\dfrac{AB^2}2$`, L`$MI^2+AB^2$`, L`$2MI^2-\dfrac{AB^2}2$`], 0, L`Théorème de la médiane.`),
        num(L`Ici $I=O$ et $AB^2=\;?$`, 4, L`$AB=2$ donc $AB^2=4$.`),
        num(L`$2MI^2+2=6$ : que vaut $MI^2$ ?`, 2, L`$MI^2=2$`),
        num(L`Rayon du cercle ?`, 'sqrt(2)', L`$MI=\sqrt2$`),
      ],
      conclusion: L`C'est le cercle de centre $O$ et de rayon $\sqrt2$.`,
    },
    {
      id: 'bronze',
      label: 'Défi Bronze',
      statement: L`Si $G$ est le barycentre de $(A,2),(B,3)$, exprimer $\overrightarrow{AG}$ en fonction de $\overrightarrow{AB}$.`,
      steps: [num(L`$\overrightarrow{AG}=\dfrac{b}{a+b}\overrightarrow{AB}$ : donne le coefficient.`, '3/5', L`$\frac{3}{2+3}=\frac35$`)],
      conclusion: L`$\overrightarrow{AG}=\frac35\overrightarrow{AB}$.`,
    },
    {
      id: 'argent',
      label: 'Défi Argent',
      statement: L`Montrer que les médianes d'un triangle sont concourantes en $G$ (centre de gravité).`,
      steps: [
        qcm(L`$A'$ est le milieu de $[BC]$, barycentre de $(B,1),(C,1)$. Par associativité, $G$ barycentre de $(A,1),(B,1),(C,1)$ est aussi le barycentre de…`, [L`$(A,1),(A',2)$`, L`$(A,1),(A',1)$`, L`$(A,2),(A',1)$`], 0, L`On regroupe $(B,1),(C,1)$ en $(A',2)$.`),
        proof(L`Conclus pour les trois médianes.`, L`$G$ est donc sur la droite $(AA')$ ; de même sur $(BB')$ et $(CC')$ : les trois médianes passent par $G$.`),
      ],
      conclusion: L`Les trois médianes sont concourantes en $G$, avec $\overrightarrow{AG}=\frac23\overrightarrow{AA'}$.`,
    },
  ],
}

const droitesCercles: GuideContent = {
  path: 'geometrie/droites-cercles',
  // Valeurs exactes exigées (ln 5, √2, 2π/3…) ; une étape peut faire exception avec { exact: false }
  exact: true,
  method: L`Cercle de centre $\Omega(a,b)$, rayon $R$ : $(x-a)^2+(y-b)^2=R^2$. Distance de $A$ à $ax+by+c=0$ : $\dfrac{|ax_A+by_A+c|}{\sqrt{a^2+b^2}}$. La tangente en $A$ est perpendiculaire à $(\Omega A)$.`,
  problems: [
    {
      id: 'ex1',
      label: 'Exercice 1',
      statement: L`Tangente au cercle $x^2+y^2=25$ au point $A(3,4)$.`,
      steps: [
        qcm(L`La tangente en $A$ est perpendiculaire à $\overrightarrow{OA}(3,4)$ : son équation est de la forme…`, [L`$3x+4y+c=0$`, L`$4x-3y+c=0$`, L`$3x-4y+c=0$`], 0, L`$\overrightarrow{OA}$ est un vecteur normal.`),
        num(L`$A$ est sur la tangente : calcule $c$.`, -25, L`$9+16+c=0$ donne $c=-25$.`),
      ],
      conclusion: L`La tangente est $3x+4y=25$.`,
    },
    {
      id: 'ex2',
      label: 'Exercice 2',
      statement: L`Intersection du cercle $x^2+y^2=25$ et de la droite $x+y=7$.`,
      steps: [
        qcm(L`On remplace $y=7-x$ : on obtient…`, [L`$2x^2-14x+24=0$`, L`$2x^2+14x+24=0$`, L`$x^2-14x+24=0$`], 0, L`$x^2+(7-x)^2=25\iff2x^2-14x+24=0\iff x^2-7x+12=0$`),
        nums(L`Résous : valeurs de $x$ ?`, ['', ''], [3, 4], L`$x=3$ ou $x=4$`, { unordered: true }),
      ],
      conclusion: L`Les points d'intersection sont $(3,4)$ et $(4,3)$.`,
    },
    {
      id: 'ex3',
      label: 'Exercice 3',
      statement: L`Distance entre les droites parallèles $3x+4y+1=0$ et $3x+4y-9=0$.`,
      steps: [
        num(L`Calcule $|c-c'|$.`, 10, L`$|1-(-9)|=10$`),
        num(L`Calcule $\sqrt{a^2+b^2}$.`, 5, L`$\sqrt{9+16}=5$`),
        num(L`Distance ?`, 2, L`$d=\dfrac{10}5=2$`),
      ],
      conclusion: L`La distance entre les deux droites vaut $2$.`,
    },
    {
      id: 'bronze',
      label: 'Défi Bronze',
      statement: L`Cercle de centre $(1,-1)$ tangent à la droite $x+y-4=0$.`,
      steps: [
        num(L`Le rayon est la distance du centre à la droite.`, '4/sqrt(2)', L`$R=\dfrac{|1-1-4|}{\sqrt2}=\dfrac4{\sqrt2}=2\sqrt2$`),
        num(L`Calcule $R^2$.`, 8, L`$R^2=8$`),
      ],
      conclusion: L`Le cercle a pour équation $(x-1)^2+(y+1)^2=8$.`,
    },
    {
      id: 'argent',
      label: 'Défi Argent',
      statement: L`Cercle passant par $A(0,0)$, $B(4,0)$ et $C(0,2)$.`,
      steps: [
        qcm(L`L'angle en $A$ est droit : le centre est…`, ['le milieu de [BC]', 'le milieu de [AB]', 'le point A'], 0, L`Triangle rectangle en $A$ : l'hypoténuse $[BC]$ est un diamètre.`),
        nums(L`Coordonnées du centre ?`, ['$a=$', '$b=$'], [2, 1], L`Milieu de $[BC]$ : $(2,1)$.`),
        num(L`Calcule $R^2=\Omega A^2$.`, 5, L`$R^2=4+1=5$`),
      ],
      conclusion: L`$(x-2)^2+(y-1)^2=5$. Vérification : $A$, $B$ et $C$ donnent tous $5$ ✓.`,
    },
  ],
}

const coniques: GuideContent = {
  path: 'geometrie/coniques',
  // Valeurs exactes exigées (ln 5, √2, 2π/3…) ; une étape peut faire exception avec { exact: false }
  exact: true,
  method: L`Parabole $y^2=2px$ : foyer $\left(\frac p2,0\right)$, directrice $x=-\frac p2$. Ellipse $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$ : $c^2=a^2-b^2$, $MF+MF'=2a$. Hyperbole $\frac{x^2}{a^2}-\frac{y^2}{b^2}=1$ : $c^2=a^2+b^2$, asymptotes $y=\pm\frac bax$. $e=\frac ca$.`,
  problems: [
    {
      id: 'ex1',
      label: 'Exercice 1',
      statement: L`Équation de la parabole de foyer $(3,0)$ et de directrice $x=-3$.`,
      steps: [
        num(L`Le paramètre $p$ est la distance du foyer à la directrice.`, 6, L`$p=3-(-3)=6$`),
        num(L`$y^2=2px$ : quel est le coefficient de $x$ ?`, 12, L`$2p=12$`),
      ],
      conclusion: L`$y^2=12x$.`,
    },
    {
      id: 'ex2',
      label: 'Exercice 2',
      statement: L`Ellipse de foyers $(\pm3,0)$ et de demi-grand axe $a=5$ : équation ?`,
      steps: [
        num(L`Que vaut $c$ ?`, 3, L`$c=3$`),
        num(L`Calcule $b^2=a^2-c^2$.`, 16, L`$b^2=25-9=16$`),
      ],
      conclusion: L`$\dfrac{x^2}{25}+\dfrac{y^2}{16}=1$.`,
    },
    {
      id: 'ex3',
      label: 'Exercice 3',
      statement: L`Asymptotes et excentricité de $x^2-y^2=1$.`,
      steps: [
        qcm(L`Ici $a=b=1$ : les asymptotes sont…`, [L`$y=\pm x$`, L`$y=\pm2x$`, L`$x=\pm1$`], 0, L`$y=\pm\frac bax=\pm x$`),
        num(L`Calcule $c=\sqrt{a^2+b^2}$.`, 'sqrt(2)', L`$c=\sqrt2$`),
        num(L`Excentricité $e=\frac ca$.`, 'sqrt(2)', L`$e=\sqrt2$`),
      ],
      conclusion: L`Asymptotes $y=\pm x$ ; $e=\sqrt2$.`,
    },
    {
      id: 'bronze',
      label: 'Défi Bronze',
      statement: L`Point de la parabole $y^2=8x$ d'abscisse 8 : distance au foyer.`,
      steps: [
        nums(L`Ordonnées possibles ?`, ['', ''], [8, -8], L`$y^2=64$ donc $y=\pm8$.`, { unordered: true }),
        num(L`$2p=8$ : abscisse du foyer $\frac p2$ ?`, 2, L`$p=4$, foyer $(2,0)$, directrice $x=-2$.`),
        num(L`$MF$ = distance à la directrice $=x+\frac p2$.`, 10, L`$MF=8+2=10$`),
      ],
      conclusion: L`$MF=10$.`,
    },
    {
      id: 'argent',
      label: 'Défi Argent',
      statement: L`Vérifier la propriété bifocale de l'ellipse $\frac{x^2}{25}+\frac{y^2}9=1$ au point $M(0,3)$.`,
      steps: [
        num(L`Calcule $c=\sqrt{a^2-b^2}$.`, 4, L`$c=\sqrt{25-9}=4$ : foyers $(\pm4,0)$.`),
        num(L`Calcule $MF_1=MF_2$.`, 5, L`$\sqrt{16+9}=5$`),
        num(L`Somme $MF_1+MF_2$ ?`, 10, L`$10=2a$ ✓`),
      ],
      conclusion: L`$MF_1+MF_2=10=2a$ : la propriété bifocale est vérifiée.`,
    },
  ],
}

const similitudes: GuideContent = {
  path: 'geometrie/similitudes-indirectes',
  // Valeurs exactes exigées (ln 5, √2, 2π/3…) ; une étape peut faire exception avec { exact: false }
  exact: true,
  method: L`$z'=a\bar z+b$ ($a\ne0$) : similitude indirecte de rapport $|a|$. Si $|a|=1$ c'est une symétrie axiale (s'il y a un point fixe) ; sinon un unique point fixe $\omega=a\bar\omega+b$.`,
  problems: [
    {
      id: 'ex1',
      label: 'Exercice 1',
      statement: L`Image du point d'affixe $1+2i$ par $z'=\bar z$ puis par $z'=i\bar z$.`,
      steps: [
        cplx(L`Image par $z'=\bar z$ ?`, 1, -2, L`$\overline{1+2i}=1-2i$`),
        cplx(L`Image par $z'=i\bar z$ ?`, 2, 1, L`$i(1-2i)=i+2=2+i$`),
      ],
      conclusion: L`$1-2i$, puis $2+i$ (symétrique de $1+2i$ par rapport à la droite $y=x$ ✓).`,
    },
    {
      id: 'ex2',
      label: 'Exercice 2',
      statement: L`Nature et éléments de $z'=(1-i)\bar z$.`,
      steps: [
        num(L`Rapport $|1-i|$ ?`, 'sqrt(2)', L`$|1-i|=\sqrt2$`),
        num(L`Argument de $1-i$ (tape par ex. -pi/4) ?`, '-pi/4', L`$1-i=\sqrt2\,e^{-i\pi/4}$`),
        qcm(L`Point fixe ?`, [L`$O$, seul point fixe ($|a|\ne1$ et $b=0$)`, 'il n’y en a pas', 'toute une droite'], 0, L`$\omega=0$ convient et il est unique car $|a|\ne1$.`),
      ],
      conclusion: L`Similitude indirecte de centre $O$, de rapport $\sqrt2$ : composée de l'homothétie $(O,\sqrt2)$ et de la symétrie d'axe de direction $-\frac\pi8$.`,
    },
    {
      id: 'ex3',
      label: 'Exercice 3',
      statement: L`Déterminer le point fixe de $z'=3\bar z+2-4i$.`,
      steps: [
        qcm(L`On pose $\omega=x+iy$. L'équation $\omega=3\bar\omega+2-4i$ donne…`, [L`$x=3x+2$ et $y=-3y-4$`, L`$x=3x-2$ et $y=3y-4$`, L`$x=-3x+2$ et $y=3y-4$`], 0, L`$x+iy=3x-3iy+2-4i$`),
        cplx(L`Donne $\omega$.`, -1, -1, L`$-2x=2$ et $4y=-4$ : $\omega=-1-i$.`),
      ],
      conclusion: L`$\omega=-1-i$. Vérification : $3\overline{(-1-i)}+2-4i=-3+3i+2-4i=-1-i$ ✓.`,
    },
    {
      id: 'bronze',
      label: 'Défi Bronze',
      statement: L`Quel est le rapport de $z'=2i\bar z+1$ ?`,
      steps: [num(L`Le rapport est $|a|$ : calcule $|2i|$.`, 2, L`$|2i|=2$`)],
      conclusion: L`Le rapport vaut 2.`,
    },
    {
      id: 'argent',
      label: 'Défi Argent',
      statement: L`Composer la symétrie $s_1$ d'axe $(Ox)$ ($z'=\bar z$) puis la symétrie $s_2$ d'axe $y=x$ ($z'=i\bar z$). Quelle est la nature de $s_2\circ s_1$ ?`,
      steps: [
        qcm(L`$s_2\circ s_1$ : $z''=i\,\overline{\bar z}=$`, [L`$iz$`, L`$i\bar z$`, L`$-iz$`, L`$\bar z$`], 0, L`$\overline{\bar z}=z$ donc $z''=iz$.`),
        num(L`$z''=iz$ est une rotation de centre $O$ : d'angle (tape pi/2…) ?`, 'pi/2', L`$i=e^{i\pi/2}$ : angle $\frac\pi2$`),
      ],
      conclusion: L`Rotation de centre $O$ et d'angle $\frac\pi2$, le double de l'angle $\frac\pi4$ entre les deux axes.`,
    },
  ],
}

export const GEOMETRIE: GuideContent[] = [produitScalaire, espace, barycentres, droitesCercles, coniques, similitudes]
