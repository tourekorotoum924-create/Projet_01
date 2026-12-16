import { Table, Text } from '@chakra-ui/react'
import type { FastExpRow } from '../math/arith'

interface ExponentiationTableProps {
  rows: FastExpRow[]
  n: number
  /** Nombre de lignes à afficher (par défaut toutes) : sert à montrer les étapes déjà faites. */
  upTo?: number
  /** Résultat final à afficher en dernière ligne */
  result?: number
}

/**
 * Tableau de l'exponentiation rapide : à chaque bit de l'exposant (du poids faible au poids fort),
 *   si bit = 1 : r ← r·b mod n ;   puis b ← b² mod n ;   e ← ⌊e / 2⌋.
 */
export function ExponentiationTable({ rows, n, upTo, result }: ExponentiationTableProps) {
  const shown = rows.slice(0, upTo ?? rows.length)
  if (shown.length === 0 && result === undefined) return null

  return (
    <Table.ScrollArea borderWidth="1px" borderRadius="md">
      <Table.Root size="sm" variant="line">
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeader>e</Table.ColumnHeader>
            <Table.ColumnHeader>bit</Table.ColumnHeader>
            <Table.ColumnHeader>r</Table.ColumnHeader>
            <Table.ColumnHeader>b</Table.ColumnHeader>
            <Table.ColumnHeader>calcul</Table.ColumnHeader>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {shown.map((row, i) => (
            <Table.Row key={i}>
              <Table.Cell fontFamily="mono">
                {row.e} <Text as="span" color="fg.muted">({row.e.toString(2)}₂)</Text>
              </Table.Cell>
              <Table.Cell fontFamily="mono" fontWeight="bold" color={row.bit ? 'teal.600' : 'fg.muted'}>
                {row.bit}
              </Table.Cell>
              <Table.Cell fontFamily="mono">{row.r}</Table.Cell>
              <Table.Cell fontFamily="mono">{row.b}</Table.Cell>
              <Table.Cell fontFamily="mono" fontSize="xs">
                {row.bit ? `r ← ${row.r}×${row.b} mod ${n} = ${row.nextR}` : 'r inchangé'} ; b ← {row.b}² mod {n} ={' '}
                {row.nextB}
              </Table.Cell>
            </Table.Row>
          ))}
          {result !== undefined && (
            <Table.Row>
              <Table.Cell fontFamily="mono">0</Table.Cell>
              <Table.Cell />
              <Table.Cell fontFamily="mono" fontWeight="bold" color="teal.600">
                {result}
              </Table.Cell>
              <Table.Cell />
              <Table.Cell fontSize="xs">e = 0 : fin, le résultat est r</Table.Cell>
            </Table.Row>
          )}
        </Table.Body>
      </Table.Root>
    </Table.ScrollArea>
  )
}
