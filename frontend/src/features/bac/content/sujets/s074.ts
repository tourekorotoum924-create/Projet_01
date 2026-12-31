import { L, expr, nb, nbs, partie, q, sujet } from '../outils'

export const S074 = sujet(74, 'Bac blanc : matrices des réflexions, a + b = 84 et PGCD 12, cercle passant par trois points, fonction ln((x + 1)/(x − 1)) et sa réciproque', 2, [
  partie('Exercice 1', 4, L`Pour tout réel $\theta$, on note $S_\theta=\begin{pmatrix}\cos2\theta&\sin2\theta\\\sin2\theta&-\cos2\theta\end{pmatrix}$ et $R_\varphi=\begin{pmatrix}\cos\varphi&-\sin\varphi\\\sin\varphi&\cos\varphi\end{pmatrix}$. On admet que $S_\theta$ est la matrice de la réflexion d'axe la droite passant par $O$ et dirigée par $\vec u(\cos\theta\,;\sin\theta)$, et $R_\varphi$ celle de la rotation de centre $O$ et d'angle $\varphi$.`, [
    q('1', 0.75, ['alg.5'], L`Calculer $S_\theta^2$ et interpréter géométriquement le résultat.`, {
      hints: [L`$\cos^22\theta+\sin^22\theta=1$.`],
      solution: L`$S_\theta^2=\begin{pmatrix}\cos^22\theta+\sin^22\theta&\cos2\theta\sin2\theta-\sin2\theta\cos2\theta\\\sin2\theta\cos2\theta-\cos2\theta\sin2\theta&\sin^22\theta+\cos^22\theta\end{pmatrix}=I_2$ : une réflexion appliquée deux fois redonne chaque point.`,
    }),
    q('2', 1, ['alg.5', 'geo.2'], L`Démontrer que $S_\alpha S_\beta=R_{2(\alpha-\beta)}$. Énoncer le résultat géométrique correspondant.`, {
      hints: [L`Utilise $\cos(a-b)=\cos a\cos b+\sin a\sin b$ et $\sin(a-b)=\sin a\cos b-\cos a\sin b$.`],
      solution: L`Coefficient (1,1) : $\cos2\alpha\cos2\beta+\sin2\alpha\sin2\beta=\cos2(\alpha-\beta)$ ; (1,2) : $\cos2\alpha\sin2\beta-\sin2\alpha\cos2\beta=-\sin2(\alpha-\beta)$ ; de même (2,1) $=\sin2(\alpha-\beta)$ et (2,2) $=\cos2(\alpha-\beta)$. La composée de deux réflexions d'axes sécants en $O$ est une rotation de centre $O$ d'angle le double de l'angle des axes.`,
    }),
    q('3', 0.75, ['alg.5'], L`Pour $\theta=\frac\pi6$, écrire $S_\theta$ et déterminer l'image du point $P(2\,;0)$.`, {
      answer: nbs(['$x=$', '$y=$'], [1, 'sqrt(3)']),
      hints: [L`$\cos\frac\pi3=\frac12$, $\sin\frac\pi3=\frac{\sqrt3}2$.`],
      solution: L`$S_{\pi/6}=\begin{pmatrix}\frac12&\frac{\sqrt3}2\\\frac{\sqrt3}2&-\frac12\end{pmatrix}$ ; $S\begin{pmatrix}2\\0\end{pmatrix}=\begin{pmatrix}1\\\sqrt3\end{pmatrix}$.`,
    }),
    q('4', 0.75, ['alg.5'], L`Déterminer $\theta\in[0\,;\pi[$ tel que $S_\theta$ envoie $A(1\,;0)$ sur $B(0\,;1)$. Quel est l'axe de cette réflexion ?`, {
      answer: nb('pi/4'),
      hints: [L`L'image de $A$ est la première colonne de $S_\theta$.`],
      solution: L`Il faut $\cos2\theta=0$ et $\sin2\theta=1$, soit $2\theta=\frac\pi2$ et $\theta=\frac\pi4$ : l'axe est la droite $y=x$.`,
    }),
    q('5', 0.75, ['alg.5'], L`Vérifier que $S_\theta\vec u=\vec u$ et que $S_\theta\vec v=-\vec v$ avec $\vec v(-\sin\theta\,;\cos\theta)$. Interpréter.`, {
      hints: [L`Utilise $\cos2\theta=\cos^2\theta-\sin^2\theta$ et $\sin2\theta=2\sin\theta\cos\theta$.`],
      solution: L`$S_\theta\vec u=\left(\cos2\theta\cos\theta+\sin2\theta\sin\theta\,;\sin2\theta\cos\theta-\cos2\theta\sin\theta\right)=\left(\cos\theta\,;\sin\theta\right)$ (formules de $\cos(2\theta-\theta)$ et $\sin(2\theta-\theta)$). De même $S_\theta\vec v=(\sin\theta\,;-\cos\theta)=-\vec v$. Les vecteurs de l'axe sont conservés, ceux qui lui sont orthogonaux sont changés en leurs opposés.`,
    }),
  ]),

  partie('Exercice 2', 3, L`On cherche les couples d'entiers naturels $(a\,;b)$ avec $a\le b$, $a+b=84$ et $\operatorname{PGCD}(a,b)=12$.`, [
    q('1', 0.75, ['arith.2'], L`En écrivant $a=12a'$ et $b=12b'$, démontrer que $a'+b'=7$ et que $a'$ et $b'$ sont premiers entre eux.`, {
      solution: L`$12(a'+b')=84$, donc $a'+b'=7$. Si $d$ divise $a'$ et $b'$, $12d$ divise $a$ et $b$, donc $12d\le12$ : $d=1$.`,
    }),
    q('2', 1, ['arith.2'], L`Déterminer tous les couples solutions. Combien y en a-t-il ?`, {
      answer: nb(3),
      hints: [L`Teste les couples $(a'\,;7-a')$ avec $a'\le3$ ; 7 est premier.`],
      solution: L`$a'\le b'$ donne $a'\in\{1,2,3\}$ (et $a'\ne0$ car $\operatorname{PGCD}(0,84)=84$). $(1,6)$, $(2,5)$, $(3,4)$ sont premiers entre eux : $(12\,;72)$, $(24\,;60)$, $(36\,;48)$, trois couples.`,
    }),
    q('3', 0.75, ['arith.2'], L`Lequel de ces couples a pour PPCM 120 ? Donner $a$.`, {
      answer: nb(24),
      hints: [L`$\operatorname{PPCM}(a,b)=12a'b'$.`],
      solution: L`$12a'b'=120$ donne $a'b'=10$ : $(2\,;5)$, soit $(24\,;60)$.`,
    }),
    q('4', 0.5, ['arith.2'], L`Démontrer que $\operatorname{PGCD}(a,b)=\operatorname{PGCD}(a,84)$ pour tout couple $(a\,;b)$ avec $a+b=84$.`, {
      solution: L`Un diviseur commun de $a$ et $b$ divise $a+b=84$ ; un diviseur commun de $a$ et 84 divise $84-a=b$. Les deux couples ont les mêmes diviseurs communs, donc le même PGCD.`,
    }),
  ]),

  partie('Exercice 3', 3, L`Dans un repère orthonormé, on considère les points $A(4\,;5)$, $B(-2\,;5)$ et $C(6\,;1)$.`, [
    q('1', 0.75, ['geo.5'], L`Vérifier que $A$, $B$ et $C$ appartiennent au cercle $\Gamma$ d'équation $x^2+y^2-2x-2y-23=0$. Préciser le centre $\Omega$ et le rayon de $\Gamma$ ; donner le rayon.`, {
      answer: nb(5),
      hints: [L`Écris l'équation sous la forme $(x-\alpha)^2+(y-\beta)^2=r^2$.`],
      solution: L`$16+25-8-10-23=0$, $4+25+4-10-23=0$, $36+1-12-2-23=0$. $(x-1)^2+(y-1)^2=25$ : $\Omega(1\,;1)$, rayon 5.`,
    }),
    q('2', 0.75, ['geo.5', 'geo.1'], L`Déterminer la tangente à $\Gamma$ en $A$.`, {
      answer: expr('(32-3x)/4', { label: '$y=$' }),
      hints: [L`Elle est orthogonale à $\overrightarrow{\Omega A}$.`],
      solution: L`$\overrightarrow{\Omega A}(3\,;4)$ : $M(x\,;y)$ est sur la tangente si $3(x-4)+4(y-5)=0$, soit $3x+4y=32$.`,
    }),
    q('3', 0.75, ['geo.5'], L`Pour quelles valeurs de $k$ la droite $D_k$ d'équation $x-y+k=0$ est-elle tangente à $\Gamma$ ?`, {
      answer: nbs(['$k=$', '$k=$'], ['5*sqrt(2)', '-5*sqrt(2)'], true),
      hints: [L`Une droite est tangente au cercle quand sa distance au centre vaut le rayon.`],
      solution: L`$d(\Omega,D_k)=\frac{|1-1+k|}{\sqrt2}=\frac{|k|}{\sqrt2}=5\iff k=\pm5\sqrt2$.`,
    }),
    q('4', 0.75, ['geo.5', 'geo.1'], L`Une tangente à $\Gamma$ issue de $P(10\,;1)$ touche $\Gamma$ en $T$. Calculer $PT$.`, {
      answer: nb('2*sqrt(14)'),
      hints: [L`Le triangle $P\Omega T$ est rectangle en $T$.`],
      solution: L`$PT^2=P\Omega^2-\Omega T^2=81-25=56$, donc $PT=\sqrt{56}=2\sqrt{14}$.`,
    }),
  ]),

  partie(
    'Problème',
    10,
    L`On considère la fonction $f$ définie par $f(x)=\ln\left(\dfrac{x+1}{x-1}\right)$, et $\mathcal C$ sa courbe dans un repère orthonormé.`,
    [
      q('A.1', 0.5, ['ana.3', 'ana.6'], L`Démontrer que $f$ est définie sur $D=\,]-\infty\,;-1[\,\cup\,]1\,;+\infty[$ et qu'elle est impaire.`, {
        hints: [L`Étudie le signe du quotient, puis calcule $f(-x)$.`],
        solution: L`$\frac{x+1}{x-1}>0\iff x<-1$ ou $x>1$. $D$ est symétrique par rapport à 0, et $f(-x)=\ln\frac{-x+1}{-x-1}=\ln\frac{x-1}{x+1}=-f(x)$.`,
      }),
      q('A.2', 0.5, ['ana.1', 'ana.3'], L`Déterminer les limites de $f$ en $1^+$ et en $+\infty$, et en déduire les asymptotes de $\mathcal C$.`, {
        hints: [L`En $1^+$, le quotient tend vers $+\infty$ ; utilise ensuite l'imparité.`],
        solution: L`En $1^+$ : $\frac{x+1}{x-1}\to+\infty$, $f\to+\infty$. En $+\infty$ : le quotient tend vers 1, $f\to0$. Par imparité, $f\to-\infty$ en $-1^-$ et $f\to0$ en $-\infty$. Asymptotes : $x=1$, $x=-1$ et $y=0$.`,
      }),
      q('A.3', 0.75, ['ana.2', 'ana.3'], L`Démontrer que $f'(x)=-\dfrac2{x^2-1}$ et en déduire les variations de $f$.`, {
        hints: [L`$f(x)=\ln(x+1)-\ln(x-1)$ pour $x>1$ ; pour $x<-1$, écris $f(x)=\ln(-x-1)-\ln(1-x)$.`],
        solution: L`Pour $x>1$ : $f'(x)=\frac1{x+1}-\frac1{x-1}=\frac{-2}{x^2-1}$ ; même calcul pour $x<-1$. $x^2-1>0$ sur $D$ : $f$ est strictement décroissante sur chacun des deux intervalles.`,
      }),
      q('A.4', 0.5, ['ana.2'], L`Déterminer la tangente à $\mathcal C$ au point d'abscisse 2.`, {
        answer: expr('-2*(x-2)/3+ln(3)', { label: '$y=$' }),
        hints: [L`Utilise $y=f'(2)(x-2)+f(2)$.`],
        solution: L`$f(2)=\ln3$ et $f'(2)=-\frac23$ : $y=-\frac23(x-2)+\ln3$.`,
      }),
      q('A.5', 0.5, ['ana.1', 'ana.3'], L`Démontrer que $f$ réalise une bijection de $]1\,;+\infty[$ sur $]0\,;+\infty[$ et exprimer sa bijection réciproque $g$.`, {
        answer: expr('(e^x+1)/(e^x-1)', { domain: [0.5, 3], label: '$g(x)=$' }),
        hints: [L`Résous $y=\ln\frac{x+1}{x-1}$ en $x$, pour $y>0$.`],
        solution: L`$f$ est continue, strictement décroissante, de limites $+\infty$ en $1^+$ et 0 en $+\infty$ : bijection sur $]0\,;+\infty[$. $e^y=\frac{x+1}{x-1}\iff e^y(x-1)=x+1\iff x=\frac{e^y+1}{e^y-1}$.`,
      }),
      q('A.6', 0.5, ['ana.6'], L`Tracer $\mathcal C$ et ses asymptotes.`, {
        solution: L`Deux branches symétriques par rapport à l'origine : sur $]1\,;+\infty[$, la courbe descend de $+\infty$ (le long de $x=1$) vers l'axe des abscisses, en passant par $(2\,;\ln3)$ et $(3\,;\ln2)$ ; sur $]-\infty\,;-1[$, elle part de l'axe des abscisses et plonge vers $-\infty$ le long de $x=-1$.`,
      }),
      q('B.1', 1, ['ana.2', 'ana.6'], L`Pour $x>1$, on pose $u(x)=f(x)-\dfrac2x$. Calculer $u'(x)$ et démontrer que $f(x)>\dfrac2x$ pour tout $x>1$.`, {
        hints: [L`Étudie le signe de $u'$ et la limite de $u$ en $+\infty$.`],
        solution: L`$u'(x)=-\frac2{x^2-1}+\frac2{x^2}=\frac{-2x^2+2(x^2-1)}{x^2(x^2-1)}=\frac{-2}{x^2(x^2-1)}<0$ : $u$ est strictement décroissante, de limite 0 en $+\infty$, donc $u(x)>0$.`,
      }),
      q('B.2', 1, ['ana.2', 'ana.6'], L`De même, démontrer que $f(x)<\dfrac{2x}{x^2-1}$ pour tout $x>1$.`, {
        hints: [L`Pose $v(x)=\frac{2x}{x^2-1}-f(x)$.`],
        solution: L`$v'(x)=\frac{2(x^2-1)-4x^2}{(x^2-1)^2}+\frac2{x^2-1}=\frac{-2x^2-2+2x^2-2}{(x^2-1)^2}=\frac{-4}{(x^2-1)^2}<0$ ; $v\to0$ en $+\infty$, donc $v>0$.`,
      }),
      q('B.3', 0.5, ['ana.1'], L`En déduire la limite de $xf(x)$ quand $x\to+\infty$.`, {
        answer: nb(2),
        hints: [L`Multiplie l'encadrement par $x>0$.`],
        solution: L`$2<xf(x)<\frac{2x^2}{x^2-1}$, et $\frac{2x^2}{x^2-1}\to2$ : par les gendarmes, $xf(x)\to2$.`,
      }),
      q('B.4', 1, ['ana.2', 'ana.6'], L`Affiner B.1 : en étudiant $w(x)=f(x)-\dfrac2x-\dfrac2{3x^3}$ sur $]1\,;+\infty[$, démontrer que $f(x)>\dfrac2x+\dfrac2{3x^3}$ pour tout $x>1$.`, {
        hints: [L`Calcule $w'(x)$ en réduisant au dénominateur $x^4(x^2-1)$, puis utilise la limite de $w$ en $+\infty$.`],
        solution: L`$w'(x)=-\frac2{x^2-1}+\frac2{x^2}+\frac2{x^4}=\frac{-2x^4+2x^2(x^2-1)+2(x^2-1)}{x^4(x^2-1)}=\frac{-2}{x^4(x^2-1)}<0$ : $w$ est strictement décroissante, de limite 0 en $+\infty$, donc $w>0$.`,
      }),
      q('C.1', 0.5, ['ana.2', 'ana.3'], L`On note $g$ la bijection réciproque obtenue en A.5, définie sur $]0\,;+\infty[$. Démontrer que $g(y)=1+\dfrac2{e^y-1}$, puis étudier le sens de variation et les limites de $g$.`, {
        hints: [L`Écris $e^y+1=(e^y-1)+2$.`],
        solution: L`$\frac{e^y+1}{e^y-1}=1+\frac2{e^y-1}$. $y\mapsto e^y-1$ est strictement croissante et positive sur $]0\,;+\infty[$ : $g$ est strictement décroissante, de limite $+\infty$ en $0^+$ et 1 en $+\infty$ (cohérent avec les asymptotes de $\mathcal C$ échangées par la symétrie).`,
      }),
      q('C.2', 1, ['ana.4', 'ana.3'], L`Démontrer que $G(y)=2\ln\left(e^y-1\right)-y$ est une primitive de $g$ sur $]0\,;+\infty[$, puis calculer $\displaystyle\int_{\ln\frac32}^{\ln2}g(y)\,dy$.`, {
        answer: nb('ln(3)'),
        hints: [L`Dérive $G$ et réduis au même dénominateur.`],
        solution: L`$G'(y)=\frac{2e^y}{e^y-1}-1=\frac{e^y+1}{e^y-1}=g(y)$. $G(\ln2)-G\left(\ln\frac32\right)=(0-\ln2)-\left(2\ln\frac12-\ln\frac32\right)=-\ln2+2\ln2+\ln\frac32=\ln3$.`,
      }),
      q('C.3', 1, ['ana.4', 'ana.3'], L`On admet que, $f$ étant décroissante, $\displaystyle\int_3^5f(x)\,dx=5f(5)-3f(3)+\int_{f(5)}^{f(3)}g(y)\,dy$ (découpage d'un rectangle). En déduire $\displaystyle\int_3^5f(x)\,dx$ sous la forme $a\ln3+b\ln2$.`, {
        answer: nb('6*ln(3)-8*ln(2)'),
        hints: [L`Calcule $f(3)$ et $f(5)$, puis utilise C.2.`],
        solution: L`$f(3)=\ln2$, $f(5)=\ln\frac32$ : $5\ln\frac32-3\ln2+\ln3=5\ln3-5\ln2-3\ln2+\ln3=6\ln3-8\ln2\approx1{,}05$.`,
      }),
      q('C.4', 0.75, ['ana.1'], L`Démontrer que l'équation $f(x)=x$ admet une unique solution $r$ dans $]1\,;+\infty[$, et donner $r$ arrondi à $10^{-2}$. Justifier que $g(r)=r$.`, {
        answer: nb('1.54'),
        hints: [L`$x\mapsto f(x)-x$ est strictement décroissante ; calcule-la en 1,5, 1,6, puis affine.`],
        solution: L`$x\mapsto f(x)-x$ est continue, strictement décroissante, de limite $+\infty$ en $1^+$ et $-\infty$ en $+\infty$ : une unique solution. $f(1{,}54)-1{,}54\approx0{,}008>0>-0{,}004\approx f(1{,}545)-1{,}545$ : $r\approx1{,}54$. Et $f(r)=r$ donne $g(r)=g(f(r))=r$.`,
      }),
    ],
    { 0: 'Partie A : étude de f', 6: 'Partie B : un encadrement', 10: 'Partie C : la fonction réciproque' },
  ),
])
