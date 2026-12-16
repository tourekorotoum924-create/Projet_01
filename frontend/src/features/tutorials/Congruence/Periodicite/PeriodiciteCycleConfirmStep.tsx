import { Stack, Text } from '@chakra-ui/react'
import { AnswerCheck } from '../components/AnswerCheck'
import { sub } from '../math/arith'

/**
 * L'élève identifie le début du cycle k₀ puis sa longueur λ.
 * La suite vient de répéter une valeur : r_last = r_k0.
 */
export function PeriodiciteCycleConfirmStep({
  last,
  repeated,
  k0,
  lambda,
  k0Found,
  onK0,
  onLambda,
}: {
  /** indice du terme qui répète une valeur déjà vue */
  last: number
  repeated: number
  k0: number
  lambda: number
  k0Found: boolean
  onK0: () => void
  onLambda: () => void
}) {
  return (
    <Stack gap="4">
      <Text>
        r{sub(last)} = {repeated} est un reste déjà obtenu : à partir de là, les calculs se répètent.
      </Text>
      {!k0Found ? (
        <AnswerCheck
          key="k0"
          label="k₀ : à quel indice ce reste est-il apparu pour la première fois ?"
          placeholder="k₀"
          validate={(v) =>
            v === k0 ? null : v < 0 || v > last ? `k₀ est un indice entre 0 et ${last - 1}.` : v === last ? `r${sub(last)} est la répétition ; cherche sa première apparition.` : `r${sub(v)} ≠ ${repeated}.`
          }
          onCorrect={onK0}
        />
      ) : (
        <>
          <Text>
            ✓ k₀ = {k0} : r{sub(k0)} = r{sub(last)} = {repeated}.
          </Text>
          <AnswerCheck
            key="lambda"
            label="λ : quelle est la longueur du cycle (la période) ?"
            placeholder="λ"
            validate={(v) => (v === lambda ? null : `Le cycle va de r${sub(k0)} à r${sub(last - 1)} : compte ses termes.`)}
            onCorrect={onLambda}
            hint={`λ = ${last} − ${k0}`}
          />
        </>
      )}
    </Stack>
  )
}
