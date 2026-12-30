import { Link as RouterLink } from "react-router-dom"
import { Badge, Button, Flex, Heading, HStack, Progress, SimpleGrid, Stack, Text } from "@chakra-ui/react"
import EmptyState from "../../../components/common/EmptyState"
import ErrorAlert from "../../../components/common/ErrorAlert"
import PageLoader from "../../../components/common/PageLoader"
import CourseTitle from "../../../components/common/CourseTitle"
import { useGetRemediationQuery } from "../../remediation/remediationApi"
import ResumeButton from "../components/ResumeButton"
import { useGetMyEnrollmentsQuery, useGetResumeQuery } from "../enrollmentsApi"

const MyEnrollmentsPage = () => {
  const { data: enrollments, isLoading, error } = useGetMyEnrollmentsQuery()
  const { data: resumes } = useGetResumeQuery(undefined, { refetchOnMountOrArgChange: true })
  // Chapitres dont une réponse de quiz est encore fausse, par cours
  const { data: remediation } = useGetRemediationQuery()
  const toRework = (courseId: string) => remediation?.chapters.filter((c) => c.courseId === courseId).length ?? 0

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

            {(() => {
              const resume = resumes?.find((r) => r.courseId === enrollment.courseId)
              const rework = toRework(enrollment.courseId)
              return (
                <>
                  <Text fontSize="sm" color="fg.muted">
                    {Math.round(enrollment.progress)} %
                    {resume &&
                      ` · ${resume.lessonsDone}/${resume.lessonsTotal} leçons · ` +
                        `${resume.chaptersDone}/${resume.chaptersTotal} chapitres`}
                    {enrollment.finalScore != null && ` · Note finale : ${enrollment.finalScore}`}
                  </Text>
                  {rework > 0 && (
                    <Button asChild size="xs" variant="subtle" colorPalette="orange" alignSelf="start">
                      <RouterLink to="/retravailler">
                        {rework} chapitre{rework > 1 ? "s" : ""} à retravailler
                      </RouterLink>
                    </Button>
                  )}
                  <Flex gap="2" wrap="wrap" align="center" mt="auto">
                    <ResumeButton courseId={enrollment.courseId} size="sm" />
                    <Button asChild size="sm" variant="outline" minH="11">
                      <RouterLink to={`/courses/${enrollment.courseId}`}>Plan du cours</RouterLink>
                    </Button>
                  </Flex>
                </>
              )
            })()}
          </Stack>
        ))}
      </SimpleGrid>
    </Stack>
  )
}

export default MyEnrollmentsPage
