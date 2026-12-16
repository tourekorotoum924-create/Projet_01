import { useState } from 'react'
import { Box, Card, Code, Flex, Heading, NativeSelect, Stack, Text } from '@chakra-ui/react'
import { BackLink } from '../Congruence/components/BackLink'
import { ComplexPlane, COLORS, type PlaneLine, type PlanePoint, type PlaneSegment } from './ComplexPlane'
import { c, classify, formatC, type C } from './complex'
import { AngleSelect, ComplexField, RealField } from './inputs'
import { coefficients, DEFAULT_PARAMS, TRANSFORMS, transformById, type Params, type TransformId } from './transforms'

/** Explorateur : choisir une transformation, régler ses paramètres, déplacer z et voir son image. */
export default function TransformExplorer() {
  const [id, setId] = useState<TransformId>('rotation')
  const [z, setZ] = useState<C>(c(3, 1))
  const [p, setP] = useState<Params>(DEFAULT_PARAMS)
  const t = transformById(id)
  const fz = t.apply(z, p)
  const set = (patch: Partial<Params>) => setP((prev) => ({ ...prev, ...patch }))

  // centre affiché : Ω pour les transformations à centre, le point fixe pour z′ = az + b
  const co = coefficients(id, p)
  const fixed = id === 'ecriture' && co && formatC(co.a) !== '0' ? classify(co.a, co.b).omega : undefined
  const center = t.uses.includes('omega') ? p.omega : fixed

  const points: PlanePoint[] = [
    { id: 'z', z, label: 'M (z)', color: COLORS.z, draggable: true },
    { id: 'fz', z: fz, label: 'M′ (z′)', color: COLORS.image },
  ]
  if (center) points.push({ id: 'omega', z: center, label: 'Ω', color: COLORS.center, draggable: t.uses.includes('omega') })

  const segments: PlaneSegment[] = []
  const lines: PlaneLine[] = []
  if (id === 'translation' || (id === 'ecriture' && classify(p.a, p.b).nature === 'translation')) {
    segments.push({ from: z, to: fz, color: COLORS.vector, arrow: true })
  } else if (id === 'conjugaison' || id === 'symAxiale') {
    lines.push({ through: id === 'conjugaison' ? c(0) : p.omega, angle: id === 'conjugaison' ? 0 : p.theta, color: COLORS.center })
    segments.push({ from: z, to: fz, color: COLORS.text, dashed: true })
  } else if (center) {
    segments.push({ from: center, to: z, color: COLORS.z, dashed: true }, { from: center, to: fz, color: COLORS.image, dashed: true })
  }

  return (
    <Stack gap="4">
      <BackLink />
      <Heading size="lg">Transformations du plan complexe</Heading>
      <Flex direction={{ base: 'column', lg: 'row' }} gap="6" align="start">
        <Card.Root w={{ base: 'full', lg: '380px' }} flexShrink={0}>
          <Card.Body>
            <Stack gap="4">
              <NativeSelect.Root>
                <NativeSelect.Field aria-label="Transformation" value={id} onChange={(e) => setId(e.target.value as TransformId)}>
                  {TRANSFORMS.map((x) => (
                    <option key={x.id} value={x.id}>
                      {x.label}
                    </option>
                  ))}
                </NativeSelect.Field>
                <NativeSelect.Indicator />
              </NativeSelect.Root>

              <ComplexField label="Point M d'affixe z (déplaçable sur le graphe)" value={z} onChange={setZ} />
              {t.uses.includes('omega') && (
                <ComplexField label={id === 'symAxiale' ? "Point Ω de l'axe" : 'Centre Ω'} value={p.omega} onChange={(omega) => set({ omega })} />
              )}
              {t.uses.includes('a') && <ComplexField label="a" value={p.a} onChange={(a) => set({ a })} />}
              {t.uses.includes('b') && <ComplexField label={id === 'translation' ? 'Vecteur b' : 'b'} value={p.b} onChange={(b) => set({ b })} />}
              <Flex gap="3" wrap="wrap">
                {t.uses.includes('k') && (
                  <RealField label={id === 'similitude' ? 'Rapport k > 0' : 'Rapport k'} value={p.k} onChange={(k) => set({ k })} />
                )}
                {t.uses.includes('theta') && (
                  <AngleSelect label={id === 'symAxiale' ? "Angle de l'axe" : 'Angle θ'} value={p.theta} onChange={(theta) => set({ theta })} />
                )}
              </Flex>

              <Box p="3" borderRadius="md" bg="bg.muted">
                <Code display="block" whiteSpace="pre-wrap" fontSize="sm" mb="2">
                  {t.formula(p)}
                </Code>
                <Text>
                  z = <b>{formatC(z)}</b>
                </Text>
                <Text color="green.600" _dark={{ color: 'green.300' }}>
                  z′ = <b>{formatC(fz)}</b>
                </Text>
                <Text fontSize="sm" mt="2">
                  {t.normalForm(p)}
                </Text>
                <Text fontSize="sm" color="fg.muted" mt="2">
                  {t.note}
                </Text>
                {id === 'similitude' && p.k <= 0 && (
                  <Text fontSize="sm" color="fg.error" mt="2">
                    Le rapport d'une similitude est un réel strictement positif.
                  </Text>
                )}
              </Box>
            </Stack>
          </Card.Body>
        </Card.Root>

        <Box flex="1" w="full">
          <ComplexPlane
            points={points}
            segments={segments}
            lines={lines}
            onDrag={(pid, w) => (pid === 'z' ? setZ(w) : pid === 'omega' ? set({ omega: w }) : undefined)}
          />
          <Text fontSize="xs" color="fg.muted" textAlign="center" mt="1">
            Fais glisser M (et Ω) : les points s'aimantent aux demi-unités.
          </Text>
        </Box>
      </Flex>
    </Stack>
  )
}
