import { useMemo } from 'react'
import { Alert, Button, Card, Heading, HStack, Progress, Stack, Text } from '@chakra-ui/react'
import { AnswerCheck } from '../components/AnswerCheck'
import { ExponentiationTable } from '../components/ExponentiationTable'
import { LabeledNumber } from '../components/LabeledNumber'
import { ModularCircle } from '../components/ModularCircle'
import { hasIntegers, usePersistentState } from '../components/usePersistentState'
import { fastExpTrace, isPrime, mod, modPow, pow } from '../math/arith'
import { ConditionList } from './ConditionList'

/**
 * Petit théorème de Fermat : si n est premier et ne divise pas a, alors a^(n−1) ≡ 1 (mod n).
 * Application : a^N ≡ a^N' (mod n) avec N' = N mod (n − 1).
 */
interface State {
  a: number
  N: number
  n: number
  /** 0 = saisie, 1 = hypothèses, 2 = réduction de l'exposant, 3 = résultat */
  step: number
  /** exposant réduit N' validé par l'élève, −1 si non utilisé */
  reduced: number
}

const INITIAL: State = { a: 2, N: 100, n: 7, step: 0, reduced: -1 }
const STORAGE_KEY = 'fermat_stepper_v4'
const PROGRESS = [0, 33, 66, 100]

const isState = (v: unknown): v is State =>
  hasIntegers('a', 'N', 'n', 'step', 'reduced')(v) &&
  (v as State).n >= 2 &&
  (v as State).N >= 0 &&
  [0, 1, 2, 3].includes((v as State).step)

export default function FermatStepper() {
  const [state, setState] = usePersistentState<State>(STORAGE_KEY, INITIAL, isState)
  const { a, N, n, step, reduced } = state
  const update = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch }))

  const prime = isPrime(n)
  const divides = mod(a, n) === 0
  const expected = n > 1 ? N % (n - 1) : 0
  const value = modPow(a, N, n)
  const trace = useMemo(() => fastExpTrace(a, Math.max(reduced, 0), n), [a, reduced, n])

  // Contre-exemple quand n n'est pas premier : la « réduction » donnerait un autre résultat.
  const wrongIfApplied = modPow(a, expected, n)

  return (
    <Card.Root size="lg" variant="elevated">
      <Card.Header>
        <HStack justify="space-between" w="100%" flexWrap="wrap" gap="3">
          <Heading size="md">Petit théorème de Fermat</Heading>
          <Progress.Root value={PROGRESS[step]} w={{ base: '100%', md: '35%' }} colorPalette="teal" size="sm">
            <Progress.Track bg="bg.emphasized">
              <Progress.Range />
            </Progress.Track>
          </Progress.Root>
        </HStack>
      </Card.Header>

      <Card.Body>
        <Stack gap="5">
          {step === 0 && (
            <>
              <Text>
                Calculer a<sup>N</sup> mod n quand n est premier, en réduisant l'exposant.
              </Text>
              <HStack gap="4" align="start" flexWrap="wrap">
                <LabeledNumber label="a" value={a} onChange={(v) => update({ a: v })} min={-10000} max={10000} />
                <LabeledNumber label="N (exposant)" value={N} onChange={(v) => update({ N: v })} min={0} max={1_000_000_000} width="160px" />
                <LabeledNumber label="n" value={n} onChange={(v) => update({ n: v })} min={2} max={100000} />
              </HStack>
              <Button alignSelf="flex-start" colorPalette="teal" onClick={() => update({ step: 1, reduced: -1 })}>
                Commencer
              </Button>
            </>
          )}

          {step >= 1 && (
            <Text fontWeight="semibold">
              Calcul de {a}
              <sup>{N}</sup> mod {n}
            </Text>
          )}

          {/* 1. Hypothèses */}
          {step === 1 && (
            <>
              <Text>Le théorème s'applique si :</Text>
              <ConditionList
                items={[
                  { ok: prime, label: `n = ${n} est premier` },
                  { ok: !divides, label: `n ne divise pas a (${a} mod ${n} = ${mod(a, n)})` },
                ]}
              />

              {!prime && (
                <Alert.Root status="error" variant="subtle">
                  <Alert.Indicator />
                  <Alert.Content>
                    <Alert.Title>Le théorème de Fermat ne s'applique pas</Alert.Title>
                    <Alert.Description>
                      {n} n'est pas premier.{' '}
                      {wrongIfApplied !== value
                        ? `Réduire quand même l'exposant donnerait ${pow(a, expected)} ≡ ${wrongIfApplied}, alors que ${pow(a, N)} ≡ ${value} (mod ${n}) : c'est faux. `
                        : ''}
                      Utilise l'exponentiation rapide ou la périodicité.
                    </Alert.Description>
                  </Alert.Content>
                </Alert.Root>
              )}

              {prime && divides && (
                <Alert.Root status="info" variant="subtle">
                  <Alert.Indicator />
                  <Alert.Content>
                    <Alert.Title>Pas besoin de Fermat</Alert.Title>
                    <Alert.Description>
                      {n} divise {a}, donc {a} ≡ 0 (mod {n}) et{' '}
                      {N === 0 ? `${pow(a, 0)} = 1.` : `${pow(a, N)} ≡ ${pow(0, N)} = 0 (mod ${n}).`}
                    </Alert.Description>
                  </Alert.Content>
                </Alert.Root>
              )}

              {prime && !divides && (
                <Text>
                  Donc {a}
                  <sup>{n - 1}</sup> ≡ 1 (mod {n}). En écrivant N = {n - 1}·q + N′ avec 0 ≤ N′ &lt; {n - 1} :{' '}
                  {a}
                  <sup>N</sup> = ({a}
                  <sup>{n - 1}</sup>)<sup>q</sup> × {a}
                  <sup>N′</sup> ≡ 1<sup>q</sup> × {a}
                  <sup>N′</sup> (mod {n}).
                </Text>
              )}

              <HStack>
                <Button variant="outline" onClick={() => update({ step: 0 })}>
                  Modifier
                </Button>
                {prime && (
                  <Button colorPalette="teal" onClick={() => update({ step: divides ? 3 : 2 })}>
                    {divides ? 'Voir le résultat' : 'Réduire l’exposant'}
                  </Button>
                )}
              </HStack>
            </>
          )}

          {/* 2. Réduction de l'exposant */}
          {step === 2 && (
            <AnswerCheck
              label={`Calcule N′ = ${N} mod ${n - 1}`}
              placeholder="N′"
              validate={(v) => {
                if (v === expected) return null
                if (v >= 0 && mod(v - N, n - 1) === 0) return `C'est congru, mais prends le reste : entre 0 et ${n - 2}.`
                return `${N} = ${n - 1} × q + N′ : le reste n'est pas ${v}.`
              }}
              onCorrect={(v) => update({ step: 3, reduced: v })}
              hint={`${N} = ${n - 1} × ${Math.floor(N / (n - 1))} + …`}
            />
          )}

          {/* 3. Résultat */}
          {step === 3 && (
            <>
              <Alert.Root status="success" variant="subtle">
                <Alert.Indicator />
                <Alert.Content>
                  <Alert.Title>Résultat</Alert.Title>
                  <Alert.Description>
                    {reduced >= 0 ? (
                      <>
                        {a}
                        <sup>{N}</sup> ≡ {a}
                        <sup>{reduced}</sup> ≡ <strong>{value}</strong> (mod {n})
                      </>
                    ) : (
                      <>
                        {a}
                        <sup>{N}</sup> ≡ <strong>{value}</strong> (mod {n})
                      </>
                    )}
                  </Alert.Description>
                </Alert.Content>
              </Alert.Root>

              {reduced > 0 && (
                <Stack gap="2">
                  <Text fontSize="sm" color="fg.muted">
                    Calcul de {a}
                    <sup>{reduced}</sup> mod {n} par exponentiation rapide :
                  </Text>
                  <ExponentiationTable rows={trace.rows} n={n} result={trace.result} />
                </Stack>
              )}
              {reduced === 0 && (
                <Text>
                  N′ = 0 : {a}
                  <sup>{N}</sup> ≡ {a}
                  <sup>0</sup> = 1 (mod {n}).
                </Text>
              )}

              <ModularCircle modulus={n} highlight={value} label={`${pow(a, N)} ≡ ${value} (mod ${n})`} />

              <HStack>
                {reduced >= 0 && (
                  <Button variant="surface" onClick={() => update({ step: 2 })}>
                    Revoir la réduction
                  </Button>
                )}
                <Button variant="outline" onClick={() => setState(INITIAL)}>
                  Nouvel exercice
                </Button>
              </HStack>
            </>
          )}
        </Stack>
      </Card.Body>
    </Card.Root>
  )
}
