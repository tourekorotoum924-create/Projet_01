import { Button, HStack, Stack, Text } from '@chakra-ui/react'
import { LabeledNumber } from '../components/LabeledNumber'
import { mod } from '../math/arith'
import { FAST_EXP_LIMITS } from './limits'

export function FastExpIntroStep({
  a,
  p,
  n,
  setA,
  setP,
  setN,
  onStart,
}: {
  a: number
  p: number
  n: number
  setA: (v: number) => void
  setP: (v: number) => void
  setN: (v: number) => void
  onStart: () => void
}) {
  return (
    <Stack gap="4">
      <Text>
        On veut calculer a<sup>p</sup> mod n sans calculer a<sup>p</sup> (qui peut être gigantesque), en lisant
        l'écriture binaire de p.
      </Text>
      <HStack gap="4" align="start" flexWrap="wrap">
        <LabeledNumber label="a" value={a} onChange={setA} min={-FAST_EXP_LIMITS.a} max={FAST_EXP_LIMITS.a} />
        <LabeledNumber label="p (exposant)" value={p} onChange={setP} min={0} max={FAST_EXP_LIMITS.p} width="160px" />
        <LabeledNumber label="n" value={n} onChange={setN} min={2} max={FAST_EXP_LIMITS.n} />
      </HStack>
      <Text fontSize="sm" color="fg.muted">
        p = {p} s'écrit {p.toString(2)} en base 2 : {p.toString(2).length} étape{p.toString(2).length > 1 ? 's' : ''}.
        Au départ r = 1 et b = a mod n = {mod(a, n)}.
      </Text>
      <Button alignSelf="flex-start" colorPalette="teal" onClick={onStart}>
        Commencer
      </Button>
    </Stack>
  )
}
