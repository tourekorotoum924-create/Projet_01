import { useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react"
import katex from "katex"
import "katex/dist/katex.min.css"
import { CASE, versLatex } from "./versLatex"
import "./ClavierMaths.css"

type Props = {
  valeur: string
  onChange: (valeur: string) => void
  onValider: () => void
  onAnnuler: () => void
  /** Texte du bouton de validation */
  libelleValider?: string
}

type Touche = {
  /** Ce qui est affiché sur la touche */
  label: string
  /** Nom lu par les lecteurs d'écran */
  nom?: string
  /** Texte inséré ; □ = case à remplir */
  insere?: string
  action?: "effacer" | "gauche" | "droite" | "valider" | "abc" | "fraction"
  classe?: string
}

const NOMBRES: Touche[] = [
  { label: "7" }, { label: "8" }, { label: "9" }, { label: "(" }, { label: ")" }, { label: "⌫", nom: "Effacer", action: "effacer", classe: "action" },
  { label: "4" }, { label: "5" }, { label: "6" }, { label: "×", nom: "fois" }, { label: "÷", nom: "divisé par" }, { label: "a/b", nom: "Fraction", action: "fraction", classe: "maths" },
  { label: "1" }, { label: "2" }, { label: "3" }, { label: "+" }, { label: "−", nom: "moins", insere: "-" }, { label: "√", nom: "Racine carrée", insere: "√(□)", classe: "maths" },
  { label: "0" }, { label: ",", nom: "virgule" }, { label: "=" }, { label: "π", nom: "pi", classe: "maths" }, { label: "e", nom: "e (exponentielle)", classe: "maths" }, { label: "xⁿ", nom: "Puissance", insere: "^(□)", classe: "maths" },
]

const SYMBOLES: Touche[] = [
  { label: "≡", nom: "congru à" }, { label: "[ ]", nom: "Crochets (modulo)", insere: "[□]" }, { label: "mod", insere: " mod " }, { label: "∣", nom: "divise" }, { label: "∤", nom: "ne divise pas" }, { label: "x²", nom: "au carré", insere: "²" },
  { label: "≠", nom: "différent de" }, { label: "≤", nom: "inférieur ou égal" }, { label: "≥", nom: "supérieur ou égal" }, { label: "<" }, { label: ">" }, { label: "±", nom: "plus ou moins" },
  { label: "∛", nom: "Racine cubique", insere: "∛(□)" }, { label: "|x|", nom: "Valeur absolue", insere: "abs(□)" }, { label: "PGCD", insere: "PGCD(□, □)" }, { label: "PPCM", insere: "PPCM(□, □)" }, { label: "∞", nom: "infini" }, { label: "⇒", nom: "donc" },
  { label: "ℕ" }, { label: "ℤ" }, { label: "ℚ" }, { label: "ℝ" }, { label: "∈", nom: "appartient à" }, { label: "⇔", nom: "équivaut à" },
]

const BAS: Touche[] = [
  { label: "abc", nom: "Clavier du téléphone (lettres et mots)", action: "abc", classe: "action" },
  { label: "◂", nom: "Case précédente", action: "gauche", classe: "action" },
  { label: "▸", nom: "Case suivante", action: "droite", classe: "action" },
  { label: "␣", nom: "Espace", insere: " ", classe: "action" },
]

const htmlApercu = (source: string) => {
  const latex = versLatex(source)
  if (!latex) return ""
  return katex.renderToString(latex, { throwOnError: false, strict: "ignore", maxExpand: 100, maxSize: 10 })
}

/**
 * Clavier mathématique à l'écran : fractions, racines, π, e, puissances, congruences.
 * L'élève écrit « en ligne » (3/4, 2√3…) et voit tout de suite la mise en forme.
 * Sur téléphone, le clavier du système reste fermé tant qu'on n'appuie pas sur « abc ».
 */
export default function ClavierMaths({ valeur, onChange, onValider, onAnnuler, libelleValider = "Placer" }: Props) {
  const champ = useRef<HTMLInputElement>(null)
  const [onglet, setOnglet] = useState<"nombres" | "symboles">("nombres")
  const tactile = useMemo(
    () => typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches,
    []
  )
  const [abc, setAbc] = useState(!tactile)
  const apercu = useMemo(() => htmlApercu(valeur), [valeur])

  /** Remplace la sélection par `texte`, puis sélectionne la première case □ insérée. */
  const remplacer = (debut: number, fin: number, texte: string) => {
    const suivant = valeur.slice(0, debut) + texte + valeur.slice(fin)
    onChange(suivant)
    const caseVide = texte.indexOf(CASE)
    const [a, b] =
      caseVide >= 0 ? [debut + caseVide, debut + caseVide + 1] : [debut + texte.length, debut + texte.length]
    requestAnimationFrame(() => {
      champ.current?.focus()
      champ.current?.setSelectionRange(a, b)
    })
  }

  const selection = () => {
    const c = champ.current
    const debut = c?.selectionStart ?? valeur.length
    return [debut, c?.selectionEnd ?? debut] as const
  }

  const allerA = (sens: 1 | -1) => {
    const [debut, fin] = selection()
    const index =
      sens === 1 ? valeur.indexOf(CASE, fin === debut ? fin : fin) : valeur.lastIndexOf(CASE, Math.max(0, debut - 1))
    const [a, b] =
      index >= 0 && (sens === 1 || index < debut)
        ? [index, index + 1]
        : sens === 1
          ? [Math.min(valeur.length, fin + 1), Math.min(valeur.length, fin + 1)]
          : [Math.max(0, debut - 1), Math.max(0, debut - 1)]
    requestAnimationFrame(() => {
      champ.current?.focus()
      champ.current?.setSelectionRange(a, b)
    })
  }

  const appuyer = (t: Touche) => {
    const [debut, fin] = selection()
    switch (t.action) {
      case "effacer":
        if (debut !== fin) remplacer(debut, fin, "")
        else if (debut > 0) remplacer(debut - 1, debut, "")
        return
      case "gauche":
        return allerA(-1)
      case "droite":
        return allerA(1)
      case "valider":
        return onValider()
      case "abc":
        setAbc((v) => !v)
        // Le changement de clavier ne s'applique qu'en redonnant le focus au champ
        champ.current?.blur()
        requestAnimationFrame(() => champ.current?.focus())
        return
      case "fraction": {
        // Texte sélectionné : il devient le numérateur. Juste après un nombre : il devient le numérateur.
        const choisi = valeur.slice(debut, fin)
        if (choisi) return remplacer(debut, fin, `(${choisi})/(□)`)
        const avant = valeur.slice(0, debut)
        return remplacer(debut, fin, /[\w)π²³]$/u.test(avant) ? "/(□)" : "(□)/(□)")
      }
    }
    const texte = t.insere ?? t.label
    // Une touche frappée sur une case □ sélectionnée la remplace ; une racine sur une sélection l'entoure
    const choisi = valeur.slice(debut, fin)
    if (choisi && choisi !== CASE && texte.includes(CASE)) return remplacer(debut, fin, texte.replace(CASE, choisi))
    remplacer(debut, fin, texte)
  }

  // Les touches ne prennent pas le focus : le curseur reste dans le champ
  const garderFocus = (e: PointerEvent) => e.preventDefault()

  const surClavier = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault()
      onValider()
    } else if (e.key === "Escape") {
      e.preventDefault()
      onAnnuler()
    } else if (e.key === "Tab" && valeur.includes(CASE)) {
      e.preventDefault()
      allerA(e.shiftKey ? -1 : 1)
    }
  }

  const touches = onglet === "nombres" ? NOMBRES : SYMBOLES

  return (
    <div className="clavier" role="group" aria-label="Clavier mathématique">
      <div className="clavier__haut">
        <div
          className="clavier__apercu"
          aria-live="polite"
          aria-label="Aperçu"
          // KaTeX : le LaTeX vient uniquement de versLatex, qui n'accepte aucune commande tapée
          dangerouslySetInnerHTML={{ __html: apercu || '<span class="clavier__vide">Aperçu</span>' }}
        />
        <input
          ref={champ}
          className="clavier__champ"
          value={valeur}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={surClavier}
          inputMode={abc ? "text" : "none"}
          autoFocus
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          placeholder="Ex. : 3/4 + 2√3   ou   3^6 ≡ 1 [7]"
          aria-label="Ce que tu écris"
        />
      </div>

      <div className="clavier__onglets" role="tablist">
        {(
          [
            ["nombres", "123  √  π"],
            ["symboles", "≡  ≤  ℕ"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={onglet === id}
            className="clavier__onglet"
            onPointerDown={garderFocus}
            onClick={() => setOnglet(id)}
          >
            {label}
          </button>
        ))}
        <button type="button" className="clavier__annuler" onPointerDown={garderFocus} onClick={onAnnuler}>
          Annuler
        </button>
      </div>

      <div className="clavier__touches">
        {touches.map((t) => (
          <button
            key={t.label}
            type="button"
            className={`clavier__touche${t.classe ? ` clavier__touche--${t.classe}` : ""}`}
            aria-label={t.nom ?? t.label}
            onPointerDown={garderFocus}
            onClick={() => appuyer(t)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="clavier__bas">
        {BAS.map((t) => (
          <button
            key={t.label}
            type="button"
            className={`clavier__touche clavier__touche--${t.classe}`}
            aria-label={t.nom ?? t.label}
            aria-pressed={t.action === "abc" ? abc : undefined}
            onPointerDown={garderFocus}
            onClick={() => appuyer(t)}
          >
            {t.label}
          </button>
        ))}
        <button
          type="button"
          className="clavier__touche clavier__touche--valider"
          onPointerDown={garderFocus}
          onClick={onValider}
        >
          ✓ {libelleValider}
        </button>
      </div>
    </div>
  )
}
