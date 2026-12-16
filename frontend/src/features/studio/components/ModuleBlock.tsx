import { useState } from "react"
import { Link as RouterLink } from "react-router-dom"
import { Badge, Button, Flex, Heading, HStack, Link, Spinner, Stack, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import { useDeleteLessonMutation, useGetLessonsByModuleQuery } from "../../lessons/lessonsApi"
import type { LessonSummary } from "../../lessons/types"
import { useDeleteModuleMutation } from "../../modules/modulesApi"
import type { CourseModule } from "../../modules/types"
import { useGetQuizzesByLessonQuery } from "../../quizzes/quizzesApi"
import { useCreateQuizMutation, useDeleteQuizMutation } from "../studioApi"
import LessonEditForm from "./LessonEditForm"
import LessonForm from "./LessonForm"
import ModuleEditForm from "./ModuleEditForm"
import QuizForm from "./QuizForm"

const LessonBlock = ({ courseId, lesson }: { courseId: string; lesson: LessonSummary }) => {
  const { data: quizzes } = useGetQuizzesByLessonQuery(lesson.id)
  const [deleteLesson, { isLoading: deletingLesson, error: lessonError }] = useDeleteLessonMutation()
  const [createQuiz, { isLoading: creatingQuiz, error: quizError }] = useCreateQuizMutation()
  const [deleteQuiz] = useDeleteQuizMutation()
  const [addingQuiz, setAddingQuiz] = useState(false)
  const [editingLesson, setEditingLesson] = useState(false)

  return (
    <Stack gap="2" borderWidth="1px" borderRadius="md" p="3">
      <Flex justify="space-between" align="center" gap="3" wrap="wrap">
        <Text fontWeight="medium">
          {lesson.title}
          {lesson.duration > 0 && (
            <Text as="span" color="fg.muted" fontSize="sm">
              {" "}
              ({lesson.duration} min)
            </Text>
          )}
        </Text>
        <HStack gap="2">
          <Button asChild size="xs" variant="ghost">
            <RouterLink to={`/courses/${courseId}/lessons/${lesson.id}`}>Aperçu</RouterLink>
          </Button>
          <Button size="xs" variant="outline" onClick={() => setEditingLesson((v) => !v)}>
            {editingLesson ? "Fermer" : "Modifier"}
          </Button>
          <Button
            size="xs"
            variant="outline"
            colorPalette="red"
            loading={deletingLesson}
            onClick={() => {
              if (window.confirm(`Supprimer la leçon « ${lesson.title} » et ses quiz ?`)) deleteLesson(lesson.id)
            }}
          >
            Supprimer
          </Button>
        </HStack>
      </Flex>
      <ErrorAlert error={lessonError} title="Suppression impossible" />
      {editingLesson && <LessonEditForm lessonId={lesson.id} onDone={() => setEditingLesson(false)} />}

      {/* Quiz de la leçon */}
      <Stack gap="1" pl="3">
        {quizzes?.map((quiz) => (
          <Flex key={quiz.id} justify="space-between" align="center" gap="3" wrap="wrap">
            <HStack gap="2">
              <Link asChild>
                <RouterLink to={`/studio/courses/${courseId}/quizzes/${quiz.id}`}>{quiz.title}</RouterLink>
              </Link>
              <Badge size="sm">seuil {quiz.passingScore} %</Badge>
              {!quiz.active && <Badge size="sm" colorPalette="orange">Inactif</Badge>}
            </HStack>
            <Button
              size="xs"
              variant="ghost"
              colorPalette="red"
              onClick={() => {
                if (window.confirm(`Supprimer le quiz « ${quiz.title} » et ses questions ?`)) deleteQuiz(quiz.id)
              }}
            >
              Supprimer
            </Button>
          </Flex>
        ))}

        {addingQuiz ? (
          <QuizForm
            submitLabel="Créer le quiz"
            isLoading={creatingQuiz}
            error={quizError}
            onCancel={() => setAddingQuiz(false)}
            onSubmit={async (values) => {
              try {
                await createQuiz({ lessonId: lesson.id, ...values }).unwrap()
                setAddingQuiz(false)
              } catch {
                // Affiché via ErrorAlert
              }
            }}
          />
        ) : (
          <Button size="xs" variant="outline" alignSelf="start" onClick={() => setAddingQuiz(true)}>
            Ajouter un quiz
          </Button>
        )}
      </Stack>
    </Stack>
  )
}

const ModuleBlock = ({ courseId, module }: { courseId: string; module: CourseModule }) => {
  const { data: lessons, isLoading } = useGetLessonsByModuleQuery(module.id)
  const [deleteModule, { isLoading: deleting, error: deleteError }] = useDeleteModuleMutation()
  const [addingLesson, setAddingLesson] = useState(false)
  const [editingModule, setEditingModule] = useState(false)

  const sorted = [...(lessons ?? [])].sort((a, b) => a.createdAt.localeCompare(b.createdAt))

  return (
    <Stack gap="3" borderWidth="1px" borderRadius="md" p="4">
      <Flex justify="space-between" align="center" gap="3" wrap="wrap">
        <div>
          <Heading as="h4" size="md">
            Module {module.order} : {module.title}
          </Heading>
          {module.description && (
            <Text fontSize="sm" color="fg.muted">
              {module.description}
            </Text>
          )}
        </div>
        <HStack gap="2">
        <Button size="xs" variant="outline" onClick={() => setEditingModule((v) => !v)}>
          {editingModule ? "Fermer" : "Modifier le module"}
        </Button>
        <Button
          size="xs"
          variant="outline"
          colorPalette="red"
          loading={deleting}
          onClick={() => {
            if (window.confirm(`Supprimer le module « ${module.title} » avec ses leçons et ses quiz ?`)) {
              deleteModule(module.id)
            }
          }}
        >
          Supprimer le module
        </Button>
        </HStack>
      </Flex>
      <ErrorAlert error={deleteError} title="Suppression impossible" />
      {editingModule && <ModuleEditForm module={module} onDone={() => setEditingModule(false)} />}

      {isLoading && <Spinner size="sm" />}
      {sorted.map((lesson) => (
        <LessonBlock key={lesson.id} courseId={courseId} lesson={lesson} />
      ))}
      {!isLoading && sorted.length === 0 && (
        <Text fontSize="sm" color="fg.muted">
          Aucune leçon dans ce module.
        </Text>
      )}

      {addingLesson ? (
        <LessonForm moduleId={module.id} onDone={() => setAddingLesson(false)} />
      ) : (
        <Button size="sm" variant="outline" alignSelf="start" onClick={() => setAddingLesson(true)}>
          Ajouter une leçon
        </Button>
      )}
    </Stack>
  )
}

export default ModuleBlock
