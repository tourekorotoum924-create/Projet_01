import { useState } from "react"
import { Link as RouterLink, useNavigate, useParams } from "react-router-dom"
import { Badge, Button, Flex, Heading, HStack, Stack, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import PageLoader from "../../../components/common/PageLoader"
import { formatPrice } from "../../../utils/format"
import CourseForm from "../../courses/components/CourseForm"
import {
  useDeleteCourseMutation,
  useGetCourseQuery,
  useSetCourseActiveMutation,
  useUpdateCourseMutation,
} from "../../courses/coursesApi"
import { useDuplicateCourseMutation, useSetCourseArchivedMutation } from "../studioApi"
import { useGetModulesByCourseQuery } from "../../modules/modulesApi"
import ModuleBlock from "../components/ModuleBlock"
import ModuleForm from "../components/ModuleForm"
import { nextOrder } from "../validation"

const CourseEditorPage = () => {
  const { courseId = "" } = useParams()
  const navigate = useNavigate()

  const course = useGetCourseQuery(courseId)
  const modules = useGetModulesByCourseQuery(courseId)
  const [updateCourse, { isLoading: updating, error: updateError }] = useUpdateCourseMutation()
  const [setActive, { isLoading: toggling, error: toggleError }] = useSetCourseActiveMutation()
  const [deleteCourse, { isLoading: deleting, error: deleteError }] = useDeleteCourseMutation()

  const [duplicate, { isLoading: duplicating, error: duplicateError }] = useDuplicateCourseMutation()
  const [setArchived, { isLoading: archiving, error: archiveError }] = useSetCourseArchivedMutation()

  const [editing, setEditing] = useState(false)
  const [addingModule, setAddingModule] = useState(false)

  if (course.isLoading) return <PageLoader />
  if (!course.data) return <ErrorAlert error={course.error} title="Cours introuvable" />

  const data = course.data
  const sortedModules = [...(modules.data ?? [])].sort((a, b) => a.order - b.order)

  const handleDelete = async () => {
    if (!window.confirm("Supprimer définitivement ce cours et tout son contenu ?")) return
    try {
      await deleteCourse(data.id).unwrap()
      navigate("/studio")
    } catch {
      // Affiché via ErrorAlert (un cours qui a des inscrits ne peut pas être supprimé)
    }
  }

  return (
    <Stack gap="8">
      <Button asChild variant="ghost" size="sm" alignSelf="start">
        <RouterLink to="/studio">← Mes cours</RouterLink>
      </Button>

      {/* Informations du cours */}
      <Stack gap="3">
        <HStack gap="2">
          <Badge>{data.category}</Badge>
          <Badge colorPalette={data.archived ? "gray" : data.active ? "green" : "orange"}>
            {data.archived
              ? "Archivé : retiré du catalogue"
              : data.active
                ? "Actif : visible par tous"
                : "Brouillon : visible par vous seul"}
          </Badge>
        </HStack>
        <Heading as="h2" size="2xl">
          {data.title}
        </Heading>
        <Text color="fg.muted" whiteSpace="pre-wrap">
          {data.description}
        </Text>
        <Text fontWeight="semibold">{formatPrice(data.price)}</Text>

        <HStack gap="3" wrap="wrap">
          <Button size="sm" variant="outline" onClick={() => setEditing((v) => !v)}>
            {editing ? "Fermer l'édition" : "Modifier les informations"}
          </Button>
          <Button
            size="sm"
            colorPalette={data.active ? undefined : "green"}
            variant={data.active ? "outline" : "solid"}
            loading={toggling}
            disabled={data.archived}
            onClick={() => setActive({ id: data.id, active: !data.active })}
          >
            {data.active ? "Repasser en brouillon" : "Publier le cours"}
          </Button>
          <Button asChild size="sm" variant="outline">
            <RouterLink to={`/studio/courses/${data.id}/analytics`}>Statistiques</RouterLink>
          </Button>
          <Button
            size="sm"
            variant="outline"
            loading={duplicating}
            onClick={async () => {
              try {
                const copy = await duplicate(data.id).unwrap()
                navigate(`/studio/courses/${copy.id}`)
              } catch {
                // Affiché via ErrorAlert
              }
            }}
          >
            Dupliquer
          </Button>
          <Button
            size="sm"
            variant="outline"
            loading={archiving}
            onClick={() => setArchived({ id: data.id, archived: !data.archived })}
          >
            {data.archived ? "Restaurer" : "Archiver"}
          </Button>
          <Button asChild size="sm" variant="ghost">
            <RouterLink to={`/courses/${data.id}`}>Voir la page publique</RouterLink>
          </Button>
          <Button size="sm" variant="outline" colorPalette="red" loading={deleting} onClick={handleDelete}>
            Supprimer le cours
          </Button>
        </HStack>
        <ErrorAlert error={toggleError} title="Changement d'état impossible" />
        <ErrorAlert error={duplicateError} title="Duplication impossible" />
        <ErrorAlert error={archiveError} title="Archivage impossible" />
        <ErrorAlert error={deleteError} title="Suppression impossible" />
      </Stack>

      {editing && (
        <Stack gap="4" borderWidth="1px" borderRadius="md" p="6">
          <ErrorAlert error={updateError} title="Modification impossible" />
          <CourseForm
            submitLabel="Enregistrer"
            isLoading={updating}
            initialValues={{
              title: data.title,
              description: data.description,
              category: data.category,
              price: data.price,
            }}
            onCancel={() => setEditing(false)}
            onSubmit={async (values) => {
              try {
                await updateCourse({ id: data.id, ...values }).unwrap()
                setEditing(false)
              } catch {
                // Affiché via ErrorAlert
              }
            }}
          />
        </Stack>
      )}

      {/* Programme */}
      <Stack gap="4">
        <Flex justify="space-between" align="center" gap="3" wrap="wrap">
          <Heading as="h3" size="xl">
            Programme
          </Heading>
          {!addingModule && (
            <Button size="sm" onClick={() => setAddingModule(true)}>
              Ajouter un module
            </Button>
          )}
        </Flex>

        {addingModule && (
          <ModuleForm
            courseId={data.id}
            defaultOrder={nextOrder(sortedModules.map((m) => m.order))}
            onDone={() => setAddingModule(false)}
          />
        )}

        <ErrorAlert error={modules.error} title="Programme indisponible" />
        {sortedModules.map((module) => (
          <ModuleBlock key={module.id} courseId={data.id} module={module} />
        ))}
        {!modules.isLoading && sortedModules.length === 0 && !addingModule && (
          <Text color="fg.muted">
            Aucun module pour l'instant. Ajoutez-en un, puis des leçons et des quiz.
          </Text>
        )}
      </Stack>
    </Stack>
  )
}

export default CourseEditorPage
