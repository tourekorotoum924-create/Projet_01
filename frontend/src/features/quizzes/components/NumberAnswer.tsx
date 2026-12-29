import { Field, Input } from "@chakra-ui/react"

interface Props {
  value: string
  onChange: (value: string) => void
  onSubmit?: () => void
}

/**
 * Réponse numérique d'une question de quiz : l'élève tape une valeur, corrigée par le serveur
 * (18, 2/3, √2, 0,75, ln 5…). Pas de majuscule ni de correction automatique du clavier du téléphone.
 */
const NumberAnswer = ({ value, onChange, onSubmit }: Props) => (
  <Field.Root>
    <Input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={(e) => e.key === "Enter" && onSubmit?.()}
      placeholder="Ta réponse"
      aria-label="Ta réponse"
      maxW="xs"
      minH="11"
      autoComplete="off"
      autoCapitalize="off"
      autoCorrect="off"
      spellCheck={false}
      maxLength={60}
    />
    <Field.HelperText>Écris un nombre : 18, −3, 2/3, √2, 0,75, ln 5…</Field.HelperText>
  </Field.Root>
)

export default NumberAnswer
