import { useMemo, useState } from "react"
import { Link as RouterLink, useParams } from "react-router-dom"
import { Badge, Box, Button, Heading, HStack, Stack, Text, Wrap } from "@chakra-ui/react"
import { Brouillon, normaliser } from "../../../components/brouillon"
import EmptyState from "../../../components/common/EmptyState"
import ErrorAlert from "../../../components/common/ErrorAlert"
import PageLoader from "../../../components/common/PageLoader"
import { MathText } from "../../lessons/components/RichContent"
import { useGetQuizQuery } from "../../quizzes/quizzesApi"
import { useGetQuestionsFullQuery } from "../../studio/studioApi"
import type { QuestionFull } from "../../studio/types"
import { useGetDraftStudentsQuery, useGetStudentDraftsQuery } from "../draftsApi"
import type { ServerDraft } from "../types"

const LIVE = "en-cours"

const formatDateTime = (iso: string | null | undefined) =>
  iso
    ? new Date(iso).toLocaleString("fr-FR", {
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      })
    : ""

/** Un brouillon en lecture seule : l'enseignant peut zoomer et se déplacer, pas écrire. */
const DraftView = ({ draft, cle }: { draft: ServerDraft; cle: string }) => {
  const initial = useMemo(() => normaliser(draft.data), [draft.data])
  return <Brouillon questionId={cle} initial={initial} lectureSeule sauvegardeLocale={false} />
}

const StudentDrafts = ({
  userId,
  drafts,
  questions,
}: {
  userId: string
  drafts: ServerDraft[]
  questions: QuestionFull[]
}) => {
  // Versions : le brouillon actuel, puis une copie figée par envoi de réponses (la plus récente d'abord)
  const versions = useMemo(() => {
    const envois = new Map<string, string>()
    for (const d of drafts) if (d.attemptId) envois.set(d.attemptId, d.submittedAt ?? d.updatedAt)
    return [
      ...(drafts.some((d) => !d.attemptId) ? [{ id: LIVE, label: "Brouillon actuel" }] : []),
      ...[...envois.entries()]
        .sort((a, b) => b[1].localeCompare(a[1]))
        .map(([id, date]) => ({ id, label: `Envoi du ${formatDateTime(date)}` })),
    ]
  }, [drafts])
  const [choisie, setChoisie] = useState<string | null>(null)
  const version = versions.find((v) => v.id === choisie)?.id ?? versions[0]?.id

  const pourQuestion = (questionId: string) =>
    drafts.find(
      (d) => d.questionId === questionId && (version === LIVE ? !d.attemptId : d.attemptId === version)
    )

  if (!versions.length) return <EmptyState message="Aucun brouillon pour cet élève." />

  return (
    <Stack gap="6">
      <Stack gap="2">
        <Text fontSize="sm" color="fg.muted">
          Les copies « Envoi du… » montrent le brouillon tel qu'il était quand l'élève a envoyé ses réponses.
        </Text>
        <Wrap gap="2">
          {versions.map((v) => (
            <Button
              key={v.id}
              size="sm"
              variant={v.id === version ? "solid" : "outline"}
              onClick={() => setChoisie(v.id)}
            >
              {v.label}
            </Button>
          ))}
        </Wrap>
      </Stack>

      {questions.map((q, index) => {
        const draft = pourQuestion(q.id)
        return (
          <Stack key={q.id} gap="3" borderWidth="1px" borderRadius="md" p="4">
            <Text fontWeight="semibold">
              {index + 1}. <MathText text={q.question} />
            </Text>
            <Text fontSize="sm" color="fg.muted">
              Bonne réponse : <MathText text={q.correctAnswer} />
            </Text>
            {draft ? (
              <Box>
                <DraftView draft={draft} cle={`prof:${userId}:${version}:${q.id}`} />
                <Text fontSize="xs" color="fg.muted" mt="1">
                  Modifié le {formatDateTime(draft.updatedAt)}
                </Text>
              </Box>
            ) : (
              <Text fontSize="sm" color="fg.muted">
                Pas de brouillon pour cette question.
              </Text>
            )}
          </Stack>
        )
      })}
    </Stack>
  )
}

const QuizDraftsPage = () => {
  const { courseId = "", quizId = "" } = useParams()
  const quiz = useGetQuizQuery(quizId)
  const questions = useGetQuestionsFullQuery(quizId)
  const students = useGetDraftStudentsQuery(quizId)
  const [userId, setUserId] = useState<string | null>(null)
  const drafts = useGetStudentDraftsQuery({ quizId, userId: userId ?? "" }, { skip: !userId })

  if (quiz.isLoading || students.isLoading) return <PageLoader />

  const sorted = [...(questions.data ?? [])].sort((a, b) => a.order - b.order)
  const selected = students.data?.find((s) => s.userId === userId)

  return (
    <Stack gap="6" maxW="5xl">
      <Button asChild variant="ghost" size="sm" alignSelf="start">
        <RouterLink to={`/studio/courses/${courseId}/quizzes/${quizId}`}>← Retour au quiz</RouterLink>
      </Button>

      <Stack gap="1">
        <Heading as="h2" size="2xl">
          Brouillons des élèves
        </Heading>
        {quiz.data && <Text color="fg.muted">{quiz.data.title}</Text>}
      </Stack>

      <ErrorAlert error={students.error} title="Impossible de charger les brouillons" />
      <ErrorAlert error={questions.error} />

      {students.data && students.data.length === 0 && (
        <EmptyState message="Aucun élève n'a encore utilisé le brouillon sur ce quiz." />
      )}

      {students.data && students.data.length > 0 && (
        <Wrap gap="2">
          {students.data.map((s) => (
            <Button
              key={s.userId}
              size="sm"
              variant={s.userId === userId ? "solid" : "outline"}
              onClick={() => setUserId(s.userId)}
            >
              {s.username ?? "Élève supprimé"}
              <Badge ml="2" variant="subtle">
                {s.attempts} envoi{s.attempts > 1 ? "s" : ""}
              </Badge>
            </Button>
          ))}
        </Wrap>
      )}

      {selected && (
        <HStack gap="2" fontSize="sm" color="fg.muted">
          <Text>
            {selected.username} · dernière activité le {formatDateTime(selected.updatedAt)}
          </Text>
        </HStack>
      )}

      {userId && drafts.isFetching && <PageLoader />}
      <ErrorAlert error={drafts.error} />
      {userId && drafts.data && !drafts.isFetching && (
        <StudentDrafts key={userId} userId={userId} drafts={drafts.data} questions={sorted} />
      )}
    </Stack>
  )
}

export default QuizDraftsPage
