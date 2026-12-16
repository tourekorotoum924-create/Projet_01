import { Alert, Button, HStack, Stack, Text } from '@chakra-ui/react'
import { ModularCircle } from '../components/ModularCircle'
import { modPow, pow, sub } from '../math/arith'

export function PeriodiciteResultStep({
  a,
  p,
  n,
  pPrime,
  cycle,
  finalValue,
  onBack,
  onReset,
}: {
  a: number
  p: number
  n: number
  pPrime: number
  /** valeurs du cycle (r_k0 … r_(k0+λ−1)) */
  cycle: number[]
  finalValue: number
  onBack: () => void
  onReset: () => void
}) {
  return (
    <Stack gap="5">
      <Alert.Root status="success" variant="subtle">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>Résultat</Alert.Title>
          <Alert.Description>
            {pow(a, p)} ≡ r{sub(pPrime)} = <strong>{finalValue}</strong> (mod {n})
          </Alert.Description>
        </Alert.Content>
      </Alert.Root>
      <Text fontSize="sm" color="fg.muted">
        Contrôle par exponentiation rapide : {pow(a, p)} mod {n} = {modPow(a, p, n)} ✓
      </Text>

      <ModularCircle
        modulus={n}
        highlight={finalValue}
        path={cycle.length > 1 ? [...cycle, cycle[0]] : undefined}
        label={`En bleu : le cycle des restes ; en vert : ${pow(a, p)} ≡ ${finalValue} (mod ${n})`}
      />

      <HStack>
        <Button onClick={onBack} variant="surface">
          Revoir la réduction
        </Button>
        <Button onClick={onReset} variant="outline">
          Nouvel exercice
        </Button>
      </HStack>
    </Stack>
  )
}
