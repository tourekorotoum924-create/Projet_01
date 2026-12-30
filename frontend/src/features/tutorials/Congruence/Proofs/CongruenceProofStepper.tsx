import { useState } from 'react'
import { Alert, Button, Card, Heading, HStack, Progress, Stack, Tabs, Text } from '@chakra-ui/react'
import { AnswerCheck } from '../components/AnswerCheck'
import { BackLink } from '../components/BackLink'
import { LabeledNumber } from '../components/LabeledNumber'
import { hasIntegers, usePersistentState } from '../components/usePersistentState'
import { mod, par } from '../math/arith'

/**
 * « Montrer que a ≡ b (mod n) » — ou que a ≢ b.
 * Deux méthodes équivalentes : n divise a − b, ou a et b ont le même reste.
 * Aucune réponse n'est affichée avant que l'élève l'ait trouvée.
 */
type Method = 'difference' | 'restes'

interface Params {
  a: number
  b: number
  n: number
}

const INITIAL: Params = { a: 37, b: 5, n: 8 }

const rand = (min: number, max: number) => min + Math.floor(Math.random() * (max - min + 1))

/** Nouvel énoncé : une fois sur deux a ≡ b, une fois sur deux non. */
function randomParams(): Params {
  const n = rand(3, 15)
  const a = rand(10, 200)
  const shift = Math.random() < 0.5 ? 0 : rand(1, n - 1)
  return { a, b: a - rand(1, 12) * n + shift, n }
}
const isParams = (v: unknown): v is Params => hasIntegers('a', 'b', 'n')(v) && (v as Params).n >= 2

const METHODS: Record<Method, { label: string; idea: string }> = {
  difference: {
    label: 'Différence',
    idea: 'a ≡ b (mod n) ⟺ n divise a − b, c’est-à-dire a − b = k·n avec k entier.',
  },
  restes: {
    label: 'Restes',
    idea: 'a ≡ b (mod n) ⟺ a et b ont le même reste dans la division euclidienne par n.',
  },
}

export default function CongruenceProofStepper() {
  const [params, setParams] = usePersistentState<Params>('congruence_proof_v4', INITIAL, isParams)
  const { a, b, n } = params
  const [method, setMethod] = useState<Method>('difference')
  /** 0 = énoncé, 1 et 2 = calculs, 3 = conclusion à choisir, 4 = terminé */
  const [step, setStep] = useState(0)
  const [wrongConclusion, setWrongConclusion] = useState(false)

  const D = a - b
  const rD = mod(D, n)
  const ra = mod(a, n)
  const rb = mod(b, n)
  const congruent = rD === 0

  const restart = (m: Method = method) => {
    setMethod(m)
    setStep(0)
    setWrongConclusion(false)
  }
  const update = (patch: Partial<Params>) => {
    setParams((p) => ({ ...p, ...patch }))
    restart()
  }

  const chooseConclusion = (saysCongruent: boolean) => {
    if (saysCongruent === congruent) {
      setWrongConclusion(false)
      setStep(4)
    } else setWrongConclusion(true)
  }

  // Rédaction finale de la preuve
  const proof =
    method === 'difference'
      ? congruent
        ? `${a} − ${par(b)} = ${D} = ${n} × ${par(D / n)}, donc ${n} divise ${a} − ${par(b)}, donc ${a} ≡ ${b} (mod ${n}).`
        : `${a} − ${par(b)} = ${D} = ${n} × ${par((D - rD) / n)} + ${rD} avec 0 < ${rD} < ${n}, donc ${n} ne divise pas ${D}, donc ${a} ≢ ${b} (mod ${n}).`
      : congruent
        ? `${a} et ${b} ont le même reste ${ra} dans la division par ${n}, donc ${a} ≡ ${b} (mod ${n}).`
        : `${a} a pour reste ${ra} et ${b} a pour reste ${rb} dans la division par ${n} : les restes diffèrent, donc ${a} ≢ ${b} (mod ${n}).`

  return (
    <Stack gap="4">
      <BackLink />
      <Card.Root size="lg" variant="elevated">
        <Card.Header>
          <HStack justify="space-between" w="100%" flexWrap="wrap" gap="3">
            <Heading size="md">
              {a} ≡ {b} (mod {n}) ?
            </Heading>
            <Progress.Root value={(step / 4) * 100} w={{ base: '100%', md: '35%' }} colorPalette="teal" size="sm">
              <Progress.Track bg="bg.emphasized">
                <Progress.Range />
              </Progress.Track>
            </Progress.Root>
          </HStack>
        </Card.Header>

        <Card.Body>
          <Stack gap="5">
            <HStack gap="4" align="start" flexWrap="wrap">
              <LabeledNumber label="a" value={a} onChange={(v) => update({ a: v })} min={-100000} max={100000} />
              <LabeledNumber label="b" value={b} onChange={(v) => update({ b: v })} min={-100000} max={100000} />
              <LabeledNumber label="n" value={n} onChange={(v) => update({ n: v })} min={2} max={10000} />
            </HStack>

            <Tabs.Root
              value={method}
              onValueChange={(d) => restart(d.value as Method)}
              variant="enclosed"
              colorPalette="teal"
            >
              <Tabs.List>
                {(Object.keys(METHODS) as Method[]).map((m) => (
                  <Tabs.Trigger key={m} value={m}>
                    {METHODS[m].label}
                  </Tabs.Trigger>
                ))}
              </Tabs.List>
            </Tabs.Root>
            <Text color="fg.muted">{METHODS[method].idea}</Text>

            {step === 0 && (
              <Button alignSelf="flex-start" colorPalette="teal" onClick={() => setStep(1)}>
                Commencer la preuve
              </Button>
            )}

            {/* ---- Méthode de la différence ---- */}
            {method === 'difference' && step >= 1 && (
              <>
                {step === 1 ? (
                  <AnswerCheck
                    label={`1. Calcule a − b = ${a} − ${par(b)}`}
                    placeholder="a − b"
                    validate={(v) => (v === D ? null : `Attention aux signes : ${a} − ${par(b)}.`)}
                    onCorrect={() => setStep(2)}
                  />
                ) : (
                  <Text>
                    1. a − b = {a} − {par(b)} = {D}
                  </Text>
                )}
                {step === 2 && (
                  <AnswerCheck
                    label={`2. Division euclidienne de ${D} par ${n} : ${D} = ${n} × q + r avec 0 ≤ r < ${n}. Donne r.`}
                    placeholder="r"
                    validate={(v) => {
                      if (v === rD) return null
                      if (v < 0 || v >= n) return `Le reste doit être entre 0 et ${n - 1}${D < 0 ? ' (même si a − b est négatif)' : ''}.`
                      return `${n} × ${Math.floor(D / n)} = ${n * Math.floor(D / n)} : quel reste reste-t-il pour atteindre ${D} ?`
                    }}
                    onCorrect={() => setStep(3)}
                  />
                )}
                {step >= 3 && (
                  <Text>
                    2. {D} = {n} × {par((D - rD) / n)} + {rD}
                  </Text>
                )}
              </>
            )}

            {/* ---- Méthode des restes ---- */}
            {method === 'restes' && step >= 1 && (
              <>
                {step === 1 ? (
                  <AnswerCheck
                    label={`1. Reste de ${a} dans la division par ${n} (entre 0 et ${n - 1})`}
                    placeholder="reste de a"
                    validate={(v) =>
                      v === ra
                        ? null
                        : v < 0 || v >= n
                          ? `Le reste est entre 0 et ${n - 1}.`
                          : `${a} = ${n} × q + r : essaie q = ${Math.floor(a / n)}.`
                    }
                    onCorrect={() => setStep(2)}
                  />
                ) : (
                  <Text>
                    1. {a} = {n} × {par((a - ra) / n)} + {ra} : reste {ra}
                  </Text>
                )}
                {step === 2 && (
                  <AnswerCheck
                    label={`2. Reste de ${b} dans la division par ${n} (entre 0 et ${n - 1})`}
                    placeholder="reste de b"
                    validate={(v) =>
                      v === rb
                        ? null
                        : v < 0 || v >= n
                          ? `Le reste est entre 0 et ${n - 1}.`
                          : `${b} = ${n} × q + r : essaie q = ${Math.floor(b / n)}.`
                    }
                    onCorrect={() => setStep(3)}
                  />
                )}
                {step >= 3 && (
                  <Text>
                    2. {b} = {n} × {par((b - rb) / n)} + {rb} : reste {rb}
                  </Text>
                )}
              </>
            )}

            {/* ---- Conclusion choisie par l'élève ---- */}
            {step === 3 && (
              <Stack gap="2">
                <Text fontWeight="medium">3. Que peux-tu conclure ?</Text>
                <HStack>
                  <Button variant="outline" onClick={() => chooseConclusion(true)}>
                    {a} ≡ {b} (mod {n})
                  </Button>
                  <Button variant="outline" onClick={() => chooseConclusion(false)}>
                    {a} ≢ {b} (mod {n})
                  </Button>
                </HStack>
                {wrongConclusion && (
                  <Text fontSize="sm" color="fg.error">
                    ✗ Relis le critère :{' '}
                    {method === 'difference' ? 'le reste de a − b par n est-il nul ?' : 'les deux restes sont-ils égaux ?'}
                  </Text>
                )}
              </Stack>
            )}

            {step === 4 && (
              <>
                <Alert.Root status={congruent ? 'success' : 'info'} variant="subtle">
                  <Alert.Indicator />
                  <Alert.Content>
                    <Alert.Title>
                      {congruent ? `${a} ≡ ${b} (mod ${n})` : `${a} ≢ ${b} (mod ${n})`}
                    </Alert.Title>
                    <Alert.Description>Rédaction : {proof}</Alert.Description>
                  </Alert.Content>
                </Alert.Root>
                <HStack>
                  <Button
                    variant="surface"
                    onClick={() => restart(method === 'difference' ? 'restes' : 'difference')}
                  >
                    Refaire avec la méthode {method === 'difference' ? 'des restes' : 'de la différence'}
                  </Button>
                  <Button variant="outline" onClick={() => update(randomParams())}>
                    Nouvel exercice
                  </Button>
                </HStack>
              </>
            )}
          </Stack>
        </Card.Body>
      </Card.Root>
    </Stack>
  )
}
