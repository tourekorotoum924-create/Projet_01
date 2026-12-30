/**
 * Indices des exercices guidés d'arithmétique, par étape : « chemin/exercice/numéro d'étape » (à partir de 0).
 * Un indice met sur la voie (méthode, formule, premier calcul) sans donner la réponse.
 * Fusionnés au contenu par content/index.ts ; guided.test.ts vérifie que chaque clé désigne une étape.
 */
const L = String.raw

export const INDICES_ARITHMETIQUE: Record<string, string> = {
  /* Division euclidienne */
  'arithmetique/division-euclidienne/ex1/0': L`Essaie $56\times20=1\,120$, puis ajoute 56 tant que tu restes sous 1 234.`,
  'arithmetique/division-euclidienne/ex1/1': L`Calcule d'abord $56\times q$ avec le $q$ trouvé, puis retranche-le de 1 234.`,
  'arithmetique/division-euclidienne/ex2/0': L`Développe $(2k)^2$ et $(2k+1)^2$, puis mets 4 en facteur autant que possible.`,
  'arithmetique/division-euclidienne/ex2/1': L`Compare le reste de $4m+3$ par 4 avec les restes possibles d'un carré.`,
  'arithmetique/division-euclidienne/ex3/0': L`Retranche $n^2-1$ de $n^2+3$ : les $n^2$ s'en vont.`,
  'arithmetique/division-euclidienne/ex3/1': L`Pour chaque diviseur $d$ de 4, résous $n-1=d$, soit $n=d+1$.`,
  'arithmetique/division-euclidienne/bronze/0': L`Si $n=2a+1$, alors $n+1=2a+2$. Fais de même avec 3 et 4.`,
  'arithmetique/division-euclidienne/bronze/1': L`Liste les multiples de 4 et garde le premier qui est aussi multiple de 3 (il sera aussi multiple de 2).`,
  'arithmetique/division-euclidienne/bronze/2': L`Tu connais $n+1$ : retranche 1.`,
  'arithmetique/division-euclidienne/argent/0': L`Développe $(n+2)(n-2)$ avec $(a+b)(a-b)=a^2-b^2$, puis compare à $n^2+5$.`,
  'arithmetique/division-euclidienne/argent/1': L`Les diviseurs de 9 sont 1, 3 et 9 ; écarte celui qui est $<2$, puis retranche 2.`,
  'arithmetique/division-euclidienne/or/0': L`Développe $(3k+1)^2$ et $(3k+2)^2$, puis mets 3 en facteur dans tout ce qui peut l'être.`,

  /* PGCD et PPCM */
  'arithmetique/pgcd-ppcm/ex2/0': L`Remplace $a$ et $b$ dans $a+b=150$, puis divise par 15.`,
  'arithmetique/pgcd-ppcm/ex2/1': L`Écris tous les couples de somme 10 et calcule le PGCD de chacun.`,
  'arithmetique/pgcd-ppcm/ex2/2': L`Multiplie chaque nombre du couple $(a',b')$ par 15.`,
  'arithmetique/pgcd-ppcm/ex3/0': L`Cherche tous les entiers qui divisent 21 = 3 × 7.`,
  'arithmetique/pgcd-ppcm/ex3/1': L`Pour chaque diviseur $d$, calcule $21\div d$ puis ajoute 1.`,
  'arithmetique/pgcd-ppcm/ex3/2': L`Pour chaque produit $a'b'$, liste les couples $a'\le b'$ de ce produit et garde ceux de PGCD 1.`,
  'arithmetique/pgcd-ppcm/bronze/0': L`Algorithme d'Euclide : divise 18 par 12, puis 12 par le reste.`,
  'arithmetique/pgcd-ppcm/bronze/1': L`$12\times18=216$ ; divise par le PGCD trouvé.`,
  'arithmetique/pgcd-ppcm/argent/0': L`Si $d$ divise deux nombres, il divise leur différence.`,
  'arithmetique/pgcd-ppcm/argent/1': L`Le PGCD vaut 1 ou 2 : regarde si 2 divise à la fois $n$ et $n+2$.`,

  /* Théorème de Gauss */
  'arithmetique/gauss/ex2/0': L`Décompose 12 et 35 en facteurs premiers et cherche un facteur commun.`,
  'arithmetique/gauss/ex2/1': L`Gauss : si $a$ divise $bc$ et $\operatorname{PGCD}(a,b)=1$, alors $a$ divise $c$.`,
  'arithmetique/gauss/ex2/2': L`Remplace $y$ par $12k$ dans $12x=35y$, puis divise par 12.`,
  'arithmetique/gauss/ex3/0': L`Calcule $(a+b)+(a-b)$ et $(a+b)-(a-b)$.`,
  'arithmetique/gauss/ex3/1': L`$a$ et $b$ sont premiers entre eux : remplace $\operatorname{PGCD}(a,b)$ par sa valeur.`,
  'arithmetique/gauss/argent/0': L`Décompose 9 et 14 en facteurs premiers et cherche un facteur commun.`,
  'arithmetique/gauss/argent/1': L`9 divise $14y$ : applique Gauss avec $\operatorname{PGCD}(9,14)$.`,
  'arithmetique/gauss/argent/2': L`Remplace $y$ par $9k$ dans $9x=14y$, puis divise par 9.`,
  'arithmetique/gauss/or/0': L`On ne change pas un PGCD en retranchant un des nombres à l'autre : $\operatorname{PGCD}(u,v)=\operatorname{PGCD}(u-v,v)$.`,

  /* Nombres premiers */
  'arithmetique/nombres-premiers/ex1/0': L`Cherche l'entier dont le carré est juste en dessous de 131.`,
  'arithmetique/nombres-premiers/ex1/1': L`Cherche le plus grand multiple de 7 (puis de 11) inférieur ou égal à 131.`,
  'arithmetique/nombres-premiers/ex1/2': L`Aucun reste n'est nul pour les premiers jusqu'à $\sqrt{131}$ : qu'en conclus-tu ?`,
  'arithmetique/nombres-premiers/ex2/0': L`$5\,400=54\times100$ : décompose 54 et 100 séparément, puis regroupe.`,
  'arithmetique/nombres-premiers/ex2/1': L`Avec $2^\alpha3^\beta5^\gamma$, le nombre de diviseurs est $(\alpha+1)(\beta+1)(\gamma+1)$.`,
  'arithmetique/nombres-premiers/ex3/0': L`Identité remarquable $a^2-b^2$ avec $b=1$.`,
  'arithmetique/nombres-premiers/ex3/1': L`Résous $n-1=1$ et vérifie que $n^2-1$ est bien premier.`,
  'arithmetique/nombres-premiers/bronze/0': L`Divise 2 024 par 2 trois fois de suite.`,
  'arithmetique/nombres-premiers/argent/0': L`Pour chaque reste de 0 à 5, demande-toi si $p$ serait divisible par 2 ou par 3.`,
  'arithmetique/nombres-premiers/or/0': L`Applique $A^2-B^2=(A+B)(A-B)$ avec $A=n^2+2$ et $B=2n$.`,
  'arithmetique/nombres-premiers/or/1': L`Il reste $n=0$ et $n=1$ : calcule $n^4+4$ pour chacun.`,

  /* Équations diophantiennes */
  'arithmetique/diophantiennes/bronze/0': L`$23-5x$ doit être pair : 23 est impair, donc $5x$ doit l'être aussi. Et $5x$ ne peut pas dépasser 23.`,
  'arithmetique/diophantiennes/bronze/1': L`$y=\dfrac{23-5x}{2}$ : remplace $x$ par 1, puis par 3.`,
  'arithmetique/diophantiennes/or/0': L`Essaie 0 ou 1 pièce de 5 F et regarde si le reste est un multiple de 3.`,
  'arithmetique/diophantiennes/or/1': L`Pour chaque montant, essaie 0, 1 puis 2 pièces de 5 F et complète avec des pièces de 3 F.`,

  /* Numération */
  'arithmetique/numeration/ex1/0': L`Effectue les produits un par un, puis additionne.`,
  'arithmetique/numeration/ex2/0': L`Divise 1 000 par 5, puis le quotient par 5, et ainsi de suite jusqu'à un quotient nul.`,
  'arithmetique/numeration/ex2/1': L`Le dernier reste obtenu est le chiffre de gauche.`,
  'arithmetique/numeration/ex3/0': L`$(35)_b=3b+5$ : écris de même $(24)_b$, puis additionne.`,
  'arithmetique/numeration/ex3/1': L`Regroupe les termes en $b$ d'un côté et les nombres de l'autre.`,
  'arithmetique/numeration/bronze/0': L`$2=(10)_2$, $4=(100)_2$, $8=(1000)_2$ : combien de zéros pour $2^{10}$ ?`,
  'arithmetique/numeration/argent/0': L`$7=4+2+1$ et $15=8+4+2+1$ : écris un 1 pour chaque puissance de 2 présente.`,
  'arithmetique/numeration/argent/1': L`$2^n-1=2^{n-1}+2^{n-2}+\dots+2+1$ : quels chiffres cela donne-t-il ?`,
  'arithmetique/numeration/or/0': L`Regroupe les $a$ d'un côté et les $b$ de l'autre, puis simplifie par 3.`,
  'arithmetique/numeration/or/1': L`$3a=2b$ : $a$ est pair. Essaie $a=2$, puis $a=4$, et vérifie que $b\le6$.`,
}
