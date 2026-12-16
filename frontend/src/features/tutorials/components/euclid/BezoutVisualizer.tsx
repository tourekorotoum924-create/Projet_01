// components/euclid/BezoutVisualizer.tsx
import { Box, Kbd, Text } from '@chakra-ui/react'

type Props = { s: number; t: number; n: number; a: number; gcd: number }

const par = (x: number) => (x < 0 ? `(${x})` : `${x}`)
const mod = (x: number, m: number) => ((x % m) + m) % m

/** Relation de Bézout n·s + a·t = pgcd et, si pgcd = 1, l'inverse de a modulo n qui s'en déduit. */
export const BezoutVisualizer = ({ s, t, n, a, gcd }: Props) => (
  <Box p="3" borderWidth="1px" rounded="md">
    <Text fontWeight="bold" mb="1">
      Relation de Bézout
    </Text>
    <Text>
      <Kbd>{n}</Kbd> × <Kbd>{par(s)}</Kbd> + <Kbd>{par(a)}</Kbd> × <Kbd>{par(t)}</Kbd> = <Kbd>{gcd}</Kbd>
    </Text>
    {gcd === 1 ? (
      <Text mt="2" fontSize="sm">
        Modulo {n}, le terme {n} × {par(s)} disparaît : {par(a)} × {par(t)} ≡ 1 (mod {n}). L'inverse de {a} modulo {n}{' '}
        est donc {par(t)} mod {n} = <b>{mod(t, n)}</b>.
      </Text>
    ) : (
      <Text mt="2" fontSize="sm" color="fg.muted">
        pgcd = {gcd} ≠ 1 : {a} n'a pas d'inverse modulo {n}.
      </Text>
    )}
  </Box>
)
