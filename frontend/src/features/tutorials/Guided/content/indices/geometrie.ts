/**
 * Indices des exercices guidés de géométrie, par étape : « chemin/exercice/numéro d'étape » (à partir de 0).
 * Un indice met sur la voie (méthode, formule, premier calcul) sans donner la réponse.
 */
const L = String.raw

export const INDICES_GEOMETRIE: Record<string, string | string[]> = {
  /* Produit scalaire */
  'geometrie/produit-scalaire/ex1/0': L`$\vec u\cdot\vec v=xx'+yy'$.`,
  'geometrie/produit-scalaire/ex1/1': L`$\|\vec u\|=\sqrt{x^2+y^2}$ ; tape sqrt(…) ou √.`,
  'geometrie/produit-scalaire/ex1/2': [
    L`Le produit scalaire a deux écritures, avec les coordonnées et avec l'angle : égale-les.`,
    L`$\cos\theta=\dfrac{\vec u\cdot\vec v}{\|\vec u\|\,\|\vec v\|}$.`,
  ],
  'geometrie/produit-scalaire/ex1/3': L`Quel angle remarquable a un cosinus égal à $\frac{\sqrt2}2$ ?`,
  'geometrie/produit-scalaire/ex2/0': [
    L`$\|\vec u+\vec v\|^2=(\vec u+\vec v)\cdot(\vec u+\vec v)$ : développe.`,
    L`Élève chaque norme au carré, puis ajoute deux fois le produit scalaire.`,
  ],
  'geometrie/produit-scalaire/ex2/1': L`Prends la racine carrée du résultat précédent.`,
  'geometrie/produit-scalaire/ex3/0': [
    L`Tu connais les trois côtés et tu cherches un angle : quel théorème ?`,
    L`Al-Kashi : $c^2=a^2+b^2-2ab\cos\hat C$. Isole $\cos\hat C$.`,
  ],
  'geometrie/produit-scalaire/ex3/1': L`Calcule $a^2+b^2-c^2$, puis divise par $2ab$ et simplifie la fraction.`,
  'geometrie/produit-scalaire/bronze/0': L`Pense à la droite qui coupe $[AB]$ perpendiculairement en son milieu.`,
  'geometrie/produit-scalaire/argent/0': [
    L`Écris $\overrightarrow{AC}$ et $\overrightarrow{BD}$ en fonction de $\overrightarrow{AB}$ et $\overrightarrow{AD}$.`,
    L`Relation de Chasles, et dans un parallélogramme $\overrightarrow{BC}=\overrightarrow{AD}$.`,
  ],

  /* Géométrie dans l'espace */
  'geometrie/espace/ex1/0': L`Un plan de vecteur normal $\vec n(a,b,c)$ a une équation $ax+by+cz+d=0$.`,
  'geometrie/espace/ex1/1': [
    L`Le point $A$ est dans le plan : ses coordonnées vérifient l'équation.`,
    L`Remplace $x$, $y$, $z$ par les coordonnées de $A$, puis isole $d$.`,
  ],
  'geometrie/espace/ex2/0': L`Remplace $x$, $y$, $z$ par 1 dans $x+2y+2z-9$.`,
  'geometrie/espace/ex2/1': L`$1+4+4$, puis la racine carrée.`,
  'geometrie/espace/ex2/2': L`Distance = valeur absolue du premier résultat ÷ le second.`,
  'geometrie/espace/ex3/0': [
    L`Un point de la droite est dans le plan si ses coordonnées vérifient l'équation du plan : remplace.`,
    L`Simplifie le membre de gauche : les $t$ et les $-t$ se compensent en partie.`,
  ],
  'geometrie/espace/ex3/1': L`Remplace $t$ par sa valeur dans $(1+t,\ 2-t,\ t)$.`,
  'geometrie/espace/bronze/0': L`$xx'+yy'+zz'$.`,
  'geometrie/espace/bronze/1': L`Deux vecteurs sont orthogonaux si et seulement si leur produit scalaire est nul.`,
  'geometrie/espace/argent/0': [
    L`Place le cube dans un repère d'origine $A$ : quelles sont les coordonnées de $G$ ?`,
    L`Pour aller de $A$ à $G$, on avance d'une arête selon chacune des trois directions.`,
  ],
  'geometrie/espace/argent/1': L`$\overrightarrow{AB}(1,0,0)$ ; pour la longueur, $\sqrt{x^2+y^2+z^2}$.`,
  'geometrie/espace/argent/2': L`$\cos\theta=\dfrac{\overrightarrow{AG}\cdot\overrightarrow{AB}}{AG\times AB}$ avec $AB=1$.`,
  'geometrie/espace/argent/3': L`Utilise la touche arccos (cos⁻¹) de la calculatrice, en degrés.`,

  /* Barycentres */
  'geometrie/barycentres/ex1/0': L`Remplace $x_A$, $x_B$ (puis $y_A$, $y_B$) et calcule chaque fraction.`,
  'geometrie/barycentres/ex2/0': [
    L`Comment réduire la somme $\overrightarrow{MA}+2\overrightarrow{MB}$ en un seul vecteur ?`,
    L`Réduction vectorielle : $a\overrightarrow{MA}+b\overrightarrow{MB}=(a+b)\overrightarrow{MG}$.`,
  ],
  'geometrie/barycentres/ex2/1': L`Divise les deux membres par 3.`,
  'geometrie/barycentres/ex2/2': L`Les points situés à une distance fixe d'un point $G$ forment…`,
  'geometrie/barycentres/ex3/0': [
    L`Introduis le milieu $I$ de $[AB]$ : quel théorème relie $MA^2+MB^2$ et $MI$ ?`,
    L`Théorème de la médiane : écris $\overrightarrow{MA}=\overrightarrow{MI}+\overrightarrow{IA}$, de même pour $B$, et développe.`,
  ],
  'geometrie/barycentres/ex3/1': L`Distance entre $A(-1,0)$ et $B(1,0)$, puis élève au carré.`,
  'geometrie/barycentres/ex3/2': L`Retranche 2, puis divise par 2.`,
  'geometrie/barycentres/ex3/3': L`Le rayon est $MI$ : prends la racine carrée.`,
  'geometrie/barycentres/bronze/0': L`$a=2$, $b=3$ : calcule $\frac{b}{a+b}$.`,
  'geometrie/barycentres/argent/0': [
    L`Le centre de gravité est le barycentre de $(A,1)$, $(B,1)$, $(C,1)$.`,
    L`Associativité : on remplace $(B,1),(C,1)$ par leur barycentre $A'$ affecté de la somme des poids.`,
  ],

  /* Droites et cercles */
  'geometrie/droites-cercles/ex1/0': [
    L`La tangente en $A$ est perpendiculaire au rayon $[OA]$ : quel vecteur normal choisir ?`,
    L`Une droite de vecteur normal $\vec n(a,b)$ a une équation $ax+by+c=0$.`,
  ],
  'geometrie/droites-cercles/ex1/1': L`Remplace $x$ et $y$ par les coordonnées de $A$, puis isole $c$.`,
  'geometrie/droites-cercles/ex2/0': [
    L`Remplace $y$ par $7-x$ dans l'équation du cercle.`,
    L`Développe $(7-x)^2$ avec $(a-b)^2=a^2-2ab+b^2$, puis passe 25 à gauche.`,
  ],
  'geometrie/droites-cercles/ex2/1': L`Divise par 2, puis cherche deux nombres de somme 7 et de produit 12.`,
  'geometrie/droites-cercles/ex3/0': L`$c=1$ et $c'=-9$ : écart entre les deux.`,
  'geometrie/droites-cercles/ex3/1': L`$a=3$, $b=4$ : $\sqrt{9+16}$.`,
  'geometrie/droites-cercles/ex3/2': L`Divise le premier résultat par le second.`,
  'geometrie/droites-cercles/bronze/0': [
    L`Un cercle est tangent à une droite quand la distance du centre à la droite égale le rayon.`,
    L`$d=\dfrac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}$ avec le centre $(1,-1)$.`,
  ],
  'geometrie/droites-cercles/bronze/1': L`Élève au carré : $\left(\frac{4}{\sqrt2}\right)^2=\frac{16}{2}$.`,
  'geometrie/droites-cercles/argent/0': L`Un triangle rectangle est inscrit dans le cercle de diamètre son hypoténuse.`,
  'geometrie/droites-cercles/argent/1': L`Milieu : $\left(\frac{x_B+x_C}2,\frac{y_B+y_C}2\right)$.`,
  'geometrie/droites-cercles/argent/2': L`Distance du centre à $A(0,0)$, au carré : $x^2+y^2$.`,

  /* Coniques */
  'geometrie/coniques/ex1/0': [
    L`Le paramètre $p$ d'une parabole est la distance du foyer à la directrice.`,
    L`Le foyer est en $x=3$, la directrice en $x=-3$ : écart entre les deux.`,
  ],
  'geometrie/coniques/ex1/1': L`Multiplie $p$ par 2.`,
  'geometrie/coniques/ex2/0': L`Les foyers sont en $(\pm c,0)$.`,
  'geometrie/coniques/ex2/1': [
    L`Pour une ellipse, quelle relation relie $a$, $b$ et $c$ ?`,
    L`$a^2=25$ ; retranche $c^2$.`,
  ],
  'geometrie/coniques/ex3/0': L`Pour $\frac{x^2}{a^2}-\frac{y^2}{b^2}=1$, les asymptotes sont $y=\pm\frac bax$.`,
  'geometrie/coniques/ex3/1': L`$a^2+b^2=1+1$.`,
  'geometrie/coniques/ex3/2': L`Divise $c$ par $a=1$.`,
  'geometrie/coniques/bronze/0': L`Remplace $x$ par 8 dans $y^2=8x$, puis prends les deux racines.`,
  'geometrie/coniques/bronze/1': L`$2p=8$ donne $p$, puis divise par 2.`,
  'geometrie/coniques/bronze/2': [
    L`Quelle propriété caractérise les points d'une parabole ?`,
    L`Sur une parabole, la distance au foyer égale la distance à la directrice $x=-\frac p2$.`,
  ],
  'geometrie/coniques/argent/0': L`$a^2=25$ et $b^2=9$.`,
  'geometrie/coniques/argent/1': L`Distance de $M(0,3)$ à $F_1(4,0)$ : $\sqrt{4^2+3^2}$.`,
  'geometrie/coniques/argent/2': L`Additionne les deux distances, égales ici.`,

  /* Similitudes indirectes */
  'geometrie/similitudes-indirectes/ex1/0': L`Le conjugué change le signe de la partie imaginaire.`,
  'geometrie/similitudes-indirectes/ex1/1': L`Multiplie le conjugué trouvé par $i$, puis remplace $i^2$ par $-1$.`,
  'geometrie/similitudes-indirectes/ex2/0': L`$|a+ib|=\sqrt{a^2+b^2}$.`,
  'geometrie/similitudes-indirectes/ex2/1': L`$\cos\theta=\frac{\sqrt2}2$ et $\sin\theta=-\frac{\sqrt2}2$ : quatrième quadrant.`,
  'geometrie/similitudes-indirectes/ex2/2': [
    L`Un point fixe vérifie $z'=z$.`,
    L`Cherche $\omega$ tel que $\omega=(1-i)\bar\omega$ ; essaie d'abord $\omega=0$.`,
  ],
  'geometrie/similitudes-indirectes/ex3/0': [
    L`Pose $\omega=x+iy$ et écris l'égalité $\omega=3\bar\omega+2-4i$.`,
    L`$\bar\omega=x-iy$ : développe $3(x-iy)$, puis identifie parties réelles et imaginaires.`,
  ],
  'geometrie/similitudes-indirectes/ex3/1': L`Résous séparément les deux équations du premier degré.`,
  'geometrie/similitudes-indirectes/bronze/0': L`Le module de $bi$ ($b$ réel) est $|b|$.`,
  'geometrie/similitudes-indirectes/argent/0': [
    L`Calcule $s_2(s_1(z))$ : remplace $z$ par $\bar z$ dans $i\bar z$.`,
    L`Le conjugué du conjugué de $z$ est $z$ lui-même.`,
  ],
  'geometrie/similitudes-indirectes/argent/1': L`Écris $i$ sous forme exponentielle $e^{i\theta}$.`,
}
