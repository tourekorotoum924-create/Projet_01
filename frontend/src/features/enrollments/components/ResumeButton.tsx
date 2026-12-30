import { Link as RouterLink } from "react-router-dom"
import { Button, type ButtonProps } from "@chakra-ui/react"
import { useCurrentUser } from "../../../hooks/useCurrentUser"
import { useGetResumeQuery } from "../enrollmentsApi"

/**
 * « Reprendre : 1.2 Leçon … » : la première leçon du plan pas encore validée. Rien tant que la reprise
 * n'est pas connue, ni quand toutes les leçons sont validées (la page le dit autrement).
 */
const ResumeButton = ({ courseId, ...props }: { courseId: string } & ButtonProps) => {
  const { isAuthenticated } = useCurrentUser()
  const { data } = useGetResumeQuery(undefined, { skip: !isAuthenticated })
  const next = data?.find((r) => r.courseId === courseId)?.nextLesson
  if (!next) return null
  return (
    <Button asChild minH="11" maxW="full" h="auto" py="2" whiteSpace="normal" textAlign="start" {...props}>
      <RouterLink to={`/courses/${courseId}/lessons/${next.id}`}>Reprendre : {next.title} →</RouterLink>
    </Button>
  )
}

export default ResumeButton
