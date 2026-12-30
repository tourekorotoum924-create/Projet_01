import { useMemo, useRef, useState, type ReactNode } from 'react'
import { Alert, Badge, Box, Button, Card, Field, Heading, HStack, Input, Spinner, Stack, Text } from '@chakra-ui/react'
import { useLocation, useSearchParams } from 'react-router-dom'
import { MathText } from '../../lessons/components/RichContent'
import { TUTORIAL_LIST } from '../catalog'
import { BackLink } from '../Congruence/components/BackLink'
import { evalNumber, parse, toTex } from './expr'
import { getErrorMessage } from '../../../app/api/errors'
import { GUIDED_PATHS } from '../catalog'
import { useGetGuideQuery, useGetGuidedProgressQuery, useSaveGuidedProgressMutation } from '../tutorialsApi'
import { GENERATORS } from './generators'
import { CalculatriceScientifique } from './CalculatriceScientifique'
import { checkExpr, checkNumbers, requiresExact, type GuideContent, type Problem, type Step, type Verdict } from './types'

/** Ce que le lecteur a compris de la saisie (aide à repérer une parenthèse oubliée). */
function Preview({ text, vars }: { text: string; vars: string[] }) {
  if (!text.trim()) return null
  let tex: string | null = null
  try {
    tex = toTex(parse(text, vars))
  } catch {
    tex = null
  }
  return (
    <Text fontSize="sm" color="fg.muted">
      {tex === null ? 'Lu : (incomplet)' : <>Lu : <MathText text={`$${tex}$`} /></>}
    </Text>
  )
}

const PLACEHOLDER: Record<string, string> = {
  number: 'ex. -1/2, √2, ln(5)',
  exact: 'valeur exacte : ln(5), √2, 2/3',
  expr: 'ex. 3e^(-2x), 1/(x+1)',
}

/** Champ texte + validation par Entrée ; toucher le champ ouvre la calculatrice (`onActive`). */
function TextInput({ value, onChange, onSubmit, placeholder, label, width = '220px', inputRef, onActive, noSystemKeyboard }: { value: string; onChange: (v: string) => void; onSubmit: () => void; placeholder?: string; label?: string; width?: string; inputRef?: (el: HTMLInputElement | null) => void; onActive?: () => void; noSystemKeyboard?: boolean }) {
  return (
    <HStack gap="2" maxW="full" flexWrap="wrap">
      {label && <MathText text={label} />}
      <Input
        ref={inputRef}
        aria-label={label ?? 'réponse'}
        width={width}
        maxW="full"
        value={value}
        placeholder={placeholder}
        autoComplete="off"
        // Le clavier du téléphone ne doit ni mettre de majuscule ni « corriger » ln en In
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
        // Sur téléphone, la calculatrice remplace le clavier du système (touche ⌨ pour le rouvrir)
        inputMode={noSystemKeyboard ? 'none' : undefined}
        onFocus={onActive}
        onClick={onActive}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && onSubmit()}
      />
    </HStack>
  )
}

/** Saisie et vérification d'une étape ; `onDone(shown)` : réussie, ou réponse montrée. */
function StepInput({ step, exact = false, onDone }: { step: Step; exact?: boolean; onDone: (shown: boolean) => void }) {
  const a = step.answer
  const size = a.kind === 'numbers' ? a.labels.length : a.kind === 'complex' ? 2 : 1
  const [texts, setTexts] = useState<string[]>(Array(size).fill(''))
  const [error, setError] = useState<string | null>(null)
  const [fails, setFails] = useState(0)
  // Échelle d'indices : paliers demandés, et nombre d'erreurs au moment du dernier palier ouvert
  const rungs = step.hint ? [step.hint, ...(step.moreHints ?? [])] : []
  const [asked, setAsked] = useState(0)
  const [failsAtLast, setFailsAtLast] = useState<number | null>(null)
  // Calculatrice : champ de réponse actif (null = fermée) et clavier du téléphone ouvert à sa place
  const fields = useRef<(HTMLInputElement | null)[]>([])
  const [active, setActive] = useState<number | null>(null)
  const [systemKeyboard, setSystemKeyboard] = useState(false)
  const touch = useMemo(() => typeof window !== 'undefined' && !!window.matchMedia?.('(pointer: coarse)').matches, [])

  const verdict = (choice?: number): Verdict => {
    switch (a.kind) {
      case 'number':
        return checkNumbers(texts, [a.value], false, exact)
      case 'numbers':
        return checkNumbers(texts, a.values, a.unordered, exact)
      case 'complex':
        return checkNumbers(texts.map((t) => t || '0'), [a.re, a.im], false, exact)
      case 'expr':
        return checkExpr(texts[0], a)
      case 'choice':
        return choice === a.correct ? { ok: true } : { ok: false, message: "Ce n'est pas la bonne proposition." }
      case 'reveal':
        return { ok: true }
    }
  }

  const submit = (choice?: number) => {
    const v = verdict(choice)
    if (v.ok) return onDone(false)
    setError(v.message)
    setFails((f) => f + 1)
  }

  const edit = (i: number) => (value: string) => {
    setTexts((t) => t.map((x, j) => (j === i ? value : x)))
    setError(null)
  }

  let input: ReactNode
  if (a.kind === 'reveal') {
    input = (
      <Stack gap="2">
        <Text fontSize="sm" color="fg.muted">
          Rédige cette étape sur ta feuille, puis compare avec la correction.
        </Text>
        <Button size="sm" colorPalette="teal" alignSelf="start" onClick={() => onDone(false)}>
          Comparer avec la correction
        </Button>
      </Stack>
    )
  } else if (a.kind === 'choice') {
    input = (
      <Stack gap="2" align="start">
        {a.options.map((o, i) => (
          <Button key={i} size="sm" variant="outline" height="auto" py="1.5" whiteSpace="normal" textAlign="left" onClick={() => submit(i)}>
            <MathText text={o} />
          </Button>
        ))}
      </Stack>
    )
  } else {
    const labels = a.kind === 'numbers' ? a.labels : a.kind === 'complex' ? ['partie réelle', 'partie imaginaire'] : [a.kind === 'expr' ? (a.label ?? '') : '']
    const vars = a.kind === 'expr' ? [a.variable] : []
    input = (
      <Stack gap="2">
        {exact && a.kind !== 'expr' && (
          <Badge colorPalette="purple" variant="subtle" alignSelf="start">
            Valeur exacte attendue (pas de valeur approchée)
          </Badge>
        )}
        <HStack gap="3" flexWrap="wrap" align="center">
          {labels.map((label, i) => (
            <Stack key={i} gap="1">
              <TextInput
                label={a.kind === 'complex' ? undefined : label || undefined}
                value={texts[i]}
                onChange={edit(i)}
                onSubmit={() => submit()}
                placeholder={a.kind === 'complex' ? label : PLACEHOLDER[a.kind === 'expr' ? 'expr' : exact ? 'exact' : 'number']}
                width={a.kind === 'expr' ? '260px' : a.kind === 'number' ? '220px' : '150px'}
                inputRef={(el) => {
                  fields.current[i] = el
                }}
                onActive={() => setActive(i)}
                noSystemKeyboard={touch && active !== null && !systemKeyboard}
              />
            </Stack>
          ))}
          {a.kind === 'complex' && <Text>(z = partie réelle + i × partie imaginaire)</Text>}
          <Button colorPalette="teal" onClick={() => submit()}>
            Valider
          </Button>
        </HStack>
        {a.kind === 'expr' && <Preview text={texts[0]} vars={vars} />}
        {a.kind === 'number' && texts[0] && evalNumber(texts[0]) === null && <Preview text={texts[0]} vars={[]} />}
        {active !== null && (
          <CalculatriceScientifique
            champ={{ current: fields.current[active] ?? null }}
            valeur={texts[active] ?? ''}
            onChange={edit(active)}
            variable={a.kind === 'expr' ? a.variable : undefined}
            exact={exact}
            clavierSysteme={systemKeyboard}
            onClavierSysteme={setSystemKeyboard}
            onFermer={() => {
              setActive(null)
              setSystemKeyboard(false)
            }}
          />
        )}
      </Stack>
    )
  }

  // Le premier palier s'ouvre à la demande ou après deux erreurs ; le suivant n'est proposé qu'après un nouvel essai
  const shown = a.kind === 'reveal' ? 0 : Math.max(asked, fails >= 2 && rungs.length ? 1 : 0)
  const lastAt = failsAtLast ?? (asked === 0 ? 2 : 0)
  const openNext = () => {
    setAsked(shown + 1)
    setFailsAtLast(fails)
  }
  let hintAction: ReactNode = null
  if (a.kind !== 'reveal' && shown < rungs.length) {
    hintAction =
      shown === 0 ? (
        <Button size="xs" variant="ghost" onClick={openNext}>
          Besoin d'un indice ?
        </Button>
      ) : fails > lastAt ? (
        <Button size="xs" variant="ghost" onClick={openNext}>
          Indice suivant ({shown + 1}/{rungs.length})
        </Button>
      ) : (
        <Text fontSize="xs" color="fg.muted">
          Essaie avec cet indice ; s'il ne suffit pas, un autre t'attend.
        </Text>
      )
  }

  return (
    <Field.Root invalid={error !== null}>
      <Box mb="1">
        <MathText text={step.prompt} />
      </Box>
      {input}
      {error && <Field.ErrorText>✗ {error}</Field.ErrorText>}
      <HStack gap="2" mt="1" wrap="wrap">
        {hintAction}
        {fails >= 3 && a.kind !== 'reveal' && (shown >= rungs.length || fails >= 5) && (
          <Button size="xs" variant="ghost" onClick={() => onDone(true)}>
            Voir la réponse
          </Button>
        )}
      </HStack>
      {rungs.slice(0, shown).map((text, i) => (
        <Text key={i} fontSize="sm" color="fg.muted">
          💡 {rungs.length > 1 && <Text as="span" fontWeight="semibold">Indice {i + 1} : </Text>}
          <MathText text={text} />
        </Text>
      ))}
    </Field.Root>
  )
}

/** Les étapes d'un exercice, puis la conclusion. */
function Steps({ problem, guideExact, onNext, resumeAt = 0, onProgress }: { problem: Problem; guideExact?: boolean; onNext?: () => void; resumeAt?: number; onProgress?: (stepsDone: number, shown: number) => void }) {
  // Reprise : les étapes déjà faites (enregistrées au serveur) sont affichées comme réussies
  const [done, setDone] = useState<boolean[]>(() => Array(Math.min(resumeAt, problem.steps.length)).fill(false)) // true : réponse montrée
  const n = problem.steps.length
  const [resumedAt] = useState(() => Math.min(resumeAt, n)) // lu une fois, à l'ouverture de l'exercice
  const finish = (shown: boolean) => {
    const next = [...done, shown]
    setDone(next)
    onProgress?.(next.length, next.filter(Boolean).length)
  }
  return (
    <Stack gap="4">
      {resumedAt > 0 && done.length === resumedAt && (
        <Text fontSize="sm" color="fg.muted">
          Reprise là où tu t'étais arrêté : étape {resumedAt + 1} sur {n}.
        </Text>
      )}
      {problem.steps.slice(0, done.length).map((s, i) => (
        <HStack key={i} align="start" gap="2">
          <Text color={done[i] ? 'orange.fg' : 'green.fg'}>{done[i] ? '👉' : '✓'}</Text>
          <Box>
            <MathText text={s.explain} />
          </Box>
        </HStack>
      ))}
      {done.length < n && (
        <Box borderLeftWidth="3px" borderColor="teal.solid" pl="3">
          <Text fontSize="xs" color="fg.muted" mb="1">
            Étape {done.length + 1} sur {n}
          </Text>
          <StepInput
            key={done.length}
            step={problem.steps[done.length]}
            exact={requiresExact(problem.steps[done.length], problem, { exact: guideExact })}
            onDone={finish} />
        </Box>
      )}
      {done.length === n && (
        <Alert.Root status="success" variant="subtle">
          <Alert.Indicator />
          <Alert.Content gap="2">
            <Alert.Title>Exercice terminé</Alert.Title>
            <Alert.Description>
              <MathText text={problem.conclusion} />
            </Alert.Description>
            <HStack gap="2">
              <Button size="xs" variant="outline" onClick={() => setDone([])} minH="9">
                Recommencer
              </Button>
              {onNext && (
                <Button size="xs" colorPalette="teal" onClick={onNext}>
                  Exercice suivant
                </Button>
              )}
            </HStack>
          </Alert.Content>
        </Alert.Root>
      )}
    </Stack>
  )
}

function GuideView({ guide }: { guide: GuideContent }) {
  const info = TUTORIAL_LIST.find((t) => t.path === guide.path)
  const generators = GENERATORS[guide.path] ?? []
  const [params, setParams] = useSearchParams()
  const id = params.get('ex')
  const [random, setRandom] = useState<Problem | null>(null)
  const [run, setRun] = useState(0) // nouvelle clé : les étapes repartent de zéro
  const preset = guide.problems.find((p) => p.id === id)
  const problem = random ?? preset ?? guide.problems[0]
  const index = guide.problems.indexOf(problem)

  const choose = (p: Problem) => {
    setRandom(null)
    setParams({ ex: p.id }, { replace: true })
    setRun((r) => r + 1)
  }
  const generate = (make: () => Problem) => {
    setRandom(make())
    setRun((r) => r + 1)
  }
  const next = index >= 0 && index + 1 < guide.problems.length ? () => choose(guide.problems[index + 1]) : generators.length ? () => generate(generators[0].make) : undefined

  // Progression enregistrée (exercices du chapitre seulement, pas ceux tirés au hasard)
  const progressQuery = useGetGuidedProgressQuery(guide.path)
  const progress = progressQuery.data ?? {}
  const [saveProgress] = useSaveGuidedProgressMutation()
  const saved = random ? undefined : progress[problem.id]
  const resumeAt = saved && !saved.completed ? saved.stepsDone : 0

  return (
    // Colonne de lecture, comme la leçon et le quiz
    <Stack gap="4" maxW="3xl" mx="auto" w="full">
      <BackLink />
      <Stack gap="1">
        <Text fontSize="sm" color="fg.muted">
          {info?.course} · exercices guidés
        </Text>
        <Heading size="lg">{info?.title}</Heading>
      </Stack>
      <HStack gap="2" flexWrap="wrap">
        {guide.problems.map((p) => (
          <Button key={p.id} size="xs" variant={p === problem ? 'solid' : 'outline'} colorPalette="teal" onClick={() => choose(p)}>
            {progress[p.id]?.completed ? '✓ ' : ''}
            {p.label}
          </Button>
        ))}
        {generators.map((g) => (
          <Button key={g.label} size="xs" variant={random && random.label === g.label ? 'solid' : 'outline'} onClick={() => generate(g.make)}>
            {/* Le nom du générateur reprend celui du chapitre : on dit plutôt ce que fait le bouton */}
            🎲 {generators.length > 1 ? `Au hasard : ${g.label}` : 'Exercice au hasard'}
          </Button>
        ))}
      </HStack>
      {id && !preset && !random && (
        <Text fontSize="sm" color="fg.muted">
          Exercice « {id} » introuvable : voici le premier exercice du chapitre.
        </Text>
      )}
      {guide.method && (
        <Box borderWidth="1px" borderRadius="md" p="3" bg="bg.subtle" fontSize="sm" whiteSpace="pre-wrap">
          <Text fontWeight="semibold" mb="1">
            Méthode
          </Text>
          <MathText text={guide.method} />
        </Box>
      )}
      <Card.Root>
        <Card.Body>
          <Stack gap="4">
            <Box fontWeight="semibold" whiteSpace="pre-wrap">
              <Text as="span" color="teal.fg">
                {problem.label} :{' '}
              </Text>
              <MathText text={problem.statement} />
            </Box>
            {problem.work && (
              <Box borderWidth="1px" borderStyle="dashed" borderRadius="md" p="3" bg="bg.subtle" whiteSpace="pre-wrap" lineHeight="tall">
                <Text fontSize="xs" color="fg.muted" mb="1">
                  Copie à corriger
                </Text>
                <MathText text={problem.work} />
              </Box>
            )}
            {progressQuery.isLoading ? null : (
              <Steps
                key={run + problem.id}
                problem={problem}
                guideExact={guide.exact}
                onNext={next}
                resumeAt={resumeAt}
                onProgress={random ? undefined : (stepsDone, shown) => saveProgress({ path: guide.path, problemId: problem.id, stepsDone, shown })}
              />
            )}
          </Stack>
        </Card.Body>
      </Card.Root>
    </Stack>
  )
}

/** Page d'un chapitre d'exercices guidés : /tutoriels/<cours>/<chapitre>?ex=<exercice>. */
export default function GuidedPage() {
  const { pathname } = useLocation()
  const path = decodeURIComponent(pathname).replace(/^.*?\/tutoriels\//, '').replace(/\/$/, '')
  const known = GUIDED_PATHS.includes(path)
  const { data, error, isLoading, refetch } = useGetGuideQuery(path, { skip: !known })
  if (!known) {
    return (
      <Stack gap="4">
        <BackLink />
        <Text>Ce tutoriel n'existe pas.</Text>
      </Stack>
    )
  }
  if (isLoading) {
    return (
      <Stack gap="4" align="start">
        <BackLink />
        <HStack gap="2">
          <Spinner size="sm" />
          <Text>Chargement des exercices…</Text>
        </HStack>
      </Stack>
    )
  }
  if (error || !data) {
    return (
      <Stack gap="4" align="start">
        <BackLink />
        <Alert.Root status="error">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>Impossible de charger les exercices</Alert.Title>
            <Alert.Description>{getErrorMessage(error)}</Alert.Description>
          </Alert.Content>
        </Alert.Root>
        <Button size="sm" variant="outline" onClick={() => refetch()}>
          Réessayer
        </Button>
      </Stack>
    )
  }
  return <GuideView key={path} guide={data} />
}
