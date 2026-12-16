import { useState, type ReactNode } from 'react'
import { Button, Field, HStack, Input, Text } from '@chakra-ui/react'

interface AnswerCheckProps {
  /** Consigne affichée au-dessus du champ */
  label: ReactNode
  placeholder?: string
  /** Renvoie null si la réponse est juste, sinon un message d'aide pour l'élève. */
  validate: (value: number) => string | null
  onCorrect: (value: number) => void
  /** Indice affiché à partir du 2e essai raté */
  hint?: ReactNode
  buttonLabel?: string
}

/** Champ de réponse entière + bouton Valider, avec retour en cas d'erreur. */
export function AnswerCheck({
  label,
  placeholder,
  validate,
  onCorrect,
  hint,
  buttonLabel = 'Valider',
}: AnswerCheckProps) {
  const [text, setText] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [fails, setFails] = useState(0)

  const submit = () => {
    const v = Number(text)
    if (text.trim() === '' || !Number.isInteger(v)) {
      setError('Entre un nombre entier.')
      return
    }
    const msg = validate(v)
    if (msg === null) {
      setError(null)
      onCorrect(v)
    } else {
      setError(msg)
      setFails((f) => f + 1)
    }
  }

  return (
    <Field.Root invalid={error !== null}>
      <Field.Label>{label}</Field.Label>
      <HStack>
        <Input
          inputMode="numeric"
          value={text}
          placeholder={placeholder}
          onChange={(e) => {
            setText(e.target.value)
            setError(null)
          }}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          width="180px"
        />
        <Button onClick={submit} colorPalette="teal">
          {buttonLabel}
        </Button>
      </HStack>
      {error && <Field.ErrorText>✗ {error}</Field.ErrorText>}
      {hint && fails >= 2 && (
        <Text fontSize="sm" color="fg.muted">
          💡 {hint}
        </Text>
      )}
    </Field.Root>
  )
}
