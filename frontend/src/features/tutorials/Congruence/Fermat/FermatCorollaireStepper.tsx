import { useMemo } from 'react'
import { Alert, Button, Card, Heading, HStack, Progress, Stack, Text } from '@chakra-ui/react'
import { AnswerCheck } from '../components/AnswerCheck'
import { ExponentiationTable } from '../components/ExponentiationTable'
import { LabeledNumber } from '../components/LabeledNumber'
import { ModularCircle } from '../components/ModularCircle'
import { hasIntegers, usePersistentState } from '../components/usePersistentState'
import { fastExpTrace, isPrime, mod, pow } from '../math/arith'
import { ConditionList } from './ConditionList'

/**
 * Corollaire du petit théorème de Fermat : si p est premier, alors pour TOUT entier a,
 *   a^p ≡ a (mod p)   — y compris quand p divise a.
 */
interface State {
  a: number
  p: number
  /** 0 = saisie, 1 = hypothèse + a mod p, 2 = vérification de a^p mod p */
  step: number
}

const INITIAL: State = { a: 12, p: 7, step: 0 }
const STORAGE_KEY = 'fermat_corollaire_stepper_v4'
const PROGRESS = [0, 50, 100]

const isState = (v: unknown): v is State =>
  hasIntegers('a', 'p', 'step')(v) && (v as State).p >= 2 && [0, 1, 2].includes((v as State).step)

export default function FermatCorollaireStepper() {
  const [state, setState] = usePersistentState<State>(STORAGE_KEY, INITIAL, isState)
  const { a, p, step } = state
  const update = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch }))

  const prime = isPrime(p)
  const r = mod(a, p)
  const trace = useMemo(() => fastExpTrace(a, p, p), [a, p])

  return (
    <Card.Root size="lg" variant="elevated">
      <Card.Header>
        <HStack justify="space-between" w="100%" flexWrap="wrap" gap="3">
          <Heading size="md">Corollaire : aᵖ ≡ a (mod p)</Heading>
          <Progress.Root value={PROGRESS[step]} w={{ base: '100%', md: '35%' }} colorPalette="teal" size="sm">
            <Progress.Track bg="bg.emphasized">
              <Progress.Range />
            </Progress.Track>
          </Progress.Root>
        </HStack>
      </Card.Header>

      <Card.Body>
        <Stack gap="5">
          <Text>
            Si p est premier, alors pour <b>tout</b> entier a : a<sup>p</sup> ≡ a (mod p). Contrairement au théorème,
            il n'y a pas besoin que p ne divise pas a.
          </Text>

          {step === 0 && (
            <>
              <HStack gap="4" align="start" flexWrap="wrap">
                <LabeledNumber label="a" value={a} onChange={(v) => update({ a: v })} min={-10000} max={10000} />
                <LabeledNumber label="p" value={p} onChange={(v) => update({ p: v })} min={2} max={10000} />
              </HStack>
              <Button alignSelf="flex-start" colorPalette="teal" onClick={() => update({ step: 1 })}>
                Commencer
              </Button>
            </>
          )}

          {step === 1 && (
            <>
              <ConditionList items={[{ ok: prime, label: `p = ${p} est premier` }]} />
              {!prime ? (
                <Alert.Root status="error" variant="subtle">
                  <Alert.Indicator />
                  <Alert.Content>
                    <Alert.Title>Le corollaire ne s'applique pas</Alert.Title>
                    <Alert.Description>
                      {p} n'est pas premier.{' '}
                      {trace.result !== r
                        ? `D'ailleurs ${pow(a, p)} ≡ ${trace.result} ≢ ${r} (mod ${p}).`
                        : `Ici ${pow(a, p)} ≡ ${a} (mod ${p}) par hasard, mais ce n'est pas vrai en général.`}
                    </Alert.Description>
                  </Alert.Content>
                </Alert.Root>
              ) : (
                <AnswerCheck
                  label={`Le corollaire prédit ${pow(a, p)} ≡ ${a} (mod ${p}). Calcule ${a} mod ${p} (entre 0 et ${p - 1}).`}
                  placeholder={`${a} mod ${p}`}
                  validate={(v) =>
                    v === r
                      ? null
                      : mod(v - a, p) === 0
                        ? `C'est congru, mais donne le reste entre 0 et ${p - 1}.`
                        : `${a} = ${p} × q + r : le reste n'est pas ${v}.`
                  }
                  onCorrect={() => update({ step: 2 })}
                />
              )}
              <Button alignSelf="flex-start" variant="outline" onClick={() => update({ step: 0 })}>
                Modifier
              </Button>
            </>
          )}

          {step === 2 && (
            <>
              <Text>
                Vérifions en calculant {a}
                <sup>{p}</sup> mod {p} par exponentiation rapide :
              </Text>
              <ExponentiationTable rows={trace.rows} n={p} result={trace.result} />

              <Alert.Root status="success" variant="subtle">
                <Alert.Indicator />
                <Alert.Content>
                  <Alert.Title>
                    {a}
                    <sup>{p}</sup> ≡ {trace.result} ≡ {a} (mod {p}) ✓
                  </Alert.Title>
                  <Alert.Description>
                    {r === 0
                      ? `Ici ${p} divise ${a} : les deux membres valent 0 modulo ${p}. Le théorème ne couvre pas ce cas, le corollaire si.`
                      : `Comme ${p} ne divise pas ${a}, ${a} est inversible modulo ${p} : en simplifiant par ${a}, on retrouve ${pow(a, p - 1)} ≡ 1 (mod ${p}), le petit théorème.`}
                  </Alert.Description>
                </Alert.Content>
              </Alert.Root>

              <ModularCircle
                modulus={p}
                highlight={r}
                label={`${pow(a, p)} et ${a} sont sur le même reste : ${r}`}
              />

              <Button alignSelf="flex-start" variant="outline" onClick={() => setState(INITIAL)}>
                Nouvel exercice
              </Button>
            </>
          )}
        </Stack>
      </Card.Body>
    </Card.Root>
  )
}
