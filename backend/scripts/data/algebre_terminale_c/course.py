"""Cours « Algèbre : Terminale C » : polynômes, nombres complexes, suites. Données pures."""

from scripts.data.algebre_terminale_c.extra import EXTRA
from scripts.data.algebre_terminale_c.extra2 import EXTRA2
from scripts.data.algebre_terminale_c.tutorials import GUIDED_CHAPTERS
from scripts.data.common import chapter, lesson, quiz, validate_modules
from scripts.data.common import question as q
from scripts.data.tutorial_links import apply_tutorials, problems, with_guided

C1 = chapter(
    "Chapitre 1 : Polynômes et équations du second degré",
    "Racines, factorisation, trinôme du second degré, relations entre coefficients et racines.",
    [
        lesson(
            "1.1 Leçon : polynômes et trinôme du second degré",
            25,
            r"""
DÉFINITIONS
Un polynôme P est une expression $P(x)=a_nx^n+\dots+a_1x+a_0$ avec $a_n\neq 0$ ; $n$ est son degré. Un réel $a$ est une racine de P si $P(a)=0$.

THÉORÈME (factorisation)
Si $P(a)=0$, alors il existe un polynôme Q de degré $n-1$ tel que $P(x)=(x-a)\,Q(x)$. Réciproquement, si $(x-a)$ divise $P$, alors $P(a)=0$.

TRINÔME $ax^2+bx+c$ (a ≠ 0), discriminant $\Delta=b^2-4ac$
• $\Delta>0$ : deux racines $x_{1,2}=\dfrac{-b\pm\sqrt{\Delta}}{2a}$.
• $\Delta=0$ : une racine double $x_0=-\dfrac{b}{2a}$.
• $\Delta<0$ : aucune racine réelle.

RELATIONS ENTRE COEFFICIENTS ET RACINES (quand elles existent)
Somme $S=x_1+x_2=-\dfrac{b}{a}$ et produit $P=x_1x_2=\dfrac{c}{a}$.
Deux nombres de somme S et de produit P sont les racines de $x^2-Sx+P=0$.

SIGNE DU TRINÔME
Si $\Delta>0$, $ax^2+bx+c$ a le signe de $a$ à l'extérieur des racines et le signe de $-a$ entre les racines. Si $\Delta\le 0$, il a le signe de $a$ (ou s'annule en $x_0$).

À RETENIR
Dès qu'une racine « évidente » apparaît (essayer $\pm1,\pm2,\pm3$), on factorise par $(x-a)$ et on se ramène à un degré plus petit.
""",
        ),
        lesson(
            "1.2 Exemples résolus pas à pas",
            20,
            r"""
EXEMPLE 1 : résoudre $2x^2-5x-3=0$
$\Delta=25+24=49$, donc $x=\dfrac{5\pm7}{4}$ : les solutions sont $3$ et $-\dfrac12$.
Vérification par la somme : $3-\tfrac12=\tfrac52=-\tfrac{b}{a}$ ✓.

EXEMPLE 2 : factoriser $P(x)=x^3-6x^2+11x-6$
Étape 1. $P(1)=1-6+11-6=0$ : 1 est racine.
Étape 2. On écrit $P(x)=(x-1)(x^2+px+q)$ : en développant, $p-1=-6$ donc $p=-5$ et $-q=-6$ donc $q=6$.
Étape 3. $x^2-5x+6=(x-2)(x-3)$. Donc $P(x)=(x-1)(x-2)(x-3)$.

EXEMPLE 3 : pour quelles valeurs de $m$ l'équation $x^2-2mx+m+2=0$ a-t-elle deux racines réelles distinctes ?
On utilise le discriminant réduit : $\Delta'=m^2-(m+2)=m^2-m-2=(m-2)(m+1)$.
Il faut $\Delta'>0$ : $m<-1$ ou $m>2$.
""",
        ),
        lesson(
            "1.3 Exercices corrigés et défis",
            35,
            r"""
EXERCICE 1 · Niveau facile
Résoudre $x^2-7x+12=0$.
Indice 1 : cherchez deux nombres de somme 7 et de produit 12.
Indice 2 : $3+4=7$ et $3\times4=12$.
—— SOLUTION ——
Les solutions sont $3$ et $4$ ($\Delta=49-48=1$, $x=\frac{7\pm1}{2}$).

EXERCICE 2 · Niveau moyen
Soient $x_1,x_2$ les racines de $x^2-3x+1=0$. Calculer $x_1^2+x_2^2$ sans calculer les racines.
Indice 1 : $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2$.
Indice 2 : ici $S=3$ et $P=1$.
—— SOLUTION ——
$x_1^2+x_2^2=S^2-2P=9-2=7$.

EXERCICE 3 · Niveau difficile
Déterminer $a$ et $b$ pour que $P(x)=x^3+ax^2+bx-6$ soit divisible par $(x-1)(x-2)$.
Indice 1 : il faut $P(1)=0$ et $P(2)=0$.
Indice 2 : cela donne un système de deux équations en $a$ et $b$.
—— SOLUTION ——
$P(1)=a+b-5=0$ et $P(2)=4a+2b+2=0$, soit $a+b=5$ et $2a+b=-1$. Donc $a=-6$ et $b=11$ : on retrouve $x^3-6x^2+11x-6$.

DÉFI BRONZE
Résoudre $x^4-5x^2+4=0$.
Indice 1 : posez $X=x^2$.
—— SOLUTION ——
$X^2-5X+4=0$ donne $X=1$ ou $X=4$, donc $x\in\{-2,-1,1,2\}$.

DÉFI ARGENT
Pour quelles valeurs de $m$ le trinôme $x^2+mx+1$ est-il strictement positif pour tout réel $x$ ?
Indice 1 : il faut un discriminant négatif.
—— SOLUTION ——
$\Delta=m^2-4<0$ équivaut à $-2<m<2$.
""",
        ),
    ],
    quiz(
        "Quiz du chapitre 1 : polynômes et second degré",
        "Racines, discriminant, somme et produit.",
        [
            q(
                "Quelle est la somme des racines de $2x^2-6x+1=0$ ?",
                ["3", "-3", "6", "1/2"],
                "3",
                "S = −b/a = 6/2 = 3 (Δ = 28 > 0, les racines existent).",
            ),
            q(
                "Combien de solutions réelles a $x^2-4x+4=0$ ?",
                ["Une (double)", "Deux distinctes", "Aucune", "Quatre"],
                "Une (double)",
                "Δ = 16 − 16 = 0 : racine double x = 2.",
            ),
            q(
                "Si $P(2)=0$, que peut-on affirmer ?",
                ["(x − 2) divise P(x)", "P(x) = 2", "P est de degré 2", "(x + 2) divise P(x)"],
                "(x − 2) divise P(x)",
                "Théorème de factorisation : une racine a donne le facteur (x − a).",
            ),
            q(
                "Quel est le produit des racines de $3x^2-5x-2=0$ ?",
                ["-2/3", "2/3", "5/3", "-5/3"],
                "-2/3",
                "P = c/a = −2/3.",
            ),
            # Banque élargie : 8 questions tirées au hasard à chaque tentative
            {"kind": "number", "question": "Calcule le discriminant de $2x^2-3x-5$.", "answer": "49", "explanation": "Δ = b² − 4ac = 9 + 40 = 49."},
            {"kind": "number", "question": "Quelle est la plus grande racine de $x^2-7x+10=0$ ?", "answer": "5", "explanation": "Δ = 49 − 40 = 9 : racines (7 − 3)/2 = 2 et (7 + 3)/2 = 5."},
            {"kind": "number", "question": "Quelle est la valeur minimale de $x^2-6x+11$ pour $x$ réel ?", "answer": "2", "explanation": "x² − 6x + 11 = (x − 3)² + 2 : le minimum vaut 2, atteint en x = 3."},
            {"kind": "number", "question": "Pour quelle valeur de $m$ l'équation $x^2+4x+m=0$ a-t-elle une racine double ?", "answer": "4", "explanation": "Racine double si Δ = 16 − 4m = 0, soit m = 4 (racine −2)."},
            {"kind": "number", "question": "On sait que 1 est racine de $x^3-6x^2+11x-6$. Quelle est la somme des deux autres racines ?", "answer": "5", "explanation": "x³ − 6x² + 11x − 6 = (x − 1)(x² − 5x + 6) : les deux autres racines, 2 et 3, ont pour somme 5."},
            {"kind": "number", "question": "Quel est le reste de la division de $x^3+2x-1$ par $x-2$ ?", "answer": "11", "explanation": "Le reste de la division par x − a vaut P(a) : P(2) = 8 + 4 − 1 = 11."},
            q("Le trinôme $-x^2+2x-3$ est :", ["strictement négatif pour tout réel x", "strictement positif pour tout réel x", "nul pour x = 1", "de signe variable"], "strictement négatif pour tout réel x", "Δ = 4 − 12 = −8 < 0 : le trinôme garde le signe de a = −1."),
            {"kind": "number", "question": "Combien de solutions réelles a l'équation $x^4-5x^2+4=0$ ?", "answer": "4", "explanation": "Avec X = x² : X² − 5X + 4 = 0 donne X = 1 ou X = 4, d'où x = ±1 et x = ±2."},
        ],
    ),
)

C2 = chapter(
    "Chapitre 2 : Nombres complexes (forme algébrique)",
    "Le nombre i, conjugué, module, inverse et équations du second degré à discriminant négatif.",
    [
        lesson(
            "2.1 Leçon : forme algébrique",
            25,
            r"""
DÉFINITION
On introduit un nombre $i$ tel que $i^2=-1$. Tout nombre complexe s'écrit de façon unique $z=a+ib$ avec $a,b$ réels : $a=\operatorname{Re}(z)$ est la partie réelle, $b=\operatorname{Im}(z)$ la partie imaginaire.

OPÉRATIONS
On calcule comme avec des réels, en remplaçant $i^2$ par $-1$.
Puissances de $i$ : $i^0=1,\ i^1=i,\ i^2=-1,\ i^3=-i,\ i^4=1$, puis cela se répète tous les 4.

CONJUGUÉ ET MODULE
Le conjugué de $z=a+ib$ est $\bar z=a-ib$. Le module est $|z|=\sqrt{a^2+b^2}$.
Propriétés : $z\bar z=|z|^2$, $\overline{zz'}=\bar z\,\bar z'$, $|zz'|=|z||z'|$.

INVERSE
Si $z\neq0$, $\dfrac1z=\dfrac{\bar z}{|z|^2}$. Pour diviser, on multiplie haut et bas par le conjugué du dénominateur.

ÉQUATION DU SECOND DEGRÉ À COEFFICIENTS RÉELS
Si $\Delta<0$, l'équation $az^2+bz+c=0$ a deux solutions complexes conjuguées : $z=\dfrac{-b\pm i\sqrt{-\Delta}}{2a}$.
""",
        ),
        lesson(
            "2.2 Exemples résolus pas à pas",
            20,
            r"""
EXEMPLE 1 : produit
$(2+3i)(1-i)=2-2i+3i-3i^2=2+i+3=5+i$.

EXEMPLE 2 : inverse
$\dfrac{1}{3+4i}=\dfrac{3-4i}{(3+4i)(3-4i)}=\dfrac{3-4i}{25}$.

EXEMPLE 3 : équation $z^2+2z+5=0$
$\Delta=4-20=-16$, donc $z=\dfrac{-2\pm4i}{2}=-1\pm2i$.
Vérification : $(-1+2i)^2+2(-1+2i)+5=(1-4i-4)+(-2+4i)+5=0$ ✓.

EXEMPLE 4 : $i^{2026}$
$2026=4\times506+2$, donc $i^{2026}=i^2=-1$.
""",
        ),
        lesson(
            "2.3 Exercices corrigés et défis",
            35,
            r"""
EXERCICE 1 · Niveau facile
Calculer $(1+i)^2$ puis $(1+i)^4$.
Indice 1 : $(1+i)^2=1+2i+i^2$.
Indice 2 : $(1+i)^4=\big((1+i)^2\big)^2$.
—— SOLUTION ——
$(1+i)^2=2i$ et $(1+i)^4=(2i)^2=-4$.

EXERCICE 2 · Niveau moyen
Écrire $\dfrac{3-4i}{1+2i}$ sous forme algébrique, puis donner son module.
Indice 1 : multipliez par le conjugué $1-2i$.
—— SOLUTION ——
$\dfrac{(3-4i)(1-2i)}{5}=\dfrac{3-6i-4i+8i^2}{5}=\dfrac{-5-10i}{5}=-1-2i$. Son module est $\sqrt{1+4}=\sqrt5$ (on retrouve $\frac{|3-4i|}{|1+2i|}=\frac{5}{\sqrt5}$).

EXERCICE 3 · Niveau difficile
Résoudre dans $\mathbb C$ : $z+2\bar z=3+i$.
Indice 1 : posez $z=a+ib$.
Indice 2 : identifiez parties réelles et imaginaires.
—— SOLUTION ——
$a+ib+2a-2ib=3a-ib=3+i$, donc $a=1$ et $b=-1$ : $z=1-i$.

DÉFI BRONZE
Résoudre $z^2+z+1=0$.
Indice 1 : $\Delta=-3$.
—— SOLUTION ——
$z=\dfrac{-1\pm i\sqrt3}{2}$.

DÉFI ARGENT
Trouver les racines carrées de $3+4i$ : les $z$ tels que $z^2=3+4i$.
Indice 1 : posez $z=a+ib$ : $a^2-b^2=3$ et $2ab=4$.
Indice 2 : utilisez aussi $|z|^2=|3+4i|=5$, soit $a^2+b^2=5$.
—— SOLUTION ——
$a^2=4$ et $b^2=1$, avec $ab>0$ : $z=2+i$ ou $z=-2-i$.
""",
        ),
    ],
    quiz(
        "Quiz du chapitre 2 : nombres complexes",
        "Calculs sur i, conjugué, module.",
        [
            q(
                "Que vaut $i^{2026}$ ?",
                ["-1", "1", "i", "-i"],
                "-1",
                "2026 = 4×506 + 2, donc i^2026 = i² = −1.",
            ),
            q(
                "Que vaut $(2+i)(2-i)$ ?",
                ["5", "3", "4 + 2i", "4 − 1"],
                "5",
                "z·z̄ = |z|² = 4 + 1 = 5.",
            ),
            q("Quel est le module de $3+4i$ ?", ["5", "7", "25", "√7"], "5", "√(9 + 16) = 5."),
            q(
                "Quelles sont les solutions de $z^2+2z+5=0$ ?",
                ["-1 + 2i et -1 - 2i", "1 + 2i et 1 - 2i", "-1 et -5", "2i et -2i"],
                "-1 + 2i et -1 - 2i",
                "Δ = −16 donc z = (−2 ± 4i)/2 = −1 ± 2i.",
            ),
            # Banque élargie : 8 questions tirées au hasard à chaque tentative
            {"kind": "number", "question": "Quelle est la partie réelle de $(1+2i)^2$ ?", "answer": "-3", "explanation": "(1 + 2i)² = 1 + 4i + 4i² = −3 + 4i."},
            {"kind": "number", "question": "Quelle est la partie imaginaire de $\\frac{1}{i}$ ?", "answer": "-1", "explanation": "1/i = −i/(−i × i) = −i : partie imaginaire −1."},
            {"kind": "number", "question": "Quel est le module de $5-12i$ ?", "answer": "13", "explanation": "|5 − 12i| = √(25 + 144) = √169 = 13."},
            {"kind": "number", "question": "Quelle est la partie réelle de $\\frac{3+i}{1-i}$ ?", "answer": "1", "explanation": "On multiplie par le conjugué : (3 + i)(1 + i)/2 = (2 + 4i)/2 = 1 + 2i."},
            {"kind": "number", "question": "Que vaut $z\\bar z$ pour $z=2-3i$ ?", "answer": "13", "explanation": "z z̄ = |z|² = 4 + 9 = 13."},
            q("Un nombre complexe $z$ est imaginaire pur si et seulement si :", ["Re(z) = 0", "Im(z) = 0", "|z| = 1", "z = z̄"], "Re(z) = 0", "z = iy avec y réel : sa partie réelle est nulle. (z = z̄ caractérise au contraire les réels.)"),
            {"kind": "number", "question": "Quelle est la partie réelle de $(1+i)^4$ ?", "answer": "-4", "explanation": "(1 + i)² = 2i, donc (1 + i)⁴ = (2i)² = −4."},
            {"kind": "number", "question": "On cherche $z=x+iy$ avec $z^2=-9$ et $y>0$. Que vaut $y$ ?", "answer": "3", "explanation": "z² = −9 a pour solutions 3i et −3i ; avec y > 0, z = 3i."},
        ],
    ),
)

C3 = chapter(
    "Chapitre 3 : Nombres complexes (forme trigonométrique et exponentielle)",
    "Argument, forme polaire, formule de Moivre et racines de l'unité.",
    [
        lesson(
            "3.1 Leçon : forme trigonométrique",
            25,
            r"""
ARGUMENT
Dans le plan, le point $M$ d'affixe $z\neq0$ est repéré par $r=|z|$ et par un angle $\theta=\arg(z)$ défini à $2\pi$ près :
$z=r(\cos\theta+i\sin\theta)=r\,e^{i\theta}$.

NOTATION EXPONENTIELLE
$e^{i\theta}=\cos\theta+i\sin\theta$. On a $|e^{i\theta}|=1$, $e^{i\pi}=-1$ (donc $e^{i\pi}+1=0$) et $e^{i\theta}e^{i\theta'}=e^{i(\theta+\theta')}$.

RÈGLES
$\arg(zz')=\arg z+\arg z'$, $\arg\dfrac1z=-\arg z$, $\arg\bar z=-\arg z$ (tout modulo $2\pi$).

FORMULE DE MOIVRE
$(\cos\theta+i\sin\theta)^n=\cos(n\theta)+i\sin(n\theta)$, pour tout entier $n$.

RACINES $n$-IÈMES DE L'UNITÉ
Les solutions de $z^n=1$ sont $z_k=e^{2ik\pi/n}$, pour $k=0,1,\dots,n-1$ ; elles forment un polygone régulier. Pour $n=3$ : $1$, $j=e^{2i\pi/3}=-\tfrac12+i\tfrac{\sqrt3}{2}$ et $j^2$, avec $1+j+j^2=0$.
""",
        ),
        lesson(
            "3.2 Exemples résolus pas à pas",
            20,
            r"""
EXEMPLE 1 : mettre $1+i$ sous forme exponentielle
$|1+i|=\sqrt2$ ; $\cos\theta=\frac{1}{\sqrt2}$ et $\sin\theta=\frac1{\sqrt2}$ donnent $\theta=\frac\pi4$. Donc $1+i=\sqrt2\,e^{i\pi/4}$.

EXEMPLE 2 : calculer $(1+i)^8$
$(1+i)^8=(\sqrt2)^8e^{i8\pi/4}=16\,e^{2i\pi}=16$.

EXEMPLE 3 : résoudre $z^3=-8$
On écrit $-8=8e^{i\pi}$. Les solutions sont $z_k=2e^{i(\pi+2k\pi)/3}$, $k=0,1,2$ : $2e^{i\pi/3}=1+i\sqrt3$, $2e^{i\pi}=-2$ et $2e^{5i\pi/3}=1-i\sqrt3$.
""",
        ),
        lesson(
            "3.3 Exercices corrigés et défis",
            35,
            r"""
EXERCICE 1 · Niveau facile
Écrire $-1+i\sqrt3$ sous forme exponentielle.
Indice 1 : calculez d'abord le module.
Indice 2 : $\cos\theta=-\frac12$ et $\sin\theta=\frac{\sqrt3}2$.
—— SOLUTION ——
Le module vaut 2 et $\theta=\frac{2\pi}3$ : $-1+i\sqrt3=2e^{2i\pi/3}$.

EXERCICE 2 · Niveau moyen
Calculer $(\sqrt3+i)^6$.
Indice 1 : mettez $\sqrt3+i$ sous forme exponentielle.
—— SOLUTION ——
$\sqrt3+i=2e^{i\pi/6}$ donc $(\sqrt3+i)^6=64\,e^{i\pi}=-64$.

EXERCICE 3 · Niveau difficile
Résoudre $z^3=8$.
Indice 1 : $8=8e^{0}$ et les racines sont espacées de $\frac{2\pi}3$.
—— SOLUTION ——
$z=2$, $z=2e^{2i\pi/3}=-1+i\sqrt3$ et $z=2e^{-2i\pi/3}=-1-i\sqrt3$.

DÉFI BRONZE
Que vaut $1+j+j^2$ ? Justifier.
Indice 1 : $j^3=1$, donc $(j-1)(1+j+j^2)=0$.
—— SOLUTION ——
Comme $j\neq1$, on a $1+j+j^2=0$.

DÉFI ARGENT
Montrer que $\cos3\theta=4\cos^3\theta-3\cos\theta$.
Indice 1 : prenez la partie réelle de $(\cos\theta+i\sin\theta)^3$ (Moivre).
Indice 2 : développez, puis remplacez $\sin^2\theta$ par $1-\cos^2\theta$.
—— SOLUTION ——
$\cos3\theta=\cos^3\theta-3\cos\theta\sin^2\theta=\cos^3\theta-3\cos\theta(1-\cos^2\theta)=4\cos^3\theta-3\cos\theta$.
""",
        ),
    ],
    quiz(
        "Quiz du chapitre 3 : forme trigonométrique",
        "Argument, exponentielle, Moivre.",
        [
            q(
                "Quel est un argument de $i$ ?",
                ["π/2", "0", "π", "π/4"],
                "π/2",
                "i est sur l'axe imaginaire positif : i = e^{iπ/2}.",
            ),
            q(
                "Que vaut $\\left(e^{i\\pi/3}\\right)^3$ ?",
                ["-1", "1", "i", "-i"],
                "-1",
                "e^{iπ} = −1.",
            ),
            q("Quel est le module de $1+i\\sqrt3$ ?", ["2", "√3", "4", "1"], "2", "√(1 + 3) = 2."),
            q(
                "Que vaut $\\left(\\cos\\frac\\pi5+i\\sin\\frac\\pi5\\right)^{10}$ ?",
                ["1", "-1", "i", "0"],
                "1",
                "Moivre : cos 2π + i sin 2π = 1.",
            ),
            # Banque élargie : 8 questions tirées au hasard à chaque tentative
            {"kind": "number", "question": "Quel est le module de $-2e^{i\\pi/4}$ ?", "answer": "2", "explanation": "|−2| × |e^{iπ/4}| = 2 × 1 = 2 (le signe moins change l'argument, pas le module)."},
            q("Quel est un argument de $-1-i$ ?", ["−3π/4", "π/4", "3π/4", "−π/4"], "−3π/4", "−1 − i = √2 e^{−3iπ/4} : le point est dans le quart du plan où x < 0 et y < 0."),
            {"kind": "number", "question": "Quel est le module de $(1+i)^{10}$ ?", "answer": "32", "explanation": "|1 + i| = √2, donc |(1 + i)¹⁰| = (√2)¹⁰ = 2⁵ = 32."},
            {"kind": "number", "question": "Que vaut $(1+i)^8$ ?", "answer": "16", "explanation": "1 + i = √2 e^{iπ/4}, donc (1 + i)⁸ = 16 e^{2iπ} = 16."},
            q("Quelle est la forme exponentielle de $-3$ ?", ["3e^{iπ}", "3e^{−iπ/2}", "−3e^{iπ}", "3e^{i0}"], "3e^{iπ}", "Module 3 et argument π : 3e^{iπ} = 3 × (−1) = −3."),
            {"kind": "number", "question": "Que vaut $e^{i\\pi}+1$ ?", "answer": "0", "explanation": "e^{iπ} = cos π + i sin π = −1, donc e^{iπ} + 1 = 0."},
            {"kind": "number", "question": "Quelle est la partie réelle de $e^{i\\pi/3}$ ?", "answer": "1/2", "explanation": "e^{iπ/3} = cos(π/3) + i sin(π/3) = 1/2 + i√3/2."},
            {"kind": "number", "question": "Quelle est la somme des racines cinquièmes de l'unité ?", "answer": "0", "explanation": "C'est une somme géométrique : (1 − ω⁵)/(1 − ω) = 0 avec ω = e^{2iπ/5}."},
        ],
    ),
)

C4 = chapter(
    "Chapitre 4 : Suites numériques et récurrence",
    "Suites arithmétiques et géométriques, raisonnement par récurrence, suites auxiliaires.",
    [
        lesson(
            "4.1 Leçon : suites et récurrence",
            25,
            r"""
SUITE ARITHMÉTIQUE de raison $r$ : $u_{n+1}=u_n+r$, donc $u_n=u_0+nr$.
Somme : $u_0+\dots+u_n=\dfrac{(n+1)(u_0+u_n)}{2}$.

SUITE GÉOMÉTRIQUE de raison $q$ : $u_{n+1}=q\,u_n$, donc $u_n=u_0q^n$.
Somme (si $q\neq1$) : $u_0+\dots+u_n=u_0\dfrac{1-q^{n+1}}{1-q}$.
Limite de $q^n$ : 0 si $|q|<1$ ; $+\infty$ si $q>1$ ; pas de limite si $q\le-1$.

RAISONNEMENT PAR RÉCURRENCE (propriété $\mathcal P(n)$)
1. Initialisation : on vérifie $\mathcal P(n_0)$.
2. Hérédité : on suppose $\mathcal P(n)$ vraie pour un $n\ge n_0$ et on démontre $\mathcal P(n+1)$.
3. Conclusion : $\mathcal P(n)$ est vraie pour tout $n\ge n_0$.

SUITE AUXILIAIRE
Pour $u_{n+1}=au_n+b$ ($a\neq1$), on cherche le point fixe $\ell=a\ell+b$ ; la suite $v_n=u_n-\ell$ est géométrique de raison $a$.
""",
        ),
        lesson(
            "4.2 Exemples résolus pas à pas",
            20,
            r"""
EXEMPLE 1 : montrer par récurrence que $1+2+\dots+n=\dfrac{n(n+1)}2$
Initialisation : pour $n=1$, $1=\frac{1\cdot2}{2}$ ✓.
Hérédité : si la formule est vraie au rang $n$, alors $1+\dots+n+(n+1)=\frac{n(n+1)}2+(n+1)=\frac{(n+1)(n+2)}{2}$ : c'est la formule au rang $n+1$.

EXEMPLE 2 : $u_0=1$ et $u_{n+1}=2u_n+1$
Point fixe : $\ell=2\ell+1$ donc $\ell=-1$. Posons $v_n=u_n+1$ : $v_{n+1}=2v_n$, $v_0=2$, donc $v_n=2^{n+1}$ et $u_n=2^{n+1}-1$.
Vérification : $u_1=3=2^2-1$ ✓.
""",
        ),
        lesson(
            "4.3 Exercices corrigés et défis",
            35,
            r"""
EXERCICE 1 · Niveau facile
Suite arithmétique : $u_0=3$, $r=4$. Calculer $u_{10}$ et $u_0+\dots+u_{10}$.
Indice 1 : $u_{10}=u_0+10r$.
—— SOLUTION ——
$u_{10}=43$ et la somme vaut $\frac{11(3+43)}{2}=253$.

EXERCICE 2 · Niveau moyen
Suite géométrique : $u_0=2$, $q=3$. Calculer $u_0+\dots+u_5$.
Indice 1 : cinq termes après le premier, donc $n=5$.
—— SOLUTION ——
$2\cdot\frac{1-3^6}{1-3}=2\cdot\frac{728}{2}=728$.

EXERCICE 3 · Niveau difficile
Démontrer par récurrence que $3^n\ge2n+1$ pour tout $n\in\mathbb N$.
Indice 1 : à l'hérédité, $3^{n+1}=3\times3^n\ge3(2n+1)$.
—— SOLUTION ——
Initialisation : $1\ge1$. Hérédité : $3^{n+1}\ge6n+3\ge2n+3=2(n+1)+1$. La propriété est donc vraie pour tout $n$.

DÉFI BRONZE
Montrer que $4^n-1$ est divisible par 3 pour tout $n$.
Indice 1 : $4^{n+1}-1=4(4^n-1)+3$.
—— SOLUTION ——
Si $3\mid4^n-1$, alors $3\mid4(4^n-1)+3=4^{n+1}-1$ ; c'est vrai pour $n=0$ ($0$).

DÉFI ARGENT
$u_0=4$ et $u_{n+1}=\dfrac{u_n+2}3$. Exprimer $u_n$ puis donner sa limite.
Indice 1 : point fixe $\ell=\frac{\ell+2}3$ donc $\ell=1$ ; posez $v_n=u_n-1$.
—— SOLUTION ——
$v_{n+1}=\frac{v_n}3$ et $v_0=3$, donc $v_n=3\left(\frac13\right)^n$ et $u_n=1+3^{1-n}$. La limite est 1.
""",
        ),
    ],
    quiz(
        "Quiz du chapitre 4 : suites et récurrence",
        "Suites, récurrence, et révision du second degré.",
        [
            q(
                "Suite arithmétique avec $u_0=5$ et $r=-2$ : que vaut $u_7$ ?",
                ["-9", "-7", "19", "-11"],
                "-9",
                "u_7 = 5 + 7×(−2) = −9.",
            ),
            q(
                "Que vaut $1+2+4+\\dots+2^9$ ?",
                ["1023", "1024", "511", "2047"],
                "1023",
                "(1 − 2^10)/(1 − 2) = 1023.",
            ),
            q(
                "Quelle est la limite de $q^n$ si $|q|<1$ ?",
                ["0", "1", "+∞", "Aucune limite"],
                "0",
                "Une suite géométrique de raison de valeur absolue < 1 tend vers 0.",
            ),
            q(
                "Que vaut $1+2+\\dots+100$ ?",
                ["5050", "5000", "10100", "4950"],
                "5050",
                "100×101/2 = 5050.",
            ),
            q(
                "La somme des racines de $x^2-5x+6=0$ vaut :",
                ["5", "6", "-5", "1"],
                "5",
                "S = −b/a = 5 (racines 2 et 3).",
            ),
            # Banque élargie : 8 questions tirées au hasard à chaque tentative
            {"kind": "number", "question": "Suite géométrique avec $u_0=3$ et $q=2$ : que vaut $u_5$ ?", "answer": "96", "explanation": "u₅ = u₀ × q⁵ = 3 × 32 = 96."},
            {"kind": "number", "question": "Suite arithmétique avec $u_1=4$ et $u_{10}=31$ : quelle est sa raison ?", "answer": "3", "explanation": "u₁₀ = u₁ + 9r, donc 9r = 27 et r = 3."},
            {"kind": "number", "question": "Que vaut $\\lim\\limits_{n\\to+\\infty}\\dfrac{3n+1}{n+2}$ ?", "answer": "3", "explanation": "On factorise par n : (3 + 1/n)/(1 + 2/n) tend vers 3."},
            {"kind": "number", "question": "On pose $u_0=1$ et $u_{n+1}=2u_n+1$. Que vaut $u_4$ ?", "answer": "31", "explanation": "u₁ = 3, u₂ = 7, u₃ = 15, u₄ = 31 (en fait uₙ = 2ⁿ⁺¹ − 1)."},
            q("Une suite croissante et majorée :", ["converge", "diverge vers +∞", "est constante", "est géométrique"], "converge", "Théorème de la limite monotone : croissante et majorée implique convergente."),
            {"kind": "number", "question": "Que vaut la somme $3+7+11+\\dots+39$ ?", "answer": "210", "explanation": "C'est une suite arithmétique de raison 4 : (39 − 3)/4 + 1 = 10 termes, somme 10 × (3 + 39)/2 = 210."},
            {"kind": "number", "question": "La suite définie par $u_{n+1}=\\frac12u_n+3$ converge. Quelle est sa limite ?", "answer": "6", "explanation": "La limite ℓ vérifie ℓ = ℓ/2 + 3, donc ℓ = 6."},
        ],
    ),
)

MODULES = [C1, C2, C3, C4, *EXTRA, *EXTRA2]
# Boutons « Revoir la méthode pas à pas » vers les exercices guidés de chaque chapitre (tutorials.py)
TUTORIALS = with_guided(MODULES, {}, GUIDED_CHAPTERS)
apply_tutorials(MODULES, TUTORIALS)
TOTAL_MINUTES = sum(x["duration"] for m in MODULES for x in m["lessons"])
HOURS = round(TOTAL_MINUTES / 60)

COURSE = {
    "title": "Algèbre : Terminale C",
    "category": "Mathématiques",
    "price": 0,
    "description": f"""Niveau : classe de Terminale C
Durée estimée : environ {HOURS} heures, avec les exercices

Objectifs pédagogiques
• Factoriser des polynômes et exploiter le discriminant, la somme et le produit des racines.
• Calculer avec les nombres complexes (forme algébrique, conjugué, module).
• Utiliser la forme exponentielle, la formule de Moivre et les racines de l'unité.
• Étudier des suites arithmétiques, géométriques et récurrentes, et rédiger une récurrence.
• Calculer avec les matrices 2×2 et résoudre des systèmes linéaires.
• Résumer une série statistique et ajuster un nuage de points par une droite.
• Utiliser les variables aléatoires, l'espérance, la variance et la loi binomiale.
• Calculer avec les matrices 3×3 : déterminant (Sarrus), inverse, systèmes et puissances.
• Utiliser les lois continues : uniforme, exponentielle et normale.

Prérequis : calcul algébrique, équations du premier degré, trigonométrie du collège.

Chaque chapitre contient une leçon, des exemples résolus, des exercices avec indices et solutions masquées, des défis (Bronze, Argent) et un quiz auto-corrigé. Le dernier quiz est chronométré (seuil de réussite : 70 %).""",
}


def validate() -> list[str]:
    return validate_modules(MODULES) + problems(
        [x for m in MODULES for x in m["lessons"]], TUTORIALS
    )
