import { Link as RouterLink, useNavigate, useParams } from "react-router-dom"
import { Box, Button, Flex, Heading, Stack, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import PageLoader from "../../../components/common/PageLoader"
import RichContent from "../components/RichContent"
import { readDataSaver } from "../../offline/dataSaver"
import { useCompleteLessonMutation, useGetCourseOutlineQuery, useGetLessonQuery } from "../lessonsApi"

const LessonView = () => {
  const { courseId = "", lessonId = "" } = useParams()
  const { data: lesson, isLoading, error } = useGetLessonQuery(lessonId)
  const [completeLesson, { data: completion, isLoading: completing, error: completeError }] =
    useCompleteLessonMutation()
  const { data: outline } = useGetCourseOutlineQuery(courseId)
  const navigate = useNavigate()

  // Leçons du cours à la suite, chapitre après chapitre : précédente, suivante et quiz de la leçon
  const ordered = (outline ?? []).flatMap((m) => m.lessons)
  const index = ordered.findIndex((l) => l.id === lessonId)
  const previous = index > 0 ? ordered[index - 1] : undefined
  const next = index >= 0 ? ordered[index + 1] : undefined
  const quiz = index >= 0 ? ordered[index].quiz : null

  if (isLoading) return <PageLoader />
  if (error || !lesson) return <ErrorAlert error={error} title="Leçon introuvable" />

  return (
    <Stack gap="6" maxW="3xl" mx="auto">
      <Button asChild variant="ghost" alignSelf="start" size="sm">
        <RouterLink to={`/courses/${courseId}`}>Retour au cours</RouterLink>
      </Button>

      <Heading as="h2" size="2xl">
        {lesson.title}
      </Heading>

      {lesson.videoUrl && (
        <Box borderRadius="md" overflow="hidden" bg="black">
          <video
            src={lesson.videoUrl}
            controls
            preload={readDataSaver() ? "none" : "metadata"}
            style={{ width: "100%" }}
          />
        </Box>
      )}

      <RichContent content={lesson.content} />

      <Stack gap="3" alignItems="start">
        <Button
          loading={completing}
          disabled={!!completion}
          onClick={() => completeLesson(lesson.id)}
        >
          {completion ? "Leçon terminée" : "Marquer comme terminée"}
        </Button>
        {completion && (
          <Text fontSize="sm" color="fg.muted">
            Progression du cours : {completion.progress} %
          </Text>
        )}
        <ErrorAlert error={completeError} title="Action impossible" />
      </Stack>

      {/* Le quiz du chapitre est rattaché à sa dernière leçon : on le propose ici, bien visible */}
      {quiz && (
        <Stack gap="2" borderWidth="1px" borderRadius="md" p="4" bg="purple.subtle">
          <Text fontWeight="semibold">Quiz du chapitre</Text>
          <Text fontSize="sm" color="fg.muted">
            {quiz.title}
          </Text>
          <Button asChild colorPalette="purple" alignSelf="start" minH="11">
            <RouterLink to={`/courses/${courseId}/quizzes/${quiz.id}`}>Passer le quiz</RouterLink>
          </Button>
        </Stack>
      )}

      {/* Navigation entre leçons : « Leçon suivante » enregistre aussi la leçon comme terminée */}
      <Flex gap="3" justify="space-between" wrap="wrap">
        {previous ? (
          <Button asChild variant="outline" minH="11" maxW="full" h="auto" whiteSpace="normal">
            <RouterLink to={`/courses/${courseId}/lessons/${previous.id}`}>← Leçon précédente</RouterLink>
          </Button>
        ) : (
          <span />
        )}
        {next ? (
          <Button
            minH="11"
            maxW="full"
            h="auto"
            whiteSpace="normal"
            textAlign="start"
            onClick={() => {
              if (!completion) completeLesson(lesson.id)
              navigate(`/courses/${courseId}/lessons/${next.id}`)
            }}
          >
            Leçon suivante : {next.title} →
          </Button>
        ) : (
          <Button asChild variant="outline" minH="11">
            <RouterLink to={`/courses/${courseId}`}>Fin du cours : retour au plan</RouterLink>
          </Button>
        )}
      </Flex>
    </Stack>
  )
}

// Une instance par leçon : en passant à la suivante, l'état « Leçon terminée » repart de zéro
const LessonPage = () => {
  const { lessonId = "" } = useParams()
  return <LessonView key={lessonId} />
}

export default LessonPage
