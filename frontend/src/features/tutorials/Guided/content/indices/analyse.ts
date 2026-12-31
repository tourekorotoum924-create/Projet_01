/**
 * Indices des exercices guidés d'analyse, par étape : « chemin/exercice/numéro d'étape » (à partir de 0).
 * Un indice met sur la voie (méthode, formule, premier calcul) sans donner la réponse.
 */
const L = String.raw

export const INDICES_ANALYSE: Record<string, string | string[]> = {
  /* Limites et continuité */
  'analyse/limites/ex1/0': [
    L`Forme « $\infty-\infty$ » : quelle technique fait disparaître une différence de deux racines ?`,
    L`Multiplie et divise par $\sqrt{x+1}+\sqrt x$ : au numérateur, $(a-b)(a+b)=a^2-b^2$.`,
  ],
  'analyse/limites/ex1/1': L`1 divisé par un nombre de plus en plus grand…`,
  'analyse/limites/ex2/1': L`$Q$ est un polynôme, donc continu : remplace $x$ par 1.`,
  'analyse/limites/ex3/0': [
    L`$\sin x$ n'a pas de limite, mais il est borné : entre quelles valeurs ?`,
    L`Ajoute $2x$ aux trois membres de $-1\le\sin x\le1$, puis divise par $x$, qui est positif.`,
  ],
  'analyse/limites/ex3/1': L`$\frac1x$ tend vers 0 ; puis applique le théorème des gendarmes.`,
  'analyse/limites/bronze/0': L`En $\pm\infty$, garde les termes de plus haut degré : $\frac{2x}{x}$.`,
  'analyse/limites/bronze/1': L`Cherche la valeur de $x$ qui annule le dénominateur.`,
  'analyse/limites/argent/0': L`Remplace $x$ dans $x^3-3x+1$ ; par exemple $(-2)^3=-8$.`,
  'analyse/limites/argent/1': [
    L`Théorème des valeurs intermédiaires : que se passe-t-il quand une fonction continue change de signe ?`,
    L`Parcours les valeurs dans l'ordre et compte les passages du négatif au positif ou l'inverse.`,
  ],

  /* Dérivation */
  'analyse/derivation/ex1/0': L`Dérive chaque fonction affine : $(ax+b)'=a$.`,
  'analyse/derivation/ex1/1': [
    L`Quelle formule donne la dérivée d'un quotient $\frac uv$ ?`,
    L`Remplace $u'$, $v$, $u$ et $v'$, développe, puis regroupe : les termes en $x$ s'annulent.`,
  ],
  'analyse/derivation/ex2/0': L`Dérive $x^2$, puis la constante 1.`,
  'analyse/derivation/ex3/0': L`Remplace $x$ par 2 dans $\frac1x$, puis dans $-\frac1{x^2}$.`,
  'analyse/derivation/ex3/1': L`Développe $f'(2)(x-2)$, puis ajoute $f(2)$.`,
  'analyse/derivation/bronze/0': L`$(x^n)'=nx^{n-1}$ et la dérivée d'une constante est nulle.`,
  'analyse/derivation/bronze/1': L`Résous l'équation $f'(x)=0$.`,
  'analyse/derivation/bronze/2': L`Remplace $x$ par la valeur trouvée dans $x^2-4x+3$.`,
  'analyse/derivation/argent/0': [
    L`Fais un dessin : quelles sont les dimensions de la boîte une fois pliée ?`,
    L`Volume = aire de la base × hauteur. Une fois les coins pliés, que reste-t-il du côté de 12 cm ?`,
  ],
  'analyse/derivation/argent/1': L`Développe $(12-2x)^2$, multiplie par $x$, puis dérive terme à terme.`,
  'analyse/derivation/argent/2': [
    L`Le volume est maximal là où sa dérivée s'annule en changeant de signe.`,
    L`Factorise par 12 : il reste un trinôme du second degré à résoudre.`,
  ],
  'analyse/derivation/argent/3': L`Garde la racine qui est dans $]0,6[$, puis calcule $V$ en cette valeur.`,

  /* Logarithme et exponentielle */
  'analyse/ln-exp/ex1/1': [
    L`La fonction $\ln$ est croissante : l'appliquer aux deux membres garde-t-il le sens de l'inégalité ?`,
    L`$5=e^{\ln5}$ : compare les exposants.`,
  ],
  'analyse/ln-exp/ex2/0': L`Dérive $x^2$, puis la constante 1.`,
  'analyse/ln-exp/ex2/1': L`Remplace $u'$ et $u$ dans $\frac{u'}u$.`,
  'analyse/ln-exp/ex3/0': [
    L`Comment écrire $e^{-x}$ sans exposant négatif ?`,
    L`$e^{-x}=\frac1{e^x}$, puis divise numérateur et dénominateur par $x$.`,
  ],
  'analyse/ln-exp/ex3/1': L`1 divisé par une quantité qui tend vers $+\infty$…`,
  'analyse/ln-exp/bronze/0': L`Résous l'inéquation $2x-1>0$.`,
  'analyse/ln-exp/bronze/1': L`$\ln1=0$ et $\ln$ est strictement croissante sur $]0,+\infty[$.`,
  'analyse/ln-exp/bronze/2': L`Ajoute 1 aux deux membres, puis divise par 2.`,
  'analyse/ln-exp/argent/0': [
    L`Pour comparer $\ln x$ et $x-1$, étudie la fonction $g(x)=x-1-\ln x$.`,
    L`Dérive terme à terme : $x$, la constante $-1$, puis $\ln x$.`,
  ],
  'analyse/ln-exp/argent/1': L`Résous $1-\frac1x=0$.`,
  'analyse/ln-exp/argent/2': L`Remplace $x$ par 1 ; souviens-toi que $\ln1=0$.`,

  /* Intégration */
  'analyse/integration/ex1/0': L`Une primitive de $x^n$ est $\frac{x^{n+1}}{n+1}$ : applique-la à chaque terme.`,
  'analyse/integration/ex1/1': L`Remplace $x$ par 2, puis par 0, dans la primitive.`,
  'analyse/integration/ex2/0': L`Quelle fonction a pour dérivée $\sin x$ ? Rappel : $(\cos x)'=-\sin x$.`,
  'analyse/integration/ex2/1': L`$\cos\pi=-1$ et $\cos0=1$ ; attention au signe moins devant.`,
  'analyse/integration/ex3/0': [
    L`On ne connaît pas de primitive directe : quelle méthode utiliser ? Pense à écrire $\ln x=1\times\ln x$.`,
    L`On dérive ce qui devient plus simple une fois dérivé : $(\ln x)'=\frac1x$.`,
  ],
  'analyse/integration/ex3/1': L`$\int uv'=uv-\int u'v$ : ici $u'v=\frac1x\times x$.`,
  'analyse/integration/ex3/2': L`$\ln e=1$ et $\ln1=0$.`,
  'analyse/integration/bronze/0': L`Une primitive de $x^2$ est $\frac{x^3}3$.`,
  'analyse/integration/bronze/1': L`L'intervalle $[0,3]$ a pour longueur 3.`,
  'analyse/integration/argent/0': [
    L`Les points d'intersection vérifient $2x=x^2$.`,
    L`Passe tout du même côté et factorise par $x$.`,
  ],
  'analyse/integration/argent/1': L`Compare $2x$ et $x^2$ pour une valeur de $x$ entre 0 et 2, par exemple $x=1$.`,
  'analyse/integration/argent/2': [
    L`Aire entre deux courbes : intègre la fonction du dessus moins celle du dessous.`,
    L`Une primitive de $2x-x^2$ est $x^2-\frac{x^3}3$.`,
  ],

  /* Équations différentielles */
  'analyse/equations-differentielles/ex1/0': L`Les solutions de $y'=ay$ sont les fonctions $Ce^{ax}$.`,
  'analyse/equations-differentielles/ex1/1': L`Divise les deux membres par $e^3$.`,
  'analyse/equations-differentielles/ex1/2': L`Remplace $C$ par sa valeur dans $Ce^{3x}$.`,
  'analyse/equations-differentielles/ex2/0': L`Si $y=k$ est constante, $y'=0$ : résous $2k=6$.`,
  'analyse/equations-differentielles/ex2/1': [
    L`Solution générale = solutions de l'équation sans second membre + une solution particulière.`,
    L`Solutions de $y'=-2y$, plus la solution constante.`,
  ],
  'analyse/equations-differentielles/ex2/2': L`Remplace $x$ par 0 : $e^0=1$.`,
  'analyse/equations-differentielles/ex2/3': L`Remplace $C$ par sa valeur dans $Ce^{-2x}+3$.`,
  'analyse/equations-differentielles/ex3/0': L`Les solutions de $y''+\omega^2y=0$ sont $A\cos\omega x+B\sin\omega x$.`,
  'analyse/equations-differentielles/ex3/1': [
    L`Pour trouver $A$ et $B$, il faut deux équations : $y(0)$ et $y'(0)$.`,
    L`Écris $y(0)=A$ et $y'(0)=3B$, puis utilise les conditions données.`,
  ],
  'analyse/equations-differentielles/ex3/2': L`Remplace $A$ et $B$ dans $A\cos3x+B\sin3x$.`,
  'analyse/equations-differentielles/bronze/0': L`$(e^{ax})'=ae^{ax}$, ici avec $a=-1$.`,
  'analyse/equations-differentielles/bronze/1': L`Additionne $y'$ et $y=5e^{-x}$.`,
  'analyse/equations-differentielles/argent/0': L`En $t=0$, $e^0=1$ : résous $20+C=90$.`,
  'analyse/equations-differentielles/argent/1': [
    L`Tu connais $C$ : écris $T(t)$, puis utilise $T(10)=50$.`,
    L`Écris $20+70e^{-10k}=50$, puis isole $e^{-10k}$.`,
  ],
  'analyse/equations-differentielles/argent/2': L`Prends le logarithme des deux membres, puis divise par $-10$ ; $-\ln\frac37=\ln\frac73$.`,

  /* Étude de fonctions et convexité */
  'analyse/etude-fonctions/ex1/0': L`$(\ln x)'=\frac1x=x^{-1}$ ; dérive encore une fois.`,
  'analyse/etude-fonctions/ex1/1': L`Un carré est toujours positif ; regarde le signe moins devant.`,
  'analyse/etude-fonctions/ex2/0': [
    L`Asymptote oblique : cherche $a$ et $b$ tels que $f(x)-(ax+b)\to0$.`,
    L`Coupe la fraction en deux : $\frac{x^2}x+\frac1x$.`,
  ],
  'analyse/etude-fonctions/ex2/1': L`1 divisé par un nombre de plus en plus grand en valeur absolue…`,
  'analyse/etude-fonctions/ex3/0': L`La dérivée seconde est la dérivée de la dérivée.`,
  'analyse/etude-fonctions/ex3/1': [
    L`Une fonction convexe est au-dessus de ses tangentes : laquelle utiliser ?`,
    L`$y=f'(0)(x-0)+f(0)$ avec $f(0)=f'(0)=e^0$.`,
  ],
  'analyse/etude-fonctions/bronze/0': [
    L`$x^2e^{-x}$ est un produit : quelle formule de dérivation ?`,
    L`$(uv)'=u'v+uv'$ avec $u=x^2$ et $v=e^{-x}$, dont la dérivée est $-e^{-x}$.`,
  ],
  'analyse/etude-fonctions/bronze/1': L`Factorise par $x\,e^{-x}$ ; $e^{-x}$ ne s'annule jamais.`,
  'analyse/etude-fonctions/bronze/2': L`Remplace $x$ par 2 dans $x^2e^{-x}$ ; $e^{-2}=\frac1{e^2}$.`,
  'analyse/etude-fonctions/bronze/3': L`$x^2e^{-x}=\frac{x^2}{e^x}$ : croissances comparées, l'exponentielle l'emporte.`,
  'analyse/etude-fonctions/argent/0': [
    L`Que dit la concavité d'une fonction sur le milieu de deux points ?`,
    L`Pour une fonction concave, la courbe est au-dessus de ses cordes : compare $\ln$ du milieu et la moyenne des $\ln$.`,
  ],
  'analyse/etude-fonctions/argent/1': L`$\ln a+\ln b=\ln(ab)$ et $\frac12\ln X=\ln\sqrt X$.`,
}
