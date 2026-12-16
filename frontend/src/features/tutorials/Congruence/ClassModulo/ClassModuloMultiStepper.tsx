import { useMemo, useState } from 'react'
import {
  Badge,
  Box,
  Button,
  Card,
  Code,
  createListCollection,
  Field,
  Heading,
  HStack,
  Input,
  Portal,
  Select,
  Stack,
  Text,
} from '@chakra-ui/react'
import type { ClassMethod, ClassModuloItem, ClassModuloResult } from './types'
import {
  checkAnswers,
  classColors,
  explain,
  generateRandomValues,
  isValidModulo,
  MAX_MODULO,
  MIN_MODULO,
  mod,
} from './utils'

// ------------------------------------------------------------------ méthodes

const METHODS: Record<ClassMethod, { label: string; intro: string; rule: string }> = {
  division: {
    label: 'Division euclidienne',
    intro: 'La classe de a est le reste r de la division euclidienne de a par n.',
    rule: 'a = n × q + r   avec   0 ≤ r < n',
  },
  formule: {
    label: 'Formule normalisée',
    intro:
      "En informatique, a % n est du signe de a (−7 % 5 = −2). On ajoute n puis on reprend le reste pour obtenir un nombre de [0, n − 1].",
    rule: 'classe(a) = ((a % n) + n) % n',
  },
  equivalence: {
    label: 'Équivalence par multiples',
    intro: 'a et a + k·n sont dans la même classe : on ajoute ou retranche n jusqu’à tomber dans [0, n − 1].',
    rule: 'a ≡ a − k·n [n]   pour tout entier k',
  },
}

const methodCollection = createListCollection({
  items: (Object.keys(METHODS) as ClassMethod[]).map((value) => ({ value, label: METHODS[value].label })),
})

const classCollection = (n: number) =>
  createListCollection({
    items: Array.from({ length: n }, (_, r) => ({ value: `${r}`, label: `Classe ${r}` })),
  })

// ------------------------------------------------------------------ sous-composants

function ClassSelect({
  n,
  value,
  onChange,
  disabled,
}: {
  n: number
  value: string
  onChange: (v: string) => void
  disabled: boolean
}) {
  const collection = useMemo(() => classCollection(n), [n])
  return (
    <Select.Root
      collection={collection}
      value={value ? [value] : []}
      onValueChange={(d) => onChange(d.value[0] ?? '')}
      disabled={disabled}
      size="sm"
      width="160px"
    >
      <Select.HiddenSelect />
      <Select.Control>
        <Select.Trigger>
          <Select.ValueText placeholder="Choisir" />
        </Select.Trigger>
        <Select.IndicatorGroup>
          <Select.Indicator />
        </Select.IndicatorGroup>
      </Select.Control>
      <Portal>
        <Select.Positioner>
          <Select.Content>
            {collection.items.map((opt) => (
              <Select.Item key={opt.value} item={opt}>
                {opt.label}
                <Select.ItemIndicator />
              </Select.Item>
            ))}
          </Select.Content>
        </Select.Positioner>
      </Portal>
    </Select.Root>
  )
}

function ClassVisualizer({ values, n }: { values: number[]; n: number }) {
  return (
    <Box>
      <Text fontWeight="bold" mb="2">
        Répartition dans les classes modulo {n}
      </Text>
      <Stack gap="2">
        {Array.from({ length: n }, (_, r) => {
          const members = values.filter((v) => mod(v, n) === r)
          const { bg, fg } = classColors(r, n)
          return (
            <HStack key={r} gap="2" flexWrap="wrap">
              <Text minW="70px" fontSize="sm" color="fg.muted">
                Classe {r}
              </Text>
              {members.length === 0 ? (
                <Text fontSize="sm" color="fg.subtle">
                  —
                </Text>
              ) : (
                members.map((v, i) => (
                  <Box
                    key={i}
                    px="3"
                    py="1"
                    borderRadius="full"
                    bg={bg}
                    color={fg}
                    fontWeight="bold"
                    minW="44px"
                    textAlign="center"
                  >
                    {v}
                  </Box>
                ))
              )}
            </HStack>
          )
        })}
      </Stack>
    </Box>
  )
}

// ------------------------------------------------------------------ composant principal

export default function ClassModuloMultiStepper() {
  const [nInput, setNInput] = useState('5')
  const [n, setN] = useState(5) // dernier modulo valide
  const [method, setMethod] = useState<ClassMethod>('division')
  const [items, setItems] = useState<ClassModuloItem[]>(() => generateRandomValues())
  const [results, setResults] = useState<ClassModuloResult[] | null>(null)

  const nInvalid = !isValidModulo(Number(nInput))
  const checked = results !== null
  const allAnswered = items.every((it) => it.answer !== '')
  const score = results?.filter((r) => r.ok).length ?? 0

  /** Toute modification de l'énoncé efface les réponses et la correction. */
  const resetAnswers = (next: ClassModuloItem[]) => {
    setItems(next.map((it) => ({ ...it, answer: '' })))
    setResults(null)
  }

  const handleModulo = (raw: string) => {
    setNInput(raw)
    const value = Number(raw)
    if (isValidModulo(value) && value !== n) {
      setN(value)
      resetAnswers(items)
    }
  }

  const handleMethod = (m: ClassMethod) => {
    setMethod(m)
    resetAnswers(items)
  }

  const handleAnswer = (index: number, answer: string) => {
    setItems((prev) => prev.map((it, i) => (i === index ? { ...it, answer } : it)))
  }

  const { intro, rule } = METHODS[method]

  return (
    <Card.Root size="lg" variant="elevated">
      <Card.Header>
        <Heading size="md">Trouver la classe de a modulo n</Heading>
      </Card.Header>

      <Card.Body>
        <Stack gap="5">
          {/* Paramètres */}
          <HStack gap="4" align="end" flexWrap="wrap">
            <Field.Root invalid={nInvalid} width="140px">
              <Field.Label>Modulo n</Field.Label>
              <Input
                type="number"
                min={MIN_MODULO}
                max={MAX_MODULO}
                value={nInput}
                onChange={(e) => handleModulo(e.target.value)}
              />
              <Field.ErrorText>
                Entier de {MIN_MODULO} à {MAX_MODULO}
              </Field.ErrorText>
            </Field.Root>

            <Select.Root
              collection={methodCollection}
              value={[method]}
              onValueChange={(d) => d.value[0] && handleMethod(d.value[0] as ClassMethod)}
              width="260px"
            >
              <Select.HiddenSelect />
              <Select.Label>Méthode</Select.Label>
              <Select.Control>
                <Select.Trigger>
                  <Select.ValueText />
                </Select.Trigger>
                <Select.IndicatorGroup>
                  <Select.Indicator />
                </Select.IndicatorGroup>
              </Select.Control>
              <Portal>
                <Select.Positioner>
                  <Select.Content>
                    {methodCollection.items.map((m) => (
                      <Select.Item key={m.value} item={m}>
                        {m.label}
                        <Select.ItemIndicator />
                      </Select.Item>
                    ))}
                  </Select.Content>
                </Select.Positioner>
              </Portal>
            </Select.Root>

            <Button variant="outline" onClick={() => resetAnswers(generateRandomValues())}>
              Nouvelles valeurs
            </Button>
          </HStack>

          {/* Rappel de la méthode */}
          <Box p="4" borderWidth="1px" borderRadius="md" bg="bg.muted">
            <Text mb="2">{intro}</Text>
            <Code p="2" display="block" whiteSpace="pre">
              {rule}
            </Code>
          </Box>

          {/* Valeurs à classer */}
          <Stack gap="3">
            {items.map((it, i) => {
              const res = results?.[i]
              return (
                <Box
                  key={i}
                  p="4"
                  borderWidth="1px"
                  borderRadius="md"
                  borderColor={res ? (res.ok ? 'green.500' : 'red.500') : 'border'}
                >
                  <HStack justify="space-between" flexWrap="wrap" gap="3">
                    <Text>
                      a = <Code fontSize="md">{it.value}</Code>
                    </Text>
                    <HStack gap="3">
                      <ClassSelect
                        n={n}
                        value={it.answer}
                        onChange={(v) => handleAnswer(i, v)}
                        disabled={checked}
                      />
                      {res && (
                        <Badge colorPalette={res.ok ? 'green' : 'red'} size="lg">
                          {res.ok ? '✓ Juste' : `✗ Classe ${res.expected}`}
                        </Badge>
                      )}
                    </HStack>
                  </HStack>

                  {/* Correction détaillée avec la méthode choisie */}
                  {res && (
                    <Stack mt="3" gap="1" pl="3" borderLeftWidth="3px" borderColor="border.emphasized">
                      {explain(it.value, n, method).map((line, k) => (
                        <Text key={k} fontSize="sm" fontFamily={k === 0 ? undefined : 'mono'}>
                          {line}
                        </Text>
                      ))}
                    </Stack>
                  )}
                </Box>
              )
            })}
          </Stack>

          {/* Actions */}
          {!checked ? (
            <Button colorPalette="blue" onClick={() => setResults(checkAnswers(items, n))} disabled={!allAnswered}>
              Vérifier
            </Button>
          ) : (
            <Stack gap="4">
              <HStack justify="space-between" flexWrap="wrap">
                <Text fontWeight="bold">
                  Score : {score} / {items.length}
                  {score === items.length ? ' — bravo !' : ''}
                </Text>
                <HStack>
                  <Button variant="outline" onClick={() => resetAnswers(items)}>
                    Réessayer
                  </Button>
                  <Button colorPalette="blue" onClick={() => resetAnswers(generateRandomValues())}>
                    Nouvelles valeurs
                  </Button>
                </HStack>
              </HStack>
              <ClassVisualizer values={items.map((it) => it.value)} n={n} />
            </Stack>
          )}
        </Stack>
      </Card.Body>
    </Card.Root>
  )
}
