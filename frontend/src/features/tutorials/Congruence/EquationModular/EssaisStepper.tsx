import { useState } from 'react'
import { Button, Stack, Text } from '@chakra-ui/react'
import { AnswerCheck } from '../components/AnswerCheck'
import { mod, par } from '../math/arith'
import { SolutionSummary } from './SolutionSummary'
import type { EquationProps } from './types'

/** Méthode par essais : l'élève teste des valeurs de x jusqu'à en trouver une. */
export default function EssaisStepper(props: EquationProps) {
  const { a, b, n, sol } = props
  const [done, setDone] = useState<'found' | 'none' | null>(null)
  const [found, setFound] = useState<number | null>(null)
  const [noneError, setNoneError] = useState(false)

  if (done) {
    return (
      <Stack gap="4">
        {done === 'found' && found !== null && (
          <Text>
            ✓ x = {found} convient : {a} × {par(found)} = {a * found} ≡ {mod(b, n)} (mod {n}).
          </Text>
        )}
        {done === 'none' && <Text>✓ Exact : aucun reste de 0 à {n - 1} ne convient.</Text>}
        <Text fontSize="sm" color="fg.muted">
          Il suffit de tester x = 0, 1, …, {n - 1} : deux entiers congrus modulo {n} donnent le même résultat.
        </Text>
        <SolutionSummary {...props} />
      </Stack>
    )
  }

  return (
    <Stack gap="4">
      <AnswerCheck
        label={`Propose une valeur de x telle que ${a}·x ≡ ${b} (mod ${n})`}
        placeholder="x"
        validate={(x) =>
          mod(a * x - b, n) === 0
            ? null
            : `${a} × ${par(x)} = ${a * x} ≡ ${mod(a * x, n)} (mod ${n}), et non ${mod(b, n)}.`
        }
        onCorrect={(x) => {
          setFound(x)
          setDone('found')
        }}
        hint={`Teste méthodiquement x = 0, 1, 2, … jusqu'à ${n - 1} : au-delà, les restes se répètent.`}
      />
      <Stack gap="1">
        <Button
          variant="outline"
          alignSelf="flex-start"
          onClick={() => (sol.solvable ? setNoneError(true) : setDone('none'))}
        >
          Je pense qu'il n'y a aucune solution
        </Button>
        {noneError && (
          <Text fontSize="sm" color="fg.error">
            ✗ Si, il existe au moins une solution entre 0 et {n - 1}. Continue à chercher.
          </Text>
        )}
      </Stack>
    </Stack>
  )
}
