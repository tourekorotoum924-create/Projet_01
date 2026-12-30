import { useState } from 'react'
import { Button, HStack, Progress, Stack, Text } from '@chakra-ui/react'
import { AnswerCheck } from '../components/AnswerCheck'
import { gcd, mod, mulMod, par } from '../math/arith'
import { SolutionSummary } from './SolutionSummary'
import type { EquationProps } from './types'

const LAST = 6

/**
 * Méthode diophantienne (cas général, même si pgcd(a, n) ≠ 1) :
 * a·x ≡ b (mod n) ⟺ a·x − n·k = b ; solutions ssi d = pgcd(a, n) divise b ;
 * on divise par d puis on résout a'·x ≡ b' (mod n') avec pgcd(a', n') = 1.
 */
export default function DiophantienneStepper(props: EquationProps) {
  const { a, b, n, sol } = props
  const { A, B, d, aR, bR, nR } = sol
  const [step, setStep] = useState(0)
  const [u, setU] = useState(0)
  const next = () => setStep((s) => s + 1)

  return (
    <Stack gap="4">
      <HStack>
        <Progress.Root value={(step / LAST) * 100} flex="1" colorPalette="teal" size="sm">
          <Progress.Track bg="bg.emphasized">
            <Progress.Range />
          </Progress.Track>
        </Progress.Root>
        <Text fontSize="sm">
          {step}/{LAST}
        </Text>
      </HStack>

      {/* 1. Traduction */}
      {step >= 1 && (
        <Text>
          1. {a}·x ≡ {b} (mod {n}) ⟺ il existe k ∈ ℤ tel que {a}·x − {n}·k = {b}.
        </Text>
      )}

      {/* 2. PGCD et condition */}
      {step === 2 && (
        <AnswerCheck
          label={`2. Calcule d = pgcd(${A}, ${n})`}
          placeholder="d"
          validate={(v) => (v === d ? null : `Non : ${v} ${A % v === 0 && n % v === 0 ? "divise bien les deux, mais ce n'est pas le plus grand" : 'ne divise pas les deux nombres'}.`)}
          onCorrect={next}
          hint={`Algorithme d'Euclide : pgcd(${n}, ${A}) = pgcd(${A}, ${n} mod ${A || 1}) = …`}
        />
      )}
      {step >= 3 && (
        <Text>
          2. d = pgcd({A}, {n}) = {d}.{' '}
          {sol.solvable ? `${d} divise ${B} : il y a des solutions.` : `${d} ne divise pas ${B}.`}
        </Text>
      )}
      {step >= 3 && !sol.solvable && <SolutionSummary {...props} />}

      {/* 3. Réduction */}
      {sol.solvable && step >= 3 && (
        <Text>
          3. On divise par d = {d} : a' = {aR}, b' = {bR}, n' = {nR}, d'où {aR}·x ≡ {bR} (mod {nR}) avec
          pgcd({aR}, {nR}) = {gcd(aR, nR)}.
        </Text>
      )}
      {sol.solvable && step === 3 && (
        <Button alignSelf="flex-start" colorPalette="teal" onClick={() => setStep(nR === 1 ? 5 : 4)}>
          Continuer
        </Button>
      )}

      {/* 4. Inverse de a' modulo n' */}
      {sol.solvable && step === 4 && (
        <AnswerCheck
          label={`4. Trouve u tel que ${aR}·u ≡ 1 (mod ${nR})`}
          placeholder="u"
          validate={(v) =>
            mod(aR * v - 1, nR) === 0 ? null : `${aR} × ${par(v)} ≡ ${mod(aR * v, nR)} (mod ${nR}), et non 1.`
          }
          onCorrect={(v) => {
            setU(mod(v, nR))
            next()
          }}
          hint={`Euclide étendu : ${aR}·u + ${nR}·v = 1.`}
        />
      )}
      {sol.solvable && step >= 5 && (
        <Text>
          4.{' '}
          {nR === 1
            ? "n' = 1 : tous les entiers sont congrus modulo 1, donc toute valeur de x convient."
            : `u = ${u} car ${aR} × ${u} ≡ 1 (mod ${nR}). Donc x ≡ ${u} × ${bR} (mod ${nR}).`}
        </Text>
      )}

      {/* 5. Solution particulière */}
      {sol.solvable && step === 5 && nR > 1 && (
        <AnswerCheck
          label={`5. Calcule x₀ = ${u} × ${bR} mod ${nR} (entre 0 et ${nR - 1})`}
          placeholder="x₀"
          validate={(v) => {
            const expected = mulMod(u, bR, nR)
            if (v === expected) return null
            if (mod(v, nR) === expected) return `C'est bien congru, mais donne le reste entre 0 et ${nR - 1}.`
            return `${u} × ${bR} = ${u * bR}, dont le reste modulo ${nR} n'est pas ${v}.`
          }}
          onCorrect={next}
        />
      )}
      {sol.solvable && step === 5 && nR === 1 && (
        <Button alignSelf="flex-start" colorPalette="teal" onClick={next}>
          Continuer
        </Button>
      )}

      {/* 6. Retour modulo n */}
      {sol.solvable && step >= 6 && (
        <>
          <Text>
            5. x ≡ {sol.x0} (mod {nR}). 6. Modulo {n}, cela donne les {d} valeurs x₀ + k·{nR} pour k = 0 … {d - 1}.
          </Text>
          <SolutionSummary {...props} />
        </>
      )}

      {step === 0 && (
        <Stack gap="3">
          <Text>
            On veut résoudre {a}·x ≡ {b} (mod {n}) en passant par une équation diophantienne. Cette méthode marche
            même quand {a} n'est pas inversible modulo {n}.
          </Text>
          <Button alignSelf="flex-start" colorPalette="teal" onClick={() => setStep(2)}>
            Commencer
          </Button>
        </Stack>
      )}
    </Stack>
  )
}
