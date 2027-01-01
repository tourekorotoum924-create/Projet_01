import { useState, type ReactNode } from "react"
import { Link as RouterLink, useNavigate, useParams } from "react-router-dom"
import { Badge, Box, Button, Flex, Heading, HStack, Icon, Progress, Spinner, Stack, Text } from "@chakra-ui/react"
import type { IconType } from "react-icons"
import { LuBookOpen, LuClock, LuGraduationCap } from "react-icons/lu"
import ErrorAlert from "../../../components/common/ErrorAlert"
import PageLoader from "../../../components/common/PageLoader"
import { useCurrentUser } from "../../../hooks/useCurrentUser"
import { formatPrice } from "../../../utils/format"
import EnrollButton from "../../enrollments/components/EnrollButton"
import ResumeButton from "../../enrollments/components/ResumeButton"
import { useGetCourseLicenceQuery, useGetResumeQuery } from "../../enrollments/enrollmentsApi"
import { useGetCourseOutlineQuery } from "../../lessons/lessonsApi"
import LessonList from "../../lessons/components/LessonList"
import ModuleList from "../../modules/components/ModuleList"
import CheckoutButton from "../../payments/components/CheckoutButton"
import { useGetSubscriptionQuery } from "../../payments/paymentsApi"
import CourseForm from "../components/CourseForm"
import { parseCourseDescription } from "../courseDescription"
import {
  useDeleteCourseMutation,
  useGetCourseQuery,
  useSetCourseActiveMutation,
  useUpdateCourseMutation,
} from "../coursesApi"

/** Un repère du cours (niveau, durée, taille), lisible d'un coup d'œil. */
const Fact = ({ icon, children }: { icon: IconType; children: ReactNode }) => (
  <HStack gap="1.5" bg="bg.muted" borderRadius="full" px="3" py="1" fontSize="sm">
    <Icon as={icon} color="fg.muted" aria-hidden />
    <Text>{children}</Text>
  </HStack>
)

const capitalize = (text: string) => text.charAt(0).toLocaleUpperCase("fr") + text.slice(1)

const CourseDetailPage = () => {
  const { courseId = "" } = useParams()
  const navigate = useNavigate()
  const { user, isAdmin, isInstructor, isAuthenticated } = useCurrentUser()

  const { data: course, isLoading, error } = useGetCourseQuery(courseId)
  const [updateCourse, { isLoading: updating, error: updateError }] =
    useUpdateCourseMutation()
  const [setActive, { isLoading: togglingActive }] = useSetCourseActiveMutation()
  const [deleteCourse, { isLoading: deleting }] = useDeleteCourseMutation()
  const [editing, setEditing] = useState(false)
  const { data: subscription } = useGetSubscriptionQuery(undefined, { skip: !isAuthenticated })
  const { data: outline } = useGetCourseOutlineQuery(courseId, { skip: !isAuthenticated })
  const { data: resumes } = useGetResumeQuery(undefined, { skip: !isAuthenticated })
  // Élève d'une école sous licence : il s'inscrit sans payer. On attend la réponse avant de proposer l'achat.
  const { data: licence, isLoading: checkingLicence } = useGetCourseLicenceQuery(courseId, {
    skip: !isAuthenticated || !course || course.price <= 0,
    refetchOnMountOrArgChange: true,
  })
  const [showGoals, setShowGoals] = useState(false)

  if (isLoading) return <PageLoader />
  if (error || !course) return <ErrorAlert error={error} title="Cours introuvable" />

  const info = parseCourseDescription(course.description)
  const chapters = outline?.filter((m) => m.lessons.length).length ?? 0
  const lessonCount = outline?.reduce((n, m) => n + m.lessons.length, 0) ?? 0
  const resume = resumes?.find((r) => r.courseId === course.id)
  const percent = resume?.lessonsTotal ? Math.round((100 * resume.lessonsDone) / resume.lessonsTotal) : 0

  // Le backend réserve ces actions aux formateurs et administrateurs
  const canManage = isAdmin || (isInstructor && user?.id === course.instructorId)

  const handleDelete = async () => {
    if (!window.confirm("Supprimer définitivement ce cours ?")) return
    try {
      await deleteCourse(course.id).unwrap()
      navigate("/courses")
    } catch {
      // L'erreur est gérée par l'API (statut 4xx/5xx)
    }
  }

  return (
    // Colonne de lecture : la présentation du cours se lit comme une leçon
    <Stack gap="8" maxW="3xl" mx="auto" w="full">
      {/* En haut : de quoi il s'agit, et quoi faire (s'inscrire, ou reprendre où on s'est arrêté) */}
      <Stack gap="4">
        {!course.active && (
          <Badge colorPalette="orange" alignSelf="start">
            Inactif
          </Badge>
        )}
        <Heading as="h2" size="3xl">
          {course.title}
        </Heading>
        <Flex gap="2" wrap="wrap">
          {info.level && <Fact icon={LuGraduationCap}>Niveau {info.level}</Fact>}
          {info.duration && <Fact icon={LuClock}>{capitalize(info.duration)}</Fact>}
          {chapters > 0 && (
            <Fact icon={LuBookOpen}>
              {chapters} chapitre{chapters > 1 ? "s" : ""} · {lessonCount} leçon{lessonCount > 1 ? "s" : ""}
            </Fact>
          )}
        </Flex>

        {resume && course.product === "bac_bank" && (
          <Button asChild alignSelf="start" minH="11" colorPalette="teal">
            <RouterLink to="/sujets-bac">Ouvrir les sujets de bac</RouterLink>
          </Button>
        )}

        {resume ? (
          <Stack gap="3" borderWidth="1px" borderRadius="lg" p="4" bg="bg.panel">
            <Progress.Root value={percent} size="sm" colorPalette="blue">
              <Progress.Track bg="bg.emphasized">
                <Progress.Range />
              </Progress.Track>
            </Progress.Root>
            <Text fontSize="sm" color="fg.muted">
              {percent} % · {resume.lessonsDone} leçon{resume.lessonsDone > 1 ? "s" : ""} validée
              {resume.lessonsDone > 1 ? "s" : ""} sur {resume.lessonsTotal} · {resume.chaptersDone} chapitre
              {resume.chaptersDone > 1 ? "s" : ""} terminé{resume.chaptersDone > 1 ? "s" : ""} sur {resume.chaptersTotal}
            </Text>
            {resume.nextLesson ? (
              <Box>
                <ResumeButton courseId={course.id} />
                <Text fontSize="xs" color="fg.muted" mt="1">
                  {resume.nextLesson.chapter}
                </Text>
              </Box>
            ) : (
              <Text color="fg.success" fontWeight="semibold">
                ✓ Toutes les leçons sont validées
              </Text>
            )}
          </Stack>
        ) : (
          <Flex align="center" gap="4" wrap="wrap">
            <Text fontSize="xl" fontWeight="semibold">
              {formatPrice(course.price)}
            </Text>
            {course.price > 0 && checkingLicence ? (
              <Spinner size="sm" aria-label="Vérification de ton accès" />
            ) : course.price > 0 && licence?.covered ? (
              <EnrollButton courseId={course.id} label="S'inscrire (inclus dans la licence de ton école)" />
            ) : course.price > 0 && subscription?.active ? (
              <EnrollButton courseId={course.id} label="S'inscrire (inclus dans ton abonnement)" />
            ) : course.price > 0 ? (
              <CheckoutButton courseId={course.id} price={course.price} />
            ) : (
              <EnrollButton courseId={course.id} />
            )}
          </Flex>
        )}

        {info.rest && (
          <Text color="fg.muted" whiteSpace="pre-wrap">
            {info.rest}
          </Text>
        )}
        {(info.objectives.length > 0 || info.prerequisites) && (
          <Stack gap="2">
            <Button
              variant="ghost"
              size="sm"
              alignSelf="start"
              mx="-3"
              aria-expanded={showGoals}
              onClick={() => setShowGoals(!showGoals)}
            >
              {showGoals ? "Masquer les objectifs" : "Voir les objectifs et les prérequis"}
            </Button>
            {showGoals && (
              <Stack gap="3">
                {info.objectives.length > 0 && (
                  <Stack as="ul" gap="1" ps="5" listStyleType="disc">
                    {info.objectives.map((goal) => (
                      <li key={goal}>{goal}</li>
                    ))}
                  </Stack>
                )}
                {info.prerequisites && (
                  <Text fontSize="sm">
                    <strong>Prérequis :</strong> {info.prerequisites}
                  </Text>
                )}
              </Stack>
            )}
          </Stack>
        )}

        {canManage && (
          <HStack gap="3" wrap="wrap">
            <Button asChild size="sm">
              <RouterLink to={`/studio/courses/${course.id}`}>Modifier le contenu</RouterLink>
            </Button>
            <Button variant="outline" size="sm" onClick={() => setEditing((v) => !v)}>
              {editing ? "Fermer l'édition" : "Modifier"}
            </Button>
            <Button
              variant="outline"
              size="sm"
              loading={togglingActive}
              onClick={() => setActive({ id: course.id, active: !course.active })}
            >
              {course.active ? "Désactiver" : "Activer"}
            </Button>
            <Button
              variant="outline"
              colorPalette="red"
              size="sm"
              loading={deleting}
              onClick={handleDelete}
            >
              Supprimer
            </Button>
          </HStack>
        )}
      </Stack>

      {editing && canManage && (
        <Stack gap="4" borderWidth="1px" borderRadius="md" p="6">
          <ErrorAlert error={updateError} title="Modification impossible" />
          <CourseForm
            submitLabel="Enregistrer"
            isLoading={updating}
            initialValues={{
              title: course.title,
              description: course.description,
              category: course.category,
              price: course.price,
            }}
            onCancel={() => setEditing(false)}
            onSubmit={async (values) => {
              try {
                await updateCourse({ id: course.id, ...values }).unwrap()
                setEditing(false)
              } catch {
                // Affiché via ErrorAlert
              }
            }}
          />
        </Stack>
      )}

      <Stack gap="4">
        <Heading as="h3" size="xl">
          Programme
        </Heading>
        <ModuleList
          courseId={course.id}
          // Le contenu des leçons n'est accessible qu'aux utilisateurs connectés
          renderLessons={
            isAuthenticated
              ? (moduleId) => <LessonList courseId={course.id} moduleId={moduleId} />
              : undefined
          }
        />
      </Stack>
    </Stack>
  )
}

export default CourseDetailPage
