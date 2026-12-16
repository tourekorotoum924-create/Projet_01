import { Alert, Button, HStack, Stack, Text } from '@chakra-ui/react'
import { ExponentiationTable } from '../components/ExponentiationTable'
import { ModularCircle } from '../components/ModularCircle'
import { pow, type FastExpRow } from '../math/arith'

export function FastExpResultStep({
  a,
  p,
  n,
  rows,
  finalValue,
  onBack,
  onReset,
}: {
  a: number
  p: number
  n: number
  rows: FastExpRow[]
  finalValue: number
  onBack: () => void
  onReset: () => void
}) {
  const multiplications = rows.filter((r) => r.bit === 1).length + Math.max(0, rows.length - 1)
  return (
    <Stack gap="5">
      <Alert.Root status="success" variant="subtle">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>Résultat</Alert.Title>
          <Alert.Description>
            {a}
            <sup>{p}</sup> ≡ <strong>{finalValue}</strong> (mod {n})
          </Alert.Description>
        </Alert.Content>
      </Alert.Root>

      {p === 0 ? (
        <Text>Tout nombre élevé à la puissance 0 vaut 1 : il n'y a aucune étape.</Text>
      ) : (
        <>
          <ExponentiationTable rows={rows} n={n} result={finalValue} />
          <Text fontSize="sm" color="fg.muted">
            {rows.length} bits lus, {multiplications} multiplications modulo {n} au lieu de {p - 1} avec la méthode
            naïve. Les bits à 1 de p = {p.toString(2)}₂ indiquent quelles puissances a, a², a⁴, a⁸… on multiplie.
          </Text>
        </>
      )}

      <ModularCircle
        modulus={n}
        highlight={finalValue}
        path={rows.map((r) => r.b)}
        label={`En bleu : les bases successives a, a², a⁴… ; en vert : ${pow(a, p)} ≡ ${finalValue} (mod ${n})`}
      />

      <HStack>
        {p > 0 && (
          <Button onClick={onBack} variant="surface">
            Revoir les étapes
          </Button>
        )}
        <Button onClick={onReset} variant="outline">
          Nouvel exercice
        </Button>
      </HStack>
    </Stack>
  )
}
