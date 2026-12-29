import { Link as RouterLink, useNavigate } from "react-router-dom"
import { Button, Stack } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import { useCurrentUser } from "../../../hooks/useCurrentUser"
import { useLazyGetCourseOutlineQuery } from "../../lessons/lessonsApi"
import { useEnrollMutation, useGetMyEnrollmentsQuery } from "../enrollmentsApi"

const EnrollButton = ({ courseId, label = "S'inscrire gratuitement" }: { courseId: string; label?: string }) => {
  const navigate = useNavigate()
  const { isAuthenticated } = useCurrentUser()
  const { data: enrollments } = useGetMyEnrollmentsQuery(undefined, {
    skip: !isAuthenticated,
  })
  const [enroll, { isLoading, error }] = useEnrollMutation()
  const [loadOutline, outline] = useLazyGetCourseOutlineQuery()

  const isEnrolled = enrollments?.some((e) => e.courseId === courseId)

  if (isEnrolled) {
    return (
      <Button asChild variant="outline">
        <RouterLink to="/my-learning">Continuer le cours</RouterLink>
      </Button>
    )
  }

  const handleClick = async () => {
    if (!isAuthenticated) {
      navigate("/login", { state: { from: `/courses/${courseId}` } })
      return
    }
    try {
      await enroll({ courseId }).unwrap()
    } catch {
      return // Message affiché sous le bouton (cours payant, déjà inscrit…)
    }
    // Inscrit : on ouvre directement la première leçon, sans détour par « Mon apprentissage »
    try {
      const modules = await loadOutline(courseId).unwrap()
      const first = modules.flatMap((m) => m.lessons)[0]
      navigate(first ? `/courses/${courseId}/lessons/${first.id}` : "/my-learning")
    } catch {
      navigate("/my-learning")
    }
  }

  return (
    <Stack gap="2" alignItems="start">
      <Button loading={isLoading || outline.isFetching} onClick={handleClick}>
        {label}
      </Button>
      <ErrorAlert error={error} title="Inscription impossible" />
    </Stack>
  )
}

export default EnrollButton
