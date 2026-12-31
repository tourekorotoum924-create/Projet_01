/**
 * Indices des exercices guidés d'algèbre, par étape : « chemin/exercice/numéro d'étape » (à partir de 0).
 * Un indice met sur la voie (méthode, formule, premier calcul) sans donner la réponse.
 */
const L = String.raw

export const INDICES_ALGEBRE: Record<string, string | string[]> = {
  /* Second degré */
  'algebre/second-degre/ex1/0': L`$\Delta=b^2-4ac$ avec $a=1$, $b=-7$, $c=12$. Attention au carré de $-7$.`,
  'algebre/second-degre/ex1/1': L`$x=\dfrac{-b\pm\sqrt\Delta}{2a}$ : ici $-b=7$.`,
  'algebre/second-degre/ex2/1': [
    L`Écris $x_1^2+x_2^2$ à l'aide de $(x_1+x_2)^2$ : que faut-il retrancher ?`,
    L`Remplace $x_1+x_2$ par $S$ et $x_1x_2$ par $P$, trouvés à l'étape précédente.`,
  ],
  'algebre/second-degre/ex3/1': L`Remplace $x$ par 2 dans $P(x)$, puis divise l'égalité obtenue par 2.`,
  'algebre/second-degre/bronze/0': [
    L`Pose $X=x^2$ : quelle équation obtiens-tu en $X$ ?`,
    L`Calcule $\Delta$ pour $X^2-5X+4$ : $a=1$, $b=-5$, $c=4$.`,
  ],
  'algebre/second-degre/bronze/1': L`Chaque équation $x^2=k$ avec $k>0$ a deux solutions : $\sqrt k$ et $-\sqrt k$.`,
  'algebre/second-degre/argent/0': L`Un trinôme garde le signe de $a$ partout où il n'a pas de racine.`,
  'algebre/second-degre/argent/1': L`$\Delta=b^2-4ac$ avec $a=1$, $b=m$, $c=1$.`,
  'algebre/second-degre/argent/2': [
    L`Résous d'abord $m^2=4$, puis demande-toi de quel côté $m^2$ est plus petit que 4.`,
    L`$m^2<4$ : $m$ est compris entre les deux racines carrées de 4.`,
  ],

  /* Complexes : forme algébrique */
  'algebre/complexes-algebrique/ex1/0': L`Remplace $i^2$ par $-1$ : que reste-t-il de $1+2i+i^2$ ?`,
  'algebre/complexes-algebrique/ex1/1': L`Élève au carré le résultat précédent, puis remplace $i^2$ par $-1$.`,
  'algebre/complexes-algebrique/ex2/1': [
    L`Développe le produit : que deviennent les termes en $i$ ?`,
    L`$(a+ib)(a-ib)=a^2+b^2$ : ici $a=1$, $b=2$.`,
  ],
  'algebre/complexes-algebrique/ex2/2': L`Divise le numérateur trouvé à la première étape par le dénominateur réel.`,
  'algebre/complexes-algebrique/ex3/0': L`$\bar z=a-ib$ : calcule $a+ib+2(a-ib)$ et regroupe parties réelle et imaginaire.`,
  'algebre/complexes-algebrique/ex3/1': L`Deux complexes sont égaux si leurs parties réelles et imaginaires sont égales.`,
  'algebre/complexes-algebrique/bronze/0': L`$\Delta=b^2-4ac$ avec $a=b=c=1$.`,
  'algebre/complexes-algebrique/bronze/2': L`Les racines d'une équation à coefficients réels sont conjuguées.`,
  'algebre/complexes-algebrique/argent/0': L`Identifie la partie réelle et la partie imaginaire de $z^2$ avec celles de $3+4i$.`,
  'algebre/complexes-algebrique/argent/1': [
    L`Tu as deux équations en $a^2$ et $b^2$ : comment éliminer l'une des deux inconnues ?`,
    L`Additionne les deux équations pour trouver $a^2$, soustrais-les pour $b^2$.`,
  ],
  'algebre/complexes-algebrique/argent/2': [
    L`$2ab=4>0$ : $a$ et $b$ ont le même signe.`,
    L`$a^2$ et $b^2$ donnent $a$ et $b$ au signe près ; prends $a>0$, et $b$ du même signe que $a$.`,
  ],
  'algebre/complexes-algebrique/argent/3': L`Si $z^2=w$, alors $(-z)^2=w$ aussi.`,

  /* Complexes : forme exponentielle */
  'algebre/complexes-exponentielle/ex1/0': L`$|a+ib|=\sqrt{a^2+b^2}$ avec $a=-1$ et $b=\sqrt3$.`,
  'algebre/complexes-exponentielle/ex2/0': [
    L`Pour élever un complexe à une puissance, quelle forme est la plus commode ?`,
    L`$r=\sqrt{3+1}$ ; puis cherche $\theta$ tel que $\cos\theta=\frac{\sqrt3}2$ et $\sin\theta=\frac12$.`,
  ],
  'algebre/complexes-exponentielle/ex2/1': L`Élève $r$ à la puissance 6 et multiplie l'argument par 6.`,
  'algebre/complexes-exponentielle/ex2/2': L`$e^{i\pi}=\cos\pi+i\sin\pi$.`,
  'algebre/complexes-exponentielle/ex3/0': L`$r$ est un réel positif dont le cube vaut 8.`,
  'algebre/complexes-exponentielle/ex3/1': [
    L`Si $z=re^{i\theta}$, que vaut $z^3$ ? Compare avec $8=8e^{i0}$, à $2k\pi$ près.`,
    L`Divise $2k\pi$ par 3 pour $k=0$, 1 et 2, puis ramène dans $]-\pi,\pi]$.`,
  ],
  'algebre/complexes-exponentielle/ex3/2': L`$e^{i\theta}=\cos\theta+i\sin\theta$ avec $\cos\frac{2\pi}3=-\frac12$ et $\sin\frac{2\pi}3=\frac{\sqrt3}2$.`,
  'algebre/complexes-exponentielle/ex3/3': L`C'est le conjugué du résultat précédent.`,
  'algebre/complexes-exponentielle/bronze/0': L`$e^{2i\pi}=\cos2\pi+i\sin2\pi$.`,
  'algebre/complexes-exponentielle/bronze/1': [
    L`Quelle identité remarquable factorise $a^3-b^3$ ?`,
    L`Identité $a^3-b^3=(a-b)(a^2+ab+b^2)$ avec $a=j$ et $b=1$.`,
  ],
  'algebre/complexes-exponentielle/argent/1': L`Développe $3c(1-c^2)$, puis regroupe les termes en $c^3$.`,

  /* Suites */
  'algebre/suites/ex1/0': L`Remplace $u_0$ par 3 et $r$ par 4.`,
  'algebre/suites/ex1/1': L`Les indices vont de 0 à 10 : compte aussi le terme d'indice 0.`,
  'algebre/suites/ex1/2': [
    L`Quelle formule donne la somme de termes consécutifs d'une suite arithmétique ?`,
    L`Somme d'une suite arithmétique : nombre de termes × (premier + dernier) ÷ 2.`,
  ],
  'algebre/suites/ex2/0': L`Les indices vont de 0 à 5 : compte aussi le terme d'indice 0.`,
  'algebre/suites/ex2/1': L`Calcule d'abord $3^6$, puis $\frac{1-3^6}{1-3}$, et multiplie par 2.`,
  'algebre/suites/ex3/0': L`Remplace $n$ par 0 dans $3^n$ et dans $2n+1$.`,
  'algebre/suites/ex3/1': [
    L`Hérédité : on part de la propriété au rang $n$ pour atteindre le rang $n+1$.`,
    L`Multiplie les deux membres de l'hypothèse $3^n\ge2n+1$ par 3.`,
  ],
  'algebre/suites/bronze/0': L`Tout nombre non nul à la puissance 0 vaut 1.`,
  'algebre/suites/bronze/1': L`$4^{n+1}=4\times4^n$ : écris $4\times4^n-1=4\times4^n-4+\ldots$`,
  'algebre/suites/argent/0': L`Multiplie par 3 les deux membres de $\ell=\frac{\ell+2}3$, puis isole $\ell$.`,
  'algebre/suites/argent/1': [
    L`Pour montrer qu'une suite est géométrique, exprime $v_{n+1}$ en fonction de $v_n$.`,
    L`Calcule $v_{n+1}=u_{n+1}-1$ en remplaçant $u_{n+1}$ par $\frac{u_n+2}3$ ; et $v_0=u_0-1$.`,
  ],
  'algebre/suites/argent/2': L`$v_n=v_0\,q^n$ pour une suite géométrique, puis $u_n=v_n+1$.`,
  'algebre/suites/argent/3': L`$q^n$ tend vers 0 quand $-1<q<1$.`,

  /* Matrices 2×2 */
  'algebre/matrices/ex1/0': L`$\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc$.`,
  'algebre/matrices/ex1/1': [
    L`Quelle formule donne l'inverse d'une matrice 2×2 ?`,
    L`Échange $a$ et $d$, change le signe de $b$ et $c$, puis divise par $\det A$.`,
  ],
  'algebre/matrices/ex2/0': L`Déterminant de la matrice des coefficients $\begin{pmatrix}1&2\\3&1\end{pmatrix}$ : $ad-bc$.`,
  'algebre/matrices/ex2/1': [
    L`Écris le système sous la forme $AX=B$ : $X=A^{-1}B$, ou utilise les formules de Cramer.`,
    L`Pour $x$, remplace la 1ʳᵉ colonne par les seconds membres $(4,7)$ et divise par le déterminant ; pour $y$, la 2ᵉ colonne.`,
  ],
  'algebre/matrices/bronze/0': L`$ad-bc$ avec $a=1$, $b=2$, $c=2$, $d=4$.`,
  'algebre/matrices/bronze/1': L`Une matrice est inversible si et seulement si son déterminant n'est pas nul.`,
  'algebre/matrices/argent/0': [
    L`Comment calcule-t-on un coefficient d'un produit de deux matrices ?`,
    L`Coefficient ligne $i$, colonne $j$ : ligne $i$ de $M$ multipliée par colonne $j$ de $M$.`,
  ],
  'algebre/matrices/argent/2': L`Chaque nombre de la liste est la somme des deux précédents.`,

  /* Statistiques */
  'algebre/statistiques/ex1/0': L`Additionne les cinq valeurs, puis divise par 5.`,
  'algebre/statistiques/ex1/1': [
    L`La variance mesure la dispersion autour de la moyenne : de quoi as-tu besoin d'abord ?`,
    L`Pour chaque valeur, calcule l'écart à la moyenne, élève-le au carré, puis additionne.`,
  ],
  'algebre/statistiques/ex1/2': L`Variance = somme des carrés des écarts ÷ nombre de valeurs.`,
  'algebre/statistiques/ex2/0': L`Multiplie chaque note par son coefficient, puis additionne.`,
  'algebre/statistiques/ex2/1': L`La somme des coefficients est $2+3$.`,
  'algebre/statistiques/ex3/0': L`Remplace $\bar x$ par 8.`,
  'algebre/statistiques/ex3/1': [
    L`Si toutes les valeurs augmentent de 3, les écarts entre elles changent-ils ?`,
    L`Ajouter une constante ne change pas l'écart-type ; multiplier par $a$ le multiplie par $|a|$.`,
  ],
  'algebre/statistiques/bronze/0': L`Cherche la plus petite valeur, puis la suivante, et ainsi de suite.`,
  'algebre/statistiques/bronze/1': L`Avec 5 valeurs rangées, la médiane est la 3ᵉ.`,
  'algebre/statistiques/argent/0': [
    L`La covariance est la moyenne des produits des écarts : $\frac1N\sum(x_i-\bar x)(y_i-\bar y)$.`,
    L`Les écarts $x_i-\bar x$ valent $-1{,}5$ ; $-0{,}5$ ; $0{,}5$ ; $1{,}5$. Calcule les $y_i-\bar y$, multiplie deux à deux, additionne, divise par 4.`,
  ],
  'algebre/statistiques/argent/1': L`Moyenne des carrés des écarts à la moyenne, pour $x$ puis pour $y$.`,
  'algebre/statistiques/argent/2': L`Calcule le produit $V(x)\times V(y)$, prends sa racine, puis divise la covariance par ce nombre.`,
  'algebre/statistiques/argent/3': L`Plus $|r|$ est proche de 1, plus le nuage est proche d'une droite.`,

  /* Variables aléatoires */
  'algebre/variables-aleatoires/ex1/0': [
    L`De combien de façons peut-on placer 2 piles parmi 4 lancers ?`,
    L`$\binom nk=\dfrac{n!}{k!\,(n-k)!}$ : ici $\dfrac{4\times3}{2\times1}$.`,
  ],
  'algebre/variables-aleatoires/ex1/1': L`$\left(\frac12\right)^4=\frac1{16}$ ; multiplie par $\binom42$ et simplifie.`,
  'algebre/variables-aleatoires/ex2/0': L`$E(X)=\sum x_i\,p_i$ : multiplie chaque valeur par sa probabilité, puis additionne.`,
  'algebre/variables-aleatoires/ex2/1': L`Même calcul que $E(X)$, avec les carrés des valeurs : $(-1)^2$, $0^2$, $2^2$.`,
  'algebre/variables-aleatoires/ex2/2': [
    L`$V(X)=E(X^2)-E(X)^2$ : tu as déjà calculé les deux morceaux.`,
    L`Élève $E(X)$ au carré avant de le retrancher.`,
  ],
  'algebre/variables-aleatoires/ex3/0': L`Remplace $E(X)$ par la valeur trouvée à l'exercice précédent.`,
  'algebre/variables-aleatoires/ex3/1': L`Remplace $V(X)$ par la valeur trouvée à l'exercice précédent ; la constante $+1$ ne compte pas.`,
  'algebre/variables-aleatoires/bronze/0': L`$n$ est le nombre d'épreuves, $p$ la probabilité de succès.`,
  'algebre/variables-aleatoires/argent/0': L`L'échec a pour probabilité $1-0{,}2$ ; les 5 tirages sont indépendants.`,
  'algebre/variables-aleatoires/argent/1': [
    L`Est-il plus simple de compter « au moins un succès » ou son contraire ?`,
    L`« Au moins un succès » est le contraire de « aucun succès » : $P=1-P(\text{aucun})$.`,
  ],

  /* Matrices 3×3 */
  'algebre/matrices-3x3/ex1/0': L`Calcule chacun des trois produits, puis additionne.`,
  'algebre/matrices-3x3/ex1/1': L`Calcule chacun des trois produits, puis additionne.`,
  'algebre/matrices-3x3/ex1/2': [
    L`Pour une matrice 3×3, quelle règle donne le déterminant ?`,
    L`Règle de Sarrus : produits descendants moins produits montants.`,
  ],
  'algebre/matrices-3x3/ex1/3': L`Une matrice est inversible si et seulement si son déterminant n'est pas nul.`,
  'algebre/matrices-3x3/ex2/0': [
    L`Que se passe-t-il si tu additionnes les trois équations ?`,
    L`Chaque inconnue apparaît deux fois dans la somme des trois équations.`,
  ],
  'algebre/matrices-3x3/ex2/1': L`Retranche chaque équation de $x+y+z$ : par exemple $z=(x+y+z)-(x+y)$.`,
  'algebre/matrices-3x3/ex3/0': L`Première ligne de $N$ multipliée par chacune des colonnes de $N$.`,
  'algebre/matrices-3x3/ex3/1': [
    L`Écris $A=I+N$ : $I$ et $N$ commutent, on peut donc développer $(I+N)^n$.`,
    L`Binôme de Newton : les termes en $N^3$, $N^4$… sont nuls.`,
  ],
  'algebre/matrices-3x3/ex3/2': L`Seul le terme en $N^2$ donne un coefficient en haut à droite.`,
  'algebre/matrices-3x3/bronze/0': [
    L`Multiplier une matrice par 2, c'est multiplier chacune de ses lignes par 2. Combien de lignes ?`,
    L`Calcule $2^3$, puis multiplie par $\det A$.`,
  ],
  'algebre/matrices-3x3/argent/0': L`Multiplie les trois nombres de la diagonale.`,
  'algebre/matrices-3x3/argent/1': L`L'inverse d'une matrice diagonale a pour diagonale les inverses des coefficients.`,

  /* Lois continues */
  'algebre/lois-continues/ex1/0': L`Loi uniforme : longueur de l'intervalle cherché ÷ longueur de $[1,5]$.`,
  'algebre/lois-continues/ex1/1': L`L'espérance d'une loi uniforme est le milieu de l'intervalle.`,
  'algebre/lois-continues/ex2/0': [
    L`Pour une loi exponentielle, quelle formule donne $P(X\le t)$ ?`,
    L`Remplace $\lambda$ par 2 et $t$ par 1 dans $1-e^{-\lambda t}$ ; tu peux taper une expression avec e^(…).`,
  ],
  'algebre/lois-continues/ex2/1': L`Remplace $\lambda$ par 2.`,
  'algebre/lois-continues/ex3/0': L`$P(X\le t)=1-e^{-\lambda t}$ : passe à l'événement contraire.`,
  'algebre/lois-continues/ex3/1': L`Probabilité conditionnelle : $P_B(A)=\dfrac{P(A\cap B)}{P(B)}$. Que vaut $\{X>s+t\}\cap\{X>s\}$ ?`,
  'algebre/lois-continues/bronze/0': [
    L`Quelle est une primitive de $kx$ ?`,
    L`Une primitive de $kx$ est $\frac{kx^2}2$ : calcule-la en 2 puis en 0.`,
  ],
  'algebre/lois-continues/bronze/1': L`Divise les deux membres par 2.`,
  'algebre/lois-continues/bronze/2': L`Une primitive de $\frac x2$ est $\frac{x^2}4$ : calcule-la en 1 puis en 0.`,
  'algebre/lois-continues/argent/0': [
    L`La médiane partage la probabilité en deux : écris $1-e^{-\lambda m}=\frac12$.`,
    L`Isole $e^{-\lambda m}$, puis prends le logarithme : $\ln\frac12=-\ln2$.`,
  ],
  'algebre/lois-continues/argent/1': L`$x\cdot\frac x2=\frac{x^2}2$ ; une primitive est $\frac{x^3}6$.`,
}
