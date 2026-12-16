import { useState } from 'react'
import { Box, Grid, HStack, Stack, Text } from '@chakra-ui/react'
import { IntsCheck } from '../../Congruence/components/IntsCheck'
import { IDENTITY, matrixSteps, mul, type Euclid, type Mat } from './bezout'

/** Affichage d'une matrice 2×2 entre crochets. */
function MatView({ m, label }: { m: Mat; label?: string }) {
  return (
    <HStack gap="1" fontFamily="mono">
      {label && <Text>{label} =</Text>}
      <Box borderLeftWidth="2px" borderTopWidth="2px" borderBottomWidth="2px" borderColor="fg" w="6px" alignSelf="stretch" />
      <Grid templateColumns="repeat(2, minmax(32px, auto))" gap="1" textAlign="center">
        {m.flat().map((x, i) => (
          <Text key={i}>{x}</Text>
        ))}
      </Grid>
      <Box borderRightWidth="2px" borderTopWidth="2px" borderBottomWidth="2px" borderColor="fg" w="6px" alignSelf="stretch" />
    </HStack>
  )
}

const flat = (m: Mat) => m.flat()
const show = (m: Mat) => `[[${m[0].join(', ')}], [${m[1].join(', ')}]]`

/**
 * Méthode matricielle : la division (j) transforme (r(j−1), r(j)) en (r(j), r(j+1)) = M(j)·(r(j−1), r(j))
 * avec M(j) = [[0, 1], [1, −q(j)]]. Le produit P = M(m)·…·M(1) envoie (a, b) sur (pgcd, 0).
 */
export function Matricielle({ e, onDone }: { e: Euclid; onDone: (u: number, v: number) => void }) {
  const steps = matrixSteps(e)
  const [k, setK] = useState(0) // division en cours (0-indexée)
  const [phase, setPhase] = useState<'M' | 'P'>('M')
  const prevP = k === 0 ? IDENTITY : steps[k - 1].P
  const done = k === steps.length
  const P = done ? steps[steps.length - 1].P : prevP

  return (
    <Stack gap="4">
      <Text>
        La division (j) fait passer du couple (r<sub>j−1</sub>, r<sub>j</sub>) au couple (r<sub>j</sub>, r<sub>j+1</sub>
        ) = (r<sub>j</sub>, r<sub>j−1</sub> − q<sub>j</sub>·r<sub>j</sub>) : c'est la multiplication par M<sub>j</sub> = [[0, 1],
        [1, −q<sub>j</sub>]]. On calcule P = M<sub>m</sub>·…·M<sub>1</sub> en multipliant à gauche à chaque étape.
      </Text>

      <MatView m={P} label={done ? 'P' : 'P (produit actuel)'} />

      {!done && phase === 'M' && (
        <IntsCheck
          key={`M${k}`}
          label={`Division (${k + 1}) : ${e.divisions[k].dividend} = ${e.divisions[k].q} × ${e.divisions[k].divisor} + ${e.divisions[k].r}. Écris la matrice M${k + 1}.`}
          fields={['1,1', '1,2', '2,1', '2,2']}
          layout="matrix"
          validate={(vals) =>
            vals.every((x, i) => x === flat(steps[k].M)[i]) ? null : 'Forme attendue : [[0, 1], [1, −q]] avec le quotient de cette division.'
          }
          onCorrect={() => setPhase('P')}
          hint={`q = ${e.divisions[k].q}.`}
          reveal={show(steps[k].M)}
        />
      )}

      {!done && phase === 'P' && (
        <Stack gap="2">
          <HStack gap="3" flexWrap="wrap">
            <MatView m={steps[k].M} label={`M${k + 1}`} />
          </HStack>
          <IntsCheck
            key={`P${k}`}
            label={`Calcule M${k + 1} × P (produit actuel).`}
            fields={['1,1', '1,2', '2,1', '2,2']}
            layout="matrix"
            validate={(vals) => {
              const expected = flat(mul(steps[k].M, prevP))
              if (vals.every((x, i) => x === expected[i])) return null
              const reversed = flat(mul(prevP, steps[k].M))
              if (vals.every((x, i) => x === reversed[i])) return "Tu as calculé P × M : ici on multiplie à gauche, M × P."
              return 'Produit incorrect : coefficient (i, j) = ligne i de M · colonne j de P.'
            }}
            onCorrect={() => {
              setPhase('M')
              setK(k + 1)
              if (k + 1 === steps.length) {
                const last = steps[steps.length - 1].P
                onDone(last[0][0], last[0][1])
              }
            }}
            hint="Avec M = [[0, 1], [1, −q]] : la 1re ligne de M×P est la 2e ligne de P ; la 2e ligne est (1re ligne de P) − q × (2e ligne de P)."
            reveal={show(mul(steps[k].M, prevP))}
          />
        </Stack>
      )}

      {done && (
        <Text>
          P × ({e.a}, {e.b}) = ({P[0][0] * e.a + P[0][1] * e.b}, {P[1][0] * e.a + P[1][1] * e.b}) = (pgcd, 0). La 1re ligne
          donne u = {P[0][0]} et v = {P[0][1]}.
        </Text>
      )}
    </Stack>
  )
}
