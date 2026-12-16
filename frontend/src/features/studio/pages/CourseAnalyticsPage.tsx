import { Link as RouterLink, useParams } from "react-router-dom"
import { Badge, Box, Button, Heading, HStack, SimpleGrid, Stack, Table, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import PageLoader from "../../../components/common/PageLoader"
import { MathText } from "../../lessons/components/RichContent"
import { useGetCourseAnalyticsQuery, useGetCourseLearnersQuery } from "../studioApi"

const Tile = ({ label, value }: { label: string; value: string }) => (
  <Stack gap="0" borderWidth="1px" borderRadius="md" p="4">
    <Text fontSize="sm" color="fg.muted">
      {label}
    </Text>
    <Text fontSize="2xl" fontWeight="bold">
      {value}
    </Text>
  </Stack>
)

/** Barre de réussite : rouge sous 50 %, orange sous 70 %, verte au-delà. */
const RateBar = ({ value }: { value: number }) => (
  <HStack gap="2" w="full">
    <Box flex="1" h="2" bg="bg.muted" borderRadius="full" overflow="hidden">
      <Box
        h="full"
        w={`${Math.max(0, Math.min(100, value))}%`}
        bg={value < 50 ? "red.500" : value < 70 ? "orange.400" : "green.500"}
      />
    </Box>
    <Text fontSize="sm" w="12" textAlign="right">
      {value} %
    </Text>
  </HStack>
)

const CourseAnalyticsPage = () => {
  const { courseId = "" } = useParams()
  const analytics = useGetCourseAnalyticsQuery(courseId)
  const learners = useGetCourseLearnersQuery(courseId)

  if (analytics.isLoading) return <PageLoader />
  if (!analytics.data) return <ErrorAlert error={analytics.error} title="Statistiques indisponibles" />

  const a = analytics.data
  const s = a.summary

  return (
    <Stack gap="8">
      <Button asChild variant="ghost" size="sm" alignSelf="start">
        <RouterLink to={`/studio/courses/${courseId}`}>← Retour au cours</RouterLink>
      </Button>
      <Heading as="h2" size="2xl">
        Statistiques : {a.title}
      </Heading>

      {s && (
        <SimpleGrid columns={{ base: 2, md: 4 }} gap="4">
          <Tile label="Inscrits" value={String(s.enrolled)} />
          <Tile label="Ont terminé" value={`${s.completed} (${s.completionRate} %)`} />
          <Tile label="Note finale moyenne" value={s.averageScore === null ? "—" : `${s.averageScore}`} />
          <Tile label="Quiz passés" value={String(a.quizzes.reduce((n, q) => n + q.attempts, 0))} />
        </SimpleGrid>
      )}

      <Stack gap="3">
        <Heading as="h3" size="lg">
          Réussite par chapitre
        </Heading>
        {a.chapters.length === 0 ? (
          <Text color="fg.muted">Pas encore de réponses : les chapitres apparaîtront après les premiers quiz.</Text>
        ) : (
          a.chapters.map((c) => (
            <Stack key={c.chapterId} gap="1">
              <HStack justify="space-between">
                <Text fontWeight="medium">{c.chapterTitle}</Text>
                <Text fontSize="xs" color="fg.muted">
                  {c.students} élève(s) · {c.answered} réponses
                </Text>
              </HStack>
              <RateBar value={c.successRate} />
            </Stack>
          ))
        )}
        <Text fontSize="xs" color="fg.muted">
          Triés du plus difficile au plus facile.
        </Text>
      </Stack>

      <Stack gap="3">
        <Heading as="h3" size="lg">
          Notions les plus difficiles
        </Heading>
        {a.hardestQuestions.length === 0 ? (
          <Text color="fg.muted">Il faut au moins deux réponses à une question pour mesurer sa difficulté.</Text>
        ) : (
          a.hardestQuestions.map((q) => (
            <Stack key={q.questionId} gap="1" borderWidth="1px" borderRadius="md" p="3">
              <HStack justify="space-between" align="start" gap="3">
                <Text>
                  <MathText text={q.text} />
                </Text>
                <Badge colorPalette="red" flexShrink={0}>
                  {q.errorRate} % d'erreurs
                </Badge>
              </HStack>
              <Text fontSize="sm" color="fg.muted">
                {q.chapterTitle} › {q.lessonTitle} · {q.answered} réponses
              </Text>
              <Button asChild size="xs" variant="outline" alignSelf="start">
                <RouterLink to={`/courses/${courseId}/lessons/${q.lessonId}`}>Voir la leçon</RouterLink>
              </Button>
            </Stack>
          ))
        )}
      </Stack>

      <Stack gap="3">
        <Heading as="h3" size="lg">
          Quiz
        </Heading>
        <Table.ScrollArea>
          <Table.Root size="sm">
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader>Quiz</Table.ColumnHeader>
                <Table.ColumnHeader textAlign="end">Tentatives</Table.ColumnHeader>
                <Table.ColumnHeader textAlign="end">Réussite</Table.ColumnHeader>
                <Table.ColumnHeader textAlign="end">Moyenne</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {a.quizzes.map((q) => (
                <Table.Row key={q.quizId}>
                  <Table.Cell>{q.title}</Table.Cell>
                  <Table.Cell textAlign="end">{q.attempts}</Table.Cell>
                  <Table.Cell textAlign="end">{q.attempts ? `${q.passRate} %` : "—"}</Table.Cell>
                  <Table.Cell textAlign="end">
                    {q.averagePercentage === null ? "—" : `${q.averagePercentage} %`}
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </Table.ScrollArea>
      </Stack>

      <Stack gap="3">
        <Heading as="h3" size="lg">
          Apprenants
        </Heading>
        <ErrorAlert error={learners.error} title="Apprenants indisponibles" />
        {learners.data?.length === 0 && <Text color="fg.muted">Aucun inscrit pour le moment.</Text>}
        {(learners.data ?? []).map((l) => (
          <Stack key={l.enrollmentId} gap="1">
            <HStack justify="space-between">
              <Text>{l.username || "—"}</Text>
              <Text fontSize="sm" color="fg.muted">
                {l.completed ? "Terminé" : "En cours"}
                {l.finalScore !== null ? ` · note ${l.finalScore}` : ""}
              </Text>
            </HStack>
            <RateBar value={l.progress} />
          </Stack>
        ))}
      </Stack>
    </Stack>
  )
}

export default CourseAnalyticsPage
