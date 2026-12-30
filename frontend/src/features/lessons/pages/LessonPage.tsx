import { useEffect, useRef, useState } from "react"
import { Link as RouterLink, useParams } from "react-router-dom"
import { Box, Button, Flex, Heading, Stack, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import PageLoader from "../../../components/common/PageLoader"
import LessonValidation from "../components/LessonValidation"
import RichContent from "../components/RichContent"
import { readDataSaver } from "../../offline/dataSaver"
import {
  useCompleteLessonMutation,
  useGetCourseOutlineQuery,
  useGetLessonQuery,
  useGetLessonStatusQuery,
} from "../lessonsApi"

const LessonView = () => {
  const { courseId = "", lessonId = "" } = useParams()
  const { data: lesson, isLoading, error } = useGetLessonQuery(lessonId)
  const [completeLesson, { data: completion, isLoading: completing, error: completeError }] =
    useCompleteLessonMutation()
  const { data: outline } = useGetCourseOutlineQuery(courseId)
  // Ce qui valide la leçon ; une leçon d'exercices déjà tous faits est validée par cet appel
  const { data: status } = useGetLessonStatusQuery(lessonId, { refetchOnMountOrArgChange: true })
  const done = Boolean(status?.completed || completion)
  const progress = completion?.progress ?? status?.progress ?? null

  // Leçon à lire : validée quand la fin du texte a été vue, après un temps de lecture minimal
  const endRef = useRef<HTMLDivElement>(null)
  const [openedAt] = useState(() => Date.now())
  const [reachedEnd, setReachedEnd] = useState(false)
  const sent = useRef(false)
  const hasContent = Boolean(lesson)
  useEffect(() => {
    const end = endRef.current
    if (!end || reachedEnd) return
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setReachedEnd(true))
    observer.observe(end)
    return () => observer.disconnect()
  }, [hasContent, reachedEnd])
  useEffect(() => {
    if (!status || status.mode !== "reading" || done || !reachedEnd || sent.current) return
    const wait = Math.max(0, status.readingSeconds * 1000 - (Date.now() - openedAt))
    const timer = window.setTimeout(() => {
      sent.current = true
      completeLesson(lessonId)
    }, wait)
    return () => window.clearTimeout(timer)
  }, [status, done, reachedEnd, openedAt, lessonId, completeLesson])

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
      {/* Fin du texte : la voir (assez longtemps) valide une leçon à lire */}
      <Box ref={endRef} h="1px" aria-hidden />

      <Stack gap="3" alignItems="start" aria-live="polite" aria-busy={completing}>
        <LessonValidation status={status} done={done} progress={progress} reachedEnd={reachedEnd} />
        <ErrorAlert error={completeError} title="Validation impossible" />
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

      {/* Navigation entre leçons : passer à la suivante ne valide rien, c'est la lecture ou les exercices */}
      <Flex gap="3" justify="space-between" wrap="wrap">
        {previous ? (
          <Button asChild variant="outline" minH="11" maxW="full" h="auto" whiteSpace="normal">
            <RouterLink to={`/courses/${courseId}/lessons/${previous.id}`}>← Leçon précédente</RouterLink>
          </Button>
        ) : (
          <span />
        )}
        {next ? (
          <Button asChild minH="11" maxW="full" h="auto" whiteSpace="normal" textAlign="start">
            <RouterLink to={`/courses/${courseId}/lessons/${next.id}`}>Leçon suivante : {next.title} →</RouterLink>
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
