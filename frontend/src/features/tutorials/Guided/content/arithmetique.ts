/**
 * Arithmétique : Terminale C — énoncés et étapes des exercices et défis du cours (exercices guidés).
 *
 * Fichier source, jamais inclus dans le site : `npm run export:guided` l'écrit dans
 * backend/app/data/guided_exercises.json, servi par l'API aux seuls comptes connectés
 * (GET /api/tutorials/guided/<chemin>). Les exercices tirés au hasard sont dans ../generators/arithmetique.ts.
 */
import { fx, num, nums, proof, qcm, type GuideContent } from '../types'

const L = String.raw

const division: GuideContent = {
  path: 'arithmetique/division-euclidienne',
  method: L`$a=bq+r$ avec $0\le r<b$. Si $d\mid a$ et $d\mid b$, alors $d$ divise toute combinaison $au+bv$. Pour étudier $n^2$ modulo $k$, on raisonne sur les restes de $n$.`,
  problems: [
    {
      id: 'ex1',
      label: 'Exercice 1',
      statement: L`Déterminer le quotient et le reste de la division euclidienne de 1 234 par 56.`,
      steps: [
        num(L`Quel multiple de 56 est juste en dessous de 1 234 ? Donne $q$.`, 22, L`$56\times22=1\,232\le1\,234<56\times23=1\,288$`),
        num(L`Calcule le reste $r=1\,234-56q$.`, 2, L`$r=1\,234-1\,232=2$`),
      ],
      conclusion: L`$1\,234=56\times22+2$ : quotient 22, reste 2.`,
    },
    {
      id: 'ex2',
      label: 'Exercice 2',
      statement: L`Quels sont les restes possibles de $n^2$ dans la division par 4 ? En déduire qu'un entier de la forme $4m+3$ n'est jamais un carré.`,
      steps: [
        nums(L`Reste de $n^2$ par 4 si $n=2k$, puis si $n=2k+1$.`, ['$n$ pair :', '$n$ impair :'], [0, 1], L`$(2k)^2=4k^2$ et $(2k+1)^2=4(k^2+k)+1$ : restes 0 et 1.`),
        qcm(L`Un entier $4m+3$ peut-il être un carré ?`, ['Non : son reste est 3', 'Oui, parfois', 'Seulement si m est pair'], 0, L`Un carré a pour reste 0 ou 1, jamais 3.`),
      ],
      conclusion: L`Les restes possibles sont 0 et 1 ; un entier $4m+3$ n'est jamais un carré.`,
    },
    {
      id: 'ex3',
      label: 'Exercice 3',
      statement: L`Trouver tous les entiers $n$ tels que $(n-1)$ divise $(n^2+3)$.`,
      steps: [
        num(L`$n-1$ divise $(n-1)(n+1)=n^2-1$ et $n^2+3$ : il divise leur différence. Laquelle ?`, 4, L`$(n^2+3)-(n^2-1)=4$`),
        nums(L`$n-1$ est un diviseur de 4 : $\pm1,\pm2,\pm4$. Donne les six valeurs de $n$.`, ['', '', '', '', '', ''], [-3, -1, 0, 2, 3, 5], L`$n-1\in\{-4,-2,-1,1,2,4\}$ donc $n\in\{-3,-1,0,2,3,5\}$.`, { unordered: true }),
      ],
      conclusion: L`$n\in\{-3,-1,0,2,3,5\}$. Vérification ($n=-3$) : $-4\mid12$ ✓.`,
    },
    {
      id: 'bronze',
      label: 'Défi Bronze',
      statement: L`Trouver le plus petit entier naturel $n$ qui laisse pour reste 1 dans la division par 2, 2 dans la division par 3 et 3 dans la division par 4.`,
      steps: [
        qcm(L`Dans chaque cas, le reste vaut « diviseur − 1 ». Donc $n+1$ est…`, ['un multiple de 2, de 3 et de 4', 'un diviseur de 24', 'premier'], 0, L`$n=2a+1\Rightarrow n+1=2(a+1)$, etc.`),
        num(L`Plus petit multiple commun de 2, 3 et 4 ?`, 12, L`$\operatorname{PPCM}(2,3,4)=12$`),
        num(L`Déduis-en $n$.`, 11, L`$n+1=12$ donc $n=11$.`),
      ],
      conclusion: L`$n=11$. Vérification : $11=2\times5+1=3\times3+2=4\times2+3$ ✓.`,
    },
    {
      id: 'argent',
      label: 'Défi Argent',
      statement: L`Trouver tous les entiers naturels $n$ tels que $n+2$ divise $n^2+5$.`,
      steps: [
        num(L`Écris $n^2+5=(n+2)(n-2)+k$ : que vaut $k$ ?`, 9, L`$(n+2)(n-2)=n^2-4$ donc $k=9$.`),
        nums(L`$n+2$ divise 9 et $n+2\ge2$ : donne les valeurs de $n$.`, ['', ''], [1, 7], L`$n+2\in\{3,9\}$ donc $n=1$ ou $n=7$.`, { unordered: true }),
      ],
      conclusion: L`$n=1$ ou $n=7$. Vérification : $3\mid6$ et $9\mid54$ ✓.`,
    },
    {
      id: 'or',
      label: 'Défi Or',
      statement: L`Montrer que $n^2+1$ n'est jamais divisible par 3.`,
      steps: [
        nums(L`Reste de $n^2$ dans la division par 3 si $n=3k$, $3k+1$, $3k+2$.`, ['$3k$ :', '$3k+1$ :', '$3k+2$ :'], [0, 1, 1], L`$9k^2$, $9k^2+6k+1$ et $9k^2+12k+4=3(3k^2+4k+1)+1$ : restes 0, 1, 1.`),
        proof(L`Conclus pour $n^2+1$.`, L`$n^2+1$ a pour reste 1 ou 2 dans la division par 3, jamais 0.`),
      ],
      conclusion: L`$n^2+1$ n'est jamais divisible par 3.`,
    },
  ],
}

const pgcdPpcm: GuideContent = {
  path: 'arithmetique/pgcd-ppcm',
  method: L`Si $\operatorname{PGCD}(a,b)=d$, on écrit $a=da'$, $b=db'$ avec $\operatorname{PGCD}(a',b')=1$ ; alors $\operatorname{PPCM}(a,b)=da'b'$ et $ab=\operatorname{PGCD}\times\operatorname{PPCM}$.`,
  problems: [
    {
      id: 'ex2',
      label: 'Exercice 2',
      statement: L`Déterminer les couples $(a,b)$ d'entiers naturels, $a\le b$, tels que $a+b=150$ et $\operatorname{PGCD}(a,b)=15$.`,
      steps: [
        num(L`On écrit $a=15a'$, $b=15b'$ avec $a'$, $b'$ premiers entre eux. Que vaut $a'+b'$ ?`, 10, L`$15(a'+b')=150$ donc $a'+b'=10$.`),
        qcm(L`Couples $(a',b')$ avec $a'\le b'$, $a'+b'=10$ et $\operatorname{PGCD}(a',b')=1$ :`, [L`$(1,9)$ et $(3,7)$`, L`$(1,9)$, $(2,8)$ et $(3,7)$`, L`$(3,7)$ et $(5,5)$`], 0, L`$(2,8)$, $(4,6)$ et $(5,5)$ ont un PGCD égal à 2, 2 et 5.`),
        nums(L`Donne le couple $(a,b)$ venant de $(1,9)$, puis celui venant de $(3,7)$.`, ['$a=$', '$b=$', "$a=$", '$b=$'], [15, 135, 45, 105], L`$(15,135)$ et $(45,105)$`),
      ],
      conclusion: L`$(a,b)=(15,135)$ ou $(45,105)$.`,
    },
    {
      id: 'ex3',
      label: 'Exercice 3',
      statement: L`Déterminer les couples $(a,b)$ d'entiers naturels non nuls, $a\le b$, tels que $\operatorname{PPCM}(a,b)-\operatorname{PGCD}(a,b)=21$.`,
      steps: [
        nums(L`Avec $a=da'$, $b=db'$ : $d(a'b'-1)=21$, donc $d$ divise 21. Donne les diviseurs de 21.`, ['', '', '', ''], [1, 3, 7, 21], L`$d\in\{1,3,7,21\}$`, { unordered: true }),
        nums(L`Pour chaque $d$, que vaut $a'b'=\frac{21}d+1$ ?`, ['$d=1$ :', '$d=3$ :', '$d=7$ :', '$d=21$ :'], [22, 8, 4, 2], L`$22$, $8$, $4$ et $2$.`),
        num(L`On garde les couples $a'\le b'$ premiers entre eux : combien de couples $(a,b)$ en tout ?`, 5, L`Couples $(a',b')$ : $d=1$ : $(1,22),(2,11)$ ; $d=3$ : $(1,8)$ ; $d=7$ : $(1,4)$ ; $d=21$ : $(1,2)$ — soit 5 couples $(a,b)$.`),
      ],
      conclusion: L`Les couples sont $(1,22)$, $(2,11)$, $(3,24)$, $(7,28)$ et $(21,42)$.`,
    },
    {
      id: 'erreur',
      label: "Trouve l'erreur",
      statement: L`Awa cherche les couples $(a,b)$ d'entiers naturels, $a\le b$, tels que $a+b=96$ et $\operatorname{PGCD}(a,b)=12$. Sa copie contient une erreur de raisonnement : trouve-la, explique-la, corrige-la.`,
      work: L`① On pose $a=12a'$ et $b=12b'$ avec $\operatorname{PGCD}(a',b')=1$.
② $12(a'+b')=96$, donc $a'+b'=8$.
③ Couples $(a',b')$ qui conviennent : $(1,7)$, $(2,6)$, $(3,5)$, $(4,4)$.
④ Solutions : $(12,84)$, $(24,72)$, $(36,60)$, $(48,48)$.`,
      steps: [
        qcm(L`Quelle ligne contient la première erreur ?`, ['La ligne ①', 'La ligne ②', 'La ligne ③', 'La ligne ④'], 2, L`La ligne ③ : Awa a gardé tous les couples de somme 8.`),
        num(L`Vérifie sur un de ses couples : calcule $\operatorname{PGCD}(24,72)$.`, 24, L`$72=24\times3$ : $\operatorname{PGCD}(24,72)=24\neq12$. Le couple $(24,72)$ ne convient pas.`),
        qcm(L`Pourquoi la ligne ③ est-elle fausse ?`, [L`Awa n'a pas vérifié que $a'$ et $b'$ sont premiers entre eux`, L`Awa aurait dû diviser 96 par 24`, L`Awa aurait dû poser $a'+b'=96$`], 0, L`$(2,6)$ et $(4,4)$ ont un PGCD égal à 2 et 4 : ils donnent $\operatorname{PGCD}(a,b)=24$ et $48$.`),
        nums(L`Corrige : donne le couple $(a,b)$ venant de $(1,7)$, puis celui venant de $(3,5)$.`, ['$a=$', '$b=$', '$a=$', '$b=$'], [12, 84, 36, 60], L`$(12,84)$ et $(36,60)$ : sommes 96, PGCD 12 ✓`),
        proof(L`Écris en une phrase le contrôle qui aurait évité l'erreur à Awa.`, L`Vérifier, pour chaque couple trouvé, que $\operatorname{PGCD}(a',b')=1$, ou que $\operatorname{PGCD}(a,b)$ vaut bien 12.`),
      ],
      conclusion: L`Les solutions sont $(12,84)$ et $(36,60)$. Avant de conclure, vérifie toujours tes couples dans les deux conditions de l'énoncé.`,
    },
    {
      id: 'bronze',
      label: 'Défi Bronze',
      statement: L`Deux feux clignotent, l'un toutes les 12 secondes, l'autre toutes les 18 secondes. Ils s'allument ensemble à 20 h 00. Quand s'allument-ils de nouveau ensemble pour la première fois ?`,
      steps: [
        num(L`Calcule $\operatorname{PGCD}(12,18)$.`, 6, L`$18=12\times1+6$, $12=6\times2$ : PGCD $=6$.`),
        num(L`Déduis-en $\operatorname{PPCM}(12,18)=\frac{12\times18}{6}$ (en secondes).`, 36, L`$\dfrac{216}6=36$`),
      ],
      conclusion: L`Ils se rallument ensemble 36 s plus tard, à 20 h 00 min 36 s.`,
    },
    {
      id: 'argent',
      label: 'Défi Argent',
      statement: L`Déterminer $\operatorname{PGCD}(n,n+2)$ en fonction de la parité de $n$.`,
      steps: [
        qcm(L`Un diviseur commun $d$ de $n$ et $n+2$ divise aussi le nombre fixe…`, ['2', '3', 'n + 1'], 0, L`$d$ divise la différence $(n+2)-n=2$ : $d\in\{1,2\}$.`),
        nums(L`Donne le PGCD si $n$ est pair, puis si $n$ est impair.`, ['$n$ pair :', '$n$ impair :'], [2, 1], L`$n$ pair : 2 divise $n$ et $n+2$. $n$ impair : non.`),
      ],
      conclusion: L`$\operatorname{PGCD}(n,n+2)=2$ si $n$ est pair, $1$ si $n$ est impair.`,
    },
  ],
}

const gauss: GuideContent = {
  path: 'arithmetique/gauss',
  method: L`Gauss : si $a\mid bc$ et $\operatorname{PGCD}(a,b)=1$, alors $a\mid c$. Si $a$ est premier avec $b$ et avec $c$, il est premier avec $bc$.`,
  problems: [
    {
      id: 'ex2',
      label: 'Exercice 2',
      statement: L`Résoudre dans $\mathbb Z^2$ l'équation $12x=35y$.`,
      steps: [
        num(L`Calcule $\operatorname{PGCD}(12,35)$.`, 1, L`$12=2^2\times3$ et $35=5\times7$ : PGCD $=1$.`),
        qcm(L`12 divise $35y$ et est premier avec 35. D'après Gauss…`, ['12 divise y', '35 divise y', '12 divise x'], 0, L`$12\mid y$ : $y=12k$.`),
        fx(L`Avec $y=12k$, exprime $x$ en fonction de $k$.`, '35k', L`$12x=420k$ donc $x=35k$.`, { variable: 'k', label: '$x=$', domain: [-5, 5] }),
      ],
      conclusion: L`Les solutions sont les couples $(35k,12k)$, $k\in\mathbb Z$.`,
    },
    {
      id: 'ex3',
      label: 'Exercice 3',
      statement: L`Soient $a$ et $b$ deux entiers premiers entre eux. Montrer que $\operatorname{PGCD}(a+b,a-b)$ vaut 1 ou 2.`,
      steps: [
        qcm(L`Soit $d=\operatorname{PGCD}(a+b,a-b)$. En additionnant puis en soustrayant, $d$ divise…`, [L`$2a$ et $2b$`, L`$a$ et $b$`, L`$a^2-b^2$ seulement`], 0, L`$(a+b)+(a-b)=2a$ et $(a+b)-(a-b)=2b$`),
        num(L`$d$ divise donc $\operatorname{PGCD}(2a,2b)=2\operatorname{PGCD}(a,b)=\;?$`, 2, L`$2\times1=2$`),
      ],
      conclusion: L`$d$ est un diviseur positif de 2 : il vaut 1 ou 2.`,
    },
    {
      id: 'argent',
      label: 'Défi Argent',
      statement: L`Résoudre dans $\mathbb Z^2$ l'équation $9x=14y$.`,
      steps: [
        num(L`Calcule $\operatorname{PGCD}(9,14)$.`, 1, L`$\operatorname{PGCD}(9,14)=1$`),
        qcm(L`D'après Gauss…`, ['9 divise y', '14 divise y', '9 divise x'], 0, L`$9\mid14y$ et $\operatorname{PGCD}(9,14)=1$ : $9\mid y$, $y=9k$.`),
        fx(L`Exprime $x$ en fonction de $k$.`, '14k', L`$9x=126k$ donc $x=14k$.`, { variable: 'k', label: '$x=$', domain: [-5, 5] }),
      ],
      conclusion: L`Les solutions sont les couples $(14k,9k)$, $k\in\mathbb Z$.`,
    },
    {
      id: 'or',
      label: 'Défi Or',
      statement: L`Soient $a$ et $b$ deux entiers premiers entre eux. Montrer que $a+b$ et $ab$ sont premiers entre eux.`,
      steps: [
        qcm(L`$\operatorname{PGCD}(a+b,a)=$`, [L`$\operatorname{PGCD}(b,a)=1$`, L`$a$`, L`$a+b$`], 0, L`On retranche $a$ : $\operatorname{PGCD}(a+b,a)=\operatorname{PGCD}(b,a)=1$ ; de même $\operatorname{PGCD}(a+b,b)=1$.`),
        proof(L`Conclus avec un corollaire de Gauss.`, L`$a+b$ est premier avec $a$ et avec $b$, donc avec leur produit $ab$.`),
      ],
      conclusion: L`$\operatorname{PGCD}(a+b,ab)=1$.`,
    },
  ],
}

const premiers: GuideContent = {
  path: 'arithmetique/nombres-premiers',
  method: L`$n$ est premier s'il n'a aucun diviseur premier $p\le\sqrt n$. Si $n=p_1^{a_1}\cdots p_k^{a_k}$, il a $(a_1+1)\cdots(a_k+1)$ diviseurs positifs.`,
  problems: [
    {
      id: 'ex1',
      label: 'Exercice 1',
      statement: L`131 est-il un nombre premier ?`,
      steps: [
        num(L`Jusqu'à quel entier faut-il tester ? (partie entière de $\sqrt{131}$)`, 11, L`$\sqrt{131}\approx11{,}4$ : on teste 2, 3, 5, 7, 11.`),
        nums(L`Restes de 131 dans les divisions par 7 et par 11.`, ['par 7 :', 'par 11 :'], [5, 10], L`$131=7\times18+5=11\times11+10$ ; 2, 3 et 5 ne conviennent pas non plus.`),
        qcm(L`Conclusion :`, ['131 est premier', "131 n'est pas premier"], 0, L`Aucun premier $\le11$ ne divise 131.`),
      ],
      conclusion: L`131 est premier.`,
    },
    {
      id: 'ex2',
      label: 'Exercice 2',
      statement: L`Décomposer 5 400 en facteurs premiers et donner son nombre de diviseurs positifs.`,
      steps: [
        nums(L`Exposants de 2, 3 et 5.`, ['2 :', '3 :', '5 :'], [3, 3, 2], L`$5\,400=54\times100=2\times3^3\times2^2\times5^2=2^3\times3^3\times5^2$`),
        num(L`Nombre de diviseurs ?`, 48, L`$(3+1)(3+1)(2+1)=48$`),
      ],
      conclusion: L`$5\,400=2^3\times3^3\times5^2$ a 48 diviseurs positifs.`,
    },
    {
      id: 'ex3',
      label: 'Exercice 3',
      statement: L`Trouver tous les entiers naturels $n$ tels que $n^2-1$ soit un nombre premier.`,
      steps: [
        qcm(L`Factorise $n^2-1$ :`, [L`$(n-1)(n+1)$`, L`$(n-1)^2$`, L`$n(n-1)$`], 0, L`$n^2-1=(n-1)(n+1)$`),
        num(L`Pour être premier, le plus petit facteur $n-1$ doit valoir 1. Donc $n=\;?$`, 2, L`$n=2$ et $n^2-1=3$ est premier ; $n=0$ ou $1$ donne $-1$ ou $0$.`),
      ],
      conclusion: L`La seule solution est $n=2$.`,
    },
    {
      id: 'bronze',
      label: 'Défi Bronze',
      statement: L`Décomposer 2 024 en facteurs premiers.`,
      steps: [
        num(L`Divise par 2 tant que possible : $2\,024=2^3\times m$. Que vaut $m$ ?`, 253, L`$2\,024=2\times1\,012=2^2\times506=2^3\times253$`),
        nums(L`Décompose 253 (deux facteurs premiers).`, ['', ''], [11, 23], L`$253=11\times23$`, { unordered: true, hint: 'Teste 7, 11, 13…' }),
      ],
      conclusion: L`$2\,024=2^3\times11\times23$.`,
    },
    {
      id: 'argent',
      label: 'Défi Argent',
      statement: L`Montrer que tout nombre premier $p>3$ s'écrit $6k+1$ ou $6k-1$.`,
      steps: [
        qcm(L`Restes possibles de $p$ dans la division par 6 qui sont compatibles avec « $p$ premier, $p>3$ » :`, ['1 et 5', '1, 3 et 5', '0, 2 et 4', '1 seulement'], 0, L`Reste 0, 2 ou 4 : $p$ pair. Reste 3 : $3\mid p$. Il reste 1 et 5.`),
        proof(L`Conclus.`, L`$p=6k+1$ ou $p=6k+5=6(k+1)-1$.`),
      ],
      conclusion: L`Tout premier $p>3$ s'écrit $6k+1$ ou $6k-1$.`,
    },
    {
      id: 'or',
      label: 'Défi Or',
      statement: L`Déterminer les entiers naturels $n$ tels que $n^4+4$ soit premier.`,
      steps: [
        qcm(L`$n^4+4=(n^2+2)^2-(2n)^2=$`, [L`$(n^2+2n+2)(n^2-2n+2)$`, L`$(n^2+2)(n^2-2)$`, L`$(n^2+4)(n^2-1)$`], 0, L`Identité $A^2-B^2=(A+B)(A-B)$.`),
        num(L`Pour $n\ge2$, les deux facteurs valent au moins 2. Quel $n$ reste-t-il à tester avec succès ?`, 1, L`$n=0$ : 4 n'est pas premier ; $n=1$ : 5 est premier.`),
      ],
      conclusion: L`La seule solution est $n=1$.`,
    },
  ],
}

const diophantiennes: GuideContent = {
  path: 'arithmetique/diophantiennes',
  method: L`Pour $ax+by=c$ en entiers naturels : on isole une inconnue, on impose la divisibilité et la positivité, puis on liste les cas.`,
  problems: [
    {
      id: 'bronze',
      label: 'Défi Bronze',
      statement: L`On dispose de pièces de 5 F et de 2 F. De combien de façons peut-on payer exactement 23 F ?`,
      steps: [
        qcm(L`On résout $5x+2y=23$ avec $x,y\in\mathbb N$. $23-5x$ doit être pair et positif, donc…`, [L`$x$ impair et $x\le4$`, L`$x$ pair et $x\le4$`, L`$x$ quelconque`], 0, L`$5x$ doit être impair : $x$ impair ; $5x\le23$ : $x\le4$.`),
        nums(L`Pour $x=1$ puis $x=3$, donne $y$.`, ['$x=1$ :', '$x=3$ :'], [9, 4], L`$y=\frac{23-5}{2}=9$ et $y=\frac{23-15}2=4$`),
      ],
      conclusion: L`Deux façons : $(1,9)$ et $(3,4)$.`,
    },
    {
      id: 'or',
      label: 'Défi Or',
      statement: L`Quel est le plus grand montant que l'on ne peut pas payer exactement avec des pièces de 3 F et de 5 F ?`,
      steps: [
        qcm(L`Peut-on payer 7 F ?`, ['Non', 'Oui : 7 = 3 + 3 + 1', 'Oui : 7 = 5 + 2'], 0, L`$y=0$ donne $x=\frac73$ et $y=1$ donne $x=\frac23$ : impossible.`),
        nums(L`Écris 8, 9 et 10 : nombre de pièces de 5 F dans chacun.`, ['8 :', '9 :', '10 :'], [1, 0, 2], L`$8=3+5$, $9=3\times3$, $10=5\times2$`),
        proof(L`Pourquoi tout montant $n\ge8$ est-il payable ?`, L`À partir de trois montants consécutifs payables, on ajoute des pièces de 3 F pour obtenir tous les suivants.`),
      ],
      conclusion: L`Le plus grand montant impossible est 7 F.`,
    },
  ],
}

const numeration: GuideContent = {
  path: 'arithmetique/numeration',
  method: L`$(a_k\dots a_1a_0)_b=a_kb^k+\dots+a_1b+a_0$ avec $0\le a_i<b$. Pour écrire $n$ en base $b$ : divisions successives par $b$, restes lus de bas en haut.`,
  problems: [
    {
      id: 'ex1',
      label: 'Exercice 1',
      statement: L`Écrire $(1101)_2$ en base 10.`,
      steps: [num(L`Calcule $1\times8+1\times4+0\times2+1\times1$.`, 13, L`$8+4+0+1=13$`)],
      conclusion: L`$(1101)_2=13$.`,
    },
    {
      id: 'ex2',
      label: 'Exercice 2',
      statement: L`Écrire 1 000 en base 5.`,
      steps: [
        nums(L`Restes des divisions successives de 1 000 par 5 (dans l'ordre où on les obtient).`, ['', '', '', '', ''], [0, 0, 0, 3, 1], L`$1\,000=5\times200+0$ ; $200=5\times40+0$ ; $40=5\times8+0$ ; $8=5\times1+3$ ; $1=5\times0+1$`),
        num(L`Lis les restes de bas en haut (tape les chiffres).`, 13000, L`$1\,000=(13000)_5$`),
      ],
      conclusion: L`$1\,000=(13000)_5$. Vérification : $625+3\times125=1\,000$ ✓.`,
    },
    {
      id: 'ex3',
      label: 'Exercice 3',
      statement: L`Déterminer la base $b$ telle que $(35)_b+(24)_b=(62)_b$.`,
      steps: [
        fx(L`Écris $(35)_b+(24)_b$ en fonction de $b$.`, '5b+9', L`$(3b+5)+(2b+4)=5b+9$`, { variable: 'b', domain: [7, 12] }),
        num(L`$5b+9=6b+2$ : donne $b$.`, 7, L`$b=7$ (et le plus grand chiffre, 6, est bien $<7$).`),
      ],
      conclusion: L`$b=7$. Vérification : $(35)_7=26$, $(24)_7=18$, $26+18=44=(62)_7$ ✓.`,
    },
    {
      id: 'bronze',
      label: 'Défi Bronze',
      statement: L`Combien de chiffres compte $2^{10}$ écrit en base 2 ?`,
      steps: [num(L`$2^{10}$ s'écrit 1 suivi de combien de zéros ? Donne le nombre total de chiffres.`, 11, L`$2^{10}=(10000000000)_2$ : un 1 suivi de dix 0.`)],
      conclusion: L`11 chiffres.`,
    },
    {
      id: 'argent',
      label: 'Défi Argent',
      statement: L`Quelle est l'écriture en base 2 de $2^n-1$ ?`,
      steps: [
        nums(L`Écris $7=2^3-1$ et $15=2^4-1$ en base 2 (tape les chiffres).`, ['7 :', '15 :'], [111, 1111], L`$7=(111)_2$ et $15=(1111)_2$`),
        qcm(L`En général :`, [L`$n$ chiffres égaux à 1`, L`un 1 suivi de $n$ zéros`, L`$n-1$ chiffres égaux à 1`], 0, L`$2^n-1=2^{n-1}+\dots+2+1$.`),
      ],
      conclusion: L`$2^n-1=(\underbrace{11\dots1}_{n})_2$.`,
    },
    {
      id: 'or',
      label: 'Défi Or',
      statement: L`Déterminer les entiers dont l'écriture décimale est $(ab)$ avec $a\ne0$, et dont l'écriture en base 7 est $(ba)$.`,
      steps: [
        qcm(L`$10a+b=7b+a$ équivaut à…`, [L`$3a=2b$`, L`$2a=3b$`, L`$a=b$`], 0, L`$9a=6b$, soit $3a=2b$.`),
        nums(L`Avec $b\le6$ et $a\ge1$, donne les deux entiers.`, ['', ''], [23, 46], L`$(a,b)=(2,3)$ ou $(4,6)$ : 23 et 46.`, { unordered: true }),
      ],
      conclusion: L`Les entiers sont $23=(32)_7$ et $46=(64)_7$.`,
    },
  ],
}

export const ARITHMETIQUE: GuideContent[] = [division, pgcdPpcm, gauss, premiers, diophantiennes, numeration]
