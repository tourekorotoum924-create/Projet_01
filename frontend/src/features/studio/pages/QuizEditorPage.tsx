import { useState } from "react"
import { Link as RouterLink, useParams } from "react-router-dom"
import { Badge, Button, Flex, Heading, HStack, Stack, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import PageLoader from "../../../components/common/PageLoader"
import { MathText } from "../../lessons/components/RichContent"
import { useGetQuizQuery } from "../../quizzes/quizzesApi"
import AiGeneratorPanel from "../components/AiGeneratorPanel"
import BankPanel from "../components/BankPanel"
import QuestionForm from "../components/QuestionForm"
import QuestionStatsLine from "../components/QuestionStatsLine"
import QuizForm from "../components/QuizForm"
import {
  useCreateQuestionMutation,
  useDeleteQuestionMutation,
  useGetQuestionsFullQuery,
  useGetQuizQuestionStatsQuery,
  useSetQuestionActiveMutation,
  useUpdateQuizMutation,
} from "../studioApi"
import { nextOrder } from "../validation"

const QuizEditorPage = () => {
  const { courseId = "", quizId = "" } = useParams()

  const quiz = useGetQuizQuery(quizId)
  const questions = useGetQuestionsFullQuery(quizId)
  const [updateQuiz, { isLoading: updating, error: updateError }] = useUpdateQuizMutation()
  const [createQuestion, { isLoading: creating, error: createError }] = useCreateQuestionMutation()
  const [deleteQuestion, { error: deleteError }] = useDeleteQuestionMutation()
  const [setQuestionActive, { error: activeError }] = useSetQuestionActiveMutation()
  // Toujours recalculées à l'ouverture : les élèves ont pu répondre entre-temps
  const stats = useGetQuizQuestionStatsQuery(quizId, { refetchOnMountOrArgChange: true })

  const [editing, setEditing] = useState(false)
  const [adding, setAdding] = useState(false)
  const [panel, setPanel] = useState<"bank" | "ai" | null>(null)
  const [hardestFirst, setHardestFirst] = useState(false)

  if (quiz.isLoading) return <PageLoader />
  if (!quiz.data) return <ErrorAlert error={quiz.error} title="Quiz introuvable" />

  const data = quiz.data
  const statsById = new Map((stats.data?.questions ?? []).map((row) => [row.questionId, row]))
  // Les moins réussies d'abord ; les questions sans réponse vont à la fin
  const rateOf = (id: string) => statsById.get(id)?.successRate ?? Number.POSITIVE_INFINITY
  const inQuizOrder = [...(questions.data ?? [])].sort((a, b) => a.order - b.order)
  const sorted = hardestFirst
    ? [...inQuizOrder].sort((a, b) => rateOf(a.id) - rateOf(b.id))
    : inQuizOrder
  const totalPoints = sorted.reduce((sum, q) => sum + q.points, 0)
  const activeCount = sorted.filter((q) => q.active !== false).length
  const inactiveCount = sorted.length - activeCount
  const quizNumber = new Map(inQuizOrder.map((q, i) => [q.id, i + 1]))

  return (
    <Stack gap="8" maxW="4xl">
      <Button asChild variant="ghost" size="sm" alignSelf="start">
        <RouterLink to={`/studio/courses/${courseId}`}>← Retour au cours</RouterLink>
      </Button>

      {/* Réglages du quiz */}
      <Stack gap="3">
        <HStack gap="2" wrap="wrap">
          <Badge colorPalette={data.active ? "green" : "orange"}>{data.active ? "Actif" : "Inactif"}</Badge>
          <Badge>seuil {data.passingScore} %</Badge>
          <Badge>{data.maxAttempts} tentative{data.maxAttempts > 1 ? "s" : ""}</Badge>
          {data.timeLimit ? <Badge>{data.timeLimit} min</Badge> : null}
          {data.questionsPerAttempt ? <Badge>{data.questionsPerAttempt} questions tirées au hasard</Badge> : null}
        </HStack>
        <Heading as="h2" size="2xl">
          {data.title}
        </Heading>
        {data.description && <Text color="fg.muted">{data.description}</Text>}

        <HStack gap="3" wrap="wrap">
          <Button size="sm" variant="outline" onClick={() => setEditing((v) => !v)}>
            {editing ? "Fermer" : "Modifier les réglages"}
          </Button>
          <Button
            size="sm"
            variant="outline"
            loading={updating}
            onClick={() => updateQuiz({ id: data.id, active: !data.active })}
          >
            {data.active ? "Désactiver le quiz" : "Activer le quiz"}
          </Button>
          <Button asChild size="sm" variant="outline">
            <RouterLink to={`/studio/courses/${courseId}/quizzes/${quizId}/brouillons`}>
              ✏️ Brouillons des élèves
            </RouterLink>
          </Button>
        </HStack>
        <ErrorAlert error={updateError} title="Modification impossible" />

        {editing && (
          <QuizForm
            submitLabel="Enregistrer"
            isLoading={updating}
            initialValues={{
              title: data.title,
              description: data.description,
              passingScore: data.passingScore,
              maxAttempts: data.maxAttempts,
              timeLimit: data.timeLimit ?? null,
              questionsPerAttempt: data.questionsPerAttempt ?? null,
            }}
            onCancel={() => setEditing(false)}
            onSubmit={async (values) => {
              try {
                await updateQuiz({ id: data.id, ...values }).unwrap()
                setEditing(false)
              } catch {
                // Affiché via ErrorAlert
              }
            }}
          />
        )}
      </Stack>

      {/* Questions */}
      <Stack gap="4">
        <Flex justify="space-between" align="center" gap="3" wrap="wrap">
          <Heading as="h3" size="xl">
            Questions ({sorted.length}
            {inactiveCount ? `, dont ${inactiveCount} désactivée${inactiveCount > 1 ? "s" : ""}` : ""}) ·{" "}
            {totalPoints} point{totalPoints > 1 ? "s" : ""}
          </Heading>
          {!adding && (
            <HStack gap="2" wrap="wrap">
              <Button size="sm" onClick={() => setAdding(true)}>
                Ajouter une question
              </Button>
              <Button size="sm" variant="outline" onClick={() => setPanel(panel === "bank" ? null : "bank")}>
                Banque de questions
              </Button>
              <Button size="sm" variant="outline" onClick={() => setPanel(panel === "ai" ? null : "ai")}>
                Générer par IA
              </Button>
            </HStack>
          )}
        </Flex>

        {stats.data && (
          <Flex justify="space-between" align="center" gap="3" wrap="wrap">
            <Text color="fg.muted" fontSize="sm">
              {stats.data.attempts === 0
                ? "Aucune tentative corrigée pour l'instant : la réussite de chaque question s'affichera ici."
                : `Réussite calculée sur ${stats.data.attempts} tentative${stats.data.attempts > 1 ? "s" : ""} ` +
                  `de ${stats.data.students} élève${stats.data.students > 1 ? "s" : ""}.`}
            </Text>
            {stats.data.attempts > 0 && (
              <Button size="xs" variant="outline" onClick={() => setHardestFirst(!hardestFirst)}>
                {hardestFirst ? "Ordre du quiz" : "Les moins réussies d'abord"}
              </Button>
            )}
          </Flex>
        )}
        {data.questionsPerAttempt && activeCount > 0 && activeCount <= data.questionsPerAttempt && (
          <Text fontSize="sm" color="fg.warning">
            Seulement {activeCount} question{activeCount > 1 ? "s" : ""} active{activeCount > 1 ? "s" : ""} pour{" "}
            {data.questionsPerAttempt} tirées : chaque tentative les posera toutes, sans tirage au hasard.
          </Text>
        )}

        {panel === "bank" && <BankPanel quizId={data.id} onClose={() => setPanel(null)} />}
        {panel === "ai" && <AiGeneratorPanel quizId={data.id} lessonId={data.lessonId} onClose={() => setPanel(null)} />}

        {sorted.length === 0 && !adding && (
          <Text color="fg.muted">
            Ce quiz n'a pas encore de question : il ne pourra pas être passé tant qu'il n'en a pas.
          </Text>
        )}

        {adding && (
          <QuestionForm
            isLoading={creating}
            error={createError}
            onCancel={() => setAdding(false)}
            onSubmit={async (values) => {
              try {
                await createQuestion({
                  quizId: data.id,
                  question: values.question,
                  kind: values.kind,
                  options: values.options,
                  correctAnswer: values.correctAnswer,
                  explanation: values.explanation || undefined,
                  points: values.points,
                  order: nextOrder(sorted.map((q) => q.order)),
                }).unwrap()
                setAdding(false)
              } catch {
                // Affiché via ErrorAlert
              }
            }}
          />
        )}

        <ErrorAlert error={questions.error} title="Questions indisponibles" />
        <ErrorAlert error={deleteError} title="Suppression impossible" />
        <ErrorAlert error={activeError} title="Modification impossible" />
        <ErrorAlert error={stats.error} title="Statistiques indisponibles" />

        {sorted.map((q) => (
          <Stack
            key={q.id}
            gap="2"
            borderWidth="1px"
            borderRadius="md"
            p="4"
            opacity={q.active === false ? 0.65 : undefined}
          >
            <Flex justify="space-between" align="start" gap="3" wrap="wrap">
              <Text fontWeight="semibold" flex="1" minW="12rem">
                {quizNumber.get(q.id)}. <MathText text={q.question} />{" "}
                <Text as="span" fontWeight="normal" color="fg.muted" fontSize="sm">
                  ({q.points} pt{q.points > 1 ? "s" : ""})
                </Text>
                {q.active === false && (
                  <Badge ml="2" colorPalette="orange">
                    Désactivée : n'est plus tirée
                  </Badge>
                )}
              </Text>
              <HStack gap="2">
                <Button
                  size="xs"
                  variant="outline"
                  onClick={() => setQuestionActive({ id: q.id, active: q.active === false })}
                >
                  {q.active === false ? "Réactiver" : "Désactiver"}
                </Button>
                <Button
                  size="xs"
                  variant="outline"
                  colorPalette="red"
                  onClick={() => {
                    if (window.confirm("Supprimer cette question ?")) deleteQuestion(q.id)
                  }}
                >
                  Supprimer
                </Button>
              </HStack>
            </Flex>
            <QuestionStatsLine row={statsById.get(q.id)} />
            {q.kind === "number" && (
              <Text pl="2" color="fg.success" fontWeight="semibold">
                ✓ Réponse numérique attendue : <MathText text={q.correctAnswer} />
              </Text>
            )}
            <Stack gap="1" as="ul" listStyleType="none" pl="2">
              {q.options.map((option) => (
                <li key={option}>
                  <Text color={option === q.correctAnswer ? "fg.success" : undefined} fontWeight={option === q.correctAnswer ? "semibold" : undefined}>
                    {option === q.correctAnswer ? "✓ " : "• "}
                    <MathText text={option} />
                  </Text>
                </li>
              ))}
            </Stack>
            {q.explanation && (
              <Text fontSize="sm" color="fg.muted">
                Explication : {q.explanation}
              </Text>
            )}
          </Stack>
        ))}
      </Stack>
    </Stack>
  )
}

export default QuizEditorPage
