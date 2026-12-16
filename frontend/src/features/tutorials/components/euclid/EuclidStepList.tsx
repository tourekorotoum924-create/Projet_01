import { Table, Text, Stack } from '@chakra-ui/react'
import type { EuclidRow } from '../../Congruence/math/extended-euclid'

type Props = { steps: EuclidRow[]; n: number; a: number }

const par = (x: number) => (x < 0 ? `(${x})` : `${x}`)

/**
 * Tableau de l'algorithme d'Euclide étendu sur (n, a).
 * Chaque reste r s'écrit r = n·s + a·t ; la dernière ligne non nulle donne le pgcd et Bézout.
 */
export const EuclidStepList = ({ steps, n, a }: Props) => {
  // lignes : r_0 = n, r_1 = a, puis les restes successifs
  const rows: { r: number; s: number; t: number; division?: string }[] = [
    { r: n, s: 1, t: 0 },
    { r: a, s: 0, t: 1 },
    ...steps.map((st) => ({
      r: st.rNext,
      s: st.sNext,
      t: st.tNext,
      division: `${st.r0} = ${st.q} × ${par(st.r1)} + ${st.rNext}`,
    })),
  ]

  return (
    <Stack gap="2">
      <Text fontWeight="bold">
        Algorithme d'Euclide étendu pour n = {n} et a = {a}
      </Text>
      <Table.ScrollArea borderWidth="1px" borderRadius="md">
        <Table.Root size="sm">
          <Table.Header>
            <Table.Row>
              <Table.ColumnHeader>division</Table.ColumnHeader>
              <Table.ColumnHeader>reste r</Table.ColumnHeader>
              <Table.ColumnHeader>s</Table.ColumnHeader>
              <Table.ColumnHeader>t</Table.ColumnHeader>
              <Table.ColumnHeader>vérification r = {n}·s + {par(a)}·t</Table.ColumnHeader>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {rows.map((row, i) => {
              const isGcd = i === rows.length - 2 // dernier reste non nul
              return (
                <Table.Row key={i} bg={isGcd ? 'teal.subtle' : undefined}>
                  <Table.Cell fontFamily="mono" fontSize="xs">
                    {row.division ?? (i === 0 ? 'départ : r = n' : 'départ : r = a')}
                  </Table.Cell>
                  <Table.Cell fontFamily="mono" fontWeight={isGcd ? 'bold' : undefined}>
                    {row.r}
                  </Table.Cell>
                  <Table.Cell fontFamily="mono">{row.s}</Table.Cell>
                  <Table.Cell fontFamily="mono">{row.t}</Table.Cell>
                  <Table.Cell fontFamily="mono" fontSize="xs" color="fg.muted">
                    {n}×{par(row.s)} + {par(a)}×{par(row.t)} = {n * row.s + a * row.t}
                  </Table.Cell>
                </Table.Row>
              )
            })}
          </Table.Body>
        </Table.Root>
      </Table.ScrollArea>
      <Text fontSize="sm" color="fg.muted">
        À chaque ligne : nouvelle ligne = ligne d'avant-dernière − q × ligne précédente (pour r, s et t). Le dernier
        reste non nul (surligné) est le pgcd.
      </Text>
    </Stack>
  )
}
