import { useState } from 'react'
import { Stack, Table, Text } from '@chakra-ui/react'
import { IntsCheck } from '../../Congruence/components/IntsCheck'
import { extendedTable, par, type Euclid } from './bezout'

/**
 * Euclide étendu : tableau r = a·u + b·v. Chaque nouvelle ligne = avant-dernière − q × précédente.
 * Tout couple (u, v) qui vérifie l'égalité est accepté (les coefficients de Bézout ne sont pas uniques).
 */
export function EuclideEtendu({ e, onDone }: { e: Euclid; onDone: (u: number, v: number) => void }) {
  const reference = extendedTable(e)
  // lignes validées par l'élève (les deux premières sont données)
  const [rows, setRows] = useState(() => reference.slice(0, 2))
  const k = rows.length
  const done = k === reference.length

  const next = reference[k]
  const p2 = rows[k - 2]
  const p1 = rows[k - 1]
  const expected = next ? { u: p2.u - (next.q ?? 0) * p1.u, v: p2.v - (next.q ?? 0) * p1.v } : null

  return (
    <Stack gap="4">
      <Text>
        On écrit chaque reste sous la forme r = {e.a}·u + {e.b}·v. Les deux premières lignes sont évidentes ; ensuite, la
        division r(k−2) = q × r(k−1) + r(k) donne r(k) = r(k−2) − q × r(k−1), donc on fait la même opération sur u et v.
      </Text>

      <Table.Root size="sm" variant="outline">
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeader>reste r</Table.ColumnHeader>
            <Table.ColumnHeader>q</Table.ColumnHeader>
            <Table.ColumnHeader>u</Table.ColumnHeader>
            <Table.ColumnHeader>v</Table.ColumnHeader>
            <Table.ColumnHeader>vérification</Table.ColumnHeader>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {reference.map((ref, i) => {
            const row = rows[i]
            return (
              <Table.Row key={i} bg={i === reference.length - 1 && row ? 'teal.subtle' : undefined}>
                <Table.Cell fontFamily="mono">{ref.r}</Table.Cell>
                <Table.Cell fontFamily="mono">{ref.q ?? ''}</Table.Cell>
                <Table.Cell fontFamily="mono">{row ? row.u : i === k ? '?' : ''}</Table.Cell>
                <Table.Cell fontFamily="mono">{row ? row.v : i === k ? '?' : ''}</Table.Cell>
                <Table.Cell fontFamily="mono" fontSize="xs" color="fg.muted">
                  {row ? `${e.a}×${par(row.u)} + ${e.b}×${par(row.v)} = ${e.a * row.u + e.b * row.v}` : ''}
                </Table.Cell>
              </Table.Row>
            )
          })}
        </Table.Body>
      </Table.Root>

      {!done && next && expected && (
        <IntsCheck
          key={k}
          label={`Ligne ${k + 1} : ${next.r} = ${p2.r} − ${next.q} × ${p1.r}. Donne u et v tels que ${next.r} = ${e.a}·u + ${e.b}·v.`}
          fields={['u', 'v']}
          validate={([u, v]) => {
            const val = e.a * u + e.b * v
            return val === next.r ? null : `${e.a} × ${par(u)} + ${e.b} × ${par(v)} = ${val}, et non ${next.r}.`
          }}
          onCorrect={([u, v]) => {
            const nextRows = [...rows, { ...next, u, v }]
            setRows(nextRows)
            if (nextRows.length === reference.length) onDone(u, v)
          }}
          hint={`u = ${par(p2.u)} − ${next.q} × ${par(p1.u)} et v = ${par(p2.v)} − ${next.q} × ${par(p1.v)}.`}
          reveal={`u = ${expected.u}, v = ${expected.v}`}
        />
      )}
    </Stack>
  )
}
