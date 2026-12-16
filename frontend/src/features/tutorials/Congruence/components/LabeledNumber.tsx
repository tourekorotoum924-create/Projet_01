import { useState } from 'react'
import { Field, Input } from '@chakra-ui/react'

interface LabeledNumberProps {
  label: string
  value: number
  onChange: (v: number) => void
  min?: number
  max?: number
  width?: string
}

/**
 * Champ entier avec libellé.
 * Le texte saisi est gardé tel quel (on peut taper « - » ou vider le champ) ;
 * `onChange` n'est appelé qu'avec un entier valide compris entre min et max.
 */
export function LabeledNumber({ label, value, onChange, min, max, width = '130px' }: LabeledNumberProps) {
  const [text, setText] = useState(String(value))
  const [prevValue, setPrevValue] = useState(value)

  // Valeur changée par le parent (réinitialisation…) : on resynchronise le texte.
  if (value !== prevValue) {
    setPrevValue(value)
    if (Number(text) !== value) setText(String(value))
  }

  const parsed = Number(text)
  const isInt = text.trim() !== '' && Number.isInteger(parsed)
  const tooLow = isInt && min !== undefined && parsed < min
  const tooHigh = isInt && max !== undefined && parsed > max
  const invalid = !isInt || tooLow || tooHigh

  const handle = (raw: string) => {
    setText(raw)
    const v = Number(raw)
    if (raw.trim() !== '' && Number.isInteger(v) && (min === undefined || v >= min) && (max === undefined || v <= max)) {
      setPrevValue(v)
      onChange(v)
    }
  }

  let error = 'Entier attendu'
  if (tooLow) error = `≥ ${min}`
  if (tooHigh) error = `≤ ${max}`

  return (
    <Field.Root invalid={invalid} width={width}>
      <Field.Label>{label}</Field.Label>
      <Input inputMode="numeric" value={text} onChange={(e) => handle(e.target.value)} />
      <Field.ErrorText>{error}</Field.ErrorText>
    </Field.Root>
  )
}

export default LabeledNumber
