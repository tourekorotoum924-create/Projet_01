/** Algèbre : un exercice « Trouve l'erreur » par chapitre (voir outils.ts). */
import { cplx, num, nums, qcm, type Problem } from '../../types'
import { paliers, trouveErreur } from './outils'

const L = String.raw

export const ERREURS_ALGEBRE: Record<string, Problem> = {
  'algebre/second-degre': trouveErreur({
    qui: 'Namaké',
    tache: L`résout $2x^2-3x-2=0$`,
    lignes: [
      L`$a=2$, $b=-3$, $c=-2$.`,
      L`$\Delta=(-3)^2-4\times2\times(-2)=25$.`,
      L`$x=\dfrac{3\pm5}{2}$, donc $x_1=4$ et $x_2=-1$.`,
      L`$S=\{-1\,;\,4\}$.`,
    ],
    fausse: 2,
    pourquoi: L`À la ligne ③, le dénominateur devrait être $2a=4$, pas 2.`,
    indicesLigne: [L`Remplace $x$ par 4 dans $2x^2-3x-2$ : obtiens-tu 0 ?`, L`$\Delta$ est juste ; vérifie la formule des racines, terme par terme.`],
    etapes: [
      paliers(num(L`Calcule $2\times4^2-3\times4-2$.`, 18, L`$32-12-2=18\neq0$ : 4 n'est pas racine.`), [L`Commence par $4^2$, puis multiplie par 2.`, L`Retranche ensuite $3\times4$ et 2.`]),
      paliers(
        qcm(L`Quelle est l'erreur ?`, [L`Le dénominateur est $2a=4$, pas 2`, L`$\Delta$ devait valoir 7`, L`Il fallait prendre $-b=-3$`], 0, L`$x=\dfrac{-b\pm\sqrt\Delta}{2a}$ avec $a=2$.`),
        [L`Écris la formule des racines avec $a$, $b$ et $\Delta$.`, L`Remplace $a$ par 2 dans le dénominateur.`],
      ),
      paliers(
        nums(L`Donne les deux racines.`, ['', ''], [2, '-1/2'], L`$x=\dfrac{3\pm5}{4}$ : $x_1=2$ et $x_2=-\dfrac12$.`, { unordered: true }),
        [L`Calcule $\dfrac{3+5}{4}$ et $\dfrac{3-5}{4}$.`, L`Vérifie en remplaçant chaque racine dans l'équation.`],
      ),
    ],
    conclusion: L`$S=\left\{-\frac12\,;\,2\right\}$. Pense au $2a$ du dénominateur dès que $a\neq1$.`,
  }),

  'algebre/complexes-algebrique': trouveErreur({
    qui: 'Kamissa',
    tache: L`écrit $\dfrac{2+3i}{1-i}$ sous forme algébrique`,
    lignes: [
      L`On multiplie le numérateur et le dénominateur par $1+i$.`,
      L`Numérateur : $(2+3i)(1+i)=2+2i+3i+3i^2=5+5i$.`,
      L`Dénominateur : $(1-i)(1+i)=1+1=2$.`,
      L`Donc $\dfrac{2+3i}{1-i}=\dfrac52+\dfrac52i$.`,
    ],
    fausse: 1,
    pourquoi: L`À la ligne ②, $3i^2$ a été compté comme $+3$ au lieu de $-3$.`,
    indicesLigne: [L`Refais chaque produit en remplaçant $i^2$ par sa valeur.`, L`Le dénominateur est juste ; regarde le développement du numérateur.`],
    etapes: [
      paliers(num(L`Que vaut $3i^2$ ?`, -3, L`$i^2=-1$ donc $3i^2=-3$.`), [L`Que vaut $i^2$ ?`, L`Multiplie cette valeur par 3.`]),
      paliers(
        qcm(L`Quelle est l'erreur ?`, [L`$i^2$ a été remplacé par 1 au lieu de $-1$`, L`Il fallait multiplier par $1-i$`, 'Le dénominateur vaut 0'], 0, L`$2+5i+3i^2=2+5i-3=-1+5i$.`),
        [L`Compare la valeur de $3i^2$ à l'étape précédente avec ce qu'a écrit Kamissa.`, L`Le choix du conjugué $1+i$ est-il le bon ?`],
      ),
      paliers(
        cplx(L`Donne la forme algébrique correcte.`, '-1/2', '5/2', L`$\dfrac{-1+5i}{2}=-\dfrac12+\dfrac52i$`),
        [L`Corrige le numérateur : $2+5i+3i^2$ avec $i^2=-1$.`, L`Divise la partie réelle et la partie imaginaire par 2.`],
      ),
    ],
    conclusion: L`$\dfrac{2+3i}{1-i}=-\dfrac12+\dfrac52i$. Chaque fois que $i^2$ apparaît, remplace-le tout de suite par $-1$.`,
  }),

  'algebre/complexes-exponentielle': trouveErreur({
    qui: 'Fanta',
    tache: L`écrit $z=-1-i$ sous forme exponentielle`,
    lignes: [
      L`$|z|=\sqrt{(-1)^2+(-1)^2}=\sqrt2$.`,
      L`$\cos\theta=-\dfrac1{\sqrt2}$ et $\sin\theta=-\dfrac1{\sqrt2}$.`,
      L`$\tan\theta=1$, donc $\theta=\dfrac\pi4$.`,
      L`$z=\sqrt2\,e^{i\pi/4}$.`,
    ],
    fausse: 2,
    pourquoi: L`À la ligne ③, $\tan\theta=1$ a deux solutions dans $]-\pi,\pi]$ : Fanta a pris celle qui ne respecte pas les signes de la ligne ②.`,
    indicesLigne: [L`Calcule la partie réelle de $\sqrt2\,e^{i\pi/4}$ : retrouves-tu $-1$ ?`, L`Les lignes ① et ② sont justes ; l'angle choisi a-t-il un cosinus négatif ?`],
    etapes: [
      paliers(num(L`Calcule $\sqrt2\cos\dfrac\pi4$.`, 1, L`$\sqrt2\times\dfrac{\sqrt2}2=1\neq-1$`), [L`Que vaut $\cos\frac\pi4$ ?`, L`$\sqrt2\times\sqrt2=2$.`]),
      paliers(
        qcm(L`Quelle est l'erreur ?`, [L`$\tan\theta=1$ ne suffit pas : il faut aussi les signes de $\cos\theta$ et $\sin\theta$`, 'Le module est faux', L`Il fallait $\cos\theta=\dfrac1{\sqrt2}$`], 0, L`Le point d'affixe $-1-i$ est dans le troisième quadrant.`),
        [L`Dans quel quadrant se trouve le point d'affixe $-1-i$ ?`, L`Deux angles de $]-\pi,\pi]$ ont une tangente égale à 1 : lequel a un cosinus et un sinus négatifs ?`],
      ),
      paliers(num(L`Donne l'argument $\theta\in\,]-\pi,\pi]$ (tape par ex. -pi/3).`, '-3pi/4', L`$\cos\left(-\frac{3\pi}4\right)=-\frac{\sqrt2}2$ et $\sin\left(-\frac{3\pi}4\right)=-\frac{\sqrt2}2$ ✓`), [L`L'angle cherché est dans le troisième quadrant, donc négatif dans $]-\pi,\pi]$.`, L`Retranche $\pi$ à l'angle $\frac\pi4$ trouvé par Fanta.`]),
    ],
    conclusion: L`$-1-i=\sqrt2\,e^{-3i\pi/4}$. Pour un argument, utilise toujours le cosinus ET le sinus, jamais la tangente seule.`,
  }),

  'algebre/suites': trouveErreur({
    qui: 'Sira',
    tache: L`calcule $S=u_0+u_1+\dots+u_9$ pour la suite géométrique $u_n=2^n$`,
    lignes: [L`$(u_n)$ est géométrique de premier terme $u_0=1$ et de raison 2.`, L`De $u_0$ à $u_9$, il y a 9 termes.`, L`$S=1\times\dfrac{1-2^9}{1-2}=511$.`],
    fausse: 1,
    pourquoi: L`La ligne ② oublie le terme d'indice 0.`,
    indicesLigne: [L`Teste la méthode sur une somme courte, $u_0+u_1+u_2$ : à la main, puis avec la formule.`, L`La formule de la ligne ③ est-elle appliquée avec le bon nombre de termes ?`],
    etapes: [
      paliers(num(L`Combien y a-t-il d'entiers de 0 à 9 ?`, 10, L`0, 1, …, 9 : dix entiers.`), [L`Compte sur tes doigts à partir de 0.`, L`De 1 à 9 il y en a 9 ; ajoute 0.`]),
      paliers(
        qcm(L`Quelle est l'erreur ?`, [L`De $u_0$ à $u_9$, on compte 10 termes`, L`La raison est $\frac12$`, L`La formule part de $u_1$`], 0, L`De $u_0$ à $u_n$ il y a $n+1$ termes.`),
        [L`Combien de termes y a-t-il de $u_0$ à $u_n$ ?`, L`Compare avec le résultat de l'étape précédente.`],
      ),
      paliers(num(L`Calcule $S$.`, 1023, L`$S=\dfrac{1-2^{10}}{1-2}=1\,023$`), [L`Utilise $N=10$ dans $u_0\dfrac{1-q^N}{1-q}$.`, L`$2^{10}=1\,024$.`]),
    ],
    conclusion: L`$S=1\,023$. De $u_0$ à $u_n$, il y a $n+1$ termes : vérifie toujours le compte avant d'appliquer la formule.`,
  }),

  'algebre/matrices': trouveErreur({
    qui: 'Binta',
    tache: L`calcule l'inverse de $A=\begin{pmatrix}3&1\\5&2\end{pmatrix}$`,
    lignes: [L`$\det A=3\times2-1\times5=1$.`, L`$\det A\neq0$ : $A$ est inversible.`, L`$A^{-1}=\dfrac11\begin{pmatrix}2&1\\5&3\end{pmatrix}$.`],
    fausse: 2,
    pourquoi: L`À la ligne ③, Binta a échangé $a$ et $d$ mais n'a pas changé le signe de $b$ et $c$.`,
    indicesLigne: [L`Vérifie : $A$ multipliée par la matrice trouvée doit donner la matrice identité.`, L`Le déterminant est juste ; compare la ligne ③ avec la formule de l'inverse.`],
    etapes: [
      paliers(num(L`Calcule le coefficient en haut à gauche de $A\times\begin{pmatrix}2&1\\5&3\end{pmatrix}$, c'est-à-dire $3\times2+1\times5$.`, 11, L`$6+5=11\neq1$ : ce n'est pas l'inverse.`), [L`Ligne 1 de $A$ fois colonne 1 de l'autre matrice.`, L`Calcule $3\times2$, puis ajoute $1\times5$.`]),
      paliers(
        qcm(L`Quelle est l'erreur ?`, [L`On échange $a$ et $d$ et on change le signe de $b$ et de $c$`, 'Le déterminant vaut −1', L`Il fallait diviser par 5`], 0, L`$A^{-1}=\dfrac1{\det A}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$`),
        [L`Rappelle la formule de l'inverse d'une matrice 2×2.`, L`Quels coefficients changent de signe dans cette formule ?`],
      ),
      paliers(
        nums(L`Donne les coefficients de $A^{-1}$.`, ['en haut à gauche :', 'en haut à droite :', 'en bas à gauche :', 'en bas à droite :'], [2, -1, -5, 3], L`$A^{-1}=\begin{pmatrix}2&-1\\-5&3\end{pmatrix}$ ; vérification : $3\times2+1\times(-5)=1$ ✓`),
        [L`Garde la diagonale échangée de Binta et corrige les deux autres coefficients.`, L`Vérifie avec le produit $A\times A^{-1}$.`],
      ),
    ],
    conclusion: L`$A^{-1}=\begin{pmatrix}2&-1\\-5&3\end{pmatrix}$. Le produit $A\times A^{-1}=I$ est le meilleur contrôle.`,
  }),

  'algebre/statistiques': trouveErreur({
    qui: 'Abdoulaye',
    tache: L`étudie une série de moyenne $\bar x=8$ et d'écart-type $\sigma_x=3$, transformée par $y=-2x+5$`,
    lignes: [L`$y=-2x+5$ : $a=-2$ et $b=5$.`, L`$\bar y=-2\times8+5=-11$.`, L`$\sigma_y=-2\times3+5=-1$.`],
    fausse: 2,
    pourquoi: L`À la ligne ③, un écart-type ne peut pas être négatif : la constante $b$ ne change pas la dispersion, et $a$ intervient par sa valeur absolue.`,
    indicesLigne: [L`Relis chaque résultat : est-il plausible ?`, L`Un écart-type peut-il être négatif ?`],
    etapes: [
      paliers(
        qcm(L`Quelle est l'erreur ?`, [L`$\sigma_y=|a|\,\sigma_x$ : ajouter $b$ ne change pas la dispersion`, L`$\bar y$ est faux`, L`$\sigma_y=2\sigma_x+5$`], 0, L`Décaler toutes les valeurs de 5 ne change pas leurs écarts ; multiplier par $-2$ multiplie les écarts par 2.`),
        [L`Si toutes les valeurs augmentent de 5, les écarts entre elles changent-ils ?`, L`Multiplier par $-2$ change le sens des écarts, mais leur taille ?`],
      ),
      paliers(num(L`Calcule $\sigma_y$.`, 6, L`$\sigma_y=|-2|\times3=6$`), [L`Prends la valeur absolue de $a$.`, L`Multiplie-la par $\sigma_x$.`]),
    ],
    conclusion: L`$\bar y=-11$ et $\sigma_y=6$. La moyenne suit la transformation $ax+b$ ; l'écart-type est seulement multiplié par $|a|$.`,
  }),

  'algebre/variables-aleatoires': trouveErreur({
    qui: 'Namaké',
    tache: L`connaît $E(X)=1$ et $V(X)=2$, et calcule l'espérance et la variance de $3X+1$`,
    lignes: [L`$E(X)=1$ et $V(X)=2$.`, L`$E(3X+1)=3\times1+1=4$.`, L`$V(3X+1)=3\times2+1=7$.`],
    fausse: 2,
    pourquoi: L`À la ligne ③, Namaké a appliqué à la variance la règle de l'espérance.`,
    indicesLigne: [L`Teste la règle de Namaké sur une variable constante : sa variance doit rester nulle.`, L`La ligne ② est juste : la même règle vaut-elle pour la variance ?`],
    etapes: [
      paliers(num(L`Test : une variable constante $Y=5$ a une variance nulle. Que vaut $V(Y+1)$ ?`, 0, L`$Y+1=6$ est encore constante : variance nulle (la règle de Namaké donnerait 1).`), [L`$Y+1$ prend-elle plusieurs valeurs ?`, L`Une variable qui ne varie pas a une variance…`]),
      paliers(
        qcm(L`Quelle est l'erreur ?`, [L`$V(aX+b)=a^2V(X)$ : la constante ne compte pas et $a$ est élevé au carré`, L`$E(3X+1)$ vaut 3`, L`$V(3X+1)=3V(X)$`], 0, L`La variance est une moyenne de carrés d'écarts : multiplier par 3 multiplie les carrés par 9.`),
        [L`La variance se calcule avec des carrés d'écarts : que devient un écart multiplié par 3, une fois élevé au carré ?`, L`Et une constante ajoutée change-t-elle les écarts à la moyenne ?`],
      ),
      paliers(num(L`Calcule $V(3X+1)$.`, 18, L`$V(3X+1)=3^2\times2=18$`), [L`Élève 3 au carré.`, L`Multiplie par $V(X)$.`]),
    ],
    conclusion: L`$E(3X+1)=4$ et $V(3X+1)=18$. Retiens : $E(aX+b)=aE(X)+b$ mais $V(aX+b)=a^2V(X)$.`,
  }),

  'algebre/matrices-3x3': trouveErreur({
    qui: 'Kamissa',
    tache: L`connaît une matrice $A$ de taille 3×3 de déterminant 3, et calcule $\det(2A)$`,
    lignes: [L`$A$ est une matrice 3×3 et $\det A=3$.`, L`$2A$ s'obtient en multipliant chaque coefficient de $A$ par 2.`, L`Donc $\det(2A)=2\times\det A=6$.`],
    fausse: 2,
    pourquoi: L`À la ligne ③, Kamissa a multiplié le déterminant par 2 une seule fois.`,
    indicesLigne: [L`Teste la règle de Kamissa sur la matrice identité $I_3$.`, L`La ligne ② est juste : multiplier chaque coefficient revient à multiplier chacune des lignes par 2.`],
    etapes: [
      paliers(num(L`Calcule $\det(2I_3)$ : c'est le produit des trois coefficients diagonaux, tous égaux à 2.`, 8, L`$2\times2\times2=8$, alors que la règle de Kamissa donnerait $2\times\det I_3=2$.`), [L`$2I_3$ est diagonale : son déterminant est le produit de sa diagonale.`, L`Multiplie trois fois 2.`]),
      paliers(
        qcm(L`Quelle est l'erreur ?`, [L`Chacune des 3 lignes est multipliée par 2 : $\det(2A)=2^3\det A$`, 'La ligne ② est fausse', L`$\det(2A)=2+\det A$`], 0, L`Le déterminant est multiplié par 2 pour chaque ligne multipliée par 2.`),
        [L`Que devient un déterminant quand on multiplie UNE ligne par 2 ?`, L`Combien de lignes sont multipliées par 2 dans $2A$ ?`],
      ),
      paliers(num(L`Calcule $\det(2A)$.`, 24, L`$2^3\times3=24$`), [L`Calcule $2^3$.`, L`Multiplie par $\det A$.`]),
    ],
    conclusion: L`$\det(2A)=24$. Pour une matrice $n\times n$, $\det(kA)=k^n\det A$.`,
  }),

  'algebre/lois-continues': trouveErreur({
    qui: 'Fanta',
    tache: L`calcule $P(X>2)$ pour $X$ de loi exponentielle de paramètre $\lambda=0{,}5$`,
    lignes: [L`$X$ suit la loi exponentielle de paramètre $0{,}5$.`, L`$P(X\le t)=1-e^{-0{,}5t}$.`, L`Donc $P(X>2)=1-e^{-0{,}5\times2}=1-e^{-1}$.`],
    fausse: 2,
    pourquoi: L`À la ligne ③, Fanta a calculé $P(X\le2)$ au lieu de $P(X>2)$.`,
    indicesLigne: [L`La formule de la ligne ② donne la probabilité de quel événement ?`, L`$\{X>2\}$ et $\{X\le2\}$ sont des événements contraires.`],
    etapes: [
      paliers(
        qcm(L`Quelle est l'erreur ?`, [L`$1-e^{-0{,}5\times2}$ est $P(X\le2)$ ; il fallait l'événement contraire`, L`$\lambda$ vaut 2`, L`La formule de la ligne ② est fausse`], 0, L`$P(X>2)=1-P(X\le2)=1-(1-e^{-1})$.`),
        [L`Que vaut $P(X\le2)+P(X>2)$ ?`, L`Compare l'événement demandé avec celui de la formule.`],
      ),
      paliers(num(L`Donne $P(X>2)$ (tu peux taper une expression avec e^(…)).`, 'e^(-1)', L`$P(X>2)=e^{-1}\approx0{,}368$`), [L`$P(X>2)=1-P(X\le2)$.`, L`Simplifie $1-(1-e^{-1})$.`]),
    ],
    conclusion: L`$P(X>2)=e^{-1}\approx0{,}368$. Pour une loi exponentielle, $P(X>t)=e^{-\lambda t}$.`,
  }),
}
