/**
 * Analyse : Terminale C — énoncés et étapes des exercices et défis du cours (exercices guidés).
 *
 * Fichier source, jamais inclus dans le site : `npm run export:guided` l'écrit dans
 * backend/app/data/guided_exercises.json, servi par l'API aux seuls comptes connectés
 * (GET /api/tutorials/guided/<chemin>). Les exercices tirés au hasard sont dans ../generators/analyse.ts.
 */
import { fx, num, nums, proof, qcm, type GuideContent } from '../types'

const L = String.raw

const limites: GuideContent = {
  path: 'analyse/limites',
  method: L`Forme indéterminée : factoriser, simplifier ou multiplier par la quantité conjuguée. Encadrement : si $g\le f\le h$ et $g,h\to\ell$, alors $f\to\ell$. TVI : $f$ continue qui change de signe sur $[a,b]$ s'annule sur $]a,b[$.`,
  problems: [
    {
      id: 'ex1',
      label: 'Exercice 1',
      statement: L`Calculer $\lim_{x\to+\infty}\left(\sqrt{x+1}-\sqrt x\right)$.`,
      steps: [
        qcm(L`C'est une forme « $\infty-\infty$ ». On multiplie par la quantité conjuguée : $\sqrt{x+1}-\sqrt x=$`, [L`$\dfrac{1}{\sqrt{x+1}+\sqrt x}$`, L`$\dfrac{x}{\sqrt{x+1}+\sqrt x}$`, L`$\sqrt{1}$`], 0, L`$\dfrac{(x+1)-x}{\sqrt{x+1}+\sqrt x}=\dfrac{1}{\sqrt{x+1}+\sqrt x}$`),
        num(L`Le dénominateur tend vers $+\infty$ : limite ?`, 0, L`$\dfrac{1}{\sqrt{x+1}+\sqrt x}\to0$`),
      ],
      conclusion: L`$\lim_{x\to+\infty}\left(\sqrt{x+1}-\sqrt x\right)=0$.`,
    },
    {
      id: 'ex2',
      label: 'Exercice 2',
      statement: L`Calculer $\lim_{x\to1}\dfrac{x^3-1}{x-1}$.`,
      steps: [
        fx(L`Forme « $\frac00$ » : factorise $x^3-1=(x-1)\,Q(x)$. Donne $Q(x)$.`, 'x^2+x+1', L`$x^3-1=(x-1)(x^2+x+1)$`, { label: '$Q(x)=$', hint: L`Cherche $Q(x)=x^2+bx+c$ en développant $(x-1)Q(x)$.` }),
        num(L`Pour $x\ne1$, $\dfrac{x^3-1}{x-1}=Q(x)$. Limite en 1 ?`, 3, L`$Q(1)=1+1+1=3$`),
      ],
      conclusion: L`$\lim_{x\to1}\dfrac{x^3-1}{x-1}=3$.`,
    },
    {
      id: 'ex3',
      label: 'Exercice 3',
      statement: L`Calculer $\lim_{x\to+\infty}\dfrac{2x+\sin x}{x}$.`,
      steps: [
        qcm(L`Comme $-1\le\sin x\le1$, pour $x>0$ :`, [L`$\dfrac{2x-1}{x}\le\dfrac{2x+\sin x}{x}\le\dfrac{2x+1}{x}$`, L`$2x-1\le\dfrac{2x+\sin x}{x}\le2x+1$`, L`$0\le\dfrac{2x+\sin x}{x}\le1$`], 0, L`On ajoute $2x$ puis on divise par $x>0$.`),
        num(L`Les deux bornes $2\mp\frac1x$ tendent vers… ?`, 2, L`$2-\frac1x\to2$ et $2+\frac1x\to2$`),
      ],
      conclusion: L`Par le théorème des gendarmes, la limite vaut $2$.`,
    },
    {
      id: 'bronze',
      label: 'Défi Bronze',
      statement: L`Donner les asymptotes de $f(x)=\dfrac{2x+1}{x-3}$.`,
      steps: [
        num(L`Limite de $f$ en $\pm\infty$ ?`, 2, L`$\dfrac{2x+1}{x-3}\to\dfrac21=2$ : asymptote horizontale $y=2$.`),
        num(L`Valeur interdite (asymptote verticale) ?`, 3, L`$x-3=0\iff x=3$, et le numérateur vaut $7\ne0$ : asymptote verticale $x=3$.`),
      ],
      conclusion: L`Asymptote horizontale $y=2$ et asymptote verticale $x=3$.`,
    },
    {
      id: 'argent',
      label: 'Défi Argent',
      statement: L`Montrer que $x^3-3x+1=0$ a trois solutions dans $[-2,2]$.`,
      steps: [
        nums(L`Calcule $f(-2)$, $f(0)$, $f(1)$ et $f(2)$ pour $f(x)=x^3-3x+1$.`, ['$f(-2)=$', '$f(0)=$', '$f(1)=$', '$f(2)=$'], [-1, 1, -1, 3], L`$f(-2)=-1$, $f(0)=1$, $f(1)=-1$, $f(2)=3$`),
        num(L`Combien de changements de signe vois-tu ?`, 3, L`Sur $]-2,0[$, $]0,1[$ et $]1,2[$ : le TVI donne une solution dans chacun.`),
        proof(L`Pourquoi n'y en a-t-il pas d'autre ?`, L`Un polynôme de degré 3 a au plus 3 racines : ce sont toutes les solutions.`),
      ],
      conclusion: L`L'équation a exactement trois solutions dans $[-2,2]$.`,
    },
  ],
}

const derivation: GuideContent = {
  path: 'analyse/derivation',
  // Valeurs exactes exigées (ln 5, √2, 2π/3…) ; une étape peut faire exception avec { exact: false }
  exact: true,
  method: L`$\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}$ ; $(\sqrt u)'=\frac{u'}{2\sqrt u}$ ; tangente en $a$ : $y=f'(a)(x-a)+f(a)$. Le signe de $f'$ donne les variations.`,
  problems: [
    {
      id: 'ex1',
      label: 'Exercice 1',
      statement: L`Dériver $f(x)=\dfrac{2x+1}{x-3}$.`,
      steps: [
        nums(L`Avec $u=2x+1$ et $v=x-3$ : donne $u'$ et $v'$.`, ["$u'=$", "$v'=$"], [2, 1], L`$u'=2$ et $v'=1$`),
        fx(L`Calcule le numérateur $u'v-uv'$ et simplifie.`, '2(x-3)-(2x+1)', L`$2(x-3)-(2x+1)=-7$`, { label: "$u'v-uv'=$" }),
        fx(L`Donne $f'(x)$.`, '-7/(x-3)^2', L`$f'(x)=\dfrac{-7}{(x-3)^2}$`, { label: "$f'(x)=$", hint: 'Tape -7/(x-3)^2' }),
      ],
      conclusion: L`$f'(x)=\dfrac{-7}{(x-3)^2}$ : $f$ est décroissante sur chaque intervalle de son domaine.`,
    },
    {
      id: 'ex2',
      label: 'Exercice 2',
      statement: L`Dériver $f(x)=\sqrt{x^2+1}$.`,
      steps: [
        fx(L`Avec $u=x^2+1$, donne $u'$.`, '2x', L`$u'=2x$`, { label: "$u'=$" }),
        fx(L`$(\sqrt u)'=\dfrac{u'}{2\sqrt u}$ : donne $f'(x)$ simplifiée.`, 'x/sqrt(x^2+1)', L`$f'(x)=\dfrac{2x}{2\sqrt{x^2+1}}=\dfrac{x}{\sqrt{x^2+1}}$`, { label: "$f'(x)=$", hint: 'Tape x/sqrt(x^2+1)' }),
      ],
      conclusion: L`$f'(x)=\dfrac{x}{\sqrt{x^2+1}}$.`,
    },
    {
      id: 'ex3',
      label: 'Exercice 3',
      statement: L`Équation de la tangente à $f(x)=\dfrac1x$ en $a=2$.`,
      steps: [
        nums(L`Calcule $f(2)$ et $f'(2)$ (avec $f'(x)=-\frac1{x^2}$).`, ['$f(2)=$', "$f'(2)=$"], ['1/2', '-1/4'], L`$f(2)=\frac12$ et $f'(2)=-\frac14$`),
        fx(L`Donne l'équation $y=f'(2)(x-2)+f(2)$ en fonction de $x$.`, '-x/4+1', L`$y=-\frac14(x-2)+\frac12=-\frac x4+1$`, { label: '$y=$' }),
      ],
      conclusion: L`La tangente est $y=-\dfrac x4+1$.`,
    },
    {
      id: 'bronze',
      label: 'Défi Bronze',
      statement: L`Étudier le signe de $f'(x)$ pour $f(x)=x^2-4x+3$ et en déduire le minimum de $f$.`,
      steps: [
        fx(L`Calcule $f'(x)$.`, '2x-4', L`$f'(x)=2x-4$`, { label: "$f'(x)=$" }),
        num(L`Où $f'$ s'annule-t-elle ?`, 2, L`$2x-4=0\iff x=2$ ; $f'<0$ avant, $f'>0$ après.`),
        num(L`Valeur du minimum $f(2)$ ?`, -1, L`$f(2)=4-8+3=-1$`),
      ],
      conclusion: L`$f$ décroît puis croît : son minimum est $f(2)=-1$.`,
    },
    {
      id: 'argent',
      label: 'Défi Argent',
      statement: L`On découpe quatre carrés de côté $x$ aux coins d'une feuille carrée de 12 cm et on plie pour faire une boîte sans couvercle. Quel $x$ maximise le volume ?`,
      steps: [
        fx(L`Exprime le volume $V(x)$ ($0<x<6$).`, 'x(12-2x)^2', L`La base est un carré de côté $12-2x$ et la hauteur vaut $x$ : $V(x)=x(12-2x)^2$.`, { label: '$V(x)=$', domain: [0, 6] }),
        fx(L`Développe et dérive : $V'(x)=\;?$`, '12x^2-96x+144', L`$V(x)=4x^3-48x^2+144x$ donc $V'(x)=12x^2-96x+144=12(x-2)(x-6)$`, { label: "$V'(x)=$", domain: [0, 6] }),
        nums(L`Racines de $V'$ ?`, ['', ''], [2, 6], L`$x=2$ et $x=6$ (hors de $]0,6[$).`, { unordered: true }),
        nums(L`Donne le $x$ optimal et le volume maximal (cm³).`, ['$x=$', '$V=$'], [2, 128], L`$V$ croît puis décroît en 2 : $V(2)=2\times8^2=128$.`),
      ],
      conclusion: L`Volume maximal pour $x=2$ cm : $V(2)=128\ \text{cm}^3$.`,
    },
  ],
}

const lnExp: GuideContent = {
  path: 'analyse/ln-exp',
  // Valeurs exactes exigées (ln 5, √2, 2π/3…) ; une étape peut faire exception avec { exact: false }
  exact: true,
  method: L`$e^a=b\iff a=\ln b$ ($b>0$) ; $\ln$ et $\exp$ sont croissantes. $(\ln u)'=\frac{u'}u$, $(e^u)'=u'e^u$. Croissances comparées : $\frac{e^x}{x}\to+\infty$, $\frac{\ln x}{x}\to0$.`,
  problems: [
    {
      id: 'ex1',
      label: 'Exercice 1',
      statement: L`Résoudre $e^x>5$.`,
      steps: [
        num(L`$e^x=5$ pour $x=\;?$`, 'ln(5)', L`$x=\ln5$`, { hint: 'Tape ln(5).' }),
        qcm(L`$\exp$ est croissante, donc l'ensemble des solutions est…`, [L`$]\ln5,+\infty[$`, L`$]-\infty,\ln5[$`, L`$]5,+\infty[$`], 0, L`$e^x>5=e^{\ln5}\iff x>\ln5$`),
      ],
      conclusion: L`$\mathcal S=\,]\ln5,+\infty[$.`,
    },
    {
      id: 'ex2',
      label: 'Exercice 2',
      statement: L`Dériver $f(x)=\ln(x^2+1)$.`,
      steps: [
        fx(L`Avec $u=x^2+1$, donne $u'$.`, '2x', L`$u'=2x$`, { label: "$u'=$" }),
        fx(L`$(\ln u)'=\dfrac{u'}{u}$ : donne $f'(x)$.`, '2x/(x^2+1)', L`$f'(x)=\dfrac{2x}{x^2+1}$`, { label: "$f'(x)=$" }),
      ],
      conclusion: L`$f'(x)=\dfrac{2x}{x^2+1}$.`,
    },
    {
      id: 'ex3',
      label: 'Exercice 3',
      statement: L`Calculer $\lim_{x\to+\infty}xe^{-x}$.`,
      steps: [
        qcm(L`Réécris $xe^{-x}$ :`, [L`$\dfrac{1}{e^x/x}$`, L`$\dfrac{e^x}{x}$`, L`$x+e^{-x}$`], 0, L`$xe^{-x}=\dfrac x{e^x}=\dfrac1{e^x/x}$`),
        num(L`Comme $\dfrac{e^x}{x}\to+\infty$, la limite vaut…`, 0, L`L'inverse d'une quantité qui tend vers $+\infty$ tend vers 0.`),
      ],
      conclusion: L`$\lim_{x\to+\infty}xe^{-x}=0$.`,
    },
    {
      id: 'bronze',
      label: 'Défi Bronze',
      statement: L`Résoudre $\ln(2x-1)\le0$.`,
      steps: [
        num(L`Condition d'existence : $2x-1>0$, soit $x>\;?$`, '1/2', L`$x>\frac12$`),
        qcm(L`$\ln X\le0\iff$`, [L`$0<X\le1$`, L`$X\le0$`, L`$X\ge1$`], 0, L`$\ln X\le\ln1$ et $\ln$ croissante : $0<X\le1$.`),
        num(L`$2x-1\le1$ donne $x\le\;?$`, 1, L`$x\le1$`),
      ],
      conclusion: L`$\mathcal S=\left]\frac12,1\right]$.`,
    },
    {
      id: 'argent',
      label: 'Défi Argent',
      statement: L`Montrer que $\ln x\le x-1$ pour tout $x>0$.`,
      steps: [
        fx(L`On étudie $g(x)=x-1-\ln x$. Calcule $g'(x)$.`, '1-1/x', L`$g'(x)=1-\frac1x=\frac{x-1}x$`, { label: "$g'(x)=$", domain: [0.2, 4] }),
        num(L`Où $g'$ s'annule-t-elle ?`, 1, L`$g'(1)=0$, $g'<0$ sur $]0,1[$ et $g'>0$ sur $]1,+\infty[$.`),
        num(L`Valeur du minimum $g(1)$ ?`, 0, L`$g(1)=1-1-\ln1=0$`),
      ],
      conclusion: L`$g$ a pour minimum $0$ : $g(x)\ge0$, c'est-à-dire $\ln x\le x-1$ pour tout $x>0$.`,
    },
  ],
}

const integration: GuideContent = {
  path: 'analyse/integration',
  // Valeurs exactes exigées (ln 5, √2, 2π/3…) ; une étape peut faire exception avec { exact: false }
  exact: true,
  method: L`$\int_a^bf=F(b)-F(a)$ avec $F'=f$. Par parties : $\int uv'=[uv]-\int u'v$. Valeur moyenne : $\frac1{b-a}\int_a^bf$. Aire entre $C_f$ et $C_g$ ($f\ge g$) : $\int(f-g)$.`,
  problems: [
    {
      id: 'ex1',
      label: 'Exercice 1',
      statement: L`Calculer $\int_0^2(3x^2-2x)\,dx$.`,
      steps: [
        fx(L`Donne une primitive de $3x^2-2x$.`, 'x^3-x^2', L`$F(x)=x^3-x^2$`, { label: '$F(x)=$', upToConstant: true }),
        num(L`Calcule $F(2)-F(0)$.`, 4, L`$(8-4)-0=4$`),
      ],
      conclusion: L`$\int_0^2(3x^2-2x)\,dx=4$.`,
    },
    {
      id: 'ex2',
      label: 'Exercice 2',
      statement: L`Calculer $\int_0^\pi\sin x\,dx$.`,
      steps: [
        fx(L`Donne une primitive de $\sin x$.`, '-cos(x)', L`$F(x)=-\cos x$`, { label: '$F(x)=$', upToConstant: true }),
        num(L`Calcule $F(\pi)-F(0)$.`, 2, L`$[-\cos x]_0^\pi=1+1=2$`),
      ],
      conclusion: L`$\int_0^\pi\sin x\,dx=2$.`,
    },
    {
      id: 'ex3',
      label: 'Exercice 3',
      statement: L`Calculer $\int_1^e\ln x\,dx$.`,
      steps: [
        qcm(L`Intégration par parties : on choisit…`, [L`$u=\ln x$ et $v'=1$`, L`$u=1$ et $v'=\ln x$`, L`$u=x$ et $v'=\ln x$`], 0, L`$u=\ln x$, $u'=\frac1x$, $v'=1$, $v=x$.`),
        fx(L`En déduire une primitive de $\ln x$.`, 'x ln(x)-x', L`$\int\ln x=x\ln x-\int x\cdot\frac1x=x\ln x-x$`, { label: '$F(x)=$', upToConstant: true, domain: [0.5, 4] }),
        num(L`Calcule $F(e)-F(1)$.`, 1, L`$(e-e)-(0-1)=1$`),
      ],
      conclusion: L`$\int_1^e\ln x\,dx=1$.`,
    },
    {
      id: 'bronze',
      label: 'Défi Bronze',
      statement: L`Valeur moyenne de $x^2$ sur $[0,3]$.`,
      steps: [
        num(L`Calcule $\int_0^3x^2\,dx$.`, 9, L`$\left[\frac{x^3}3\right]_0^3=9$`),
        num(L`Divise par la longueur de l'intervalle.`, 3, L`$\frac13\times9=3$`),
      ],
      conclusion: L`La valeur moyenne vaut $3$.`,
    },
    {
      id: 'argent',
      label: 'Défi Argent',
      statement: L`Aire du domaine limité par $y=2x$ et $y=x^2$.`,
      steps: [
        nums(L`Abscisses des points d'intersection ($x^2=2x$) ?`, ['', ''], [0, 2], L`$x(x-2)=0$ : $x=0$ ou $x=2$.`, { unordered: true }),
        qcm(L`Sur $[0,2]$, quelle courbe est au-dessus ?`, [L`$y=2x$`, L`$y=x^2$`], 0, L`Par exemple en $x=1$ : $2>1$.`),
        num(L`Calcule $\int_0^2(2x-x^2)\,dx$.`, '4/3', L`$\left[x^2-\frac{x^3}3\right]_0^2=4-\frac83=\frac43$`),
      ],
      conclusion: L`L'aire vaut $\frac43$ unité d'aire.`,
    },
  ],
}

const equationsDifferentielles: GuideContent = {
  path: 'analyse/equations-differentielles',
  // Valeurs exactes exigées (ln 5, √2, 2π/3…) ; une étape peut faire exception avec { exact: false }
  exact: true,
  method: L`$y'=ay$ : $y=Ce^{ax}$. $y'=ay+b$ : $y=Ce^{ax}-\frac ba$. $y''+\omega^2y=0$ : $y=A\cos\omega x+B\sin\omega x$. La condition initiale fixe les constantes.`,
  problems: [
    {
      id: 'ex1',
      label: 'Exercice 1',
      statement: L`Résoudre $y'-3y=0$ avec $y(1)=e^3$.`,
      steps: [
        qcm(L`Solutions générales de $y'=3y$ :`, [L`$y=Ce^{3x}$`, L`$y=Ce^{-3x}$`, L`$y=3Ce^{x}$`], 0, L`$y=Ce^{3x}$, $C\in\mathbb R$`),
        num(L`$y(1)=Ce^3=e^3$ : donne $C$.`, 1, L`$C=1$`),
        fx(L`Donne la solution.`, 'e^(3x)', L`$y=e^{3x}$`, { label: '$y(x)=$', domain: [-1, 1] }),
      ],
      conclusion: L`$y=e^{3x}$.`,
    },
    {
      id: 'ex2',
      label: 'Exercice 2',
      statement: L`Résoudre $y'+2y=6$ avec $y(0)=0$.`,
      steps: [
        num(L`Cherche la solution constante $y=k$.`, 3, L`$2k=6$ donc $k=3$.`),
        qcm(L`Solutions générales :`, [L`$y=Ce^{-2x}+3$`, L`$y=Ce^{2x}+3$`, L`$y=Ce^{-2x}+6$`], 0, L`$y=Ce^{-2x}+3$`),
        num(L`$y(0)=0$ : donne $C$.`, -3, L`$C+3=0$ donc $C=-3$.`),
        fx(L`Donne la solution.`, '3-3e^(-2x)', L`$y=3-3e^{-2x}$`, { label: '$y(x)=$', domain: [-1, 1] }),
      ],
      conclusion: L`$y=3-3e^{-2x}$.`,
    },
    {
      id: 'ex3',
      label: 'Exercice 3',
      statement: L`Résoudre $y''+9y=0$ avec $y(0)=0$ et $y'(0)=3$.`,
      steps: [
        qcm(L`Solutions générales ($\omega^2=9$) :`, [L`$y=A\cos3x+B\sin3x$`, L`$y=Ae^{3x}+Be^{-3x}$`, L`$y=A\cos9x+B\sin9x$`], 0, L`$\omega=3$ : $y=A\cos3x+B\sin3x$`),
        nums(L`Avec $y(0)=A$ et $y'(0)=3B$, donne $A$ et $B$.`, ['$A=$', '$B=$'], [0, 1], L`$A=0$ et $3B=3$ donc $B=1$.`),
        fx(L`Donne la solution.`, 'sin(3x)', L`$y=\sin3x$`, { label: '$y(x)=$' }),
      ],
      conclusion: L`$y=\sin3x$.`,
    },
    {
      id: 'bronze',
      label: 'Défi Bronze',
      statement: L`Vérifier que $y=5e^{-x}$ est solution de $y'+y=0$.`,
      steps: [
        fx(L`Calcule $y'$.`, '-5e^(-x)', L`$y'=-5e^{-x}$`, { label: "$y'=$" }),
        fx(L`Calcule $y'+y$.`, '0', L`$y'+y=-5e^{-x}+5e^{-x}=0$ ✓`, { label: "$y'+y=$" }),
      ],
      conclusion: L`$y'+y=0$ : $y=5e^{-x}$ est bien solution.`,
    },
    {
      id: 'argent',
      label: 'Défi Argent',
      statement: L`Un objet à 90 °C est placé dans une pièce à 20 °C. Sa température suit $T'=-k(T-20)$. Après 10 minutes, $T=50$. Trouver $k$.`,
      steps: [
        num(L`Les solutions sont $T(t)=20+Ce^{-kt}$. Avec $T(0)=90$, donne $C$.`, 70, L`$20+C=90$ donc $C=70$ : $T(t)=20+70e^{-kt}$.`),
        num(L`$T(10)=50$ : calcule $e^{-10k}$.`, '3/7', L`$70e^{-10k}=30$ donc $e^{-10k}=\frac37$.`),
        num(L`Déduis-en $k$ (exact ou 4 décimales).`, 'ln(7/3)/10', L`$-10k=\ln\frac37$ donc $k=\dfrac{\ln(7/3)}{10}\approx0{,}0847$.`, { exact: false }),
      ],
      conclusion: L`$k=\dfrac{\ln(7/3)}{10}\approx0{,}0847$ par minute.`,
    },
  ],
}

const etudeFonctions: GuideContent = {
  path: 'analyse/etude-fonctions',
  // Valeurs exactes exigées (ln 5, √2, 2π/3…) ; une étape peut faire exception avec { exact: false }
  exact: true,
  method: L`$f''\ge0$ : $f$ convexe (au-dessus de ses tangentes) ; $f''\le0$ : concave. Asymptote oblique $y=ax+b$ si $f(x)-(ax+b)\to0$.`,
  problems: [
    {
      id: 'ex1',
      label: 'Exercice 1',
      statement: L`Montrer que $\ln$ est concave sur $]0,+\infty[$.`,
      steps: [
        fx(L`Calcule $(\ln x)''$.`, '-1/x^2', L`$(\ln x)'=\frac1x$ et $(\ln x)''=-\frac1{x^2}$`, { label: "$(\\ln x)''=$", domain: [0.3, 4] }),
        qcm(L`Signe de $-\frac1{x^2}$ sur $]0,+\infty[$ :`, ['strictement négatif', 'strictement positif', 'change de signe'], 0, L`$-\frac1{x^2}<0$ : $\ln$ est concave.`),
      ],
      conclusion: L`$(\ln x)''<0$ : $\ln$ est concave sur $]0,+\infty[$.`,
    },
    {
      id: 'ex2',
      label: 'Exercice 2',
      statement: L`Donner l'asymptote oblique de $f(x)=\dfrac{x^2+1}{x}$.`,
      steps: [
        fx(L`Écris $f(x)-x$ simplement.`, '1/x', L`$f(x)=x+\frac1x$ donc $f(x)-x=\frac1x$`, { label: '$f(x)-x=$', domain: [0.3, 4] }),
        num(L`Limite de $\frac1x$ en $\pm\infty$ ?`, 0, L`$\frac1x\to0$`),
      ],
      conclusion: L`La droite $y=x$ est asymptote oblique.`,
    },
    {
      id: 'ex3',
      label: 'Exercice 3',
      statement: L`Montrer que $e^x\ge1+x$ pour tout réel $x$.`,
      steps: [
        fx(L`Calcule $(e^x)''$.`, 'e^x', L`$(e^x)''=e^x>0$ : $\exp$ est convexe.`, { label: "$(e^x)''=$" }),
        fx(L`Tangente à $e^x$ en 0 : $y=\;?$`, '1+x', L`$y=e^0(x-0)+e^0=1+x$`, { label: '$y=$' }),
        proof(L`Conclus.`, L`Une fonction convexe est au-dessus de ses tangentes : $e^x\ge1+x$.`),
      ],
      conclusion: L`$e^x\ge1+x$ pour tout réel $x$.`,
    },
    {
      id: 'bronze',
      label: 'Défi Bronze',
      statement: L`Étudier les variations de $f(x)=x^2e^{-x}$.`,
      steps: [
        fx(L`Calcule $f'(x)$ (dérivée d'un produit).`, '(2x-x^2)e^(-x)', L`$f'(x)=2xe^{-x}-x^2e^{-x}=x(2-x)e^{-x}$`, { label: "$f'(x)=$" }),
        nums(L`Où $f'$ s'annule-t-elle ?`, ['', ''], [0, 2], L`$x=0$ et $x=2$ ; $f'<0$ sur $]-\infty,0[$, $>0$ sur $]0,2[$, $<0$ ensuite.`, { unordered: true }),
        num(L`Calcule $f(2)$ (exact ou approché).`, '4/e^2', L`$f(2)=\frac4{e^2}\approx0{,}541$`, { exact: false }),
        num(L`Limite en $+\infty$ ?`, 0, L`Croissances comparées : $\frac{x^2}{e^x}\to0$.`),
      ],
      conclusion: L`$f$ décroît sur $]-\infty,0]$, croît sur $[0,2]$, décroît sur $[2,+\infty[$ ; $f(0)=0$, $f(2)=\frac4{e^2}$, $\lim_{+\infty}f=0$.`,
    },
    {
      id: 'argent',
      label: 'Défi Argent',
      statement: L`En utilisant la concavité de $\ln$, montrer que $\dfrac{a+b}2\ge\sqrt{ab}$ pour $a,b>0$.`,
      steps: [
        qcm(L`$\ln$ concave : l'image du milieu est au-dessus du milieu des images.`, [L`$\ln\dfrac{a+b}2\ge\dfrac{\ln a+\ln b}2$`, L`$\ln\dfrac{a+b}2\le\dfrac{\ln a+\ln b}2$`, L`$\ln(a+b)=\ln a+\ln b$`], 0, L`Concavité : $\ln\frac{a+b}2\ge\frac12\ln a+\frac12\ln b$.`),
        qcm(L`$\dfrac{\ln a+\ln b}2=$`, [L`$\ln\sqrt{ab}$`, L`$\ln\dfrac{ab}{2}$`, L`$\ln(a+b)$`], 0, L`$\frac12\ln(ab)=\ln\sqrt{ab}$`),
        proof(L`Conclus.`, L`$\ln\frac{a+b}2\ge\ln\sqrt{ab}$ et $\ln$ est croissante : $\frac{a+b}2\ge\sqrt{ab}$.`),
      ],
      conclusion: L`$\dfrac{a+b}2\ge\sqrt{ab}$ : la moyenne arithmétique dépasse la moyenne géométrique.`,
    },
  ],
}

export const ANALYSE: GuideContent[] = [limites, derivation, lnExp, integration, equationsDifferentielles, etudeFonctions]
