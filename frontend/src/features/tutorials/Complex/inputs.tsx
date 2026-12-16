import { useState, type ReactNode } from 'react'
import { Button, Field, HStack, Input, NativeSelect, Stack, Text } from '@chakra-ui/react'
import { ANGLES, formatReal, near, parseReal, type C } from './complex'

/**
 * Champ réel : on peut taper « - », « 1/2 », « √3/2 » sans que le champ se réinitialise ;
 * onChange n'est appelé qu'avec une valeur lisible.
 */
export function RealField({ label, value, onChange, width = '96px' }: { label: string; value: number; onChange: (v: number) => void; width?: string }) {
  const [text, setText] = useState(formatReal(value).replace('−', '-'))
  const [prev, setPrev] = useState(value)
  if (!near(value, prev)) {
    setPrev(value)
    const parsed = parseReal(text)
    if (parsed === null || !near(parsed, value)) setText(formatReal(value).replace('−', '-'))
  }
  const invalid = parseReal(text) === null
  return (
    <Field.Root invalid={invalid} width={width}>
      <Field.Label fontSize="sm">{label}</Field.Label>
      <Input
        size="sm"
        inputMode="text"
        value={text}
        onChange={(e) => {
          setText(e.target.value)
          const v = parseReal(e.target.value)
          if (v !== null) {
            setPrev(v)
            onChange(v)
          }
        }}
      />
    </Field.Root>
  )
}

/** Deux champs (partie réelle, partie imaginaire) pour un complexe. */
export function ComplexField({ label, value, onChange }: { label: string; value: C; onChange: (z: C) => void }) {
  return (
    <Stack gap="1">
      <Text fontSize="sm" fontWeight="medium">
        {label}
      </Text>
      <HStack gap="2">
        <RealField label="Re" value={value.re} onChange={(re) => onChange({ ...value, re })} />
        <RealField label="Im" value={value.im} onChange={(im) => onChange({ ...value, im })} />
      </HStack>
    </Stack>
  )
}

/** Choix d'un angle en fraction de π. */
export function AngleSelect({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  const current = ANGLES.find((a) => near(a.value, value))?.value ?? 0
  return (
    <Field.Root width="140px">
      <Field.Label fontSize="sm">{label}</Field.Label>
      <NativeSelect.Root size="sm">
        <NativeSelect.Field value={String(current)} onChange={(e) => onChange(Number(e.target.value))}>
          {ANGLES.map((a) => (
            <option key={a.label} value={String(a.value)}>
              {a.label}
            </option>
          ))}
        </NativeSelect.Field>
        <NativeSelect.Indicator />
      </NativeSelect.Root>
    </Field.Root>
  )
}

/**
 * Réponse complexe saisie par l'élève (partie réelle, partie imaginaire), vérifiée par `validate`.
 * Accepte les écritures exactes (√3/2, −1/2) et les valeurs approchées à 0,005 près.
 */
export function ComplexAnswer({
  label,
  validate,
  onCorrect,
  hint,
  reveal,
}: {
  label: ReactNode
  /** null si juste, sinon un message d'aide */
  validate: (z: C) => string | null
  onCorrect: (z: C) => void
  hint?: ReactNode
  reveal?: ReactNode
}) {
  const [re, setRe] = useState('')
  const [im, setIm] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [fails, setFails] = useState(0)

  const submit = () => {
    const a = parseReal(re || '0')
    const b = parseReal(im || '0')
    if (a === null || b === null) {
      setError('Écris des nombres : 3, −2, 1/2, √3/2…')
      return
    }
    const msg = validate({ re: a, im: b })
    if (msg === null) {
      setError(null)
      onCorrect({ re: a, im: b })
    } else {
      setError(msg)
      setFails((f) => f + 1)
    }
  }

  return (
    <Field.Root invalid={error !== null}>
      <Field.Label>{label}</Field.Label>
      <HStack gap="2" flexWrap="wrap">
        <Input aria-label="partie réelle" placeholder="partie réelle" width="130px" value={re} onChange={(e) => { setRe(e.target.value); setError(null) }} onKeyDown={(e) => e.key === 'Enter' && submit()} />
        <Text>+ i ×</Text>
        <Input aria-label="partie imaginaire" placeholder="partie imaginaire" width="130px" value={im} onChange={(e) => { setIm(e.target.value); setError(null) }} onKeyDown={(e) => e.key === 'Enter' && submit()} />
        <Button colorPalette="teal" onClick={submit}>
          Valider
        </Button>
      </HStack>
      {error && <Field.ErrorText>✗ {error}</Field.ErrorText>}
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
    </Field.Root>
  )
}

/** Réponse réelle (accepte √2, 1/2, −3, 1,414…). */
export function RealAnswer({
  label,
  validate,
  onCorrect,
  hint,
  reveal,
}: {
  label: ReactNode
  validate: (x: number) => string | null
  onCorrect: (x: number) => void
  hint?: ReactNode
  reveal?: ReactNode
}) {
  const [text, setText] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [fails, setFails] = useState(0)
  const submit = () => {
    const v = parseReal(text)
    if (v === null) return setError('Écris un nombre : 2, −1/2, √2…')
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
      <HStack gap="2">
        <Input width="140px" value={text} onChange={(e) => { setText(e.target.value); setError(null) }} onKeyDown={(e) => e.key === 'Enter' && submit()} />
        <Button colorPalette="teal" onClick={submit}>
          Valider
        </Button>
      </HStack>
      {error && <Field.ErrorText>✗ {error}</Field.ErrorText>}
      {hint && fails >= 2 && <Text fontSize="sm" color="fg.muted">💡 {hint}</Text>}
      {reveal && fails >= 4 && <Text fontSize="sm" color="fg.muted">👉 Réponse : {reveal}</Text>}
    </Field.Root>
  )
}

/** Réponse : un angle choisi dans la liste (comparé modulo 2π). */
export function AngleAnswer({ label, expected, onCorrect, hint }: { label: ReactNode; expected: number; onCorrect: () => void; hint?: ReactNode }) {
  const [value, setValue] = useState(0)
  const [error, setError] = useState(false)
  const [fails, setFails] = useState(0)
  const same = (x: number, y: number) => near(Math.cos(x), Math.cos(y), 1e-9) && near(Math.sin(x), Math.sin(y), 1e-9)
  return (
    <Field.Root invalid={error}>
      <Field.Label>{label}</Field.Label>
      <HStack gap="2" align="end">
        <AngleSelect label="angle" value={value} onChange={(v) => { setValue(v); setError(false) }} />
        <Button
          colorPalette="teal"
          onClick={() => {
            if (same(value, expected)) onCorrect()
            else {
              setError(true)
              setFails((f) => f + 1)
            }
          }}
        >
          Valider
        </Button>
      </HStack>
      {error && <Field.ErrorText>✗ Ce n'est pas l'argument de a. Place a dans le plan : dans quelle direction est-il ?</Field.ErrorText>}
      {hint && fails >= 2 && <Text fontSize="sm" color="fg.muted">💡 {hint}</Text>}
    </Field.Root>
  )
}
