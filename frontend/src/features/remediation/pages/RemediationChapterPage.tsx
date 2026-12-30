import { type ReactNode, useEffect } from "react"
import { Link as RouterLink, useLocation, useParams } from "react-router-dom"
import { Badge, Box, Button, Circle, Flex, Heading, HStack, Link, Stack, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import PageLoader from "../../../components/common/PageLoader"
import { tutorialLabel, tutorialUrl } from "../../lessons/tutorials"
import PracticeQuestion from "../components/PracticeQuestion"
import { useGetRemediationChapterQuery, useMarkRemediationStepMutation } from "../remediationApi"
import { STEP_LABEL, stepProgress } from "../steps"
import type { RemediationStep, StepKey } from "../types"

/** Titres longs sur téléphone : le texte passe à la ligne au lieu d'élargir la page */
const WRAP = { maxW: "full", h: "auto", minH: "8", py: "1.5", whiteSpace: "normal", textAlign: "start" } as const

const StepCard = ({
  index,
  step,
  current,
  children,
  id,
}: {
  id?: string
  index: number
  step: RemediationStep
  current: boolean
  children: ReactNode
}) => (
  <Box
    id={id}
    // Le lien « Refaire mes erreurs » arrive ici : le titre ne se cache pas sous l'en-tête fixe
    scrollMarginTop="20"
    borderWidth={current ? "2px" : "1px"}
    borderColor={current ? "colorPalette.solid" : step.done ? "green.300" : undefined}
    colorPalette="blue"
    borderRadius="md"
    p="5"
  >
    <HStack gap="3" mb="3">
      <Circle
        size="8"
        bg={step.done ? "green.500" : current ? "colorPalette.solid" : "bg.muted"}
        color={step.done || current ? "white" : "fg.muted"}
        fontWeight="bold"
      >
        {step.done ? "✓" : index + 1}
      </Circle>
      <Heading as="h3" size="md">
        {STEP_LABEL[step.key as StepKey]}
      </Heading>
      {current && <Badge colorPalette="blue">Étape en cours</Badge>}
    </HStack>
    {children}
  </Box>
)

/** Parcours de remédiation d'un chapitre : 4 étapes, la prochaine mise en avant. */
const RemediationChapterPage = () => {
  const { chapterId = "" } = useParams()
  const { data, isLoading, error } = useGetRemediationChapterQuery(chapterId)
  const [markStep, marking] = useMarkRemediationStepMutation()
  const { hash } = useLocation()
  const loaded = Boolean(data)

  // Depuis « Refaire mes erreurs » (#entrainement) : on va droit aux questions ratées
  useEffect(() => {
    if (loaded && hash) document.getElementById(hash.slice(1))?.scrollIntoView({ block: "start" })
  }, [loaded, hash])

  if (isLoading) return <PageLoader />
  if (!data) {
    return (
      <Stack gap="4">
        <ErrorAlert error={error} title="Rien à retravailler ici" />
        <Text>Ce chapitre est peut-être déjà consolidé : vos dernières réponses à son quiz sont justes.</Text>
        <Button asChild alignSelf="start" variant="outline">
          <RouterLink to="/retravailler">Voir mes chapitres à retravailler</RouterLink>
        </Button>
      </Stack>
    )
  }

  const { done, total } = stepProgress(data)
  const mark = (step: "lesson" | "tutorial") => markStep({ chapterId, step })

  return (
    <Stack gap="6">
      <Button asChild variant="ghost" size="sm" alignSelf="start">
        <RouterLink to="/retravailler">← À retravailler</RouterLink>
      </Button>
      <Stack gap="1">
        <Heading as="h2" size="2xl">
          {data.chapterTitle}
        </Heading>
        <Text color="fg.muted">
          {data.courseTitle} · {data.missedCount} question{data.missedCount > 1 ? "s" : ""} à reprendre · {done} /{" "}
          {total} étapes faites
        </Text>
      </Stack>
      <ErrorAlert error={marking.error} />

      {data.steps.map((step, i) => {
        const current = step.key === data.nextStep
        return (
          <StepCard
            key={step.key}
            id={step.key === "practice" ? "entrainement" : undefined}
            index={i}
            step={step}
            current={current}
          >
            {step.key === "lesson" && (
              <Stack gap="2">
                <Text>Relisez la leçon liée aux questions ratées, en particulier la méthode et les exemples.</Text>
                <Flex gap="2" wrap="wrap">
                  {step.lessons.map((lesson) => (
                    <Button key={lesson.id} asChild size="sm" variant={current ? "solid" : "outline"} {...WRAP}>
                      <RouterLink
                        to={`/courses/${data.courseId}/lessons/${lesson.id}`}
                        onClick={() => mark("lesson")}
                      >
                        {lesson.title || "Ouvrir la leçon"}
                      </RouterLink>
                    </Button>
                  ))}
                </Flex>
                {!step.done && (
                  <Link fontSize="sm" color="fg.muted" onClick={() => mark("lesson")} cursor="pointer">
                    C'est fait, je l'ai relue
                  </Link>
                )}
              </Stack>
            )}

            {step.key === "tutorial" && (
              <Stack gap="2">
                <Text>Refaites la méthode étape par étape : l'application vérifie chaque calcul et vous aide.</Text>
                <Flex gap="2" wrap="wrap">
                  {step.tutorials
                    .filter((path) => tutorialUrl(path))
                    .map((path) => (
                      <Button key={path} asChild size="sm" variant={current ? "solid" : "outline"} {...WRAP}>
                        <a
                          href={tutorialUrl(path)!}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => mark("tutorial")}
                        >
                          {tutorialLabel(path)} ↗
                        </a>
                      </Button>
                    ))}
                </Flex>
              </Stack>
            )}

            {step.key === "practice" && (
              <Stack gap="3">
                <Text>
                  Entraînement sans note : vos réponses ne comptent pas dans les tentatives du quiz. ({step.solved} /{" "}
                  {step.total} réussies)
                </Text>
                {data.practice.map((q, qi) => (
                  <PracticeQuestion key={q.id} chapterId={chapterId} question={q} index={qi} />
                ))}
              </Stack>
            )}

            {step.key === "quiz" && (
              <Stack gap="2">
                <Text>
                  Repassez le quiz : quand les questions ratées sont justes, le chapitre est consolidé.
                </Text>
                {step.quizzes.map((quiz) => (
                  <HStack key={quiz.quizId} gap="3" wrap="wrap">
                    {quiz.attemptsLeft > 0 ? (
                      <Button asChild size="sm" variant={current ? "solid" : "outline"} {...WRAP}>
                        <RouterLink to={`/courses/${data.courseId}/quizzes/${quiz.quizId}`}>{quiz.title}</RouterLink>
                      </Button>
                    ) : (
                      <Text fontWeight="medium">{quiz.title}</Text>
                    )}
                    <Text fontSize="sm" color={quiz.attemptsLeft > 0 ? "fg.muted" : "red.600"}>
                      {quiz.attemptsLeft > 0
                        ? `${quiz.attemptsLeft} tentative${quiz.attemptsLeft > 1 ? "s" : ""} restante${quiz.attemptsLeft > 1 ? "s" : ""}`
                        : "Plus de tentative : demandez à votre enseignant."}
                    </Text>
                  </HStack>
                ))}
              </Stack>
            )}
          </StepCard>
        )
      })}
    </Stack>
  )
}

export default RemediationChapterPage
