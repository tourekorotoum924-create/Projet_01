import { Stack } from '@chakra-ui/react'
import { AnswerCheck } from '../components/AnswerCheck'
import { mod, sub } from '../math/arith'

/** L'élève calcule le terme suivant r_k = r_(k−1) × a mod n. */
export function PeriodiciteCycleStep({
  a,
  n,
  k,
  prev,
  expected,
  onCorrect,
}: {
  a: number
  n: number
  /** indice du terme à calculer */
  k: number
  /** r_(k−1) */
  prev: number
  /** r_k attendu */
  expected: number
  onCorrect: () => void
}) {
  return (
    <Stack gap="3">
      {/* key : champ vidé à chaque nouveau terme */}
      <AnswerCheck
        key={k}
        label={`Calcule r${sub(k)} = r${sub(k - 1)} × ${a} mod ${n} = ${prev} × ${a} mod ${n}`}
        placeholder={`r${sub(k)}`}
        validate={(v) => {
          if (v === expected) return null
          if (mod(v - prev * a, n) === 0) return `C'est congru, mais donne le reste entre 0 et ${n - 1}.`
          return `${prev} × ${a} = ${prev * a} ; quel est son reste dans la division par ${n} ?`
        }}
        onCorrect={onCorrect}
      />
    </Stack>
  )
}
