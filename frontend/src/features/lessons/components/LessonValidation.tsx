import { Link as RouterLink } from "react-router-dom"
import { HStack, Link, Stack, Text, VisuallyHidden } from "@chakra-ui/react"
import { tutorialLabel, tutorialUrl } from "../tutorials"
import type { LessonStatus } from "../types"

/**
 * Bas de leçon : ce qui la valide, sans bouton. Une leçon à lire se valide quand l'élève en atteint la fin
 * (après un temps de lecture minimal) ; une leçon d'exercices, quand ses exercices guidés sont terminés.
 */
const LessonValidation = ({
  status,
  done,
  progress,
  reachedEnd,
}: {
  status?: LessonStatus
  done: boolean
  progress: number | null
  reachedEnd: boolean
}) => {
  if (done) {
    return (
      <Text color="fg.success" fontWeight="semibold">
        ✓ Leçon validée{progress !== null ? ` · progression du cours : ${progress} %` : ""}
      </Text>
    )
  }
  if (!status) return null
  if (status.mode === "reading") {
    return (
      <Text fontSize="sm" color="fg.muted">
        {reachedEnd
          ? "Encore quelques secondes de lecture : la leçon va être validée."
          : "Cette leçon sera validée automatiquement quand tu l'auras lue jusqu'au bout."}
      </Text>
    )
  }
  const finished = status.exercises.filter((e) => e.completed).length
  return (
    <Stack gap="2">
      <Text fontSize="sm">
        Pour valider cette leçon, termine ses exercices guidés ({finished} sur {status.exercises.length}) :
      </Text>
      <Stack as="ul" gap="1" ps="1" listStyleType="none">
        {status.exercises.map((e) => {
          const url = tutorialUrl(`${e.path}?ex=${e.problemId}`)
          const name = `${e.label} · ${tutorialLabel(e.path)}`
          return (
            <HStack as="li" key={`${e.path}/${e.problemId}`} fontSize="sm" gap="2" align="start" minH="8" py="1">
              <Text as="span" aria-hidden flexShrink={0}>
                {e.completed ? "✓" : "○"}
              </Text>
              {url && !e.completed ? (
                <Link asChild colorPalette="teal">
                  <RouterLink to={url}>{name}</RouterLink>
                </Link>
              ) : (
                <Text as="span" color={e.completed ? "fg.muted" : undefined}>
                  {name}
                  {e.completed && <VisuallyHidden> (terminé)</VisuallyHidden>}
                </Text>
              )}
            </HStack>
          )
        })}
      </Stack>
    </Stack>
  )
}

export default LessonValidation
