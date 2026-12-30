import { useMemo } from 'react'
import { Card, Heading, HStack, Progress, Stack, Text } from '@chakra-ui/react'
import { BackLink } from './components/BackLink'
import { hasIntegers, usePersistentState } from './components/usePersistentState'
import { powerCycle, reduceExponent } from './math/arith'
import { CycleTag } from './Periodicite/CycleTag'
import { PeriodiciteCycleConfirmStep } from './Periodicite/PeriodiciteCycleConfirmStep'
import { PeriodiciteCycleStep } from './Periodicite/PeriodiciteCycleStep'
import { PeriodiciteIntroStep } from './Periodicite/PeriodiciteIntroStep'
import { PeriodiciteReductionStep } from './Periodicite/PeriodiciteReductionStep'
import { PeriodiciteResultStep } from './Periodicite/PeriodiciteResultStep'
import { PERIODICITE_LIMITS } from './Periodicite/limits'

interface State {
  a: number
  n: number
  p: number
  /** 0 = saisie, 1 = calcul des termes, 2 = k₀ et λ, 3 = réduction, 4 = résultat */
  step: number
  /** nombre de termes r_0 … déjà calculés par l'élève */
  known: number
  /** 1 quand l'élève a trouvé k₀ (étape 2) */
  k0Found: number
}

const INITIAL: State = { a: 2, n: 7, p: 13, step: 0, known: 1, k0Found: 0 }
const STORAGE_KEY = 'periodicite_stepper_v4'
const PROGRESS = [0, 30, 60, 85, 100]

const isState = (v: unknown): v is State => {
  if (!hasIntegers('a', 'n', 'p', 'step', 'known', 'k0Found')(v)) return false
  const s = v as State
  if (s.a < 0 || s.a > PERIODICITE_LIMITS.a || s.n < 2 || s.n > PERIODICITE_LIMITS.n || s.p < 0) return false
  if (s.p > PERIODICITE_LIMITS.p || ![0, 1, 2, 3, 4].includes(s.step)) return false
  return s.known >= 1 && s.known <= powerCycle(s.a, s.n).values.length
}

export default function StepperPeriodicite() {
  const [state, setState] = usePersistentState<State>(STORAGE_KEY, INITIAL, isState)
  const { a, n, p, step, known, k0Found } = state
  const update = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch }))

  // Suite de référence : r_0 … r_(k0+λ), la dernière valeur étant la première répétition.
  const { values, k0, lambda } = useMemo(() => powerCycle(a, n), [a, n])
  const last = values.length - 1
  const pPrime = reduceExponent(p, k0, lambda)
  // Le cycle n'est montré qu'après que l'élève l'a identifié.
  const cycleShown = step >= 3

  const onTermCorrect = () => {
    const next = known + 1
    update(next === values.length ? { known: next, step: 2, k0Found: 0 } : { known: next })
  }

  return (
    <Stack gap="4">
      <BackLink />
      <Card.Root size="lg" variant="elevated">
        <Card.Header>
          <HStack justify="space-between" w="100%" flexWrap="wrap" gap="3">
            <Heading size="md">Puissances modulo n : périodicité</Heading>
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
              <PeriodiciteIntroStep
                a={a}
                n={n}
                p={p}
                setA={(v) => update({ a: v })}
                setN={(v) => update({ n: v })}
                setP={(v) => update({ p: v })}
                onStart={() => update({ step: 1, known: 1, k0Found: 0 })}
              />
            )}

            {step >= 1 && (
              <>
                <Text fontWeight="semibold">
                  Calcul de {a}
                  <sup>{p}</sup> mod {n} — suite r<sub>k</sub> = {a}
                  <sup>k</sup> mod {n}, avec r<sub>0</sub> = 1
                </Text>
                <HStack gap="2" flexWrap="wrap">
                  {values.slice(0, known).map((value, k) => (
                    <CycleTag
                      key={k}
                      k={k}
                      value={value}
                      inCycle={cycleShown && k >= k0 && k < last}
                      selected={step === 4 && k === pPrime}
                    />
                  ))}
                </HStack>
              </>
            )}

            {step === 1 && known < values.length && (
              <PeriodiciteCycleStep
                a={a}
                n={n}
                k={known}
                prev={values[known - 1]}
                expected={values[known]}
                onCorrect={onTermCorrect}
              />
            )}

            {step === 2 && (
              <PeriodiciteCycleConfirmStep
                last={last}
                repeated={values[last]}
                k0={k0}
                lambda={lambda}
                k0Found={k0Found === 1}
                onK0={() => update({ k0Found: 1 })}
                onLambda={() => update({ step: 3 })}
              />
            )}

            {step === 3 && (
              <PeriodiciteReductionStep p={p} k0={k0} lambda={lambda} onCorrect={() => update({ step: 4 })} />
            )}

            {step === 4 && (
              <PeriodiciteResultStep
                a={a}
                p={p}
                n={n}
                pPrime={pPrime}
                cycle={values.slice(k0, last)}
                finalValue={values[pPrime]}
                onBack={() => update({ step: 3 })}
                onReset={() => setState(INITIAL)}
              />
            )}
          </Stack>
        </Card.Body>
      </Card.Root>
    </Stack>
  )
}
