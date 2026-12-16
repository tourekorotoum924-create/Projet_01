import { useMemo, useState } from 'react'
import { Alert, Box, Button, Card, Code, Heading, HStack, RadioGroup, Stack, Text } from '@chakra-ui/react'
import { BezoutVisualizer } from '../components/euclid/BezoutVisualizer'
import { EuclidStepList } from '../components/euclid/EuclidStepList'
import { BackLink } from './components/BackLink'
import { BruteForceStepList } from './components/BruteForceStepList'
import { LabeledNumber } from './components/LabeledNumber'
import { ModularCircle } from './components/ModularCircle'
import { par } from './math/arith'
import { solveModular } from './math/solve-modular'
import type { MethodKey } from './math/types'

const METHODS: { key: MethodKey; label: string; description: string }[] = [
  { key: 'euclid', label: 'Euclide étendu', description: "inverse de a' modulo n' par Bézout" },
  { key: 'bruteforce', label: 'Essais', description: 'on teste x = 0 … n − 1' },
]

/** Résolution commentée de a·x ≡ b (mod n), y compris quand pgcd(a, n) ≠ 1. */
export const ModularEquationStepper = () => {
  const [a, setA] = useState(6)
  const [b, setB] = useState(8)
  const [n, setN] = useState(14)
  const [method, setMethod] = useState<MethodKey>('euclid')
  // Le résultat n'est affiché que pour l'énoncé qui a été résolu.
  const [solvedKey, setSolvedKey] = useState<string | null>(null)

  const key = `${a}:${b}:${n}:${method}`
  const res = useMemo(() => solveModular({ a, b, n, method }), [a, b, n, method])
  const shown = solvedKey === key
  const { A, B, gcd: d, reduced } = res
  const u = res.euclid?.inverse ?? null

  return (
    <Stack gap="4">
      <BackLink />
      <Card.Root size="lg" variant="elevated">
        <Card.Header>
          <Heading size="md">Équation a·x ≡ b (mod n)</Heading>
        </Card.Header>
        <Card.Body>
          <Stack gap="5">
            <HStack gap="4" align="start" flexWrap="wrap">
              <LabeledNumber label="a" value={a} onChange={setA} min={-1000} max={1000} />
              <LabeledNumber label="b" value={b} onChange={setB} min={-1000} max={1000} />
              <LabeledNumber label="n" value={n} onChange={setN} min={2} max={200} />
            </HStack>

            <RadioGroup.Root
              value={method}
              onValueChange={(e) => e.value && setMethod(e.value as MethodKey)}
              colorPalette="teal"
            >
              <Stack gap="2">
                {METHODS.map((m) => (
                  <RadioGroup.Item key={m.key} value={m.key}>
                    <RadioGroup.ItemHiddenInput />
                    <RadioGroup.ItemIndicator />
                    <RadioGroup.ItemText>
                      {m.label}{' '}
                      <Text as="span" fontSize="sm" color="fg.muted">
                        — {m.description}
                      </Text>
                    </RadioGroup.ItemText>
                  </RadioGroup.Item>
                ))}
              </Stack>
            </RadioGroup.Root>

            <HStack>
              <Text fontSize="lg" fontWeight="semibold">
                {a}·x ≡ {b} (mod {n})
              </Text>
              <Button colorPalette="teal" onClick={() => setSolvedKey(key)} disabled={shown}>
                Résoudre
              </Button>
            </HStack>
          </Stack>
        </Card.Body>
      </Card.Root>

      {shown && (
        <Card.Root>
          <Card.Body>
            <Stack gap="4">
              {/* 1. Normalisation */}
              {(a !== A || b !== B) && (
                <Text>
                  On remplace a et b par leurs restes : {a} ≡ {A} et {b} ≡ {B} (mod {n}), d'où {A}·x ≡ {B} (mod{' '}
                  {n}).
                </Text>
              )}

              {/* 2. Condition d'existence */}
              <Text>
                d = pgcd({A}, {n}) = <b>{d}</b>.{' '}
                {res.status === 'ok'
                  ? d === 1
                    ? `${A} est inversible modulo ${n} : une seule solution modulo ${n}.`
                    : `${d} divise ${B} : il y a ${d} solutions modulo ${n}.`
                  : `${d} ne divise pas ${B} : aucune solution.`}
              </Text>

              {/* 3. Réduction (si d > 1) */}
              {res.status === 'ok' && d > 1 && method === 'euclid' && (
                <Text>
                  On divise tout par {d} : <Code>{reduced.a}·x ≡ {reduced.b} (mod {reduced.n})</Code>, avec pgcd(
                  {reduced.a}, {reduced.n}) = 1.
                </Text>
              )}

              {/* 4. Détail de la méthode */}
              {method === 'euclid' && res.euclid && (
                <Stack gap="3">
                  <EuclidStepList steps={res.euclid.steps} n={reduced.n} a={reduced.a} />
                  <BezoutVisualizer
                    s={res.euclid.s}
                    t={res.euclid.t}
                    n={reduced.n}
                    a={reduced.a}
                    gcd={res.euclid.gcd}
                  />
                  {u !== null && (
                    <Text>
                      On multiplie par u = {u} : x ≡ {u} × {reduced.b} = {u * reduced.b} ≡ <b>{res.solution}</b> (mod{' '}
                      {reduced.n}).
                    </Text>
                  )}
                </Stack>
              )}
              {method === 'bruteforce' && res.bruteForceSteps && (
                <BruteForceStepList steps={res.bruteForceSteps} A={A} B={B} n={n} />
              )}

              {/* 5. Conclusion */}
              <Alert.Root status={res.status === 'ok' ? 'success' : 'error'} variant="subtle">
                <Alert.Indicator />
                <Alert.Content>
                  <Alert.Title>{res.status === 'ok' ? 'Solutions' : 'Aucune solution'}</Alert.Title>
                  <Alert.Description>
                    {res.status === 'ok' ? (
                      <>
                        x ≡ {res.solutions.join(' ou ')} (mod {n})
                        {d > 1 && ` — c'est-à-dire x ≡ ${res.solution} (mod ${reduced.n})`}
                      </>
                    ) : (
                      `${d} ne divise pas ${B}.`
                    )}
                  </Alert.Description>
                </Alert.Content>
              </Alert.Root>

              {res.status === 'ok' && (
                <Box fontSize="sm" color="fg.muted">
                  {res.solutions.map((x) => (
                    <div key={x}>
                      Vérification : {par(a)} × {x} = {a * x} ≡ {b} (mod {n}) car {a * x} − {par(b)} = {a * x - b} = {n} × {par((a * x - b) / n)} ✓
                    </div>
                  ))}
                </Box>
              )}

              <ModularCircle
                modulus={n}
                marks={res.solutions}
                label={res.status === 'ok' ? `Solutions modulo ${n}` : `Aucun reste ne convient`}
              />
            </Stack>
          </Card.Body>
        </Card.Root>
      )}
    </Stack>
  )
}
