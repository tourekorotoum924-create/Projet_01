import { useMemo, useState } from 'react'
import {
  Card,
  createListCollection,
  Heading,
  HStack,
  Portal,
  Select,
  Stack,
  Text,
} from '@chakra-ui/react'
import { BackLink } from '../components/BackLink'
import { LabeledNumber } from '../components/LabeledNumber'
import { solveLinearCongruence } from '../math/arith'
import DiophantienneStepper from './DiophantienneStepper'
import EssaisStepper from './EssaisStepper'
import InverseStepper from './InverseStepper'

type Method = 'essais' | 'inverse' | 'diophantienne'

const methods = createListCollection<{ label: string; value: Method }>({
  items: [
    { label: 'Méthode par essais', value: 'essais' },
    { label: "Méthode de l'inverse", value: 'inverse' },
    { label: 'Méthode diophantienne', value: 'diophantienne' },
  ],
})

const STEPPERS = { essais: EssaisStepper, inverse: InverseStepper, diophantienne: DiophantienneStepper }

export default function ModularEquationMultiStepper() {
  const [a, setA] = useState(3)
  const [b, setB] = useState(4)
  const [n, setN] = useState(7)
  const [method, setMethod] = useState<Method>('essais')

  const sol = useMemo(() => solveLinearCongruence(a, b, n), [a, b, n])
  const Stepper = STEPPERS[method]

  return (
    <Stack gap="4">
      <BackLink />
      <Card.Root size="lg" variant="elevated">
        <Card.Header>
          <Heading size="md">Résoudre a·x ≡ b (mod n)</Heading>
        </Card.Header>
        <Card.Body>
          <Stack gap="5">
            <HStack gap="4" align="start" flexWrap="wrap">
              <LabeledNumber label="a" value={a} onChange={setA} min={-1000} max={1000} />
              <LabeledNumber label="b" value={b} onChange={setB} min={-1000} max={1000} />
              <LabeledNumber label="n" value={n} onChange={setN} min={2} max={1000} />
              <Select.Root
                collection={methods}
                value={[method]}
                onValueChange={(d) => d.value[0] && setMethod(d.value[0] as Method)}
                width="260px"
              >
                <Select.HiddenSelect />
                <Select.Label>Méthode</Select.Label>
                <Select.Control>
                  <Select.Trigger>
                    <Select.ValueText />
                  </Select.Trigger>
                  <Select.IndicatorGroup>
                    <Select.Indicator />
                  </Select.IndicatorGroup>
                </Select.Control>
                <Portal>
                  <Select.Positioner>
                    <Select.Content>
                      {methods.items.map((m) => (
                        <Select.Item item={m} key={m.value}>
                          {m.label}
                          <Select.ItemIndicator />
                        </Select.Item>
                      ))}
                    </Select.Content>
                  </Select.Positioner>
                </Portal>
              </Select.Root>
            </HStack>

            <Text fontSize="lg" fontWeight="semibold">
              {a}·x ≡ {b} (mod {n})
            </Text>
            {(a !== sol.A || b !== sol.B) && (
              <Text fontSize="sm" color="fg.muted">
                On peut remplacer a et b par leurs restes : {a} ≡ {sol.A} et {b} ≡ {sol.B} (mod {n}), donc l'équation
                équivaut à {sol.A}·x ≡ {sol.B} (mod {n}).
              </Text>
            )}

            {/* La clé remet la méthode à zéro dès que l'énoncé ou la méthode change. */}
            <Stepper key={`${method}:${a}:${b}:${n}`} a={a} b={b} n={n} sol={sol} />
          </Stack>
        </Card.Body>
      </Card.Root>
    </Stack>
  )
}
