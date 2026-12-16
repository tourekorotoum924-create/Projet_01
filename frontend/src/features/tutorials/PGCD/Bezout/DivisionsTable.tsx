import { Box, Stack, Text } from '@chakra-ui/react'
import type { Euclid } from './bezout'

/** Divisions euclidiennes successives, point de départ des trois méthodes. */
export function DivisionsTable({ e }: { e: Euclid }) {
  return (
    <Box p="3" borderWidth="1px" borderRadius="md" bg="bg.muted">
      <Text fontWeight="bold" mb="2">
        Divisions euclidiennes
      </Text>
      <Stack gap="1" fontFamily="mono" fontSize="sm">
        {e.divisions.map((d) => (
          <Text key={d.j} fontWeight={d.r === e.gcd && d.r !== 0 ? 'bold' : undefined}>
            ({d.j}) {d.dividend} = {d.q} × {d.divisor} + {d.r}
          </Text>
        ))}
      </Stack>
      <Text fontSize="sm" mt="2">
        Le dernier reste non nul est le pgcd : pgcd({e.a}, {e.b}) = <b>{e.gcd}</b>.
      </Text>
    </Box>
  )
}
