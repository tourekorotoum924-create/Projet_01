import { useState } from 'react'
import { Alert, Button, Card, Code, Heading, HStack, Stack, Text } from '@chakra-ui/react'
import { BackLink } from '../Congruence/components/BackLink'
import { ComplexPlane, COLORS } from './ComplexPlane'
import { c, formatAngle, formatC, formatReal, matches, parC, sub, type C } from './complex'
import { IMAGE_PRESETS, imageFactor, imageOf, randomImageExercise, type ImageExercise } from './exercises'
import { ComplexAnswer } from './inputs'

const isZero = (z: C) => formatC(z) === '0'

/** Énoncé en une phrase. */
function statement(ex: ImageExercise): string {
  const center = isZero(ex.kind === 'translation' ? c(1) : ex.omega) ? 'O' : `Ω(${formatC((ex as { omega: C }).omega)})`
  if (ex.kind === 'translation') return `Image du point d'affixe ${formatC(ex.z)} par la translation de vecteur d'affixe ${formatC(ex.b)}.`
  if (ex.kind === 'rotation') return `Image du point d'affixe ${formatC(ex.z)} par la rotation de centre ${center} et d'angle ${formatAngle(ex.theta)}.`
  return `Image du point d'affixe ${formatC(ex.z)} par l'homothétie de centre ${center} et de rapport ${formatReal(ex.k)}.`
}

/** Comparaison tolérante (valeurs exactes ou approchées à 0,005 près). */
const same = (u: C, v: C) => matches(u.re, v.re) && matches(u.im, v.im)

/** Une étape : consigne, réponse vérifiée, puis ligne de calcul validée. */
function Steps({ ex }: { ex: ImageExercise }) {
  const [done, setDone] = useState(0)
  const zp = imageOf(ex)

  if (ex.kind === 'translation') {
    return (
      <Stack gap="3">
        <Code>z′ = z + b</Code>
        {done === 0 ? (
          <ComplexAnswer
            label={`Calcule z′ = ${parC(ex.z)} + ${parC(ex.b)}`}
            validate={(v) => (same(v, zp) ? null : 'Ajoute séparément les parties réelles et les parties imaginaires.')}
            onCorrect={() => setDone(1)}
            reveal={formatC(zp)}
          />
        ) : (
          <Text>✓ z′ = {formatC(zp)}</Text>
        )}
        {done === 1 && <Result ex={ex} />}
      </Stack>
    )
  }

  const f = imageFactor(ex)
  const d = sub(ex.z, ex.omega)
  const fd = sub(zp, ex.omega)
  const centered = !isZero(ex.omega)
  const w = parC(ex.omega)

  // Liste des étapes de ce calcul
  const steps: { label: string; expected: C; line: string; hint: string }[] = []
  if (ex.kind === 'rotation')
    steps.push({
      label: `Calcule e^(i${formatAngle(ex.theta)}) = cos(${formatAngle(ex.theta)}) + i·sin(${formatAngle(ex.theta)})`,
      expected: f,
      line: `e^(i${formatAngle(ex.theta)}) = ${formatC(f)}`,
      hint: 'Valeurs à connaître : cos π/3 = 1/2, sin π/3 = √3/2, cos π/2 = 0, sin π/2 = 1, cos 2π/3 = −1/2…',
    })
  if (centered)
    steps.push({
      label: `Calcule z − ω = ${parC(ex.z)} − ${w}`,
      expected: d,
      line: `z − ω = ${formatC(d)}`,
      hint: 'Soustrais les parties réelles, puis les parties imaginaires.',
    })
  steps.push({
    label: centered ? `Calcule z′ − ω = ${parC(f)} × ${parC(d)}` : `Calcule z′ = ${parC(f)} × ${parC(ex.z)}`,
    expected: fd,
    line: `${centered ? 'z′ − ω' : 'z′'} = ${parC(f)} × ${parC(d)} = ${formatC(fd)}`,
    hint: 'Développe : (a + ib)(c + id) = (ac − bd) + i(ad + bc), avec i² = −1.',
  })
  if (centered)
    steps.push({
      label: `Calcule z′ = ω + (z′ − ω) = ${w} + ${parC(fd)}`,
      expected: zp,
      line: `z′ = ${formatC(zp)}`,
      hint: 'Ajoute ω au résultat précédent.',
    })

  return (
    <Stack gap="3">
      <Code display="block" whiteSpace="pre-wrap">
        {centered ? `z′ − ω = ${ex.kind === 'rotation' ? 'e^(iθ)' : 'k'} (z − ω)` : `z′ = ${ex.kind === 'rotation' ? 'e^(iθ)' : 'k'} z`}
        {ex.kind === 'homothetie' ? `   avec k = ${formatReal(ex.k)}` : ''}
      </Code>
      {steps.slice(0, done).map((s, i) => (
        <Text key={i}>✓ {s.line}</Text>
      ))}
      {done < steps.length && (
        <ComplexAnswer
          key={done}
          label={`${done + 1}. ${steps[done].label}`}
          validate={(v) => (same(v, steps[done].expected) ? null : 'Ce n’est pas ça.')}
          onCorrect={() => setDone(done + 1)}
          hint={steps[done].hint}
          reveal={formatC(steps[done].expected)}
        />
      )}
      {done === steps.length && <Result ex={ex} />}
    </Stack>
  )
}

function Result({ ex }: { ex: ImageExercise }) {
  const zp = imageOf(ex)
  const center = ex.kind === 'translation' ? undefined : ex.omega
  return (
    <Stack gap="3">
      <Alert.Root status="success" variant="subtle">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>z′ = {formatC(zp)}</Alert.Title>
          <Alert.Description>L'image du point d'affixe {formatC(ex.z)} a pour affixe {formatC(zp)}.</Alert.Description>
        </Alert.Content>
      </Alert.Root>
      <ComplexPlane
        points={[
          { id: 'z', z: ex.z, label: 'M', color: COLORS.z },
          { id: 'zp', z: zp, label: 'M′', color: COLORS.image },
          ...(center ? [{ id: 'o', z: center, label: isZero(center) ? 'O' : 'Ω', color: COLORS.center }] : []),
        ]}
        segments={
          center
            ? [
                { from: center, to: ex.z, color: COLORS.z, dashed: true },
                { from: center, to: zp, color: COLORS.image, dashed: true },
              ]
            : [{ from: ex.z, to: zp, color: COLORS.vector, arrow: true }]
        }
      />
    </Stack>
  )
}

/** Stepper « Image d'un point » par une translation, une rotation ou une homothétie. */
export default function ImageStepper() {
  const [ex, setEx] = useState<ImageExercise>(IMAGE_PRESETS[0])
  const [n, setN] = useState(0) // remet les étapes à zéro à chaque nouvel énoncé

  const choose = (next: ImageExercise) => {
    setEx(next)
    setN((x) => x + 1)
  }

  return (
    <Stack gap="4">
      <BackLink />
      <Heading size="lg">Image d'un point par une transformation</Heading>
      <HStack gap="2" flexWrap="wrap">
        {IMAGE_PRESETS.map((p) => (
          <Button key={p.source} size="xs" variant={p === ex ? 'solid' : 'outline'} colorPalette="teal" onClick={() => choose(p)}>
            {p.source}
          </Button>
        ))}
        <Button size="xs" variant="outline" onClick={() => choose(randomImageExercise())}>
          Exercice au hasard
        </Button>
      </HStack>
      <Card.Root>
        <Card.Body>
          <Stack gap="4">
            <Text fontWeight="semibold">{statement(ex)}</Text>
            <Steps key={n} ex={ex} />
          </Stack>
        </Card.Body>
      </Card.Root>
    </Stack>
  )
}
