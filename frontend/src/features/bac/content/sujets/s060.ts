import { L, choix, nb, nbs, partie, q, sujet } from '../outils'

export const S060 = sujet(60, 'Bac blanc : barycentre à coefficient négatif et parallélogramme, attendre un six (au plus quatre lancers), base trois et pesées, suite uₙ₊₁ = ln(1 + uₙ) et comportement 2/n', 2, [
  partie('Exercice 1', 4, L`Dans un repère orthonormé, on considère $A(0\,;0)$, $B(4\,;0)$, $C(0\,;2)$ et $D$ le barycentre de $(A,-1)$, $(B,1)$, $(C,1)$.`, [
    q('1', 0.5, ['geo.4'], L`Calculer les coordonnées de $D$.`, {
      answer: nbs(['$x_D=$', '$y_D=$'], [4, 2]),
      hints: [L`La somme des coefficients vaut 1.`],
      solution: L`$D=-A+B+C=(4\,;2)$.`,
    }),
    q('2', 0.75, ['geo.4'], L`Démontrer que $ABDC$ est un parallélogramme.`, {
      solution: L`$-\overrightarrow{DA}+\overrightarrow{DB}+\overrightarrow{DC}=\vec0$ donne $\overrightarrow{AD}=\overrightarrow{AB}+\overrightarrow{AC}$ : c'est la règle du parallélogramme.`,
    }),
    q('3', 1, ['geo.4', 'geo.1'], L`Démontrer que, pour tout point $M$, $MB^2+MC^2-MA^2=MD^2+DB^2+DC^2-DA^2$, puis que $MB^2+MC^2-MA^2=MD^2$ ici.`, {
      hints: [L`Écris chaque vecteur en passant par $D$ ; puis calcule $DB^2+DC^2-DA^2$.`],
      solution: L`Le terme croisé vaut $2\overrightarrow{MD}\cdot\left(\overrightarrow{DB}+\overrightarrow{DC}-\overrightarrow{DA}\right)=0$. Ici $DB^2=4$, $DC^2=16$, $DA^2=20$ : la constante est nulle.`,
    }),
    q('4', 0.75, ['geo.4', 'geo.5'], L`Déterminer l'ensemble des points $M$ tels que $MB^2+MC^2-MA^2=9$ ; donner son rayon.`, {
      answer: nb(3),
      hints: [L`Utilise la question 3.`],
      solution: L`$MD^2=9$ : cercle de centre $D$ et de rayon 3.`,
    }),
    q('5', 0.5, ['geo.4', 'geo.5'], L`Déterminer l'ensemble des points $M$ tels que $\left\|-\overrightarrow{MA}+\overrightarrow{MB}+\overrightarrow{MC}\right\|=\left\|\overrightarrow{MB}-\overrightarrow{MC}\right\|$ ; donner son rayon.`, {
      answer: nb('2*sqrt(5)'),
      hints: [L`Le membre de gauche vaut $MD$.`],
      solution: L`$MD=CB=\sqrt{16+4}=2\sqrt5$ : cercle de centre $D$, de rayon $2\sqrt5$, qui passe par $A$ ($DA=2\sqrt5$).`,
    }),
    q('6', 0.5, ['geo.5'], L`Le point $A$ est-il à l'intérieur du cercle de la question 4 ?`, {
      answer: choix(['non', 'oui'], 0),
      hints: [L`Compare $DA$ au rayon.`],
      solution: L`$DA=2\sqrt5\approx4{,}47>3$ : $A$ est à l'extérieur.`,
    }),
  ]),

  partie('Exercice 2', 3, L`Sira lance un dé équilibré jusqu'à obtenir un six, mais au plus quatre fois. On note $X$ le nombre de lancers effectués.`, [
    q('1', 0.5, ['alg.7'], L`Démontrer que $P(X=k)=\left(\frac56\right)^{k-1}\frac16$ pour $k\in\{1,2,3\}$, et que $P(X=4)=\left(\frac56\right)^3$.`, {
      solution: L`$X=k\le3$ : $k-1$ échecs puis un six, lancers indépendants. $X=4$ : les trois premiers lancers ne donnent pas six (le quatrième est fait quoi qu'il arrive).`,
    }),
    q('2', 0.5, ['alg.7', 'alg.4'], L`Vérifier, à l'aide d'une somme géométrique, que la somme de ces probabilités vaut 1.`, {
      solution: L`$\frac16\left(1+\frac56+\frac{25}{36}\right)=\frac16\times\frac{1-(5/6)^3}{1-5/6}=1-\left(\frac56\right)^3$, et on ajoute $\left(\frac56\right)^3$.`,
    }),
    q('3', 0.75, ['alg.7'], L`Calculer $E(X)$.`, {
      answer: nb('671/216'),
      hints: [L`$E(X)=\sum k\,P(X=k)$ avec les probabilités de la question 1.`],
      solution: L`$E(X)=\frac{36+60+75+500}{216}=\frac{671}{216}\approx3{,}11$.`,
    }),
    q('4', 0.5, ['alg.7'], L`Calculer $P(X\ge3)$.`, {
      answer: nb('25/36'),
      hints: [L`Les deux premiers lancers ne donnent pas six.`],
      solution: L`$P(X\ge3)=\left(\frac56\right)^2=\frac{25}{36}$.`,
    }),
    q('5', 0.75, ['alg.7'], L`Sira paie 1 F par lancer et reçoit 10 F si elle obtient un six. Démontrer que son gain $S$ vérifie $E(S)=10\left(1-\left(\frac56\right)^4\right)-E(X)$, et le calculer à $10^{-2}$ près.`, {
      answer: nb('671/324'),
      hints: [L`$S=10Y-X$, où $Y$ vaut 1 si un six apparaît, 0 sinon ; linéarité de l'espérance.`],
      solution: L`Un six apparaît en au plus quatre lancers avec la probabilité $1-\left(\frac56\right)^4$. Par linéarité : $E(S)=10\left(1-\frac{625}{1296}\right)-\frac{671}{216}=\frac{671}{324}\approx2{,}07$ F.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Numération en base trois. On note $N=\overline{c_n\cdots c_1c_0}_3=\sum_{k=0}^nc_k3^k$ avec $c_k\in\{0\,;1\,;2\}$.`, [
    q('1', 0.5, ['arith.7'], L`Écrire 2 026 en base trois.`, {
      hints: [L`$3^6=729$ et $2\times729=1\,458$.`],
      solution: L`$2\,026=2\times729+2\times243+81+1$ : $\overline{2210001}_3$.`,
    }),
    q('2', 0.75, ['arith.7', 'arith.5'], L`Démontrer qu'un entier est congru modulo 2 à la somme de ses chiffres en base trois. Vérifier la parité de 2 026 sur son écriture en base trois.`, {
      solution: L`$3\equiv1\ [2]$, donc $3^k\equiv1$ et $N\equiv\sum c_k\ [2]$. Pour 2 026 : $2+2+1+0+0+0+1=6$, pair : 2 026 est pair.`,
    }),
    q('3', 0.75, ['arith.7', 'arith.5'], L`Démontrer que $N\equiv c_0-c_1+c_2-c_3+\cdots\ [4]$. En déduire le reste de 2 026 dans la division par 4.`, {
      answer: nb(2),
      hints: [L`$3\equiv-1\ [4]$ ; lis les chiffres à partir de la droite.`],
      solution: L`$3^k\equiv(-1)^k\ [4]$. Pour 2 026, de droite à gauche : $1-0+0-0+1-2+2=2$, donc $2\,026\equiv2\ [4]$ ; vérification : $2\,026=4\times506+2$.`,
    }),
    q('4', 1, ['arith.7'], L`Une balance à deux plateaux et quatre masses de 1, 3, 9 et 27 kg. On peut poser les masses sur l'un ou l'autre plateau. En écrivant $N+40$ en base trois avec quatre chiffres, démontrer que tout entier $N$ de 1 à 40 s'écrit $\sum_{k=0}^3e_k3^k$ avec $e_k\in\{-1\,;0\,;1\}$, et en déduire qu'on peut équilibrer tout sac de $N$ kg. Pour un sac de 25 kg, quelle masse faut-il poser sur le plateau du sac ?`, {
      answer: nb(3),
      hints: [L`$40=\overline{1111}_3$ ; pose $e_k=c_k-1$. Puis écris $65$ en base trois.`],
      solution: L`$1\le N\le40$ donne $41\le N+40\le80=\overline{2222}_3$ : $N+40=\sum c_k3^k$ avec quatre chiffres, et $N=\sum(c_k-1)3^k$ car $40=\sum3^k$. Les masses avec $e_k=1$ vont en face du sac, celles avec $e_k=-1$ avec le sac. $65=\overline{2102}_3$ : $25=27-3+1$ ; on pose 27 et 1 kg en face, et 3 kg avec le sac.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $h$ définie sur $]0\,;+\infty[$ par $h(x)=\dfrac1{\ln(1+x)}-\dfrac1x$, et la suite $(u_n)$ définie par $u_0=1$ et $u_{n+1}=\ln(1+u_n)$.`,
    [
      q('A.1', 1, ['ana.6', 'ana.3'], L`En étudiant deux fonctions, démontrer que $x-\dfrac{x^2}2\le\ln(1+x)\le x$ pour tout $x\ge0$.`, {
        hints: [L`Dérive $x-\ln(1+x)$ et $\ln(1+x)-x+\frac{x^2}2$.`],
        solution: L`$\left(x-\ln(1+x)\right)'=\frac x{1+x}\ge0$ et $\left(\ln(1+x)-x+\frac{x^2}2\right)'=\frac{x^2}{1+x}\ge0$ ; les deux fonctions sont nulles en 0, donc positives sur $[0\,;+\infty[$.`,
      }),
      q('A.2', 1, ['ana.6', 'ana.3'], L`Démontrer de même que $\ln(1+x)\le x-\dfrac{x^2}2+\dfrac{x^3}3$ pour $x\ge0$.`, {
        hints: [L`La dérivée de $x-\frac{x^2}2+\frac{x^3}3-\ln(1+x)$ vaut $\frac{x^3}{1+x}$.`],
        solution: L`$1-x+x^2-\frac1{1+x}=\frac{(1-x+x^2)(1+x)-1}{1+x}=\frac{x^3}{1+x}\ge0$, et la fonction est nulle en 0.`,
      }),
      q('A.3', 1, ['ana.1'], L`En écrivant $h(x)=\dfrac{x-\ln(1+x)}{x\ln(1+x)}$, démontrer que $\dfrac12-\dfrac x3\le h(x)\le\dfrac1{2-x}$ pour $0<x<2$, et en déduire la limite de $h$ en 0.`, {
        answer: nb('0.5'),
        hints: [L`Encadre le numérateur avec A.1 et A.2, et le dénominateur avec A.1.`],
        solution: L`$\frac{x^2}2-\frac{x^3}3\le x-\ln(1+x)\le\frac{x^2}2$ et $x^2-\frac{x^3}2\le x\ln(1+x)\le x^2$. D'où $h(x)\ge\frac{x^2/2-x^3/3}{x^2}$ et $h(x)\le\frac{x^2/2}{x^2(1-x/2)}$. Les gendarmes donnent la limite $\frac12$.`,
      }),
      q('A.4', 0.75, ['ana.1'], L`Déterminer la limite de $h$ en $+\infty$.`, {
        answer: nb(0),
        hints: [L`Chacun des deux termes tend vers 0.`],
        solution: L`$\ln(1+x)\to+\infty$ et $x\to+\infty$ : $h\to0$.`,
      }),
      q('A.5', 0.75, ['ana.3'], L`Calculer $h(1)$ à $10^{-3}$ près.`, {
        answer: nb('1/ln(2)-1'),
        hints: [L`Remplace $x$ par 1 dans $h$.`],
        solution: L`$h(1)=\frac1{\ln2}-1\approx0{,}443$.`,
      }),
      q('A.6', 0.5, ['ana.6'], L`Tracer sur $[0\,;2]$ les courbes de $x\mapsto\ln(1+x)$, de $x\mapsto x$ et de $x\mapsto x-\frac{x^2}2$.`, {
        solution: L`Les trois courbes passent par l'origine avec la pente 1 ; celle de $\ln(1+x)$ est comprise entre les deux autres.`,
      }),
      q('B.1', 0.75, ['alg.4'], L`Démontrer par récurrence que $0<u_n\le1$ pour tout $n$.`, {
        solution: L`$u_0=1$. Si $0<u_n\le1$, alors $0<\ln(1+u_n)\le\ln2<1$.`,
      }),
      q('B.2', 0.5, ['alg.4'], L`Démontrer que $(u_n)$ est décroissante.`, {
        solution: L`$u_{n+1}=\ln(1+u_n)\le u_n$ (A.1).`,
      }),
      q('B.3', 1, ['alg.4', 'ana.1'], L`En déduire que $(u_n)$ converge vers 0.`, {
        hints: [L`La limite $\ell$ vérifie $\ln(1+\ell)=\ell$.`],
        solution: L`Décroissante et minorée par 0 : convergente vers $\ell\in[0\,;1]$, avec $\ln(1+\ell)=\ell$. Pour $\ell>0$, $\ln(1+\ell)<\ell$ (car $x-\ln(1+x)$ est strictement croissante, nulle en 0) : $\ell=0$.`,
      }),
      q('C.1', 1, ['alg.4', 'ana.6'], L`Démontrer que $\dfrac1{u_{n+1}}-\dfrac1{u_n}=h(u_n)$, puis que $\dfrac16\le h(u_n)\le1$.`, {
        hints: [L`Applique A.3 avec $0<u_n\le1$.`],
        solution: L`$\frac1{\ln(1+u_n)}-\frac1{u_n}=h(u_n)$. Avec $u_n\in\,]0\,;1]$ : $h(u_n)\ge\frac12-\frac13=\frac16$ et $h(u_n)\le\frac1{2-u_n}\le1$.`,
      }),
      q('C.2', 1, ['alg.4'], L`En sommant, démontrer que $\dfrac1{n+1}\le u_n\le\dfrac6{n+6}$. Donner le majorant obtenu pour $u_{20}$.`, {
        answer: nb('3/13'),
        hints: [L`$\frac1{u_n}-\frac1{u_0}$ est la somme des $h(u_k)$ pour $k<n$.`],
        solution: L`$1+\frac n6\le\frac1{u_n}\le1+n$, d'où l'encadrement. Pour $n=20$ : $u_{20}\le\frac6{26}=\frac3{13}$.`,
      }),
      q('C.3', 0.75, ['alg.4', 'ana.1'], L`On admet que $\dfrac1n\left(\dfrac1{u_n}-1\right)$ a la même limite que $h(u_n)$. En déduire la limite de $nu_n$.`, {
        answer: nb(2),
        hints: [L`$h(u_n)\to\frac12$ car $u_n\to0$.`],
        solution: L`$\frac1{nu_n}-\frac1n\to\frac12$, donc $nu_n\to2$ : $u_n$ se comporte comme $\frac2n$.`,
      }),
    ],
    { 0: 'Partie A : la fonction h', 6: 'Partie B : la suite (uₙ)', 9: 'Partie C : vitesse de convergence' },
  ),
])
