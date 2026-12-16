import { Box, HStack, Stack, Text } from '@chakra-ui/react'
import type { BruteForceStep } from '../math/types'

type Props = { steps: BruteForceStep[]; A: number; B: number; n: number }

/** Essais x = 0 … n − 1 : valeur de A·x mod n, solutions en vert. */
export const BruteForceStepList = ({ steps, A, B, n }: Props) => (
  <Stack gap="2">
    <Text fontWeight="bold">
      Essais de x = 0 à {n - 1} : on cherche {A}·x mod {n} = {B}
    </Text>
    <HStack gap="1" flexWrap="wrap">
      {steps.map((s) => (
        <Box
          key={s.x}
          borderWidth="1px"
          borderRadius="sm"
          px="2"
          py="1"
          minW="64px"
          textAlign="center"
          fontFamily="mono"
          fontSize="xs"
          bg={s.match ? 'teal.solid' : undefined}
          color={s.match ? 'teal.contrast' : undefined}
          title={`${A} × ${s.x} = ${A * s.x} ≡ ${s.axModN} (mod ${n})`}
        >
          <div>x = {s.x}</div>
          <div>
            {A}×{s.x} ≡ {s.axModN}
          </div>
        </Box>
      ))}
    </HStack>
    <Text fontSize="sm" color="fg.muted">
      {steps.some((s) => s.match)
        ? `Solutions : x = ${steps.filter((s) => s.match).map((s) => s.x).join(', ')}.`
        : `Aucun x ne donne ${B} : pas de solution.`}{' '}
      Tester au-delà de {n - 1} est inutile : x et x + {n} donnent le même reste.
    </Text>
  </Stack>
)
