import { useState } from 'react'
import { Badge, Box, Button, Code, Field, HStack, Input, Stack, Text } from '@chakra-ui/react'
import type { FastExpRow } from '../math/arith'

/** Une étape de l'exponentiation rapide : l'élève calcule le nouveau r et la nouvelle base b. */
export function FastExpStep({
  row,
  index,
  total,
  n,
  onCorrect,
}: {
  row: FastExpRow
  index: number
  total: number
  n: number
  onCorrect: () => void
}) {
  const [rText, setRText] = useState('')
  const [bText, setBText] = useState('')
  const [rError, setRError] = useState<string | null>(null)
  const [bError, setBError] = useState<string | null>(null)
  const last = index === total - 1

  const submit = () => {
    const r = Number(rText)
    const b = Number(bText)
    const rOk = rText.trim() !== '' && r === row.nextR
    // À la dernière étape la nouvelle base ne sert plus : on ne la demande pas.
    const bOk = last || (bText.trim() !== '' && b === row.nextB)
    setRError(
      rOk
        ? null
        : row.bit === 1
          ? `bit = 1 : r ← r × b mod ${n}, ici ${row.r} × ${row.b} mod ${n}.`
          : 'bit = 0 : r ne change pas.',
    )
    setBError(bOk ? null : `b ← b² mod ${n}, ici ${row.b}² mod ${n}.`)
    if (rOk && bOk) onCorrect()
  }

  return (
    <Stack gap="4">
      <Text fontWeight="semibold">
        Étape {index + 1} / {total}
      </Text>
      <Box p="3" borderWidth="1px" borderRadius="md" bg="bg.muted">
        <HStack gap="3" flexWrap="wrap">
          <Text>
            e = {row.e} = <Code fontSize="md">{row.e.toString(2)}₂</Code>
          </Text>
          <Badge colorPalette={row.bit ? 'teal' : 'gray'} size="lg">
            bit de poids faible = {row.bit}
          </Badge>
          <Text>
            r = <b>{row.r}</b>, b = <b>{row.b}</b>
          </Text>
        </HStack>
        <Text fontSize="sm" color="fg.muted" mt="2">
          Règle : si bit = 1, r ← r·b mod {n} ; puis b ← b² mod {n} et e ← ⌊e/2⌋.
        </Text>
      </Box>

      <HStack gap="4" align="start" flexWrap="wrap">
        <Field.Root invalid={rError !== null} width="220px">
          <Field.Label>Nouveau r</Field.Label>
          <Input
            inputMode="numeric"
            value={rText}
            onChange={(e) => setRText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && submit()}
          />
          {rError && <Field.ErrorText>{rError}</Field.ErrorText>}
        </Field.Root>
        {!last && (
          <Field.Root invalid={bError !== null} width="220px">
            <Field.Label>Nouvelle base b</Field.Label>
            <Input
              inputMode="numeric"
              value={bText}
              onChange={(e) => setBText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && submit()}
            />
            {bError && <Field.ErrorText>{bError}</Field.ErrorText>}
          </Field.Root>
        )}
      </HStack>
      <Button alignSelf="flex-start" colorPalette="teal" onClick={submit}>
        {last ? 'Valider la dernière étape' : 'Valider'}
      </Button>
    </Stack>
  )
}
