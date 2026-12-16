import { useState } from 'react'
import { Alert, Button, Card, Code, Heading, HStack, Stack, Text } from '@chakra-ui/react'
import { BackLink } from '../Congruence/components/BackLink'
import { ComplexPlane, COLORS } from './ComplexPlane'
import { add, c, classify, describe, formatAngle, formatC, formatReal, matches, mul, near, parC, sub, type Nature } from './complex'
import { NATURE_PRESETS, randomNatureExercise, samplePoint, type NatureExercise } from './exercises'
import { AngleAnswer, ComplexAnswer, RealAnswer } from './inputs'
import { writeAffine } from './transforms'

type Phase = 'isOne' | 'vector' | 'fixed' | 'nature' | 'ratio' | 'angle' | 'done'

const NATURES: { value: Nature; label: string }[] = [
  { value: 'homothétie', label: 'Homothétie (a réel)' },
  { value: 'rotation', label: 'Rotation (|a| = 1)' },
  { value: 'similitude', label: 'Similitude (|a| ≠ 1, a non réel)' },
]

function Steps({ ex }: { ex: NatureExercise }) {
  const { a, b } = ex
  const k = classify(a, b)
  const [phase, setPhase] = useState<Phase>('isOne')
  const [wrong, setWrong] = useState<string | null>(null)
  const isOne = k.nature === 'translation' || k.nature === 'identité'

  const answerIsOne = (yes: boolean) => {
    if (yes !== isOne) return setWrong(yes ? `Ici a = ${formatC(a)}, pas 1.` : 'Regarde le coefficient de z : il vaut 1.')
    setWrong(null)
    setPhase(yes ? 'vector' : 'fixed')
  }
  const answerNature = (n: Nature) => {
    if (n !== k.nature)
      return setWrong(
        k.nature === 'homothétie'
          ? `a = ${formatC(a)} est un réel.`
          : `|a| = ${formatReal(Math.hypot(a.re, a.im))}${k.nature === 'rotation' ? ' : regarde bien le module.' : ' ≠ 1 et a n’est pas réel.'}`,
      )
    setWrong(null)
    setPhase(n === 'homothétie' ? 'ratio' : n === 'rotation' ? 'angle' : 'ratio')
  }

  const reached = (p: Phase) => {
    const order: Phase[] = ['isOne', 'vector', 'fixed', 'nature', 'ratio', 'angle', 'done']
    return order.indexOf(phase) > order.indexOf(p)
  }

  return (
    <Stack gap="4">
      {/* 1. a = 1 ? */}
      {phase === 'isOne' ? (
        <Stack gap="2">
          <Text fontWeight="medium">1. Le coefficient a de z vaut-il 1 ?</Text>
          <HStack>
            <Button variant="outline" onClick={() => answerIsOne(true)}>
              Oui, a = 1
            </Button>
            <Button variant="outline" onClick={() => answerIsOne(false)}>
              Non, a ≠ 1
            </Button>
          </HStack>
        </Stack>
      ) : (
        <Text>✓ 1. a = {formatC(a)}{isOne ? ' : c’est une translation (ou l’identité si b = 0).' : ' ≠ 1 : la transformation a un unique point fixe ω.'}</Text>
      )}

      {/* translation : vecteur */}
      {phase === 'vector' && (
        <ComplexAnswer
          label="2. Donne l'affixe du vecteur de la translation."
          validate={(v) => (matches(v.re, b.re) && matches(v.im, b.im) ? null : 'z′ − z = b : c’est le terme constant.')}
          onCorrect={() => setPhase('done')}
          reveal={formatC(b)}
        />
      )}

      {/* point fixe */}
      {phase === 'fixed' && (
        <ComplexAnswer
          label={`2. Point fixe : résous ω = ${parC(a)}ω + ${parC(b)}, soit ω = ${parC(b)} / (1 − ${parC(a)}) = ${parC(b)} / ${parC(sub(c(1), a))}.`}
          validate={(v) => {
            if (matches(v.re, k.omega!.re) && matches(v.im, k.omega!.im)) return null
            const check = add(mul(a, v), b)
            return `Vérifie : a·ω + b = ${formatC(check)}, et non ${formatC(v)}.`
          }}
          onCorrect={() => setPhase('nature')}
          hint="Pour diviser par un complexe, multiplie le numérateur et le dénominateur par le conjugué du dénominateur."
          reveal={formatC(k.omega!)}
        />
      )}
      {reached('fixed') && !isOne && (
        <Text>
          ✓ 2. ω = {formatC(k.omega!)} — vérification : {parC(a)} × {parC(k.omega!)} + {parC(b)} = {formatC(add(mul(a, k.omega!), b))} ✓
        </Text>
      )}

      {/* nature */}
      {phase === 'nature' && (
        <Stack gap="2">
          <Text fontWeight="medium">
            3. On écrit z′ − ω = {parC(a)}(z − ω). Quelle est la nature de la transformation ?
          </Text>
          <HStack flexWrap="wrap">
            {NATURES.map((n) => (
              <Button key={n.value} variant="outline" onClick={() => answerNature(n.value)}>
                {n.label}
              </Button>
            ))}
          </HStack>
        </Stack>
      )}
      {reached('nature') && !isOne && <Text>✓ 3. C'est une {k.nature}.</Text>}

      {/* rapport */}
      {phase === 'ratio' && (
        <RealAnswer
          label={k.nature === 'homothétie' ? '4. Rapport k de l’homothétie' : '4. Rapport de la similitude : |a|'}
          validate={(x) =>
            matches(x, k.ratio!) ? null : k.nature === 'homothétie' ? 'Pour une homothétie, le rapport est a lui-même (il peut être négatif).' : '|x + iy| = √(x² + y²).'
          }
          onCorrect={() => setPhase(k.nature === 'similitude' ? 'angle' : 'done')}
          reveal={formatReal(k.ratio!)}
        />
      )}
      {reached('ratio') && k.nature !== 'rotation' && !isOne && <Text>✓ 4. Rapport : {formatReal(k.ratio!)}</Text>}

      {/* angle */}
      {phase === 'angle' && (
        <AngleAnswer
          label={`${k.nature === 'rotation' ? '4' : '5'}. Angle : arg a, avec a = ${formatC(a)}`}
          expected={k.angle!}
          onCorrect={() => setPhase('done')}
          hint="Écris a sous forme trigonométrique : a = |a|(cos θ + i sin θ)."
        />
      )}

      {wrong && (
        <Text fontSize="sm" color="fg.error">
          ✗ {wrong}
        </Text>
      )}

      {phase === 'done' && <Conclusion ex={ex} />}
    </Stack>
  )
}

function Conclusion({ ex }: { ex: NatureExercise }) {
  const k = classify(ex.a, ex.b)
  const m = samplePoint(k.omega)
  const mp = add(mul(ex.a, m), ex.b)
  return (
    <Stack gap="3">
      <Alert.Root status="success" variant="subtle">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>
            {writeAffine(ex.a, ex.b)} est {describe(k)}.
          </Alert.Title>
          {k.angle !== undefined && (
            <Alert.Description>
              a = {formatC(ex.a)} = {near(Math.hypot(ex.a.re, ex.a.im), 1) ? '' : `${formatReal(Math.hypot(ex.a.re, ex.a.im))}·`}e^(i{formatAngle(k.angle)})
            </Alert.Description>
          )}
        </Alert.Content>
      </Alert.Root>
      <ComplexPlane
        points={[
          { id: 'm', z: m, label: 'M', color: COLORS.z },
          { id: 'mp', z: mp, label: 'M′', color: COLORS.image },
          ...(k.omega ? [{ id: 'o', z: k.omega, label: 'Ω', color: COLORS.center }] : []),
        ]}
        segments={
          k.omega
            ? [
                { from: k.omega, to: m, color: COLORS.z, dashed: true },
                { from: k.omega, to: mp, color: COLORS.image, dashed: true },
              ]
            : [{ from: m, to: mp, color: COLORS.vector, arrow: true }]
        }
      />
      <Text fontSize="sm" color="fg.muted" textAlign="center">
        Exemple : M({formatC(m)}) a pour image M′({formatC(mp)}).
      </Text>
    </Stack>
  )
}

/** Stepper « Nature et éléments caractéristiques de z′ = az + b ». */
export default function NatureStepper() {
  const [ex, setEx] = useState<NatureExercise>(NATURE_PRESETS[1])
  const [n, setN] = useState(0)
  const choose = (next: NatureExercise) => {
    setEx(next)
    setN((x) => x + 1)
  }
  return (
    <Stack gap="4">
      <BackLink />
      <Heading size="lg">Reconnaître une transformation z′ = az + b</Heading>
      <HStack gap="2" flexWrap="wrap">
        {NATURE_PRESETS.map((p) => (
          <Button key={writeAffine(p.a, p.b)} size="xs" variant={p === ex ? 'solid' : 'outline'} colorPalette="teal" onClick={() => choose(p)}>
            {p.source ?? writeAffine(p.a, p.b)}
          </Button>
        ))}
        <Button size="xs" variant="outline" onClick={() => choose(randomNatureExercise())}>
          Exercice au hasard
        </Button>
      </HStack>
      <Card.Root>
        <Card.Body>
          <Stack gap="4">
            <Text fontWeight="semibold">
              Déterminer la nature et les éléments caractéristiques de la transformation d'écriture complexe
            </Text>
            <Code fontSize="md" alignSelf="start" px="3" py="1">
              {writeAffine(ex.a, ex.b)}
            </Code>
            <Steps key={n} ex={ex} />
          </Stack>
        </Card.Body>
      </Card.Root>
    </Stack>
  )
}
