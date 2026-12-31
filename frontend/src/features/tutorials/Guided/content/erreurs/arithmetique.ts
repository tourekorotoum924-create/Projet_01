/** Arithmétique : un exercice « Trouve l'erreur » par chapitre (voir outils.ts). */
import { fx, num, nums, proof, qcm, type Problem } from '../../types'
import { paliers, trouveErreur } from './outils'

const L = String.raw

export const ERREURS_ARITHMETIQUE: Record<string, Problem> = {
  'arithmetique/division-euclidienne': trouveErreur({
    qui: 'Namaké',
    tache: L`effectue la division euclidienne de $-23$ par 5`,
    lignes: [
      L`On cherche $q$ et $r$ entiers avec $-23=5q+r$ et $0\le r<5$.`,
      L`$23=5\times4+3$.`,
      L`Donc $-23=5\times(-4)+(-3)$ : $q=-4$ et $r=-3$.`,
      L`Vérification : $5\times(-4)-3=-23$ ✓`,
    ],
    fausse: 2,
    pourquoi: L`La ligne ③ donne un reste $r=-3$, qui ne vérifie pas $0\le r<5$ (la ligne ④ ne contrôle que l'égalité).`,
    indicesLigne: [
      L`Les nombres trouvés vérifient-ils TOUTES les conditions posées à la ligne ① ?`,
      L`Compare la condition $0\le r<5$ avec le reste annoncé.`,
    ],
    etapes: [
      paliers(
        qcm(L`Pourquoi est-ce faux ?`, [L`Le reste doit vérifier $0\le r<5$`, 'Le quotient doit être positif', L`Il fallait diviser 5 par $-23$`], 0, L`Le reste d'une division euclidienne est toujours positif ou nul, même si le dividende est négatif.`),
        [L`Relis la définition de la ligne ① : quelles conditions portent sur $r$ ?`, L`Un quotient négatif est permis ; que dire d'un reste négatif ?`],
      ),
      paliers(
        nums(L`Donne le bon quotient et le bon reste.`, ['$q=$', '$r=$'], [-5, 2], L`$-23=5\times(-5)+2$ avec $0\le2<5$.`),
        [L`Il faut un multiple de 5 inférieur ou égal à $-23$.`, L`Cherche le plus grand multiple de 5 qui ne dépasse pas $-23$, puis calcule $r=-23-5q$.`],
      ),
    ],
    conclusion: L`$-23=5\times(-5)+2$ : quotient $-5$, reste 2. Avec un dividende négatif, vérifie toujours que le reste est entre 0 et le diviseur.`,
  }),

  'arithmetique/pgcd-ppcm': trouveErreur({
    qui: 'Kamissa',
    tache: L`cherche les couples $(a,b)$ d'entiers naturels, $a\le b$, tels que $a+b=96$ et $\operatorname{PGCD}(a,b)=12$`,
    lignes: [
      L`On pose $a=12a'$ et $b=12b'$ avec $\operatorname{PGCD}(a',b')=1$.`,
      L`$12(a'+b')=96$, donc $a'+b'=8$.`,
      L`Couples $(a',b')$ qui conviennent : $(1,7)$, $(2,6)$, $(3,5)$, $(4,4)$.`,
      L`Solutions : $(12,84)$, $(24,72)$, $(36,60)$, $(48,48)$.`,
    ],
    fausse: 2,
    pourquoi: L`La ligne ③ : Kamissa a gardé tous les couples de somme 8.`,
    indicesLigne: [
      L`Le résultat de Kamissa respecte-t-il la condition $\operatorname{PGCD}(a,b)=12$ ? Teste un de ses couples.`,
      L`Teste chaque couple $(a,b)$ de la ligne ④ dans les deux conditions de l'énoncé, puis remonte à la ligne où il a été accepté.`,
    ],
    etapes: [
      paliers(
        num(L`Vérifie sur un de ses couples : calcule $\operatorname{PGCD}(24,72)$.`, 24, L`$72=24\times3$ : $\operatorname{PGCD}(24,72)=24\neq12$. Le couple $(24,72)$ ne convient pas.`),
        [L`Cherche le plus grand diviseur de 24 qui divise aussi 72.`, L`72 est-il un multiple de 24 ?`],
      ),
      paliers(
        qcm(L`Pourquoi la ligne ③ est-elle fausse ?`, [L`Kamissa n'a pas vérifié que $a'$ et $b'$ sont premiers entre eux`, 'Kamissa aurait dû diviser 96 par 24', L`Kamissa aurait dû poser $a'+b'=96$`], 0, L`$(2,6)$ et $(4,4)$ ont un PGCD égal à 2 et 4 : ils donnent $\operatorname{PGCD}(a,b)=24$ et $48$.`),
        [L`À la ligne ①, Kamissa impose deux choses à $a'$ et $b'$. Laquelle a-t-elle oubliée ensuite ?`, L`Si $a'$ et $b'$ ont un diviseur commun $k>1$, le PGCD de $a=12a'$ et $b=12b'$ vaut $12k$, pas 12.`],
      ),
      paliers(
        nums(L`Corrige : donne le couple $(a,b)$ venant de $(1,7)$, puis celui venant de $(3,5)$.`, ['$a=$', '$b=$', '$a=$', '$b=$'], [12, 84, 36, 60], L`$(12,84)$ et $(36,60)$ : sommes 96, PGCD 12 ✓`),
        [L`Rappelle-toi la ligne ① : $a=12a'$ et $b=12b'$.`, L`Multiplie chaque nombre du couple par 12, puis vérifie la somme 96 et le PGCD 12.`],
      ),
      proof(L`Écris en une phrase le contrôle qui aurait évité l'erreur.`, L`Vérifier, pour chaque couple trouvé, que $\operatorname{PGCD}(a',b')=1$, ou que $\operatorname{PGCD}(a,b)$ vaut bien 12.`),
    ],
    conclusion: L`Les solutions sont $(12,84)$ et $(36,60)$. Avant de conclure, vérifie toujours tes couples dans les deux conditions de l'énoncé.`,
  }),

  'arithmetique/gauss': trouveErreur({
    qui: 'Fanta',
    tache: L`résout dans $\mathbb Z^2$ l'équation $4x=6y$`,
    lignes: [
      L`$4x=6y$, donc 4 divise $6y$.`,
      L`D'après le théorème de Gauss, 4 divise $y$ : $y=4k$ avec $k\in\mathbb Z$.`,
      L`Alors $4x=24k$, donc $x=6k$.`,
      L`Solutions : les couples $(6k,4k)$, $k\in\mathbb Z$.`,
    ],
    fausse: 1,
    pourquoi: L`La ligne ② applique Gauss sans que sa condition soit remplie. Le couple $(3,2)$, solution de $4x=6y$, est d'ailleurs absent de la conclusion.`,
    indicesLigne: [
      L`Le couple $(3,2)$ vérifie-t-il $4x=6y$ ? Figure-t-il parmi les solutions de Fanta ?`,
      L`Quelle condition le théorème de Gauss exige-t-il ? Est-elle vérifiée ici ?`,
    ],
    etapes: [
      paliers(num(L`Calcule $\operatorname{PGCD}(4,6)$.`, 2, L`$\operatorname{PGCD}(4,6)=2\neq1$.`), [L`Écris les diviseurs de 4, puis garde ceux qui divisent aussi 6.`, L`Le plus grand diviseur commun de 4 et 6 n'est pas 1.`]),
      paliers(
        qcm(L`Pourquoi la ligne ② est-elle fausse ?`, ['Gauss exige que 4 et 6 soient premiers entre eux', "Gauss ne s'applique qu'aux nombres premiers", L`Il fallait écrire $x=4k$`], 0, L`4 et 6 ont 2 en commun : on ne peut pas appliquer Gauss directement.`),
        [L`Énonce le théorème de Gauss en entier : « si $a\mid bc$ et … , alors $a\mid c$ ».`, L`Compare la condition du théorème avec l'étape précédente.`],
      ),
      paliers(
        fx(L`On simplifie d'abord par 2 : $2x=3y$. Gauss donne alors $y=2k$. Exprime $x$ en fonction de $k$.`, '3k', L`$2x=6k$ donc $x=3k$.`, { variable: 'k', label: '$x=$', domain: [-5, 5] }),
        [L`Remplace $y$ par $2k$ dans $2x=3y$.`, L`Divise les deux membres par 2.`],
      ),
    ],
    conclusion: L`Les solutions sont les couples $(3k,2k)$, $k\in\mathbb Z$. Avant d'appliquer Gauss, vérifie que les deux nombres sont premiers entre eux (sinon, simplifie d'abord par leur PGCD).`,
  }),

  'arithmetique/nombres-premiers': trouveErreur({
    qui: 'Sira',
    tache: L`compte les diviseurs positifs de 360`,
    lignes: [L`$360=36\times10$.`, L`$360=2^3\times3^2\times5$.`, L`Nombre de diviseurs : $3\times2\times1=6$.`],
    fausse: 2,
    pourquoi: L`La ligne ③ multiplie les exposants au lieu de multiplier les exposants augmentés de 1.`,
    indicesLigne: [L`Vérifie la décomposition de la ligne ② en recalculant le produit.`, L`6 diviseurs, cela paraît-il beaucoup ou peu pour 360 ?`],
    etapes: [
      paliers(
        num(L`Vérifie : combien 360 a-t-il de diviseurs entre 1 et 10 (inclus) ?`, 9, L`1, 2, 3, 4, 5, 6, 8, 9, 10 : déjà 9 diviseurs, plus que 6.`),
        [L`Teste chaque entier de 1 à 10 : divise-t-il 360 ?`, L`Un seul entier de 1 à 10 ne divise pas 360.`],
      ),
      paliers(
        qcm(L`Quelle est l'erreur ?`, [L`L'exposant $a$ d'un facteur premier peut être pris de 0 à $a$ : $a+1$ choix`, 'La décomposition de 360 est fausse', 'Il faut additionner les exposants'], 0, L`Un diviseur s'écrit $2^i3^j5^k$ avec $0\le i\le3$, $0\le j\le2$, $0\le k\le1$.`),
        [L`Un diviseur de $2^3\times3^2\times5$ s'écrit $2^i\times3^j\times5^k$ : quelles valeurs $i$ peut-il prendre ?`, L`N'oublie pas l'exposant 0 : $2^0=1$.`],
      ),
      paliers(num(L`Donne le nombre de diviseurs positifs de 360.`, 24, L`$(3+1)(2+1)(1+1)=24$`), [L`Ajoute 1 à chaque exposant.`, L`Multiplie les trois nombres obtenus.`]),
    ],
    conclusion: L`360 a 24 diviseurs positifs. La formule est $(a_1+1)(a_2+1)\cdots$, pas le produit des exposants.`,
  }),

  'arithmetique/diophantiennes': trouveErreur({
    qui: 'Binta',
    tache: L`cherche de combien de façons on peut payer 31 F avec des pièces de 3 F et de 5 F, c'est-à-dire les entiers naturels $x$, $y$ tels que $3x+5y=31$`,
    lignes: [
      L`On isole $x$ : $3x=31-5y$.`,
      L`Il faut $31-5y\ge0$, donc $y\le6$.`,
      L`Il faut aussi $31-5y$ pair, donc $y$ impair : $y\in\{1,3,5\}$.`,
      L`$y=5$ donne $x=2$ ; $y=1$ et $y=3$ donnent $x$ non entier. Une seule façon : $(2,5)$.`,
    ],
    fausse: 2,
    pourquoi: L`À la ligne ③, Binta impose une condition de parité qui n'a rien à voir avec l'équation : il faut diviser par 3, pas par 2.`,
    indicesLigne: [L`Essaie $y=2$ : $31-10=21$. Combien de pièces de 3 F ?`, L`Par quel nombre faut-il diviser $31-5y$ pour obtenir $x$ ?`],
    etapes: [
      paliers(
        qcm(L`Quelle condition fallait-il écrire à la ligne ③ ?`, [L`$31-5y$ doit être un multiple de 3`, L`$y$ doit être pair`, L`$31-5y$ doit être un multiple de 5`], 0, L`$x=\dfrac{31-5y}3$ est entier si et seulement si 3 divise $31-5y$.`),
        [L`Exprime $x$ en fonction de $y$ à partir de la ligne ①.`, L`Pour que $\frac{N}{3}$ soit entier, que doit vérifier $N$ ?`],
      ),
      paliers(
        nums(L`Pour $y$ de 0 à 6, quelles valeurs rendent $31-5y$ multiple de 3 ?`, ['', ''], [2, 5], L`$31-5y$ vaut 31, 26, 21, 16, 11, 6, 1 : seuls 21 et 6 sont multiples de 3.`, { unordered: true }),
        [L`Calcule $31-5y$ pour $y=0,1,\dots,6$.`, L`Garde les résultats divisibles par 3 : la somme de leurs chiffres est un multiple de 3.`],
      ),
      paliers(num(L`Combien de pièces de 3 F pour $y=2$ ?`, 7, L`$3x=21$ donc $x=7$.`), [L`Calcule $31-5\times2$.`, L`Divise le résultat par 3.`]),
    ],
    conclusion: L`Deux façons : $(7,2)$ et $(2,5)$. La condition vient du coefficient de l'inconnue isolée (ici 3), pas de la parité.`,
  }),

  'arithmetique/numeration': trouveErreur({
    qui: 'Abdoulaye',
    tache: L`écrit 29 en base 2`,
    lignes: [L`$29=2\times14+1$`, L`$14=2\times7+0$`, L`$7=2\times3+1$ ; $3=2\times1+1$ ; $1=2\times0+1$`, L`Donc $29=(10111)_2$.`],
    fausse: 3,
    pourquoi: L`Les divisions sont justes ; la ligne ④ lit les restes dans le mauvais sens.`,
    indicesLigne: [L`Vérifie chaque division, puis reconvertis le résultat en base 10.`, L`Les divisions des lignes ① à ③ sont-elles justes ? Alors l'erreur est dans la lecture des restes.`],
    etapes: [
      paliers(num(L`Convertis $(10111)_2$ en base 10.`, 23, L`$16+0+4+2+1=23\neq29$`), [L`Les chiffres valent, de droite à gauche, 1, 2, 4, 8, 16.`, L`Additionne les puissances de 2 sous les chiffres égaux à 1.`]),
      paliers(
        qcm(L`Quelle est l'erreur ?`, ['Les restes se lisent du dernier obtenu au premier', 'Il fallait diviser par 10', 'La division de la ligne ② est fausse'], 0, L`Le premier reste est le chiffre des unités : il s'écrit à droite.`),
        [L`Le premier reste obtenu, celui de $29=2\times14+1$, est-il le chiffre de gauche ou celui des unités ?`, L`Compare avec l'exercice 2 : comment avait-on lu les restes ?`],
      ),
      paliers(num(L`Écris 29 en base 2 (tape les chiffres).`, 11101, L`$29=(11101)_2=16+8+4+1$ ✓`), [L`Écris les restes du dernier au premier.`, L`Vérifie : la valeur obtenue en base 10 doit être 29.`]),
    ],
    conclusion: L`$29=(11101)_2$. Les restes se lisent de bas en haut, et une reconversion en base 10 permet toujours de vérifier.`,
  }),
}
