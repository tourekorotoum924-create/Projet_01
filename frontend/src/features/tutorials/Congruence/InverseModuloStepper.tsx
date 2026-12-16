import { useMemo, useState } from 'react'
import { Alert, Box, Button, Card, Heading, HStack, RadioGroup, Separator, Stack, Text } from '@chakra-ui/react'
import { BezoutVisualizer } from '../components/euclid/BezoutVisualizer'
import { EuclidStepList } from '../components/euclid/EuclidStepList'
import type { Attempt } from '../components/history/AttemptHistory'
import { AttemptHistory } from '../components/history/AttemptHistory'
import { BackLink } from './components/BackLink'
import { LabeledNumber } from './components/LabeledNumber'
import { usePersistentState } from './components/usePersistentState'
import { gcd, mod, par } from './math/arith'
import { bruteForceInverse } from './math/bruteforce-inverse'
import type { EuclidResult } from './math/extended-euclid'
import { extendedEuclid } from './math/extended-euclid'

type Method = 'euclid' | 'bruteforce'

type Props = {
  initialA?: number
  initialN?: number
  onValidate?: (payload: {
    a: number
    n: number
    method: Method
    result: number | null
    gcd: number
    steps: EuclidResult['steps']
  }) => void
  persistKey?: string
}

const isHistory = (v: unknown): v is Attempt[] =>
  Array.isArray(v) &&
  v.every(
    (it) =>
      typeof it === 'object' &&
      it !== null &&
      Number.isInteger((it as Attempt).a) &&
      Number.isInteger((it as Attempt).n) &&
      typeof (it as Attempt).at === 'string',
  )

/** Inverse de a modulo n, par Euclide étendu (Bézout) ou par essais. */
export const InverseModuloStepper = ({
  initialA = 3,
  initialN = 7,
  onValidate,
  persistKey = 'inverse-modulo-history',
}: Props) => {
  const [a, setA] = useState(initialA)
  const [n, setN] = useState(initialN)
  const [method, setMethod] = useState<Method>('euclid')
  const [computedKey, setComputedKey] = useState<string | null>(null)
  const [history, setHistory] = usePersistentState<Attempt[]>(persistKey, [], isHistory)

  const key = `${a}:${n}:${method}`
  const A = mod(a, n)
  const d = gcd(a, n)
  // Euclide sur (n, A) : les nombres manipulés sont positifs et plus lisibles pour l'élève.
  const euclid = useMemo(() => extendedEuclid(A, n), [A, n])
  const brute = useMemo(() => bruteForceInverse(A, n), [A, n])
  const inverse = method === 'euclid' ? euclid.inverse : brute.inverse
  const shown = computedKey === key

  const compute = () => {
    setComputedKey(key)
    onValidate?.({ a, n, method, result: inverse, gcd: d, steps: euclid.steps })
    setHistory((prev) => [{ a, n, method, result: inverse, gcd: d, at: new Date().toISOString() }, ...prev].slice(0, 20))
  }

  return (
    <Stack gap="4">
      <BackLink />
      <Card.Root size="lg" variant="elevated">
        <Card.Header>
          <Heading size="md">Inverse de a modulo n</Heading>
        </Card.Header>
        <Card.Body>
          <Stack gap="5">
            <Text>
              On cherche u tel que a·u ≡ 1 (mod n). Il existe si et seulement si pgcd(a, n) = 1.
            </Text>
            <HStack gap="4" align="start" flexWrap="wrap">
              <LabeledNumber label="a" value={a} onChange={setA} min={-1_000_000} max={1_000_000} width="160px" />
              <LabeledNumber label="n" value={n} onChange={setN} min={2} max={10_000} />
            </HStack>
            <RadioGroup.Root
              value={method}
              onValueChange={(e) => e.value && setMethod(e.value as Method)}
              colorPalette="teal"
            >
              <HStack gap="6">
                <RadioGroup.Item value="euclid">
                  <RadioGroup.ItemHiddenInput />
                  <RadioGroup.ItemIndicator />
                  <RadioGroup.ItemText>Euclide étendu</RadioGroup.ItemText>
                </RadioGroup.Item>
                <RadioGroup.Item value="bruteforce">
                  <RadioGroup.ItemHiddenInput />
                  <RadioGroup.ItemIndicator />
                  <RadioGroup.ItemText>Essais</RadioGroup.ItemText>
                </RadioGroup.Item>
              </HStack>
            </RadioGroup.Root>
            <Button alignSelf="flex-start" colorPalette="teal" onClick={compute} disabled={shown}>
              Calculer
            </Button>
          </Stack>
        </Card.Body>
      </Card.Root>

      {shown && (
        <Card.Root>
          <Card.Body>
            <Stack gap="4">
              {a !== A && (
                <Text>
                  {a} ≡ {A} (mod {n}) : on cherche l'inverse de {A}.
                </Text>
              )}

              {method === 'euclid' ? (
                <>
                  <EuclidStepList steps={euclid.steps} n={n} a={A} />
                  <BezoutVisualizer s={euclid.s} t={euclid.t} n={n} a={A} gcd={euclid.gcd} />
                </>
              ) : (
                <Text>
                  Essais de u = 0 à {n - 1} :{' '}
                  {brute.tries
                    .slice(0, 40)
                    .map((u) => `${A}×${u} ≡ ${mod(A * u, n)}`)
                    .join(' ; ')}
                  {brute.tries.length > 40 ? ' ; …' : ''}
                </Text>
              )}

              <Alert.Root status={inverse !== null ? 'success' : 'error'} variant="subtle">
                <Alert.Indicator />
                <Alert.Content>
                  <Alert.Title>
                    {inverse !== null ? `${par(a)}⁻¹ ≡ ${inverse} (mod ${n})` : `Pas d'inverse`}
                  </Alert.Title>
                  <Alert.Description>
                    {inverse !== null
                      ? `Vérification : ${par(a)} × ${inverse} = ${a * inverse} ≡ ${mod(a * inverse, n)} (mod ${n}) ✓`
                      : `pgcd(${a}, ${n}) = ${d} ≠ 1 : aucun u ne vérifie ${a}·u ≡ 1 (mod ${n}).`}
                  </Alert.Description>
                </Alert.Content>
              </Alert.Root>
            </Stack>
          </Card.Body>
        </Card.Root>
      )}

      <Box p="4" borderWidth="1px" rounded="md">
        <HStack justify="space-between" mb="2">
          <Text fontWeight="bold">Historique</Text>
          {history.length > 0 && (
            <Button size="xs" variant="ghost" onClick={() => setHistory([])}>
              Effacer
            </Button>
          )}
        </HStack>
        <Separator mb="3" />
        <AttemptHistory items={history} />
      </Box>
    </Stack>
  )
}
