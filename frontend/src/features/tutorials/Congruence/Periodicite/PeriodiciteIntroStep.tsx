import { Button, HStack, Stack, Text } from '@chakra-ui/react'
import { LabeledNumber } from '../components/LabeledNumber'
import { PERIODICITE_LIMITS } from './limits'

export function PeriodiciteIntroStep({
  a,
  n,
  p,
  setA,
  setN,
  setP,
  onStart,
}: {
  a: number
  n: number
  p: number
  setA: (v: number) => void
  setN: (v: number) => void
  setP: (v: number) => void
  onStart: () => void
}) {
  return (
    <Stack gap="4">
      <Text>
        Pour calculer a<sup>p</sup> mod n, on calcule les restes r<sub>k</sub> = a<sup>k</sup> mod n jusqu'à ce qu'un
        reste revienne : la suite devient alors périodique, et on peut réduire l'exposant.
      </Text>
      <HStack gap="4" align="start" flexWrap="wrap">
        <LabeledNumber label="a" value={a} onChange={setA} min={0} max={PERIODICITE_LIMITS.a} />
        <LabeledNumber label="n" value={n} onChange={setN} min={2} max={PERIODICITE_LIMITS.n} />
        <LabeledNumber label="p (exposant)" value={p} onChange={setP} min={0} max={PERIODICITE_LIMITS.p} width="160px" />
      </HStack>
      <Button alignSelf="flex-start" colorPalette="teal" onClick={onStart}>
        Commencer
      </Button>
    </Stack>
  )
}
