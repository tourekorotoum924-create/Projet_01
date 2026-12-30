"""Géométrie : chapitre 7 (similitudes indirectes)."""

from scripts.data.common import chapter, lesson, quiz
from scripts.data.common import question as q

C7 = chapter(
    "Chapitre 7 : Similitudes planes indirectes",
    "Écriture complexe z' = a·conj(z) + b, symétries axiales, forme réduite, points fixes et composition.",
    [
        lesson("7.1 Leçon : similitudes directes et indirectes", 30, r"""
SIMILITUDE
Une similitude du plan est une transformation qui multiplie toutes les distances par un même réel $k>0$ (le rapport). Elle conserve les angles géométriques. Elle est directe si elle conserve les angles orientés, indirecte si elle les change en leur opposé.

ÉCRITURE COMPLEXE
• Similitude directe : $z'=az+b$ ($a\neq0$) ; rapport $|a|$ et angle $\arg a$.
• Similitude indirecte : $z'=a\bar z+b$ ($a\neq0$) ; rapport $|a|$.

EXEMPLES FONDAMENTAUX
• Symétrie axiale d'axe $(Ox)$ : $z'=\bar z$.
• Symétrie axiale d'axe passant par $O$ et de direction $\theta$ : $z'=e^{2i\theta}\bar z$.
• Homothétie suivie ou précédée d'une symétrie : $z'=k\,e^{2i\theta}\bar z$.

POINTS FIXES
Pour $z'=a\bar z+b$ avec $|a|\neq1$ : il y a un unique point fixe $\omega=\dfrac{a\bar b+b}{1-|a|^2}$ (obtenu en résolvant $z=a\bar z+b$ avec la conjuguée). Si $|a|=1$ : soit une droite de points fixes (symétrie axiale), soit aucun point fixe (symétrie glissée : symétrie suivie d'une translation parallèle à l'axe).

FORME RÉDUITE
Une similitude indirecte de rapport $k$ et de centre $\Omega$ est la composée de l'homothétie de centre $\Omega$ et de rapport $k$ et de la symétrie par rapport à une droite passant par $\Omega$.

COMPOSITION
Directe $\circ$ directe = directe ; indirecte $\circ$ indirecte = directe ; directe $\circ$ indirecte = indirecte. En particulier, la composée de deux symétries axiales d'axes sécants (angle $\alpha$) est une rotation d'angle $2\alpha$.
"""),
        lesson("7.2 Exemples résolus pas à pas", 25, r"""
EXEMPLE 1 : $z'=i\bar z$
$|a|=1$. Points fixes : avec $z=x+iy$, $i(x-iy)=y+ix$ donc $x=y$ : la droite $y=x$. C'est la symétrie axiale d'axe $y=x$ ($e^{2i\theta}=i$ donne $\theta=\frac\pi4$).

EXEMPLE 2 : $z'=2\bar z+3$
Rapport $|a|=2$. Point fixe : $\omega=\dfrac{2\cdot3+3}{1-4}=-3$. Vérification : $2\overline{(-3)}+3=-3$ ✓. Forme réduite : homothétie de centre $-3$ et de rapport 2 composée avec la symétrie d'axe la droite $(\Omega x)$ parallèle à l'axe réel passant par $-3$, c'est-à-dire l'axe réel.

EXEMPLE 3 : $z'=(1+i)\bar z$
Rapport $\sqrt2$, point fixe $0$. Comme $1+i=\sqrt2\,e^{i\pi/4}=k\,e^{2i\theta}$ avec $\theta=\frac\pi8$ : composée de l'homothétie $(O,\sqrt2)$ et de la symétrie d'axe passant par $O$ de direction $\frac\pi8$.
"""),
        lesson("7.3 Exercices corrigés et défis", 40, r"""
EXERCICE 1 · Niveau facile
Image du point d'affixe $1+2i$ par $z'=\bar z$ puis par $z'=i\bar z$.
Indice 1 : conjuguez d'abord.
—— SOLUTION ——
Par $z'=\bar z$ : $1-2i$. Par $z'=i\bar z$ : $i(1-2i)=i+2=2+i$ (symétrique de $1+2i$ par rapport à la droite $y=x$ ✓).

EXERCICE 2 · Niveau moyen
Nature et éléments de $z'=(1-i)\bar z$.
Indice 1 : module et argument de $1-i$.
—— SOLUTION ——
$1-i=\sqrt2\,e^{-i\pi/4}$ : rapport $\sqrt2$, point fixe $O$ (car $|a|\neq1$ et $b=0$), composée de l'homothétie $(O,\sqrt2)$ et de la symétrie d'axe de direction $-\frac\pi8$.

EXERCICE 3 · Niveau difficile
Déterminer le point fixe de $z'=3\bar z+2-4i$.
Indice 1 : formule $\omega=\dfrac{a\bar b+b}{1-|a|^2}$ avec $a=3$ et $b=2-4i$.
—— SOLUTION ——
$a\bar b+b=3(2+4i)+(2-4i)=8+8i$ et $1-9=-8$ : $\omega=-1-i$. Vérification : $3\overline{(-1-i)}+2-4i=3(-1+i)+2-4i=-1-i$ ✓.

DÉFI BRONZE
Quel est le rapport de $z'=2i\bar z+1$ ?
Indice 1 : $|a|=|2i|$.
—— SOLUTION ——
Rapport 2.

DÉFI ARGENT
Composer la symétrie $s_1$ d'axe $(Ox)$ ($z'=\bar z$) puis la symétrie $s_2$ d'axe $y=x$ ($z'=i\bar z$). Quelle est la nature de $s_2\circ s_1$ ?
Indice 1 : calculez $i\,\overline{\bar z}$.
—— SOLUTION ——
$z''=i\,\overline{\bar z}=iz$ : rotation de centre $O$ et d'angle $\frac\pi2$, soit le double de l'angle $\frac\pi4$ entre les deux axes.
"""),
    ],
    quiz(
        "Examen final du cours de géométrie",
        "Similitudes, coniques, cercles et révisions.",
        [
            q("Quelle est l'écriture complexe de la symétrie par rapport à l'axe $(Ox)$ ?", ["z' = z̄", "z' = −z", "z' = iz̄", "z' = z + 1"], "z' = z̄", "Elle change le signe de la partie imaginaire."),
            q("Quel est le rapport de $z'=(1+i)\\bar z$ ?", ["√2", "2", "1", "1 + i"], "√2", "|1 + i| = √2."),
            q("La composée de deux symétries axiales d'axes sécants formant un angle $\\alpha$ est :", ["une rotation d'angle 2α", "une symétrie", "une translation", "une homothétie"], "une rotation d'angle 2α", "Deux similitudes indirectes composées donnent une directe."),
            q("Quelle est l'excentricité de $\\frac{x^2}{25}+\\frac{y^2}9=1$ ?", ["4/5", "5/4", "3/5", "1"], "4/5", "c = 4 et e = c/a = 4/5."),
            q("Quel est le centre du cercle $(x-2)^2+(y+3)^2=25$ ?", ["(2, −3)", "(−2, 3)", "(2, 3)", "(25, 0)"], "(2, −3)", "On lit les coordonnées avec le signe opposé dans les parenthèses."),
            q("Une similitude indirecte de rapport $\\ne1$ a combien de points fixes ?", ["Un seul", "Aucun", "Une infinité", "Deux"], "Un seul", "ω = (a b̄ + b)/(1 − |a|²) quand |a| ≠ 1."),
            # Banque élargie : 8 questions tirées au hasard à chaque tentative
            {"kind": "number", "question": "Quel est le rapport de la similitude $z'=2\\bar z+1$ ?", "answer": "2", "explanation": "|z′₁ − z′₂| = 2|z₁ − z₂| : le rapport est |2| = 2."},
            {"kind": "number", "question": "Les points fixes de $z'=-\\bar z+4$ forment la droite d'équation $x=c$. Que vaut $c$ ?", "answer": "2", "explanation": "Avec z = x + iy : x + iy = −x + iy + 4, donc x = 2 (y quelconque). C'est une réflexion d'axe x = 2."},
            {"kind": "number", "question": "La symétrie $z'=\\bar z$ envoie $3+2i$ sur $z'$. Quelle est la partie imaginaire de $z'$ ?", "answer": "-2", "explanation": "z′ = 3 − 2i : la symétrie d'axe (Ox) change le signe de la partie imaginaire."},
            {"kind": "number", "question": "$z'=i\\bar z$ envoie $2+i$ sur $z'$. Quelle est la partie réelle de $z'$ ?", "answer": "1", "explanation": "z′ = i(2 − i) = 1 + 2i."},
            q("Une similitude indirecte :", ["conserve les rapports de distances et change les angles orientés en leurs opposés", "conserve les angles orientés", "conserve toujours les distances", "est toujours une rotation"], "conserve les rapports de distances et change les angles orientés en leurs opposés", "Elle multiplie les distances par son rapport k et inverse l'orientation."),
            {"kind": "number", "question": "On compose une similitude indirecte de rapport 3 avec une homothétie de rapport $\\frac12$. Quel est le rapport de la composée ?", "answer": "3/2", "explanation": "Les rapports se multiplient : 3 × 1/2 = 3/2."},
        ],
        time_limit=20,
        max_attempts=2,
    ),
)

EXTRA2 = [C7]
