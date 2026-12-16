import { Stack, Text } from '@chakra-ui/react'
import { AnswerCheck } from '../components/AnswerCheck'
import { reduceExponent } from '../math/arith'

/** L'élève réduit l'exposant : p′ = p si p < k₀, sinon p′ = k₀ + (p − k₀) mod λ. */
export function PeriodiciteReductionStep({
  p,
  k0,
  lambda,
  onCorrect,
}: {
  p: number
  k0: number
  lambda: number
  onCorrect: () => void
}) {
  const expected = reduceExponent(p, k0, lambda)
  return (
    <Stack gap="3">
      <Text>
        Les restes se répètent tous les λ = {lambda} rangs à partir de k₀ = {k0}. Donc pour p ≥ {k0} : r<sub>p</sub> =
        r<sub>p′</sub> avec p′ = {k0} + (p − {k0}) mod {lambda}, et p′ = p si p &lt; {k0}.
      </Text>
      <AnswerCheck
        label={`Calcule p′ pour p = ${p}`}
        placeholder="p′"
        validate={(v) => {
          if (v === expected) return null
          if (p < k0) return `${p} < ${k0} : on est avant le cycle, p′ = p.`
          if (v >= k0 && (v - k0) % lambda === (p - k0) % lambda)
            return `C'est bien dans la même position du cycle, mais prends p′ entre ${k0} et ${k0 + lambda - 1}.`
          return `p − k₀ = ${p - k0} ; quel est son reste dans la division par ${lambda} ?`
        }}
        onCorrect={onCorrect}
      />
    </Stack>
  )
}
