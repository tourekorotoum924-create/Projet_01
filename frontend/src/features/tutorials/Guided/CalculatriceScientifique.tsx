import { useState, type PointerEvent, type RefObject } from 'react'
import { Box, Button, Grid, HStack, Text } from '@chakra-ui/react'
import { calculer, effacer, inserer, type Edition, type Insertion } from './calculatrice'

type Touche = {
  /** Ce qui est affiché sur la touche */
  label: string
  /** Nom lu par les lecteurs d'écran */
  nom?: string
  /** Texte inséré (`|` = place du curseur) ; par défaut le label */
  insere?: Insertion
  action?: 'effacer' | 'vider' | 'gauche' | 'droite' | 'egal' | 'clavier' | 'fermer'
  genre?: 'chiffre' | 'fonction' | 'operation' | 'action' | 'egal'
}

const fonction = (nom: string, label = nom): Touche => ({ label, nom: `fonction ${nom}`, insere: `${nom}(|)`, genre: 'fonction' })

/**
 * Props de la calculatrice : elle écrit dans le champ de réponse actif (`champ`) par `onChange`.
 * `variable` : la lettre de l'expression attendue (x, n, t…), pour les étapes « expression ».
 */
type Props = {
  champ: RefObject<HTMLInputElement | null>
  valeur: string
  onChange: (valeur: string) => void
  variable?: string
  /** Valeur exacte exigée : la touche = (valeur approchée) est désactivée */
  exact?: boolean
  /** Le clavier du téléphone est-il ouvert à la place de la calculatrice ? */
  clavierSysteme: boolean
  onClavierSysteme: (ouvert: boolean) => void
  onFermer: () => void
}

/**
 * Calculatrice scientifique des exercices guidés. Elle s'ouvre quand l'élève touche un champ de réponse.
 * Les touches écrivent dans ce champ ; « = » donne la valeur approchée du calcul sans toucher au champ.
 * Quand l'étape exige une valeur exacte, « = » est désactivée : les autres touches servent à écrire.
 * Les angles sont en radians, comme dans les exercices.
 */
export function CalculatriceScientifique({ champ, valeur, onChange, variable, exact = false, clavierSysteme, onClavierSysteme, onFermer }: Props) {
  const [resultat, setResultat] = useState<string | null>(null)
  const [erreur, setErreur] = useState(false)

  const touches: Touche[] = [
    fonction('sin'), fonction('cos'), fonction('tan'), fonction('ln'), fonction('exp', 'eˣ'), { label: '√', nom: 'racine carrée', insere: '√(|)', genre: 'fonction' },
    { label: '(', genre: 'operation' }, { label: ')', genre: 'operation' }, { label: 'x²', nom: 'au carré', insere: '^2', genre: 'operation' }, { label: 'xʸ', nom: 'puissance', insere: '^(|)', genre: 'operation' }, { label: '|x|', nom: 'valeur absolue', insere: 'abs(|)', genre: 'fonction' }, { label: 'π', nom: 'pi', genre: 'operation' },
    { label: '7', genre: 'chiffre' }, { label: '8', genre: 'chiffre' }, { label: '9', genre: 'chiffre' }, { label: '÷', nom: 'divisé par', insere: '/', genre: 'operation' }, { label: '⌫', nom: 'effacer', action: 'effacer', genre: 'action' }, { label: 'C', nom: 'tout effacer', action: 'vider', genre: 'action' },
    { label: '4', genre: 'chiffre' }, { label: '5', genre: 'chiffre' }, { label: '6', genre: 'chiffre' }, { label: '×', nom: 'fois', insere: '*', genre: 'operation' }, { label: 'e', nom: 'e, base du logarithme népérien', genre: 'operation' },
    variable ? { label: variable, nom: `variable ${variable}`, genre: 'operation' } : { label: '1/x', nom: 'inverse', insere: '1/(|)', genre: 'operation' },
    { label: '1', genre: 'chiffre' }, { label: '2', genre: 'chiffre' }, { label: '3', genre: 'chiffre' }, { label: '−', nom: 'moins', insere: '-', genre: 'operation' }, { label: '◂', nom: 'curseur à gauche', action: 'gauche', genre: 'action' }, { label: '▸', nom: 'curseur à droite', action: 'droite', genre: 'action' },
    { label: '0', genre: 'chiffre' }, { label: ',', nom: 'virgule', genre: 'chiffre' }, { label: '+', nom: 'plus', genre: 'operation' }, { label: '=', nom: exact ? 'calcul approché désactivé : valeur exacte demandée' : 'calculer', action: 'egal', genre: 'egal' },
    { label: '⌨', nom: clavierSysteme ? 'revenir à la calculatrice' : 'clavier du téléphone', action: 'clavier', genre: 'action' }, { label: '✕', nom: 'fermer la calculatrice', action: 'fermer', genre: 'action' },
  ]

  const appliquer = (edition: Edition) => {
    onChange(edition.texte)
    setResultat(null)
    // Le curseur se replace une fois le champ mis à jour par React
    requestAnimationFrame(() => {
      const el = champ.current
      if (!el) return
      el.focus()
      el.setSelectionRange(edition.curseur, edition.curseur)
    })
  }

  const appuyer = (t: Touche) => {
    const el = champ.current
    const debut = el?.selectionStart ?? valeur.length
    const fin = el?.selectionEnd ?? valeur.length
    switch (t.action) {
      case 'effacer':
        return appliquer(effacer(valeur, debut, fin))
      case 'vider':
        return appliquer({ texte: '', curseur: 0 })
      case 'gauche':
      case 'droite': {
        const p = Math.max(0, Math.min(valeur.length, (t.action === 'gauche' ? debut - 1 : fin + 1)))
        el?.focus()
        el?.setSelectionRange(p, p)
        return
      }
      case 'egal': {
        const r = calculer(valeur, variable ? [variable] : [])
        setErreur(!r.ok)
        setResultat(r.ok ? `≈ ${r.affichage}` : r.message)
        return
      }
      case 'clavier':
        onClavierSysteme(!clavierSysteme)
        requestAnimationFrame(() => champ.current?.focus())
        return
      case 'fermer':
        return onFermer()
      default:
        return appliquer(inserer(valeur, debut, fin, t.insere ?? t.label))
    }
  }

  // Garde le champ actif (et sa sélection) quand on appuie sur une touche
  const garderFocus = (e: PointerEvent) => e.preventDefault()

  const couleur = (g: Touche['genre']) =>
    g === 'egal' ? { colorPalette: 'teal', variant: 'solid' as const }
      : g === 'fonction' ? { colorPalette: 'blue', variant: 'subtle' as const }
        : g === 'action' ? { colorPalette: 'gray', variant: 'subtle' as const }
          : g === 'chiffre' ? { colorPalette: 'gray', variant: 'outline' as const }
            : { colorPalette: 'gray', variant: 'surface' as const }

  return (
    <Box
      role="group"
      aria-label="Calculatrice scientifique"
      borderWidth="1px"
      borderColor="border"
      borderRadius="lg"
      p="2"
      bg="bg.subtle"
      maxW="380px"
      data-testid="calculatrice"
    >
      <HStack justify="space-between" mb="2" minH="7" px="1">
        <Text fontSize="xs" color="fg.muted">
          {exact ? 'Calculatrice · valeur exacte demandée' : 'Calculatrice · angles en radians'}
        </Text>
        <Text
          aria-live="polite"
          fontFamily="mono"
          fontSize={resultat && !erreur ? 'md' : 'xs'}
          fontWeight={resultat && !erreur ? 'semibold' : 'normal'}
          color={erreur ? 'red.fg' : 'fg'}
          textAlign="right"
        >
          {resultat}
        </Text>
      </HStack>
      <Grid templateColumns="repeat(6, 1fr)" gap={{ base: '1.5', md: '1' }}>
        {touches.map((t) => (
          <Button
            key={t.label + (t.action ?? '')}
            type="button"
            size="sm"
            // 44 px sur téléphone (taille conseillée pour le doigt), plus compact à la souris
            h={{ base: '11', md: '9' }}
            minW="0"
            px="1"
            fontSize={t.genre === 'fonction' ? 'xs' : 'md'}
            aria-label={t.nom ?? t.label}
            disabled={exact && t.action === 'egal'}
            title={exact && t.action === 'egal' ? 'Valeur exacte demandée : pas de calcul approché' : undefined}
            onPointerDown={garderFocus}
            onClick={() => appuyer(t)}
            {...couleur(t.genre)}
          >
            {t.label}
          </Button>
        ))}
      </Grid>
    </Box>
  )
}
