import { useState } from "react"
import { Link as RouterLink, useNavigate } from "react-router-dom"
import { Badge, Button, Card, Flex, Heading, SimpleGrid, Stack, Text } from "@chakra-ui/react"
import EmptyState from "../../../components/common/EmptyState"
import ErrorAlert from "../../../components/common/ErrorAlert"
import PageLoader from "../../../components/common/PageLoader"
import { useCurrentUser } from "../../../hooks/useCurrentUser"
import { formatPrice } from "../../../utils/format"
import CourseForm from "../../courses/components/CourseForm"
import { useCreateCourseMutation, useGetCoursesQuery } from "../../courses/coursesApi"
import { useGetInstructorCoursesQuery, useGetStudioOverviewQuery } from "../studioApi"

const StudioPage = () => {
  const navigate = useNavigate()
  const { user, isAdmin } = useCurrentUser()

  // Un administrateur voit tous les cours ; un formateur voit les siens, brouillons compris
  const mine = useGetInstructorCoursesQuery(user?.id ?? "", { skip: !user || isAdmin })
  const all = useGetCoursesQuery(undefined, { skip: !isAdmin })
  const { data: courses, isLoading, error } = isAdmin ? all : mine

  const [createCourse, { isLoading: creating, error: createError }] = useCreateCourseMutation()
  const [showForm, setShowForm] = useState(false)
  const [showArchived, setShowArchived] = useState(false)
  const overview = useGetStudioOverviewQuery()
  const statsById = new Map((overview.data ?? []).map((r) => [r.courseId, r]))
  const visible = (courses ?? []).filter((c) => showArchived || !c.archived)

  if (isLoading) return <PageLoader />

  return (
    <Stack gap="6">
      <Flex justify="space-between" align="center" gap="4" wrap="wrap">
        <div>
          <Heading as="h2" size="2xl">
            Espace formateur
          </Heading>
          <Text color="fg.muted">
            Créez vos cours, puis ajoutez modules, leçons, quiz et questions. Un nouveau cours reste en
            brouillon tant que vous ne l'avez pas activé.
          </Text>
        </div>
        <Flex gap="2" wrap="wrap">
          <Button variant="outline" onClick={() => setShowArchived((v) => !v)}>
            {showArchived ? "Masquer les archives" : "Voir les archives"}
          </Button>
          {!showForm && <Button onClick={() => setShowForm(true)}>Nouveau cours</Button>}
        </Flex>
      </Flex>

      {showForm && (
        <Stack gap="4" borderWidth="1px" borderRadius="md" p="6">
          <Heading as="h3" size="lg">
            Nouveau cours
          </Heading>
          <ErrorAlert error={createError} title="Création impossible" />
          <CourseForm
            submitLabel="Créer et continuer"
            isLoading={creating}
            onCancel={() => setShowForm(false)}
            onSubmit={async (values) => {
              try {
                const course = await createCourse(values).unwrap()
                navigate(`/studio/courses/${course.id}`)
              } catch {
                // Affiché via ErrorAlert
              }
            }}
          />
        </Stack>
      )}

      <ErrorAlert error={error} />
      {visible.length === 0 && courses && <EmptyState message="Vous n'avez pas encore de cours. Créez le premier !" />}

      <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap="6">
        {visible.map((course) => (
          <Card.Root key={course.id} h="full">
            <Card.Body gap="2">
              <Flex gap="2">
                <Badge>{course.category}</Badge>
                <Badge colorPalette={course.archived ? "gray" : course.active ? "green" : "orange"}>
                  {course.archived ? "Archivé" : course.active ? "Actif" : "Brouillon"}
                </Badge>
              </Flex>
              <Card.Title>{course.title}</Card.Title>
              <Text fontSize="sm" color="fg.muted">
                {formatPrice(course.price)}
              </Text>
              {statsById.get(course.id) && (
                <Text fontSize="sm">
                  {statsById.get(course.id)!.enrolled} inscrit(s) · {statsById.get(course.id)!.completionRate} % terminé
                  {statsById.get(course.id)!.averageScore !== null
                    ? ` · note moy. ${statsById.get(course.id)!.averageScore}`
                    : ""}
                </Text>
              )}
            </Card.Body>
            <Card.Footer gap="2">
              <Button asChild size="sm">
                <RouterLink to={`/studio/courses/${course.id}`}>Modifier le contenu</RouterLink>
              </Button>
              <Button asChild size="sm" variant="outline">
                <RouterLink to={`/studio/courses/${course.id}/analytics`}>Statistiques</RouterLink>
              </Button>
            </Card.Footer>
          </Card.Root>
        ))}
      </SimpleGrid>
    </Stack>
  )
}

export default StudioPage
