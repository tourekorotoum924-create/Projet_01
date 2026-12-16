import { Alert, Box, HStack, Stack, Text } from '@chakra-ui/react'
import { mod } from '../math/arith'
import type { EquationProps } from './types'

/** Conclusion commune aux trois méthodes + table de a·x mod n pour les petits n. */
export function SolutionSummary({ a, n, sol, showTable = true }: EquationProps & { showTable?: boolean }) {
  const { solvable, solutions, nR, x0 } = sol
  return (
    <Stack gap="4">
      <Alert.Root status={solvable ? 'success' : 'error'} variant="subtle">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>{solvable ? 'Solutions' : 'Aucune solution'}</Alert.Title>
          <Alert.Description>
            {solvable ? (
              <>
                x ≡ {solutions.join(' ou ')} (mod {n})
                {nR < n && x0 !== undefined && (
                  <>
                    {' '}
                    — c'est-à-dire x ≡ {x0} (mod {nR}) : {solutions.length} solutions modulo {n}.
                  </>
                )}
              </>
            ) : (
              <>
                pgcd({sol.A}, {n}) = {sol.d} ne divise pas {sol.B} : aucun x ne convient.
              </>
            )}
          </Alert.Description>
        </Alert.Content>
      </Alert.Root>

      {showTable && n <= 30 && (
        <Box>
          <Text fontSize="sm" color="fg.muted" mb="2">
            Contrôle : valeurs de {a}·x mod {n} pour x = 0 … {n - 1}
          </Text>
          <HStack gap="1" flexWrap="wrap">
            {Array.from({ length: n }, (_, x) => {
              const ok = solutions.includes(x)
              return (
                <Box
                  key={x}
                  borderWidth="1px"
                  borderRadius="sm"
                  px="2"
                  py="1"
                  textAlign="center"
                  minW="44px"
                  bg={ok ? 'teal.solid' : undefined}
                  color={ok ? 'teal.contrast' : undefined}
                  fontFamily="mono"
                  fontSize="xs"
                >
                  <div>x={x}</div>
                  <div>{mod(a * x, n)}</div>
                </Box>
              )
            })}
          </HStack>
        </Box>
      )}
    </Stack>
  )
}
