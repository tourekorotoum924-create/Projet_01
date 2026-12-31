/** Géométrie : un exercice « Trouve l'erreur » par chapitre (voir outils.ts). */
import { num, nums, qcm, type Problem } from '../../types'
import { paliers, trouveErreur } from './outils'

const L = String.raw

export const ERREURS_GEOMETRIE: Record<string, Problem> = {
  'geometrie/produit-scalaire': trouveErreur({
    qui: 'Sira',
    tache: L`calcule $\|\vec u+\vec v\|$ sachant que $\|\vec u\|=2$, $\|\vec v\|=3$ et $\vec u\cdot\vec v=-1$`,
    lignes: [
      L`$\|\vec u+\vec v\|^2=(\vec u+\vec v)\cdot(\vec u+\vec v)$.`,
      L`$=\|\vec u\|^2+\vec u\cdot\vec v+\|\vec v\|^2$.`,
      L`$=4-1+9=12$, donc $\|\vec u+\vec v\|=\sqrt{12}$.`,
    ],
    fausse: 1,
    pourquoi: L`À la ligne ②, le développement oublie un des deux produits croisés.`,
    indicesLigne: [L`Développe $(\vec u+\vec v)\cdot(\vec u+\vec v)$ terme à terme : combien de produits obtiens-tu ?`, L`La ligne ① est juste ; compare la ligne ② avec $(a+b)^2=a^2+2ab+b^2$.`],
    etapes: [
      paliers(
        qcm(L`Quelle est l'erreur ?`, [L`$\vec u\cdot\vec v$ apparaît deux fois ($\vec u\cdot\vec v+\vec v\cdot\vec u$)`, L`$\|\vec u\|^2$ vaut 2`, L`Il faut soustraire $\vec u\cdot\vec v$`], 0, L`$\|\vec u+\vec v\|^2=\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2$`),
        [L`En développant, on obtient quatre produits : $\vec u\cdot\vec u$, $\vec u\cdot\vec v$, $\vec v\cdot\vec u$, $\vec v\cdot\vec v$.`, L`Le produit scalaire est symétrique : $\vec v\cdot\vec u=\vec u\cdot\vec v$.`],
      ),
      paliers(num(L`Calcule $\|\vec u+\vec v\|^2$.`, 11, L`$4+2\times(-1)+9=11$`), [L`Élève chaque norme au carré.`, L`Ajoute deux fois le produit scalaire, qui est négatif.`]),
      paliers(num(L`Donne $\|\vec u+\vec v\|$ (tape sqrt(…) ou √).`, 'sqrt(11)', L`$\|\vec u+\vec v\|=\sqrt{11}$`), [L`Une norme est positive.`, L`Prends la racine carrée du résultat précédent.`]),
    ],
    conclusion: L`$\|\vec u+\vec v\|=\sqrt{11}$. Comme pour $(a+b)^2$, le double produit ne s'oublie pas.`,
  }),

  'geometrie/espace': trouveErreur({
    qui: 'Binta',
    tache: L`calcule la distance du point $A(1,2,3)$ au plan $\mathcal P:\ 2x-y+2z+1=0$`,
    lignes: [L`On remplace : $2\times1-2+2\times3+1=7$.`, L`$\|\vec n\|=2^2+(-1)^2+2^2=9$.`, L`$d=\dfrac{|7|}{9}=\dfrac79$.`],
    fausse: 1,
    pourquoi: L`À la ligne ②, Binta a calculé $\|\vec n\|^2$ et non $\|\vec n\|$.`,
    indicesLigne: [L`Recalcule chaque ligne avec la formule du cours : distance d'un point à un plan.`, L`Une norme se calcule-t-elle avec ou sans racine carrée ?`],
    etapes: [
      paliers(
        qcm(L`Quelle est l'erreur ?`, [L`$\|\vec n\|=\sqrt{a^2+b^2+c^2}$ : il manque la racine carrée`, 'Le numérateur vaut 5', 'Il faut le carré du numérateur'], 0, L`$\|\vec n\|=\sqrt9=3$.`),
        [L`Rappelle la formule de la norme d'un vecteur $(a,b,c)$.`, L`Compare avec la ligne ②.`],
      ),
      paliers(num(L`Calcule $\|\vec n\|$.`, 3, L`$\sqrt{4+1+4}=3$`), [L`Additionne les carrés des coordonnées de $\vec n(2,-1,2)$.`, L`Prends la racine carrée.`]),
      paliers(num(L`Donne la distance $d$.`, '7/3', L`$d=\dfrac73$`), [L`$d=\dfrac{|ax_A+by_A+cz_A+d|}{\|\vec n\|}$.`, L`Divise le résultat de la ligne ① par la norme trouvée.`]),
    ],
    conclusion: L`$d=\dfrac73$. Au dénominateur : la norme du vecteur normal, avec sa racine carrée.`,
  }),

  'geometrie/barycentres': trouveErreur({
    qui: 'Abdoulaye',
    tache: L`cherche le barycentre $G$ de $(A,1)$ et $(B,3)$, avec $A(0,0)$ et $B(8,4)$`,
    lignes: [
      L`$G$ est le barycentre de $(A,1)$ et $(B,3)$.`,
      L`$\overrightarrow{AG}=\dfrac{1}{1+3}\overrightarrow{AB}=\dfrac14\overrightarrow{AB}$.`,
      L`$\overrightarrow{AB}(8,4)$, donc $G(2,1)$.`,
    ],
    fausse: 1,
    pourquoi: L`À la ligne ②, Abdoulaye a mis au numérateur le poids de $A$ au lieu de celui de $B$.`,
    indicesLigne: [L`Le barycentre est plus proche du point de plus grand poids : $G(2,1)$ est-il plus proche de $A$ ou de $B$ ?`, L`Compare la ligne ② avec la formule $\overrightarrow{AG}=\frac b{a+b}\overrightarrow{AB}$.`],
    etapes: [
      paliers(
        qcm(L`Quelle est l'erreur ?`, [L`Le coefficient est $\frac b{a+b}=\frac34$ : $G$ est du côté du poids le plus grand`, L`$a+b$ vaut 3`, L`$\overrightarrow{AG}=3\overrightarrow{AB}$`], 0, L`Avec $1\cdot\overrightarrow{GA}+3\cdot\overrightarrow{GB}=\vec0$, on trouve $\overrightarrow{AG}=\frac34\overrightarrow{AB}$.`),
        [L`Pars de $\overrightarrow{GA}+3\overrightarrow{GB}=\vec0$ et écris $\overrightarrow{GB}=\overrightarrow{GA}+\overrightarrow{AB}$.`, L`Quel poids se retrouve devant $\overrightarrow{AB}$ ?`],
      ),
      paliers(nums(L`Donne les coordonnées de $G$.`, ['$x_G=$', '$y_G=$'], [6, 3], L`$\overrightarrow{AG}=\frac34(8,4)=(6,3)$`), [L`Multiplie les coordonnées de $\overrightarrow{AB}$ par le bon coefficient.`, L`$A$ est l'origine : les coordonnées de $\overrightarrow{AG}$ sont celles de $G$.`]),
    ],
    conclusion: L`$G(6,3)$, aux trois quarts de $[AB]$ en partant de $A$. Contrôle : le barycentre penche vers le poids le plus lourd.`,
  }),

  'geometrie/droites-cercles': trouveErreur({
    qui: 'Namaké',
    tache: L`cherche l'équation du cercle de centre $\Omega(2,-1)$ passant par $A(5,3)$`,
    lignes: [L`$R=\Omega A=\sqrt{3^2+4^2}=5$.`, L`Équation : $(x+2)^2+(y-1)^2=25$.`],
    fausse: 1,
    pourquoi: L`À la ligne ②, les signes des coordonnées du centre sont inversés.`,
    indicesLigne: [L`Le point $A$ doit vérifier l'équation : remplace ses coordonnées.`, L`Le rayon est juste ; relis la forme $(x-a)^2+(y-b)^2=R^2$.`],
    etapes: [
      paliers(num(L`Calcule $(5+2)^2+(3-1)^2$.`, 53, L`$49+4=53\neq25$ : $A$ n'est pas sur ce cercle.`), [L`$(5+2)^2=7^2$.`, L`Ajoute $(3-1)^2$.`]),
      paliers(
        qcm(L`Quelle est l'erreur ?`, [L`Le centre $(a,b)$ donne $(x-a)^2+(y-b)^2$`, L`$R$ vaut 25`, L`Il faut $R$ au lieu de $R^2$`], 0, L`Avec $a=2$, $b=-1$ : $(x-2)^2+(y+1)^2=25$.`),
        [L`Pour le centre $(a,b)$, l'équation contient $x-a$ et $y-b$.`, L`Remplace $a$ par 2 et $b$ par $-1$.`],
      ),
      paliers(
        nums(L`Développe la bonne équation sous la forme $x^2+y^2+px+qy+r=0$.`, ['$p=$', '$q=$', '$r=$'], [-4, 2, -20], L`$x^2-4x+4+y^2+2y+1-25=0$, soit $x^2+y^2-4x+2y-20=0$.`),
        [L`Développe $(x-2)^2$ et $(y+1)^2$.`, L`Passe 25 à gauche et regroupe les constantes.`],
      ),
    ],
    conclusion: L`Le cercle a pour équation $(x-2)^2+(y+1)^2=25$. Remplacer un point connu dans l'équation contrôle les signes.`,
  }),

  'geometrie/coniques': trouveErreur({
    qui: 'Kamissa',
    tache: L`cherche les foyers de l'ellipse $\dfrac{x^2}{25}+\dfrac{y^2}{16}=1$`,
    lignes: [L`$a^2=25$ et $b^2=16$.`, L`$c^2=a^2+b^2=41$.`, L`Foyers : $(\pm\sqrt{41},0)$.`],
    fausse: 1,
    pourquoi: L`À la ligne ②, Kamissa a utilisé la relation de l'hyperbole.`,
    indicesLigne: [L`Les foyers d'une ellipse sont à l'intérieur : $\sqrt{41}$ est-il plus petit que $a=5$ ?`, L`La ligne ① est juste ; quelle relation relie $a$, $b$, $c$ pour une ellipse ?`],
    etapes: [
      paliers(
        qcm(L`Quelle est l'erreur ?`, [L`Pour une ellipse, $c^2=a^2-b^2$ ($a^2+b^2$ est pour l'hyperbole)`, L`$a^2$ vaut 5`, L`Les foyers sont sur l'axe des ordonnées`], 0, L`Ellipse : $c^2=a^2-b^2$ ; hyperbole : $c^2=a^2+b^2$.`),
        [L`Revois la méthode : une relation pour l'ellipse, une autre pour l'hyperbole.`, L`Les foyers sont entre les sommets : $c<a$.`],
      ),
      paliers(num(L`Calcule $c$.`, 3, L`$c^2=25-16=9$, $c=3$`), [L`Retranche $b^2$ de $a^2$.`, L`Prends la racine carrée.`]),
    ],
    conclusion: L`Les foyers sont $(\pm3,0)$. Pour une ellipse, $c<a$ : un foyer hors de l'ellipse signale une erreur.`,
  }),

  'geometrie/similitudes-indirectes': trouveErreur({
    qui: 'Fanta',
    tache: L`étudie la similitude indirecte $z'=(1+i)\bar z+2$`,
    lignes: [L`$z'=a\bar z+b$ avec $a=1+i$.`, L`Le rapport est $|a|=1+1=2$.`, L`$|a|\neq1$ : similitude indirecte de rapport 2, avec un point fixe.`],
    fausse: 1,
    pourquoi: L`À la ligne ②, Fanta a additionné les parties réelle et imaginaire au lieu de calculer le module.`,
    indicesLigne: [L`Calcule la distance entre les images de 0 et de 1 : elles valent 2 et $3+i$.`, L`Comment calcule-t-on le module de $a+ib$ ?`],
    etapes: [
      paliers(
        qcm(L`Quelle est l'erreur ?`, [L`$|1+i|=\sqrt{1^2+1^2}$, pas $1+1$`, L`$a$ vaut $1-i$`, L`Le rapport est $|b|$`], 0, L`Le module de $x+iy$ est $\sqrt{x^2+y^2}$.`),
        [L`Rappelle la formule du module d'un complexe.`, L`Place $1+i$ dans le plan : quelle est sa distance à l'origine ?`],
      ),
      paliers(num(L`Donne le rapport (tape sqrt(…) ou √).`, 'sqrt(2)', L`$|1+i|=\sqrt2$`), [L`$1^2+1^2$.`, L`Prends la racine carrée.`]),
    ],
    conclusion: L`La similitude a pour rapport $\sqrt2$. Le module se calcule avec des carrés et une racine, jamais en additionnant les parties.`,
  }),
}
