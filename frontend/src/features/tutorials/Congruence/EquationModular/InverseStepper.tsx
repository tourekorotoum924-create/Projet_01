import { useState } from 'react'
import { Alert, Button, Stack, Text } from '@chakra-ui/react'
import { AnswerCheck } from '../components/AnswerCheck'
import { mod, mulMod, par } from '../math/arith'
import { SolutionSummary } from './SolutionSummary'
import type { EquationProps } from './types'

/** Méthode de l'inverse : si a est inversible modulo n, x ≡ a⁻¹·b (mod n). */
export default function InverseStepper(props: EquationProps) {
  const { a, b, n, sol } = props
  const { A, B, d } = sol
  const [step, setStep] = useState<0 | 1 | 2 | 3>(0)
  const [u, setU] = useState(0)

  return (
    <Stack gap="4">
      {/* 0. Condition d'application */}
      <Text>
        a est inversible modulo n si et seulement si pgcd(a, n) = 1. Ici pgcd({A}, {n}) = <b>{d}</b>.
      </Text>

      {step === 0 &&
        (d !== 1 ? (
          <Alert.Root status="warning" variant="subtle">
            <Alert.Indicator />
            <Alert.Content>
              <Alert.Title>Méthode de l'inverse impossible</Alert.Title>
              <Alert.Description>
                {a} n'a pas d'inverse modulo {n}.{' '}
                {sol.solvable
                  ? `Mais ${d} divise ${B} : l'équation a ${d} solutions modulo ${n}. Utilise la méthode diophantienne.`
                  : `Et comme ${d} ne divise pas ${B}, l'équation n'a aucune solution.`}
              </Alert.Description>
            </Alert.Content>
          </Alert.Root>
        ) : (
          <Button alignSelf="flex-start" colorPalette="teal" onClick={() => setStep(1)}>
            Continuer
          </Button>
        ))}

      {/* 1. Trouver l'inverse */}
      {step === 1 && (
        <AnswerCheck
          label={`Trouve u tel que ${a}·u ≡ 1 (mod ${n})`}
          placeholder="u"
          validate={(v) =>
            mod(a * v - 1, n) === 0 ? null : `${a} × ${par(v)} = ${a * v} ≡ ${mod(a * v, n)} (mod ${n}), et non 1.`
          }
          onCorrect={(v) => {
            setU(mod(v, n))
            setStep(2)
          }}
          hint={`Algorithme d'Euclide étendu : cherche u et v tels que ${A}·u + ${n}·v = 1 ; ou teste u = 1 … ${n - 1}.`}
        />
      )}

      {step >= 2 && (
        <Text>
          ✓ u = {u} : {a} × {u} ≡ 1 (mod {n}). On multiplie les deux membres par u :
          <br />
          {u}·{par(a)}·x ≡ {u}·{par(b)} (mod {n}) ⟺ x ≡ {u}·{par(b)} (mod {n}).
        </Text>
      )}

      {/* 2. Calculer x₀ */}
      {step === 2 && (
        <AnswerCheck
          label={`Calcule x₀ = ${u} × ${par(b)} mod ${n} (entre 0 et ${n - 1})`}
          placeholder="x₀"
          validate={(v) => {
            const expected = mulMod(u, b, n)
            if (v === expected) return null
            if (mod(v, n) === expected) return `C'est bien congru, mais donne le reste entre 0 et ${n - 1}.`
            return `${u} × ${par(b)} = ${u * b}, dont le reste modulo ${n} n'est pas ${v}.`
          }}
          onCorrect={() => setStep(3)}
        />
      )}

      {step === 3 && (
        <>
          <Text>
            Vérification : {a} × {sol.x0} = {a * (sol.x0 ?? 0)} ≡ {B} (mod {n}) ✓
          </Text>
          <SolutionSummary {...props} />
        </>
      )}
    </Stack>
  )
}
