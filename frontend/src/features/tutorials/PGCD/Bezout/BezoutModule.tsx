import { useMemo, useState } from 'react'
import { Alert, Card, Heading, HStack, Stack, Tabs, Text } from '@chakra-ui/react'
import { BackLink } from '../../Congruence/components/BackLink'
import { LabeledNumber } from '../../Congruence/components/LabeledNumber'
import { euclid, par } from './bezout'
import { DivisionsTable } from './DivisionsTable'
import { EuclideEtendu } from './EuclideEtendu'
import { Matricielle } from './Matricielle'
import { RemonteeManuelle } from './RemonteeManuelle'

type Method = 'euclide' | 'remontee' | 'matricielle'

const METHODS: Record<Method, string> = {
  euclide: 'Euclide étendu (tableau)',
  remontee: 'Remontée',
  matricielle: 'Matricielle',
}

/** Trouver u et v tels que a·u + b·v = pgcd(a, b), par trois méthodes. */
export const BezoutModule = () => {
  const [a, setA] = useState(120)
  const [b, setB] = useState(35)
  const [method, setMethod] = useState<Method>('euclide')
  const [result, setResult] = useState<{ key: string; u: number; v: number } | null>(null)

  // On travaille avec le plus grand des deux en premier ; u et v sont rendus dans l'ordre saisi.
  const big = Math.max(a, b)
  const small = Math.min(a, b)
  const e = useMemo(() => euclid(big, small), [big, small])
  const key = `${method}:${a}:${b}`
  // b divise a : pgcd = b = 0·a + 1·b, aucune étape à faire
  const trivial = e.m === 1
  const finished = trivial ? { u: 0, v: 1 } : result?.key === key ? result : null
  // coefficients rapportés à (a, b) dans l'ordre saisi
  const coef = finished ? (a >= b ? { u: finished.u, v: finished.v } : { u: finished.v, v: finished.u }) : null

  return (
    <Stack gap="4">
      <BackLink />
      <Card.Root size="lg" variant="elevated">
        <Card.Header>
          <Heading size="md">Identité de Bézout : a·u + b·v = pgcd(a, b)</Heading>
        </Card.Header>
        <Card.Body>
          <Stack gap="5">
            <HStack gap="4" align="start" flexWrap="wrap">
              <LabeledNumber label="a" value={a} onChange={setA} min={1} max={100000} />
              <LabeledNumber label="b" value={b} onChange={setB} min={1} max={100000} />
            </HStack>
            {a < b && (
              <Text fontSize="sm" color="fg.muted">
                On commence les divisions par le plus grand des deux nombres, {big}.
              </Text>
            )}

            <DivisionsTable e={e} />

            <Tabs.Root value={method} onValueChange={(d) => setMethod(d.value as Method)} variant="enclosed" colorPalette="teal">
              <Tabs.List>
                {(Object.keys(METHODS) as Method[]).map((m) => (
                  <Tabs.Trigger key={m} value={m}>
                    {METHODS[m]}
                  </Tabs.Trigger>
                ))}
              </Tabs.List>
            </Tabs.Root>

            {trivial && (
              <Text>
                La première division a un reste nul : {small} divise {big}, donc pgcd = {small} = 0 × {big} + 1 × {small}. Il
                n'y a rien à calculer.
              </Text>
            )}

            {/* key : la méthode repart de zéro si a, b ou la méthode changent */}
            {!trivial && method === 'euclide' && <EuclideEtendu key={key} e={e} onDone={(u, v) => setResult({ key, u, v })} />}
            {!trivial && method === 'remontee' && <RemonteeManuelle key={key} e={e} onDone={(u, v) => setResult({ key, u, v })} />}
            {!trivial && method === 'matricielle' && <Matricielle key={key} e={e} onDone={(u, v) => setResult({ key, u, v })} />}

            {coef && (
              <Alert.Root status="success" variant="subtle">
                <Alert.Indicator />
                <Alert.Content>
                  <Alert.Title>
                    {a} × {par(coef.u)} + {b} × {par(coef.v)} = {a * coef.u + b * coef.v} = pgcd({a}, {b})
                  </Alert.Title>
                  <Alert.Description>
                    {e.gcd === 1
                      ? `${a} et ${b} sont premiers entre eux. Les autres couples s'obtiennent par u + ${b}k, v − ${a}k (k entier).`
                      : `Les coefficients ne sont pas uniques : (u + ${b / e.gcd}k, v − ${a / e.gcd}k) convient aussi pour tout entier k.`}
                  </Alert.Description>
                </Alert.Content>
              </Alert.Root>
            )}
          </Stack>
        </Card.Body>
      </Card.Root>
    </Stack>
  )
}
