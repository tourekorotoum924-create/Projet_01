import { useState, type ReactNode } from 'react'
import { Box, Button, Field, Grid, HStack, Input, Stack, Text } from '@chakra-ui/react'

interface IntsCheckProps {
  /** Consigne au-dessus des champs */
  label: ReactNode
  /** Un libellé court par champ (« u », « v »…) */
  fields: string[]
  /** 'row' : champs côte à côte ; 'matrix' : grille 2×2 entre crochets */
  layout?: 'row' | 'matrix'
  /** null si juste, sinon un message d'aide */
  validate: (values: number[]) => string | null
  onCorrect: (values: number[]) => void
  /** Indice affiché à partir du 2e essai raté */
  hint?: ReactNode
  /** Réponse affichée à partir du 4e essai raté (pour ne pas bloquer l'élève) */
  reveal?: ReactNode
}

/** Plusieurs réponses entières validées ensemble (couple de coefficients, matrice 2×2…). */
export function IntsCheck({ label, fields, layout = 'row', validate, onCorrect, hint, reveal }: IntsCheckProps) {
  const [texts, setTexts] = useState(() => fields.map(() => ''))
  const [error, setError] = useState<string | null>(null)
  const [fails, setFails] = useState(0)

  const submit = () => {
    const values = texts.map(Number)
    if (texts.some((t, i) => t.trim() === '' || !Number.isInteger(values[i]))) {
      setError('Remplis chaque case avec un entier.')
      return
    }
    const msg = validate(values)
    if (msg === null) {
      setError(null)
      onCorrect(values)
    } else {
      setError(msg)
      setFails((f) => f + 1)
    }
  }

  const inputs = fields.map((f, i) => (
    <Input
      key={f}
      aria-label={f}
      placeholder={f}
      inputMode="numeric"
      textAlign="center"
      width="72px"
      value={texts[i]}
      onChange={(e) => {
        const next = [...texts]
        next[i] = e.target.value
        setTexts(next)
        setError(null)
      }}
      onKeyDown={(e) => e.key === 'Enter' && submit()}
    />
  ))

  return (
    <Field.Root invalid={error !== null}>
      <Field.Label>{label}</Field.Label>
      <HStack align="center" gap="3">
        {layout === 'matrix' ? (
          <HStack gap="1">
            <Box borderLeftWidth="2px" borderTopWidth="2px" borderBottomWidth="2px" borderColor="fg" w="6px" alignSelf="stretch" />
            <Grid templateColumns="repeat(2, auto)" gap="1">
              {inputs}
            </Grid>
            <Box borderRightWidth="2px" borderTopWidth="2px" borderBottomWidth="2px" borderColor="fg" w="6px" alignSelf="stretch" />
          </HStack>
        ) : (
          <HStack>{inputs}</HStack>
        )}
        <Button colorPalette="teal" onClick={submit}>
          Valider
        </Button>
      </HStack>
      {error && <Field.ErrorText>✗ {error}</Field.ErrorText>}
      <Stack gap="1">
        {hint && fails >= 2 && (
          <Text fontSize="sm" color="fg.muted">
            💡 {hint}
          </Text>
        )}
        {reveal && fails >= 4 && (
          <Text fontSize="sm" color="fg.muted">
            👉 Réponse : {reveal}
          </Text>
        )}
      </Stack>
    </Field.Root>
  )
}
