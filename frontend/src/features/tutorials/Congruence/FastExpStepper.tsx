import { useMemo } from 'react'
import { Card, Heading, HStack, Progress, Stack, Text } from '@chakra-ui/react'
import { BackLink } from './components/BackLink'
import { ExponentiationTable } from './components/ExponentiationTable'
import { hasIntegers, usePersistentState } from './components/usePersistentState'
import { FastExpIntroStep } from './exponentiation/FastExpIntroStep'
import { FAST_EXP_LIMITS } from './exponentiation/limits'
import { FastExpResultStep } from './exponentiation/FastExpResultStep'
import { FastExpStep } from './exponentiation/FastExpStep'
import { fastExpTrace } from './math/arith'

interface State {
  a: number
  p: number
  n: number
  /** 0 = saisie, 1 = étapes, 2 = résultat */
  step: number
  /** étape en cours de l'algorithme */
  index: number
}

const INITIAL: State = { a: 2, p: 13, n: 7, step: 0, index: 0 }
const STORAGE_KEY = 'fast_exp_stepper_v4'

const isState = (v: unknown): v is State => {
  if (!hasIntegers('a', 'p', 'n', 'step', 'index')(v)) return false
  const s = v as State
  return (
    Math.abs(s.a) <= FAST_EXP_LIMITS.a &&
    s.p >= 0 &&
    s.p <= FAST_EXP_LIMITS.p &&
    s.n >= 2 &&
    s.n <= FAST_EXP_LIMITS.n &&
    [0, 1, 2].includes(s.step) &&
    s.index >= 0 &&
    s.index < Math.max(1, s.p.toString(2).length)
  )
}

export default function StepperFastExp() {
  const [state, setState] = usePersistentState<State>(STORAGE_KEY, INITIAL, isState)
  const { a, p, n, step, index } = state
  const update = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch }))

  const { rows, result } = useMemo(() => fastExpTrace(a, p, n), [a, p, n])

  const progress = step === 0 ? 0 : step === 2 ? 100 : (index / Math.max(1, rows.length)) * 100

  const handleCorrect = () => {
    if (index < rows.length - 1) update({ index: index + 1 })
    else update({ step: 2 })
  }

  return (
    <Stack gap="4">
      <BackLink />
      <Card.Root size="lg" variant="elevated">
        <Card.Header>
          <HStack justify="space-between" w="100%" flexWrap="wrap" gap="3">
            <Heading size="md">Exponentiation rapide</Heading>
            <HStack w={{ base: '100%', md: '40%' }}>
              <Progress.Root value={progress} max={100} flex="1" colorPalette="teal" size="sm">
                <Progress.Track bg="bg.emphasized">
                  <Progress.Range />
                </Progress.Track>
              </Progress.Root>
              <Text fontSize="sm">{Math.round(progress)} %</Text>
            </HStack>
          </HStack>
        </Card.Header>

        <Card.Body>
          {step === 0 && (
            <FastExpIntroStep
              a={a}
              p={p}
              n={n}
              setA={(v) => update({ a: v })}
              setP={(v) => update({ p: v })}
              setN={(v) => update({ n: v })}
              onStart={() => update({ step: p === 0 ? 2 : 1, index: 0 })}
            />
          )}

          {step === 1 && rows[index] && (
            <Stack gap="5">
              <Text>
                Calcul de {a}
                <sup>{p}</sup> mod {n}
              </Text>
              <ExponentiationTable rows={rows} n={n} upTo={index} />
              {/* key : les champs repartent vides à chaque nouvelle étape */}
              <FastExpStep key={index} row={rows[index]} index={index} total={rows.length} n={n} onCorrect={handleCorrect} />
            </Stack>
          )}

          {step === 2 && (
            <FastExpResultStep
              a={a}
              p={p}
              n={n}
              rows={rows}
              finalValue={result}
              onBack={() => update({ step: 1, index: 0 })}
              onReset={() => setState(INITIAL)}
            />
          )}
        </Card.Body>
      </Card.Root>
    </Stack>
  )
}
