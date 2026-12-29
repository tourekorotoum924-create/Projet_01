import { Link as RouterLink } from "react-router-dom"
import { Badge, Flex, Spinner, Stack, Text } from "@chakra-ui/react"
import { useGetCourseOutlineQuery } from "../lessonsApi"

interface Props {
  courseId: string
  moduleId: string
}

// Lignes du plan : 44 px de haut au moins, la taille conseillée pour le doigt sur téléphone
const ROW = {
  minH: "11",
  px: "3",
  py: "2",
  borderRadius: "md",
  alignItems: "center",
  gap: "2",
  _hover: { bg: "bg.muted" },
} as const

const LessonList = ({ courseId, moduleId }: Props) => {
  // Un seul appel pour tout le cours (mis en cache) : chaque chapitre y prend ses leçons
  const { data: outline, isLoading, isError } = useGetCourseOutlineQuery(courseId)

  if (isLoading) return <Spinner size="sm" />
  if (isError) return <Text color="fg.error">Impossible de charger les leçons.</Text>
  const lessons = outline?.find((m) => m.id === moduleId)?.lessons ?? []
  if (!lessons.length) return <Text color="fg.muted">Aucune leçon dans ce module.</Text>

  return (
    <Stack gap="1" as="ul" listStyleType="none" mx="-3">
      {lessons.map((lesson) => (
        <li key={lesson.id}>
          <Flex asChild {...ROW}>
            <RouterLink to={`/courses/${courseId}/lessons/${lesson.id}`}>
              <Text flex="1" textDecoration="underline" textUnderlineOffset="3px">
                {lesson.title}
              </Text>
              {lesson.duration > 0 && (
                <Text as="span" color="fg.muted" fontSize="sm" flexShrink={0}>
                  {lesson.duration} min
                </Text>
              )}
            </RouterLink>
          </Flex>
          {/* Le quiz du chapitre apparaît dans le plan, sous la leçon qui le porte */}
          {lesson.quiz && (
            <Flex asChild {...ROW} ms="4">
              <RouterLink to={`/courses/${courseId}/quizzes/${lesson.quiz.id}`}>
                <Badge colorPalette="purple" flexShrink={0}>
                  Quiz
                </Badge>
                <Text flex="1" fontWeight="medium">
                  {lesson.quiz.title}
                </Text>
              </RouterLink>
            </Flex>
          )}
        </li>
      ))}
    </Stack>
  )
}

export default LessonList
