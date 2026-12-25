import { useState } from "react"
import { Link as RouterLink, useNavigate } from "react-router-dom"
import { Badge, Button, Card, Code, Flex, Heading, SimpleGrid, Stack, Text } from "@chakra-ui/react"
import EmptyState from "../../../components/common/EmptyState"
import ErrorAlert from "../../../components/common/ErrorAlert"
import PageLoader from "../../../components/common/PageLoader"
import { useCreateClassroomMutation, useGetClassroomsQuery } from "../classroomsApi"
import ClassroomForm from "../components/ClassroomForm"
import { formatJoinCode } from "../status"

/** Espace formateur : la liste des classes de l'enseignant. */
const ClassroomsPage = () => {
  const navigate = useNavigate()
  const { data: classrooms, isLoading, error } = useGetClassroomsQuery()
  const [createClassroom, { isLoading: creating, error: createError }] = useCreateClassroomMutation()
  const [showForm, setShowForm] = useState(false)
  const [showArchived, setShowArchived] = useState(false)
  const visible = (classrooms ?? []).filter((c) => showArchived || !c.archived)

  if (isLoading) return <PageLoader />

  return (
    <Stack gap="6">
      <Flex justify="space-between" align="center" gap="4" wrap="wrap">
        <div>
          <Heading as="h2" size="2xl">
            Mes classes
          </Heading>
          <Text color="fg.muted">
            Créez une classe, donnez son code à vos élèves, puis suivez leur progression sur les cours que vous
            lui avez affectés.
          </Text>
        </div>
        <Flex gap="2" wrap="wrap">
          <Button variant="outline" onClick={() => setShowArchived((v) => !v)}>
            {showArchived ? "Masquer les archives" : "Voir les archives"}
          </Button>
          {!showForm && <Button onClick={() => setShowForm(true)}>Nouvelle classe</Button>}
        </Flex>
      </Flex>

      {showForm && (
        <Stack gap="4" borderWidth="1px" borderRadius="md" p="6">
          <Heading as="h3" size="lg">
            Nouvelle classe
          </Heading>
          <ErrorAlert error={createError} title="Création impossible" />
          <ClassroomForm
            submitLabel="Créer la classe"
            isLoading={creating}
            onCancel={() => setShowForm(false)}
            onSubmit={async (values) => {
              try {
                const classroom = await createClassroom(values).unwrap()
                navigate(`/enseigner/classes/${classroom.id}`)
              } catch {
                // Affiché via ErrorAlert
              }
            }}
          />
        </Stack>
      )}

      <ErrorAlert error={error} />
      {visible.length === 0 && classrooms && !showForm && (
        <EmptyState message="Vous n'avez pas encore de classe. Créez la première !" />
      )}

      <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap="6">
        {visible.map((classroom) => (
          <Card.Root key={classroom.id} h="full">
            <Card.Body gap="2">
              <Flex gap="2" wrap="wrap">
                <Badge colorPalette={classroom.archived ? "gray" : "green"}>
                  {classroom.archived ? "Archivée" : "Ouverte"}
                </Badge>
                <Badge>{classroom.studentCount} élève(s)</Badge>
              </Flex>
              <Card.Title>{classroom.name}</Card.Title>
              {!classroom.archived && (
                <Text fontSize="sm">
                  Code : <Code fontSize="md">{formatJoinCode(classroom.joinCode)}</Code>
                </Text>
              )}
              <Text fontSize="sm" color="fg.muted">
                {classroom.courses.length === 0
                  ? "Aucun cours affecté"
                  : classroom.courses.map((c) => c.title).join(" · ")}
              </Text>
            </Card.Body>
            <Card.Footer>
              <Button asChild size="sm">
                <RouterLink to={`/enseigner/classes/${classroom.id}`}>Tableau de bord</RouterLink>
              </Button>
            </Card.Footer>
          </Card.Root>
        ))}
      </SimpleGrid>
    </Stack>
  )
}

export default ClassroomsPage
