/**
 * Algèbre : Terminale C — énoncés et étapes des exercices et défis du cours (exercices guidés).
 *
 * Fichier source, jamais inclus dans le site : `npm run export:guided` l'écrit dans
 * backend/app/data/guided_exercises.json, servi par l'API aux seuls comptes connectés
 * (GET /api/tutorials/guided/<chemin>). Les exercices tirés au hasard sont dans ../generators/algebre.ts.
 */
import { cplx, fx, num, nums, proof, qcm, type GuideContent } from '../types'

const L = String.raw

const secondDegre: GuideContent = {
  path: 'algebre/second-degre',
  method: L`$\Delta=b^2-4ac$. Si $\Delta>0$ : $x_{1,2}=\dfrac{-b\pm\sqrt\Delta}{2a}$ ; si $\Delta=0$ : $x_0=-\dfrac b{2a}$ ; si $\Delta<0$ : pas de racine réelle. $S=-\dfrac ba$, $P=\dfrac ca$.`,
  problems: [
    {
      id: 'ex1',
      label: 'Exercice 1',
      statement: L`Résoudre $x^2-7x+12=0$.`,
      steps: [
        num(L`Calcule $\Delta$.`, 1, L`$\Delta=(-7)^2-4\times1\times12=49-48=1$`),
        nums(L`Donne les deux racines.`, ['$x_1=$', '$x_2=$'], [3, 4], L`$x=\dfrac{7\pm1}{2}$ : $3$ et $4$.`, { unordered: true }),
      ],
      conclusion: L`Les solutions sont $3$ et $4$ (on vérifie : $3+4=7$ et $3\times4=12$).`,
    },
    {
      id: 'ex2',
      label: 'Exercice 2',
      statement: L`Soient $x_1,x_2$ les racines de $x^2-3x+1=0$. Calculer $x_1^2+x_2^2$ sans calculer les racines.`,
      steps: [
        nums(L`Donne la somme $S=x_1+x_2$ et le produit $P=x_1x_2$.`, ['$S=$', '$P=$'], [3, 1], L`$S=-\dfrac ba=3$ et $P=\dfrac ca=1$.`, { hint: L`$S=-\dfrac ba$ et $P=\dfrac ca$.` }),
        num(L`Utilise $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2$.`, 7, L`$x_1^2+x_2^2=S^2-2P=9-2=7$`),
      ],
      conclusion: L`$x_1^2+x_2^2=7$.`,
    },
    {
      id: 'ex3',
      label: 'Exercice 3',
      statement: L`Déterminer $a$ et $b$ pour que $P(x)=x^3+ax^2+bx-6$ soit divisible par $(x-1)(x-2)$.`,
      steps: [
        num(L`$P(1)=0$ s'écrit $a+b=\;?$`, 5, L`$P(1)=1+a+b-6=0$ donc $a+b=5$.`, { hint: 'Remplace $x$ par 1.' }),
        num(L`$P(2)=0$ s'écrit $4a+2b=-2$, soit $2a+b=\;?$`, -1, L`$P(2)=8+4a+2b-6=0$ donc $2a+b=-1$.`),
        nums(L`Résous le système $\begin{cases}a+b=5\\2a+b=-1\end{cases}$.`, ['$a=$', '$b=$'], [-6, 11], L`En soustrayant : $a=-6$, puis $b=5-a=11$.`, { hint: 'Soustrais la première équation de la seconde.' }),
      ],
      conclusion: L`$a=-6$ et $b=11$ : $P(x)=x^3-6x^2+11x-6=(x-1)(x-2)(x-3)$.`,
    },
    {
      id: 'bronze',
      label: 'Défi Bronze',
      statement: L`Résoudre $x^4-5x^2+4=0$.`,
      steps: [
        nums(L`On pose $X=x^2$ : résous $X^2-5X+4=0$.`, ['$X_1=$', '$X_2=$'], [1, 4], L`$\Delta=25-16=9$ : $X=\dfrac{5\pm3}2$, soit $1$ et $4$.`, { unordered: true }),
        nums(L`Reviens à $x$ : $x^2=1$ ou $x^2=4$. Donne les quatre solutions.`, ['', '', '', ''], [-2, -1, 1, 2], L`$x^2=1\iff x=\pm1$ et $x^2=4\iff x=\pm2$.`, { unordered: true }),
      ],
      conclusion: L`$\mathcal S=\{-2\,;-1\,;1\,;2\}$.`,
    },
    {
      id: 'argent',
      label: 'Défi Argent',
      statement: L`Pour quelles valeurs de $m$ le trinôme $x^2+mx+1$ est-il strictement positif pour tout réel $x$ ?`,
      steps: [
        qcm(L`Le trinôme ($a=1>0$) est strictement positif pour tout $x$ lorsque…`, [L`$\Delta<0$`, L`$\Delta>0$`, L`$\Delta=0$`, L`$\Delta\ge0$`], 0, L`Avec $a>0$, il faut qu'il n'ait aucune racine : $\Delta<0$.`),
        fx(L`Exprime $\Delta$ en fonction de $m$.`, 'm^2-4', L`$\Delta=m^2-4$`, { variable: 'm', label: L`$\Delta=$` }),
        nums(L`$m^2-4<0\iff \alpha<m<\beta$ : donne $\alpha$ et $\beta$.`, [L`$\alpha=$`, L`$\beta=$`], [-2, 2], L`$m^2<4\iff -2<m<2$.`),
      ],
      conclusion: L`Le trinôme est strictement positif pour tout $x$ si et seulement si $-2<m<2$.`,
    },
  ],
}

const complexesAlgebrique: GuideContent = {
  path: 'algebre/complexes-algebrique',
  // Valeurs exactes exigées (ln 5, √2, 2π/3…) ; une étape peut faire exception avec { exact: false }
  exact: true,
  method: L`$i^2=-1$. Pour un quotient, on multiplie haut et bas par le conjugué du dénominateur : $(c+id)(c-id)=c^2+d^2$. Pour une équation en $z$ et $\bar z$, on pose $z=a+ib$ et on identifie parties réelles et imaginaires.`,
  problems: [
    {
      id: 'ex1',
      label: 'Exercice 1',
      statement: L`Calculer $(1+i)^2$ puis $(1+i)^4$.`,
      steps: [
        cplx(L`Calcule $(1+i)^2=1+2i+i^2$.`, 0, 2, L`$(1+i)^2=1+2i-1=2i$`),
        cplx(L`Déduis-en $(1+i)^4=\left((1+i)^2\right)^2$.`, -4, 0, L`$(1+i)^4=(2i)^2=4i^2=-4$`),
      ],
      conclusion: L`$(1+i)^2=2i$ et $(1+i)^4=-4$.`,
    },
    {
      id: 'ex2',
      label: 'Exercice 2',
      statement: L`Écrire $\dfrac{3-4i}{1+2i}$ sous forme algébrique, puis donner son module.`,
      steps: [
        cplx(L`Multiplie le numérateur par le conjugué $1-2i$ : $(3-4i)(1-2i)=\;?$`, -5, -10, L`$(3-4i)(1-2i)=3-6i-4i+8i^2=-5-10i$`, { hint: L`Développe puis remplace $i^2$ par $-1$.` }),
        num(L`Calcule le dénominateur $(1+2i)(1-2i)$.`, 5, L`$(1+2i)(1-2i)=1+4=5$`),
        cplx(L`Donne la forme algébrique du quotient.`, -1, -2, L`$\dfrac{-5-10i}{5}=-1-2i$`),
        num(L`Donne son module.`, 'sqrt(5)', L`$|-1-2i|=\sqrt{1+4}=\sqrt5$`, { hint: L`$|a+ib|=\sqrt{a^2+b^2}$ ; tape sqrt(5) ou √5.` }),
      ],
      conclusion: L`$\dfrac{3-4i}{1+2i}=-1-2i$, de module $\sqrt5$ (on retrouve $\frac{|3-4i|}{|1+2i|}=\frac5{\sqrt5}$).`,
    },
    {
      id: 'ex3',
      label: 'Exercice 3',
      statement: L`Résoudre dans $\mathbb C$ : $z+2\bar z=3+i$.`,
      steps: [
        qcm(L`On pose $z=a+ib$ ($a,b$ réels). Alors $z+2\bar z=$`, [L`$3a-ib$`, L`$3a+3ib$`, L`$3a+ib$`, L`$-a+3ib$`], 0, L`$z+2\bar z=a+ib+2a-2ib=3a-ib$`),
        nums(L`Identifie avec $3+i$ : donne $a$ et $b$.`, ['$a=$', '$b=$'], [1, -1], L`$3a=3$ et $-b=1$ : $a=1$, $b=-1$.`),
      ],
      conclusion: L`$z=1-i$.`,
    },
    {
      id: 'bronze',
      label: 'Défi Bronze',
      statement: L`Résoudre $z^2+z+1=0$.`,
      steps: [
        num(L`Calcule $\Delta$.`, -3, L`$\Delta=1-4=-3<0$`),
        cplx(L`$\Delta=(i\sqrt3)^2$ : donne la racine de partie imaginaire positive $\dfrac{-b+i\sqrt{|\Delta|}}{2a}$.`, '-1/2', 'sqrt(3)/2', L`$z_1=\dfrac{-1+i\sqrt3}2$`, { hint: 'Partie réelle −1/2, partie imaginaire √3/2.' }),
        cplx(L`Donne l'autre racine.`, '-1/2', '-sqrt(3)/2', L`$z_2=\overline{z_1}=\dfrac{-1-i\sqrt3}2$`),
      ],
      conclusion: L`$z=\dfrac{-1\pm i\sqrt3}{2}$ (ce sont $j$ et $\bar j$).`,
    },
    {
      id: 'argent',
      label: 'Défi Argent',
      statement: L`Trouver les racines carrées de $3+4i$ : les $z$ tels que $z^2=3+4i$.`,
      steps: [
        qcm(L`Avec $z=a+ib$ : $z^2=a^2-b^2+2iab$. Le système à résoudre est…`, [L`$a^2-b^2=3$ et $2ab=4$`, L`$a^2+b^2=3$ et $ab=4$`, L`$a^2-b^2=4$ et $2ab=3$`], 0, L`$a^2-b^2=3$ et $2ab=4$ ; de plus $|z|^2=|3+4i|$ donne $a^2+b^2=5$.`),
        nums(L`Avec $a^2-b^2=3$ et $a^2+b^2=5$, calcule $a^2$ et $b^2$.`, ['$a^2=$', '$b^2=$'], [4, 1], L`$2a^2=8$ et $2b^2=2$ : $a^2=4$, $b^2=1$.`),
        cplx(L`$ab>0$ ($2ab=4$) : donne la racine de partie réelle positive.`, 2, 1, L`$a=2$ et $b=1$ : $z=2+i$`),
        cplx(L`Donne l'autre racine.`, -2, -1, L`$z=-2-i$ (l'opposée)`),
      ],
      conclusion: L`Les racines carrées de $3+4i$ sont $2+i$ et $-2-i$ (vérification : $(2+i)^2=4+4i-1=3+4i$ ✓).`,
    },
  ],
}

const complexesExponentielle: GuideContent = {
  path: 'algebre/complexes-exponentielle',
  // Valeurs exactes exigées (ln 5, √2, 2π/3…) ; une étape peut faire exception avec { exact: false }
  exact: true,
  method: L`$z=re^{i\theta}$ avec $r=|z|$, $\cos\theta=\frac ar$, $\sin\theta=\frac br$. Puissances : $(re^{i\theta})^n=r^ne^{in\theta}$. Équation $z^n=Re^{i\alpha}$ : $r=R^{1/n}$ et $\theta=\frac{\alpha+2k\pi}{n}$.`,
  problems: [
    {
      id: 'ex1',
      label: 'Exercice 1',
      statement: L`Écrire $-1+i\sqrt3$ sous forme exponentielle.`,
      steps: [
        num(L`Calcule le module.`, 2, L`$|-1+i\sqrt3|=\sqrt{1+3}=2$`),
        num(L`Donne l'argument $\theta\in\,]-\pi,\pi]$ (tape par ex. 2pi/3).`, '2pi/3', L`$\cos\theta=-\frac12$ et $\sin\theta=\frac{\sqrt3}2$ : $\theta=\frac{2\pi}3$`, { hint: L`$\cos\theta=-\frac12$, $\sin\theta=\frac{\sqrt3}2$ : deuxième quadrant.` }),
      ],
      conclusion: L`$-1+i\sqrt3=2e^{2i\pi/3}$.`,
    },
    {
      id: 'ex2',
      label: 'Exercice 2',
      statement: L`Calculer $(\sqrt3+i)^6$.`,
      steps: [
        nums(L`Écris $\sqrt3+i=re^{i\theta}$ : donne $r$ et $\theta$.`, ['$r=$', L`$\theta=$`], [2, 'pi/6'], L`$\sqrt3+i=2e^{i\pi/6}$`),
        nums(L`Avec Moivre, $(\sqrt3+i)^6=r^6e^{6i\theta}$ : donne $r^6$ et $6\theta$.`, ['$r^6=$', L`$6\theta=$`], [64, 'pi'], L`$(\sqrt3+i)^6=64e^{i\pi}$`),
        cplx(L`Donne la forme algébrique.`, -64, 0, L`$64e^{i\pi}=64\times(-1)=-64$`),
      ],
      conclusion: L`$(\sqrt3+i)^6=-64$.`,
    },
    {
      id: 'ex3',
      label: 'Exercice 3',
      statement: L`Résoudre $z^3=8$.`,
      steps: [
        num(L`Avec $z=re^{i\theta}$ : $r^3=8$. Donne $r$.`, 2, L`$r=2$`),
        qcm(L`Et $3\theta=2k\pi$. Les arguments possibles sont…`, [L`$0,\ \frac{2\pi}3,\ -\frac{2\pi}3$`, L`$0,\ \frac{\pi}3,\ \frac{2\pi}3$`, L`$0,\ \frac{\pi}2,\ \pi$`], 0, L`$\theta=\frac{2k\pi}3$ : $0$, $\frac{2\pi}3$ et $-\frac{2\pi}3$ (modulo $2\pi$).`),
        cplx(L`Écris $2e^{2i\pi/3}$ sous forme algébrique.`, -1, 'sqrt(3)', L`$2e^{2i\pi/3}=2\left(-\frac12+i\frac{\sqrt3}2\right)=-1+i\sqrt3$`),
        cplx(L`Et $2e^{-2i\pi/3}$.`, -1, '-sqrt(3)', L`$2e^{-2i\pi/3}=-1-i\sqrt3$`),
      ],
      conclusion: L`$\mathcal S=\{2\,;\,-1+i\sqrt3\,;\,-1-i\sqrt3\}$.`,
    },
    {
      id: 'bronze',
      label: 'Défi Bronze',
      statement: L`Que vaut $1+j+j^2$ (avec $j=e^{2i\pi/3}$) ? Justifier.`,
      steps: [
        num(L`Calcule $j^3=e^{2i\pi}$.`, 1, L`$j^3=e^{2i\pi}=1$`),
        qcm(L`On factorise $j^3-1=0$ : $j^3-1=(j-1)\times\ldots$`, [L`$(1+j+j^2)$`, L`$(1-j+j^2)$`, L`$(j^2-1)$`, L`$(1+j)$`], 0, L`$j^3-1=(j-1)(1+j+j^2)=0$`),
        proof(L`Conclus : pourquoi le second facteur est-il nul ?`, L`Comme $j\neq1$, le facteur $j-1$ n'est pas nul, donc $1+j+j^2=0$.`),
      ],
      conclusion: L`$1+j+j^2=0$.`,
    },
    {
      id: 'argent',
      label: 'Défi Argent',
      statement: L`Montrer que $\cos3\theta=4\cos^3\theta-3\cos\theta$.`,
      steps: [
        qcm(L`On note $c=\cos\theta$, $s=\sin\theta$. D'après Moivre, $\cos3\theta=\operatorname{Re}\left((c+is)^3\right)=$`, [L`$c^3-3cs^2$`, L`$c^3+3cs^2$`, L`$3c^2s-s^3$`, L`$c^3-s^3$`], 0, L`$(c+is)^3=c^3+3ic^2s-3cs^2-is^3$ : partie réelle $c^3-3cs^2$.`, { hint: L`Développe avec le binôme, $i^2=-1$ et $i^3=-i$.` }),
        fx(L`Remplace $s^2$ par $1-c^2$ : exprime $\cos3\theta$ en fonction de $c$.`, '4c^3-3c', L`$c^3-3c(1-c^2)=4c^3-3c$`, { variable: 'c', domain: [-1, 1], label: L`$\cos3\theta=$` }),
      ],
      conclusion: L`$\cos3\theta=4\cos^3\theta-3\cos\theta$.`,
    },
  ],
}

const suites: GuideContent = {
  path: 'algebre/suites',
  // Valeurs exactes exigées (ln 5, √2, 2π/3…) ; une étape peut faire exception avec { exact: false }
  exact: true,
  method: L`Arithmétique : $u_n=u_0+nr$, somme $=\text{nb de termes}\times\frac{\text{premier}+\text{dernier}}2$. Géométrique : $u_n=u_0q^n$, somme $=u_0\frac{1-q^{N}}{1-q}$ ($N$ termes). Récurrence : initialisation, puis hérédité.`,
  problems: [
    {
      id: 'ex1',
      label: 'Exercice 1',
      statement: L`Suite arithmétique : $u_0=3$, $r=4$. Calculer $u_{10}$ et $u_0+\dots+u_{10}$.`,
      steps: [
        num(L`Calcule $u_{10}=u_0+10r$.`, 43, L`$u_{10}=3+40=43$`),
        num(L`Combien de termes de $u_0$ à $u_{10}$ ?`, 11, L`$11$ termes`),
        num(L`Calcule la somme.`, 253, L`$\dfrac{11(3+43)}{2}=253$`),
      ],
      conclusion: L`$u_{10}=43$ et la somme vaut $253$.`,
    },
    {
      id: 'ex2',
      label: 'Exercice 2',
      statement: L`Suite géométrique : $u_0=2$, $q=3$. Calculer $u_0+\dots+u_5$.`,
      steps: [
        num(L`Combien de termes ?`, 6, L`De $u_0$ à $u_5$ : $6$ termes.`),
        num(L`Calcule $u_0\dfrac{1-q^6}{1-q}$.`, 728, L`$2\cdot\dfrac{1-3^6}{1-3}=2\cdot\dfrac{-728}{-2}=728$`),
      ],
      conclusion: L`$u_0+\dots+u_5=728$.`,
    },
    {
      id: 'ex3',
      label: 'Exercice 3',
      statement: L`Démontrer par récurrence que $3^n\ge2n+1$ pour tout $n\in\mathbb N$.`,
      steps: [
        nums(L`Initialisation ($n=0$) : calcule les deux membres.`, ['$3^0=$', '$2\\times0+1=$'], [1, 1], L`$3^0=1\ge1$ : la propriété est vraie au rang 0.`),
        qcm(L`Hérédité : on suppose $3^n\ge2n+1$. En multipliant cette hypothèse par 3, on obtient $3^{n+1}\ge\ldots$`, [L`$6n+3$`, L`$6n+4$`, L`$9n+3$`], 0, L`$3^{n+1}\ge3(2n+1)=6n+3$`),
        proof(L`Termine : pourquoi $6n+3\ge2(n+1)+1$ ?`, L`$6n+3-(2n+3)=4n\ge0$, donc $3^{n+1}\ge2(n+1)+1$ : la propriété est héréditaire.`),
      ],
      conclusion: L`Initialisée et héréditaire, la propriété $3^n\ge2n+1$ est vraie pour tout $n$.`,
    },
    {
      id: 'bronze',
      label: 'Défi Bronze',
      statement: L`Montrer que $4^n-1$ est divisible par 3 pour tout $n$.`,
      steps: [
        num(L`Initialisation : que vaut $4^0-1$ ?`, 0, L`$4^0-1=0$, divisible par 3.`),
        num(L`Hérédité : $4^{n+1}-1=4(4^n-1)+k$. Que vaut $k$ ?`, 3, L`$4^{n+1}-1=4\cdot4^n-4+3=4(4^n-1)+3$`),
        proof(L`Conclus.`, L`Si $3\mid4^n-1$, alors $3$ divise $4(4^n-1)$ et $3$ : il divise leur somme $4^{n+1}-1$.`),
      ],
      conclusion: L`$4^n-1$ est divisible par 3 pour tout $n\in\mathbb N$.`,
    },
    {
      id: 'argent',
      label: 'Défi Argent',
      statement: L`$u_0=4$ et $u_{n+1}=\dfrac{u_n+2}3$. Exprimer $u_n$ puis donner sa limite.`,
      steps: [
        num(L`Cherche le point fixe $\ell=\dfrac{\ell+2}3$.`, 1, L`$3\ell=\ell+2$ donc $\ell=1$.`),
        nums(L`On pose $v_n=u_n-1$. Alors $v_{n+1}=q\,v_n$ : donne $q$ et $v_0$.`, ['$q=$', '$v_0=$'], ['1/3', 3], L`$v_{n+1}=\dfrac{u_n+2}3-1=\dfrac{u_n-1}3=\dfrac{v_n}3$ et $v_0=3$.`),
        fx(L`Exprime $u_n$ en fonction de $n$.`, '1+3*(1/3)^n', L`$v_n=3\left(\frac13\right)^n$ donc $u_n=1+3^{1-n}$.`, { variable: 'n', domain: [0, 6], label: '$u_n=$' }),
        num(L`Limite de $u_n$ ?`, 1, L`$\left(\frac13\right)^n\to0$ car $0<\frac13<1$ : $u_n\to1$.`),
      ],
      conclusion: L`$u_n=1+3^{1-n}$ et $\lim u_n=1$.`,
    },
  ],
}

const matrices2: GuideContent = {
  path: 'algebre/matrices',
  method: L`$A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ : $\det A=ad-bc$ ; si $\det A\ne0$, $A^{-1}=\dfrac1{\det A}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.`,
  problems: [
    {
      id: 'ex1',
      label: 'Exercice 1',
      statement: L`Inverser $A=\begin{pmatrix}2&1\\1&1\end{pmatrix}$.`,
      steps: [
        num(L`Calcule $\det A$.`, 1, L`$\det A=2\times1-1\times1=1$`),
        nums(L`Donne les coefficients de $A^{-1}=\dfrac1{\det A}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$ (ligne par ligne).`, ['', '', '', ''], [1, -1, -1, 2], L`$A^{-1}=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$`),
      ],
      conclusion: L`$A^{-1}=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$ (on vérifie $AA^{-1}=I$).`,
    },
    {
      id: 'ex2',
      label: 'Exercice 2',
      statement: L`Résoudre $\begin{cases}x+2y=4\\3x+y=7\end{cases}$.`,
      steps: [
        num(L`Calcule le déterminant du système.`, -5, L`$\det=1\times1-2\times3=-5\ne0$`),
        nums(L`Avec Cramer, donne $x$ et $y$.`, ['$x=$', '$y=$'], [2, 1], L`$x=\dfrac{4\cdot1-2\cdot7}{-5}=2$ et $y=\dfrac{1\cdot7-4\cdot3}{-5}=1$`),
      ],
      conclusion: L`$(x,y)=(2\,;1)$. Vérification : $2+2=4$ et $6+1=7$ ✓.`,
    },
    {
      id: 'ex3',
      label: 'Exercice 3',
      statement: L`Montrer par récurrence que $\begin{pmatrix}1&1\\0&1\end{pmatrix}^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}$.`,
      steps: [
        proof(L`Initialisation : vérifie pour $n=1$.`, L`Pour $n=1$, les deux matrices sont égales.`),
        fx(L`Hérédité : calcule le coefficient en haut à droite de $\begin{pmatrix}1&n\\0&1\end{pmatrix}\begin{pmatrix}1&1\\0&1\end{pmatrix}$ en fonction de $n$.`, 'n+1', L`$\begin{pmatrix}1&n\\0&1\end{pmatrix}\begin{pmatrix}1&1\\0&1\end{pmatrix}=\begin{pmatrix}1&1+n\\0&1\end{pmatrix}$`, {
          variable: 'n',
          domain: [0, 10],
          hint: 'Ligne 1 × colonne 2 : 1×1 + n×1.',
        }),
      ],
      conclusion: L`La formule est vraie au rang 1 et héréditaire : elle est vraie pour tout $n\ge1$.`,
    },
    {
      id: 'bronze',
      label: 'Défi Bronze',
      statement: L`La matrice $\begin{pmatrix}1&2\\2&4\end{pmatrix}$ est-elle inversible ?`,
      steps: [
        num(L`Calcule son déterminant.`, 0, L`$\det=1\times4-2\times2=0$`),
        qcm(L`Conclusion :`, ['Elle est inversible', "Elle n'est pas inversible"], 1, L`Un déterminant nul : pas d'inverse (les colonnes sont proportionnelles).`),
      ],
      conclusion: L`Non : $\det=0$.`,
    },
    {
      id: 'argent',
      label: 'Défi Argent',
      statement: L`$M=\begin{pmatrix}1&1\\1&0\end{pmatrix}$. Calculer $M^5$ et reconnaître les nombres.`,
      steps: [
        nums(L`Calcule $M^2$ (coefficients ligne par ligne).`, ['', '', '', ''], [2, 1, 1, 1], L`$M^2=\begin{pmatrix}2&1\\1&1\end{pmatrix}$`),
        nums(L`Continue jusqu'à $M^5$.`, ['', '', '', ''], [8, 5, 5, 3], L`$M^3=\begin{pmatrix}3&2\\2&1\end{pmatrix}$, $M^4=\begin{pmatrix}5&3\\3&2\end{pmatrix}$, $M^5=\begin{pmatrix}8&5\\5&3\end{pmatrix}$`, { hint: L`$M^{k+1}=M^k\times M$ : chaque ligne $(a,b)$ devient $(a+b,a)$.` }),
        qcm(L`Les nombres $1,1,2,3,5,8$ sont…`, ['les termes de la suite de Fibonacci', 'des nombres premiers', 'des puissances de 2'], 0, L`$M^n=\begin{pmatrix}F_{n+1}&F_n\\F_n&F_{n-1}\end{pmatrix}$ (Fibonacci).`),
      ],
      conclusion: L`$M^5=\begin{pmatrix}8&5\\5&3\end{pmatrix}$ : des termes consécutifs de la suite de Fibonacci.`,
    },
  ],
}

const statistiques: GuideContent = {
  path: 'algebre/statistiques',
  method: L`$\bar x=\frac1N\sum x_i$ ; $V=\frac1N\sum(x_i-\bar x)^2$ ; $\sigma=\sqrt V$. Si $y=ax+b$ : $\bar y=a\bar x+b$ et $\sigma_y=|a|\sigma_x$. $r=\dfrac{\operatorname{cov}(x,y)}{\sigma_x\sigma_y}$.`,
  problems: [
    {
      id: 'ex1',
      label: 'Exercice 1',
      statement: L`Moyenne et variance de $12,15,18,15,20$.`,
      steps: [
        num(L`Calcule la moyenne.`, 16, L`$\bar x=\dfrac{80}{5}=16$`),
        num(L`Calcule $\sum(x_i-\bar x)^2$.`, 38, L`$16+1+4+1+16=38$`),
        num(L`Donne la variance.`, 7.6, L`$V=\dfrac{38}5=7{,}6$`),
      ],
      conclusion: L`Moyenne $16$ et variance $7{,}6$.`,
    },
    {
      id: 'ex2',
      label: 'Exercice 2',
      statement: L`Une classe a la note 10 (coefficient 2) et la note 14 (coefficient 3). Moyenne pondérée ?`,
      steps: [
        num(L`Calcule la somme des notes pondérées.`, 62, L`$10\times2+14\times3=20+42=62$`),
        num(L`Divise par la somme des coefficients.`, 12.4, L`$\dfrac{62}{5}=12{,}4$`),
      ],
      conclusion: L`La moyenne pondérée vaut $12{,}4$.`,
    },
    {
      id: 'ex3',
      label: 'Exercice 3',
      statement: L`Une série a pour moyenne 8 et pour écart-type 3. On pose $y=2x+3$. Moyenne et écart-type de $y$ ?`,
      steps: [
        num(L`Calcule $\bar y=2\bar x+3$.`, 19, L`$\bar y=2\times8+3=19$`),
        num(L`Calcule $\sigma_y=|a|\sigma_x$.`, 6, L`$\sigma_y=2\times3=6$ (ajouter 3 ne change pas la dispersion).`),
      ],
      conclusion: L`$\bar y=19$ et $\sigma_y=6$.`,
    },
    {
      id: 'bronze',
      label: 'Défi Bronze',
      statement: L`Quelle est la médiane de $3,9,4,7,5$ ?`,
      steps: [
        nums(L`Range la série dans l'ordre croissant.`, ['', '', '', '', ''], [3, 4, 5, 7, 9], L`$3,4,5,7,9$`),
        num(L`Donne la médiane (la valeur du milieu).`, 5, L`5 valeurs : la 3ᵉ est la médiane, $5$.`),
      ],
      conclusion: L`La médiane vaut $5$.`,
    },
    {
      id: 'argent',
      label: 'Défi Argent',
      statement: L`Série de l'exemple 2 : $(1,2),(2,3),(3,5),(4,6)$. Calculer $r$ et l'interpréter.`,
      steps: [
        num(L`Calcule $\operatorname{cov}(x,y)=\frac1N\sum(x_i-\bar x)(y_i-\bar y)$ (avec $\bar x=2{,}5$, $\bar y=4$).`, 1.75, L`$\frac{3+0{,}5+0{,}5+3}{4}=1{,}75$`),
        nums(L`Calcule $V(x)$ et $V(y)$.`, ['$V(x)=$', '$V(y)=$'], [1.25, 2.5], L`$V(x)=\frac{5}{4}=1{,}25$ et $V(y)=\frac{4+1+1+4}4=2{,}5$`),
        num(L`Déduis-en $r=\dfrac{\operatorname{cov}}{\sqrt{V(x)}\sqrt{V(y)}}$ (3 décimales).`, '1.75/sqrt(1.25*2.5)', L`$r=\dfrac{1{,}75}{\sqrt{1{,}25}\sqrt{2{,}5}}\approx0{,}990$`),
        qcm(L`Interprétation :`, ['Les points sont presque alignés : excellent ajustement affine', 'Il n’y a aucun lien entre x et y', 'y diminue quand x augmente'], 0, L`$r$ est très proche de 1.`),
      ],
      conclusion: L`$r\approx0{,}99$ : les points sont presque alignés, l'ajustement affine est excellent.`,
    },
  ],
}

const variablesAleatoires: GuideContent = {
  path: 'algebre/variables-aleatoires',
  method: L`$E(X)=\sum x_ip_i$, $V(X)=E(X^2)-E(X)^2$, $E(aX+b)=aE(X)+b$, $V(aX+b)=a^2V(X)$. Binomiale : $P(X=k)=\binom nkp^k(1-p)^{n-k}$, $E=np$.`,
  problems: [
    {
      id: 'ex1',
      label: 'Exercice 1',
      statement: L`On lance une pièce équilibrée 4 fois. Probabilité d'obtenir exactement 2 piles ?`,
      steps: [
        num(L`Calcule $\binom42$.`, 6, L`$\binom42=6$`),
        num(L`Calcule $\binom42\left(\frac12\right)^4$.`, '3/8', L`$\dfrac{6}{16}=\dfrac38$`),
      ],
      conclusion: L`La probabilité vaut $\frac38$.`,
    },
    {
      id: 'ex2',
      label: 'Exercice 2',
      statement: L`$X$ prend les valeurs $-1,0,2$ avec les probabilités $0{,}2;\ 0{,}5;\ 0{,}3$. Calculer $E(X)$ et $V(X)$.`,
      steps: [
        num(L`Calcule $E(X)$.`, 0.4, L`$E(X)=-0{,}2+0+0{,}6=0{,}4$`),
        num(L`Calcule $E(X^2)$.`, 1.4, L`$E(X^2)=1\times0{,}2+0+4\times0{,}3=1{,}4$`),
        num(L`Déduis-en $V(X)=E(X^2)-E(X)^2$.`, 1.24, L`$V(X)=1{,}4-0{,}16=1{,}24$`),
      ],
      conclusion: L`$E(X)=0{,}4$ et $V(X)=1{,}24$.`,
    },
    {
      id: 'ex3',
      label: 'Exercice 3',
      statement: L`Avec la variable précédente, calculer $E(3X+1)$ et $V(3X+1)$.`,
      steps: [
        num(L`$E(3X+1)=3E(X)+1$.`, 2.2, L`$3\times0{,}4+1=2{,}2$`),
        num(L`$V(3X+1)=9V(X)$.`, 11.16, L`$9\times1{,}24=11{,}16$`),
      ],
      conclusion: L`$E=2{,}2$ et $V=11{,}16$.`,
    },
    {
      id: 'bronze',
      label: 'Défi Bronze',
      statement: L`Quel est le nombre moyen de succès pour $\mathcal B(20;0{,}5)$ ?`,
      steps: [num(L`Calcule $E(X)=np$.`, 10, L`$20\times0{,}5=10$`)],
      conclusion: L`En moyenne, 10 succès.`,
    },
    {
      id: 'argent',
      label: 'Défi Argent',
      statement: L`On tire 5 fois avec remise dans une urne où la probabilité de succès est $0{,}2$. Probabilité d'au moins un succès ?`,
      steps: [
        num(L`Calcule la probabilité de n'avoir aucun succès, $0{,}8^5$.`, 0.32768, L`$0{,}8^5=0{,}32768$`),
        num(L`Passe à l'événement contraire.`, 0.67232, L`$1-0{,}32768=0{,}67232$`),
      ],
      conclusion: L`$P(\text{au moins un succès})=1-0{,}8^5=0{,}67232$.`,
    },
  ],
}

const matrices3: GuideContent = {
  path: 'algebre/matrices-3x3',
  // Valeurs exactes exigées (ln 5, √2, 2π/3…) ; une étape peut faire exception avec { exact: false }
  exact: true,
  method: L`Sarrus : $\det=aei+bfg+cdh-ceg-afh-bdi$. $\det(kA)=k^3\det A$ pour une matrice 3×3. Inverse d'une diagonale : inverser chaque coefficient.`,
  problems: [
    {
      id: 'ex1',
      label: 'Exercice 1',
      statement: L`Calculer le déterminant de $\begin{pmatrix}1&2&3\\4&5&6\\7&8&9\end{pmatrix}$. Est-elle inversible ?`,
      steps: [
        num(L`Produits descendants $1\cdot5\cdot9+2\cdot6\cdot7+3\cdot4\cdot8$.`, 225, L`$45+84+96=225$`),
        num(L`Produits montants $3\cdot5\cdot7+1\cdot6\cdot8+2\cdot4\cdot9$.`, 225, L`$105+48+72=225$`),
        num(L`Déterminant ?`, 0, L`$\det=225-225=0$`),
        qcm(L`La matrice est-elle inversible ?`, ['Oui', 'Non'], 1, L`$\det=0$ : non (les lignes vérifient $L_3-L_2=L_2-L_1$).`),
      ],
      conclusion: L`$\det=0$ : la matrice n'est pas inversible.`,
    },
    {
      id: 'ex2',
      label: 'Exercice 2',
      statement: L`Résoudre $\begin{cases}x+y=3\\y+z=5\\x+z=4\end{cases}$.`,
      steps: [
        num(L`Additionne les trois équations : que vaut $x+y+z$ ?`, 6, L`$2(x+y+z)=12$ donc $x+y+z=6$.`),
        nums(L`Déduis-en $x$, $y$ et $z$.`, ['$x=$', '$y=$', '$z=$'], [1, 2, 3], L`$z=6-3=3$, $x=6-5=1$, $y=6-4=2$.`),
      ],
      conclusion: L`$(x,y,z)=(1\,;2\,;3)$. Vérification : $1+2=3$, $2+3=5$, $1+3=4$ ✓.`,
    },
    {
      id: 'ex3',
      label: 'Exercice 3',
      statement: L`Montrer que $A=\begin{pmatrix}1&1&0\\0&1&1\\0&0&1\end{pmatrix}$ vérifie $A^n=\begin{pmatrix}1&n&\frac{n(n-1)}2\\0&1&n\\0&0&1\end{pmatrix}$.`,
      steps: [
        nums(L`On écrit $A=I+N$ avec $N=\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix}$. Calcule $N^2$ : donne sa première ligne.`, ['', '', ''], [0, 0, 1], L`$N^2=\begin{pmatrix}0&0&1\\0&0&0\\0&0&0\end{pmatrix}$ et $N^3=0$.`),
        qcm(L`Comme $IN=NI$ et $N^3=0$, le binôme donne $A^n=$`, [L`$I+nN+\frac{n(n-1)}2N^2$`, L`$I+nN+n^2N^2$`, L`$I+N^n$`], 0, L`$A^n=\sum\binom nkN^k=I+nN+\binom n2N^2$`),
        fx(L`Le coefficient en haut à droite de $A^n$ en fonction de $n$ :`, 'n(n-1)/2', L`C'est $\binom n2=\frac{n(n-1)}2$, d'où la matrice annoncée.`, { variable: 'n', domain: [1, 10] }),
      ],
      conclusion: L`$A^n=\begin{pmatrix}1&n&\frac{n(n-1)}2\\0&1&n\\0&0&1\end{pmatrix}$ ; pour $n=3$ : $\begin{pmatrix}1&3&3\\0&1&3\\0&0&1\end{pmatrix}$.`,
    },
    {
      id: 'bronze',
      label: 'Défi Bronze',
      statement: L`$A$ est une matrice 3×3 de déterminant 1. Que vaut $\det(2A)$ ?`,
      steps: [num(L`Chaque ligne est multipliée par 2 : $\det(2A)=2^3\det A$.`, 8, L`$\det(2A)=8\times1=8$`)],
      conclusion: L`$\det(2A)=8$.`,
    },
    {
      id: 'argent',
      label: 'Défi Argent',
      statement: L`Calculer l'inverse de $D=\begin{pmatrix}2&0&0\\0&3&0\\0&0&4\end{pmatrix}$ et son déterminant.`,
      steps: [
        num(L`Déterminant d'une matrice diagonale : produit des coefficients diagonaux.`, 24, L`$\det D=2\times3\times4=24$`),
        nums(L`Coefficients diagonaux de $D^{-1}$.`, ['', '', ''], ['1/2', '1/3', '1/4'], L`$D^{-1}=\begin{pmatrix}\frac12&0&0\\0&\frac13&0\\0&0&\frac14\end{pmatrix}$`),
      ],
      conclusion: L`$\det D=24$ et $D^{-1}=\operatorname{diag}\left(\frac12,\frac13,\frac14\right)$.`,
    },
  ],
}

const loisContinues: GuideContent = {
  path: 'algebre/lois-continues',
  method: L`Uniforme sur $[a,b]$ : $P(c\le X\le d)=\frac{d-c}{b-a}$, $E=\frac{a+b}2$. Exponentielle : $P(X\le t)=1-e^{-\lambda t}$, $E=\frac1\lambda$. Densité : $f\ge0$ et $\int f=1$.`,
  problems: [
    {
      id: 'ex1',
      label: 'Exercice 1',
      statement: L`$X$ suit la loi uniforme sur $[1,5]$. Calculer $P(X>4)$ et $E(X)$.`,
      steps: [
        num(L`$P(X>4)=\dfrac{5-4}{5-1}$.`, '1/4', L`$P(X>4)=\frac14$`),
        num(L`$E(X)=\dfrac{1+5}2$.`, 3, L`$E(X)=3$`),
      ],
      conclusion: L`$P(X>4)=\frac14$ et $E(X)=3$.`,
    },
    {
      id: 'ex2',
      label: 'Exercice 2',
      statement: L`$X$ suit la loi exponentielle de paramètre 2. Calculer $P(X\le1)$ et $E(X)$.`,
      steps: [
        num(L`$P(X\le1)=1-e^{-2\times1}$ (exact ou 4 décimales).`, '1-e^(-2)', L`$P(X\le1)=1-e^{-2}\approx0{,}8647$`),
        num(L`$E(X)=\dfrac1\lambda$.`, 0.5, L`$E(X)=\frac12$`),
      ],
      conclusion: L`$P(X\le1)=1-e^{-2}\approx0{,}8647$ et $E(X)=\frac12$.`,
    },
    {
      id: 'ex3',
      label: 'Exercice 3',
      statement: L`Démontrer l'absence de mémoire de la loi exponentielle : $P_{X>s}(X>s+t)=P(X>t)$.`,
      steps: [
        qcm(L`Pour la loi exponentielle, $P(X>t)=$`, [L`$e^{-\lambda t}$`, L`$1-e^{-\lambda t}$`, L`$\lambda e^{-\lambda t}$`], 0, L`$P(X>t)=1-P(X\le t)=e^{-\lambda t}$`),
        qcm(L`$P_{X>s}(X>s+t)=\dfrac{P(X>s+t)}{P(X>s)}$ car…`, [L`l'événement $X>s+t$ est inclus dans $X>s$`, 'les événements sont indépendants', 'X est continue'], 0, L`$\{X>s+t\}\cap\{X>s\}=\{X>s+t\}$.`),
        proof(L`Termine le calcul.`, L`$\dfrac{e^{-\lambda(s+t)}}{e^{-\lambda s}}=e^{-\lambda t}=P(X>t)$.`),
      ],
      conclusion: L`$P_{X>s}(X>s+t)=P(X>t)$ : la loi exponentielle est sans mémoire.`,
    },
    {
      id: 'bronze',
      label: 'Défi Bronze',
      statement: L`Pour quelle valeur de $k$ la fonction $f(x)=kx$ est-elle une densité sur $[0,2]$ ? Calculer alors $P(X\le1)$.`,
      steps: [
        fx(L`Calcule $\int_0^2kx\,dx$ en fonction de $k$.`, '2k', L`$\left[\frac{kx^2}2\right]_0^2=2k$`, { variable: 'k', domain: [0.1, 3] }),
        num(L`$2k=1$ : donne $k$.`, '1/2', L`$k=\frac12$`),
        num(L`Calcule $P(X\le1)=\int_0^1\frac x2\,dx$.`, '1/4', L`$\left[\frac{x^2}4\right]_0^1=\frac14$`),
      ],
      conclusion: L`$k=\frac12$ et $P(X\le1)=\frac14$.`,
    },
    {
      id: 'argent',
      label: 'Défi Argent',
      statement: L`Calculer la médiane $m$ de la loi exponentielle de paramètre $\lambda$ ($P(X\le m)=\frac12$), puis $E(X)$ pour la densité $\frac x2$ sur $[0,2]$.`,
      steps: [
        qcm(L`$1-e^{-\lambda m}=\frac12$ donne $m=$`, [L`$\dfrac{\ln2}{\lambda}$`, L`$\lambda\ln2$`, L`$\dfrac1{2\lambda}$`, L`$\dfrac{\ln\lambda}2$`], 0, L`$e^{-\lambda m}=\frac12$ donc $\lambda m=\ln2$ et $m=\dfrac{\ln2}\lambda$ (inférieure à la moyenne $\frac1\lambda$).`),
        num(L`Calcule $E(X)=\int_0^2x\cdot\frac x2\,dx$.`, '4/3', L`$\left[\frac{x^3}6\right]_0^2=\frac86=\frac43$`),
      ],
      conclusion: L`$m=\dfrac{\ln2}{\lambda}$ et $E(X)=\frac43$.`,
    },
  ],
}

export const ALGEBRE: GuideContent[] = [secondDegre, complexesAlgebrique, complexesExponentielle, suites, matrices2, statistiques, variablesAleatoires, matrices3, loisContinues]
