/** Analyse : un exercice « Trouve l'erreur » par chapitre (voir outils.ts). */
import { fx, num, qcm, type Problem } from '../../types'
import { paliers, trouveErreur } from './outils'

const L = String.raw

export const ERREURS_ANALYSE: Record<string, Problem> = {
  'analyse/limites': trouveErreur({
    qui: 'Sira',
    tache: L`calcule $\lim_{x\to+\infty}\left(\sqrt{x^2+x}-x\right)$`,
    lignes: [
      L`$\sqrt{x^2+x}\to+\infty$ et $x\to+\infty$.`,
      L`Donc $\sqrt{x^2+x}-x\to0$, car $+\infty-\infty=0$.`,
      L`La limite vaut 0.`,
    ],
    fausse: 1,
    pourquoi: L`À la ligne ②, « $+\infty-\infty$ » est une forme indéterminée : on ne peut rien conclure sans transformer l'expression.`,
    indicesLigne: [L`Calcule l'expression pour une grande valeur de $x$, par exemple $x=100$.`, L`La ligne ① est juste ; « $+\infty-\infty$ » a-t-il une valeur connue ?`],
    etapes: [
      paliers(num(L`Calcule $\sqrt{100^2+100}-100$ à 0,001 près.`, 'sqrt(10100)-100', L`$\sqrt{10\,100}-100\approx0{,}499$ : loin de 0.`), [L`$100^2+100=10\,100$.`, L`Prends la racine carrée à la calculatrice, puis retranche 100.`]),
      paliers(
        qcm(L`Quelle est l'erreur ?`, [L`« $+\infty-\infty$ » est une forme indéterminée`, L`$\sqrt{x^2+x}$ ne tend pas vers $+\infty$`, L`La limite est $+\infty$`], 0, L`Deux quantités qui tendent vers $+\infty$ peuvent avoir une différence qui tend vers n'importe quoi.`),
        [L`$x^2-x$ et $x+1-x$ sont toutes deux des formes « $\infty-\infty$ » : ont-elles la même limite ?`, L`Quand la forme est indéterminée, il faut transformer l'expression.`],
      ),
      paliers(
        num(L`Multiplie par la quantité conjuguée et donne la limite.`, '1/2', L`$\sqrt{x^2+x}-x=\dfrac{x}{\sqrt{x^2+x}+x}=\dfrac1{\sqrt{1+\frac1x}+1}\to\dfrac12$`),
        [L`Multiplie et divise par $\sqrt{x^2+x}+x$ : au numérateur, $(a-b)(a+b)=a^2-b^2$.`, L`Au numérateur il reste $x$ ; divise numérateur et dénominateur par $x$.`],
      ),
    ],
    conclusion: L`La limite vaut $\frac12$. Face à « $\infty-\infty$ », on transforme (quantité conjuguée, factorisation) avant de conclure.`,
  }),

  'analyse/derivation': trouveErreur({
    qui: 'Binta',
    tache: L`dérive $f(x)=\dfrac{x+2}{x-1}$`,
    lignes: [
      L`$u(x)=x+2$, $u'(x)=1$ ; $v(x)=x-1$, $v'(x)=1$.`,
      L`$f'=\dfrac{u'v+uv'}{v^2}$.`,
      L`$f'(x)=\dfrac{(x-1)+(x+2)}{(x-1)^2}=\dfrac{2x+1}{(x-1)^2}$.`,
    ],
    fausse: 1,
    pourquoi: L`À la ligne ②, Binta a écrit la formule du produit au lieu de celle du quotient.`,
    indicesLigne: [L`Selon Binta, $f'(2)>0$ : $f$ croîtrait autour de 2. Compare $f(2)$ et $f(3)$.`, L`Les dérivées de la ligne ① sont justes ; relis la formule utilisée à la ligne ②.`],
    etapes: [
      paliers(num(L`$f(2)=4$. Calcule $f(3)$.`, '5/2', L`$f(3)=\frac52<4$ : $f$ décroît, sa dérivée ne peut pas être positive en 2.`), [L`Remplace $x$ par 3 en haut et en bas.`, L`$\dfrac{3+2}{3-1}$.`]),
      paliers(
        qcm(L`Quelle est l'erreur ?`, [L`Pour un quotient, le numérateur est $u'v-uv'$`, L`$v'$ vaut 0`, L`Il faut diviser par $v$ au lieu de $v^2$`], 0, L`$\left(\frac uv\right)'=\dfrac{u'v-uv'}{v^2}$`),
        [L`Rappelle la formule de la dérivée d'un quotient.`, L`Quel signe sépare les deux produits dans cette formule ?`],
      ),
      paliers(
        fx(L`Donne $f'(x)$ simplifiée.`, '-3/(x-1)^2', L`$f'(x)=\dfrac{(x-1)-(x+2)}{(x-1)^2}=\dfrac{-3}{(x-1)^2}$`, { label: "$f'(x)=$", domain: [2, 6] }),
        [L`Remplace $u'$, $v$, $u$, $v'$ dans $u'v-uv'$.`, L`Développe $(x-1)-(x+2)$ : les $x$ s'en vont.`],
      ),
    ],
    conclusion: L`$f'(x)=\dfrac{-3}{(x-1)^2}<0$. Pour un quotient : $u'v$ MOINS $uv'$, et l'ordre compte.`,
  }),

  'analyse/ln-exp': trouveErreur({
    qui: 'Abdoulaye',
    tache: L`résout $\ln x+\ln(x-2)=\ln3$`,
    lignes: [
      L`$\ln x+\ln(x-2)=\ln\bigl(x(x-2)\bigr)$.`,
      L`$\ln\bigl(x(x-2)\bigr)=\ln3$ donne $x^2-2x-3=0$.`,
      L`$\Delta=16$ : $x=3$ ou $x=-1$.`,
      L`$S=\{-1\,;\,3\}$.`,
    ],
    fausse: 3,
    pourquoi: L`À la ligne ④, Abdoulaye garde $-1$ sans vérifier que l'équation a un sens pour cette valeur.`,
    indicesLigne: [L`Remplace $x$ par $-1$ dans l'équation de départ : chaque terme existe-t-il ?`, L`Les calculs des lignes ② et ③ sont justes ; que manque-t-il avant de conclure ?`],
    etapes: [
      paliers(num(L`$\ln x$ et $\ln(x-2)$ existent pour $x>a$. Que vaut $a$ ?`, 2, L`Il faut $x>0$ et $x-2>0$, donc $x>2$.`), [L`$\ln y$ n'existe que pour $y>0$.`, L`Écris les deux conditions $x>0$ et $x-2>0$, puis garde la plus forte.`]),
      paliers(
        qcm(L`Quelle est l'erreur ?`, [L`L'équation n'a de sens que pour $x>2$ : $-1$ n'est pas solution`, L`$\Delta$ vaut 4`, L`$\ln a+\ln b=\ln(a+b)$`], 0, L`$\ln(-1)$ n'existe pas.`),
        [L`Quel est l'ensemble de définition de l'équation ?`, L`Les deux valeurs trouvées sont-elles dans cet ensemble ?`],
      ),
      paliers(num(L`Donne la solution de l'équation.`, 3, L`$3>2$ et $\ln3+\ln1=\ln3$ ✓`), [L`Garde seulement les valeurs plus grandes que 2.`, L`Vérifie dans l'équation de départ.`]),
    ],
    conclusion: L`$S=\{3\}$. Avec des logarithmes, on cherche d'abord l'ensemble de définition, et on y confronte les solutions trouvées.`,
  }),

  'analyse/integration': trouveErreur({
    qui: 'Namaké',
    tache: L`calcule $I=\int_0^1xe^x\,dx$ par parties`,
    lignes: [
      L`$u(x)=x$, $v'(x)=e^x$ : $u'(x)=1$, $v(x)=e^x$.`,
      L`$I=\left[xe^x\right]_0^1+\int_0^1e^x\,dx$.`,
      L`$I=e+(e-1)=2e-1$.`,
    ],
    fausse: 1,
    pourquoi: L`À la ligne ②, le signe devant l'intégrale restante est faux.`,
    indicesLigne: [L`Sur $[0,1]$, $xe^x\le e$ : l'intégrale peut-elle dépasser $e$ ?`, L`Le choix de $u$ et $v$ est bon ; relis la formule d'intégration par parties.`],
    etapes: [
      paliers(num(L`Sur $[0,1]$, $xe^x\le1\times e^1$. L'intégrale sur un intervalle de longueur 1 est donc au plus… ?`, 'e', L`$I\le e\approx2{,}72$, alors que $2e-1\approx4{,}44$.`), [L`Majore $x$ par 1 et $e^x$ par $e^1$.`, L`Intégrer une constante $c$ sur $[0,1]$ donne $c$.`]),
      paliers(
        qcm(L`Quelle est l'erreur ?`, [L`La formule est $[uv]-\int u'v$ : il manque le signe moins`, L`$v(x)$ devait être $xe^x$`, L`$u'(x)$ vaut $x$`], 0, L`$\int_a^buv'=[uv]_a^b-\int_a^bu'v$`),
        [L`Écris la formule d'intégration par parties.`, L`Compare le signe devant la seconde intégrale.`],
      ),
      paliers(num(L`Calcule $I$.`, 1, L`$I=e-(e-1)=1$`), [L`$[xe^x]_0^1=e$ et $\int_0^1e^x\,dx=e-1$.`, L`Retranche au lieu d'ajouter.`]),
    ],
    conclusion: L`$I=1$. Formule à retenir : $\int uv'=[uv]-\int u'v$ ; un ordre de grandeur permet de repérer une erreur de signe.`,
  }),

  'analyse/equations-differentielles': trouveErreur({
    qui: 'Kamissa',
    tache: L`résout $y'+3y=6$ avec $y(0)=1$`,
    lignes: [L`On écrit $y'=-3y+6$.`, L`Solutions : $y=Ce^{3x}+2$.`, L`$y(0)=1$ donne $C=-1$ : $y=-e^{3x}+2$.`],
    fausse: 1,
    pourquoi: L`À la ligne ②, Kamissa a oublié le signe du coefficient : $y'=ay+b$ avec $a=-3$ donne $Ce^{-3x}$.`,
    indicesLigne: [L`Vérifie la fonction de la ligne ③ dans l'équation, en $x=0$ par exemple.`, L`La ligne ① est juste : que vaut $a$ dans $y'=ay+b$ ?`],
    etapes: [
      paliers(num(L`Avec $y=-e^{3x}+2$, calcule $y'(0)+3y(0)$.`, 0, L`$y'(0)=-3$ et $y(0)=1$ : $-3+3=0\neq6$.`), [L`$y'(x)=-3e^{3x}$ : remplace $x$ par 0.`, L`$e^0=1$.`]),
      paliers(
        qcm(L`Quelle est l'erreur ?`, [L`Pour $y'=ay+b$, les solutions sont $Ce^{ax}-\frac ba$ : ici $a=-3$`, L`La solution constante est $-2$`, L`$y(0)=1$ donne $C=1$`], 0, L`$y'=-3y+6$ : $y=Ce^{-3x}+2$.`),
        [L`Identifie $a$ et $b$ dans $y'=-3y+6$.`, L`L'exposant de l'exponentielle est $ax$ : avec quel signe ?`],
      ),
      paliers(
        fx(L`Donne la solution $y(x)$ (tape e^(…)).`, '2-e^(-3x)', L`$y=Ce^{-3x}+2$ et $y(0)=C+2=1$ : $C=-1$, $y=2-e^{-3x}$.`, { label: '$y=$' }),
        [L`Écris $y=Ce^{-3x}+2$ et utilise $y(0)=1$.`, L`$e^0=1$ : $C+2=1$.`],
      ),
    ],
    conclusion: L`$y(x)=2-e^{-3x}$. Le signe de $a$ passe dans l'exposant : une vérification en $x=0$ le contrôle vite.`,
  }),

  'analyse/etude-fonctions': trouveErreur({
    qui: 'Fanta',
    tache: L`cherche l'asymptote oblique en $+\infty$ de $f(x)=\dfrac{2x^2+x+1}{x}$`,
    lignes: [L`$f(x)=2x+1+\dfrac1x$.`, L`Quand $x\to+\infty$, $\dfrac1x\to0$.`, L`Donc la droite $y=2x$ est asymptote oblique.`],
    fausse: 2,
    pourquoi: L`À la ligne ③, Fanta a oublié le terme constant : c'est $f(x)-(2x+1)$ qui tend vers 0.`,
    indicesLigne: [L`Calcule $f(x)-2x$ pour une grande valeur de $x$.`, L`Les lignes ① et ② sont justes ; quelle droite a-t-on vraiment isolée à la ligne ① ?`],
    etapes: [
      paliers(num(L`Calcule $f(1\,000)-2\times1\,000$.`, '1.001', L`$f(x)-2x=1+\frac1x$ : pour $x=1\,000$, on obtient $1{,}001$, qui ne tend pas vers 0.`), [L`D'après la ligne ①, $f(x)-2x=1+\frac1x$.`, L`Remplace $x$ par 1 000.`]),
      paliers(
        qcm(L`Quelle est l'erreur ?`, [L`$f(x)-(2x+1)=\frac1x\to0$ : l'asymptote contient le terme constant`, L`$\frac1x$ ne tend pas vers 0`, L`Il n'y a pas d'asymptote oblique`], 0, L`L'asymptote est la droite $y=ax+b$ telle que $f(x)-(ax+b)\to0$.`),
        [L`Définition : $y=ax+b$ est asymptote si $f(x)-(ax+b)\to0$.`, L`Avec la ligne ①, quelle droite rend cette différence égale à $\frac1x$ ?`],
      ),
      paliers(fx(L`Donne l'équation de l'asymptote : $y=\ldots$`, '2x+1', L`$y=2x+1$`, { label: '$y=$' }), [L`Garde tout ce qui ne tend pas vers 0 dans l'écriture de la ligne ①.`, L`Seul $\frac1x$ disparaît.`]),
    ],
    conclusion: L`L'asymptote oblique est $y=2x+1$. Vérifie toujours que $f(x)-(ax+b)$ tend bien vers 0.`,
  }),
}
