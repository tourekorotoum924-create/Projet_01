import { HStack, Stack, Text } from '@chakra-ui/react'

/** Liste de conditions ✓ / ✗ (hypothèses d'un théorème). */
export function ConditionList({ items }: { items: { ok: boolean; label: string }[] }) {
  return (
    <Stack gap="1">
      {items.map(({ ok, label }) => (
        <HStack key={label} gap="2">
          <Text color={ok ? 'green.600' : 'red.600'} fontWeight="bold">
            {ok ? '✓' : '✗'}
          </Text>
          <Text>{label}</Text>
        </HStack>
      ))}
    </Stack>
  )
}
