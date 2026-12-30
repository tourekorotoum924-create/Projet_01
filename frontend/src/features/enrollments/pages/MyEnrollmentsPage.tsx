import { Link as RouterLink } from "react-router-dom"
import { Badge, Button, Flex, Heading, HStack, Progress, SimpleGrid, Stack, Text } from "@chakra-ui/react"
import EmptyState from "../../../components/common/EmptyState"
import ErrorAlert from "../../../components/common/ErrorAlert"
import PageLoader from "../../../components/common/PageLoader"
import CourseTitle from "../../../components/common/CourseTitle"
import { useGetMyEnrollmentsQuery } from "../enrollmentsApi"

const MyEnrollmentsPage = () => {
  const { data: enrollments, isLoading, error } = useGetMyEnrollmentsQuery()

  if (isLoading) return <PageLoader />

  return (
    <Stack gap="6">
      <Heading as="h2" size="2xl">
        Mon apprentissage
      </Heading>
      <ErrorAlert error={error} />

      {enrollments?.length === 0 && (
        <EmptyState
          message="Tu ne suis encore aucun cours. Choisis-en un pour commencer : l'inscription aux cours gratuits prend un clic."
          action={
            <Button asChild minH="11">
              <RouterLink to="/courses">Voir les cours</RouterLink>
            </Button>
          }
        />
      )}

      {/* Une carte par cours, en grille sur grand écran plutôt qu'une carte étirée sur toute la largeur */}
      <SimpleGrid columns={{ base: 1, md: 2, xl: 3 }} gap="4">
        {enrollments?.map((enrollment) => (
          <Stack key={enrollment.id} borderWidth="1px" borderRadius="md" p="4" gap="3">
            <Flex justify="space-between" align="center" gap="4" wrap="wrap">
              <CourseTitle courseId={enrollment.courseId} fontWeight="semibold" />
              <HStack gap="2">
                {enrollment.certificateIssued && (
                  <Badge colorPalette="purple">Attestation obtenue</Badge>
                )}
                <Badge colorPalette={enrollment.completed ? "green" : "blue"}>
                  {enrollment.completed ? "Terminé" : "En cours"}
                </Badge>
              </HStack>
            </Flex>

            <Progress.Root value={enrollment.progress} size="sm">
              <Progress.Track bg="bg.emphasized">
                <Progress.Range />
              </Progress.Track>
            </Progress.Root>

            <Flex justify="space-between" align="center" gap="4" wrap="wrap">
              <Text fontSize="sm" color="fg.muted">
                {Math.round(enrollment.progress)} % terminé
                {enrollment.finalScore != null && ` · Note finale : ${enrollment.finalScore}`}
              </Text>
              <Button asChild size="sm" variant="outline">
                <RouterLink to={`/courses/${enrollment.courseId}`}>
                  Ouvrir le cours
                </RouterLink>
              </Button>
            </Flex>
          </Stack>
        ))}
      </SimpleGrid>
    </Stack>
  )
}

export default MyEnrollmentsPage
