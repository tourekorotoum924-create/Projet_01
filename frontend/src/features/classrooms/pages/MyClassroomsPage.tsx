import { useState, type FormEvent } from "react"
import { Link as RouterLink } from "react-router-dom"
import { Badge, Button, Card, Field, Flex, Heading, HStack, Input, Stack, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import PageLoader from "../../../components/common/PageLoader"
import { formatPrice } from "../../../utils/format"
import { useGetMyClassroomsQuery, useJoinClassroomMutation, useLeaveClassroomMutation } from "../classroomsApi"
import { RateBar } from "../components/Stats"

/** Espace élève : rejoindre une classe avec le code de l'enseignant, puis retrouver ses cours. */
const MyClassroomsPage = () => {
  const { data: classrooms, isLoading, error } = useGetMyClassroomsQuery()
  const [joinClassroom, join] = useJoinClassroomMutation()
  const [leaveClassroom, leave] = useLeaveClassroomMutation()
  const [code, setCode] = useState("")
  const [joinedName, setJoinedName] = useState<string | null>(null)

  const handleJoin = async (e: FormEvent) => {
    e.preventDefault()
    setJoinedName(null)
    try {
      const classroom = await joinClassroom(code.trim()).unwrap()
      setJoinedName(classroom.name)
      setCode("")
    } catch {
      // Affiché via ErrorAlert
    }
  }

  if (isLoading) return <PageLoader />

  return (
    <Stack gap="6">
      <div>
        <Heading as="h2" size="2xl">
          Mes classes
        </Heading>
        <Text color="fg.muted">Votre enseignant vous donne un code : saisissez-le pour rejoindre sa classe.</Text>
      </div>

      <form onSubmit={handleJoin}>
        <Stack gap="3" borderWidth="1px" borderRadius="md" p="5" maxW="lg">
          <ErrorAlert error={join.error} title="Impossible de rejoindre la classe" />
          {joinedName && <Text color="green.600">Vous avez rejoint « {joinedName} ».</Text>}
          <Field.Root required>
            <Field.Label>Code de la classe</Field.Label>
            <HStack gap="3" w="full">
              <Input
                value={code}
                placeholder="ABC-123"
                autoCapitalize="characters"
                autoComplete="off"
                maxLength={20}
                textTransform="uppercase"
                letterSpacing="wider"
                onChange={(e) => setCode(e.target.value)}
              />
              <Button type="submit" loading={join.isLoading} disabled={code.trim().length < 4}>
                Rejoindre
              </Button>
            </HStack>
          </Field.Root>
        </Stack>
      </form>

      <ErrorAlert error={error ?? leave.error} />
      {classrooms?.length === 0 && <Text color="fg.muted">Vous n'êtes inscrit dans aucune classe pour le moment.</Text>}

      {(classrooms ?? []).map((classroom) => (
        <Card.Root key={classroom.id}>
          <Card.Header>
            <Flex justify="space-between" align="start" gap="3" wrap="wrap">
              <Stack gap="0">
                <Card.Title>{classroom.name}</Card.Title>
                <Text fontSize="sm" color="fg.muted">
                  Enseignant : {classroom.teacherName || "—"}
                </Text>
              </Stack>
              <Button
                size="xs"
                variant="ghost"
                colorPalette="red"
                onClick={() => {
                  if (window.confirm(`Quitter la classe « ${classroom.name} » ? Vos cours et résultats sont conservés.`)) {
                    leaveClassroom(classroom.id)
                  }
                }}
              >
                Quitter
              </Button>
            </Flex>
          </Card.Header>
          <Card.Body gap="4">
            {classroom.description && <Text>{classroom.description}</Text>}
            {classroom.courses.length === 0 && (
              <Text color="fg.muted">Votre enseignant n'a pas encore ajouté de cours à cette classe.</Text>
            )}
            {classroom.courses.map((course) => (
              <Stack key={course.id} gap="2" borderWidth="1px" borderRadius="md" p="3">
                <Flex justify="space-between" align="center" gap="3" wrap="wrap">
                  <Text fontWeight="medium">{course.title}</Text>
                  {course.enrolled ? (
                    <Badge colorPalette="green">Inscrit</Badge>
                  ) : (
                    <Badge>{formatPrice(course.price)}</Badge>
                  )}
                </Flex>
                {course.enrolled && <RateBar value={course.progress} />}
                <Button asChild size="sm" alignSelf="start" variant={course.enrolled ? "solid" : "outline"}>
                  <RouterLink to={`/courses/${course.id}`}>
                    {course.enrolled ? "Continuer le cours" : "Voir le cours et s'inscrire"}
                  </RouterLink>
                </Button>
              </Stack>
            ))}
          </Card.Body>
        </Card.Root>
      ))}
    </Stack>
  )
}

export default MyClassroomsPage
