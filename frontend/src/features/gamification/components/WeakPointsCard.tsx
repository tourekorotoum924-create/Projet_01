import { Link as RouterLink } from "react-router-dom"
import { Badge, Box, HStack, Link, Stack, Text } from "@chakra-ui/react"
import { useGetWeakPointsQuery } from "../gamificationApi"

/** Chapitres où l'élève se trompe le plus, avec les leçons à relire. */
const WeakPointsCard = () => {
  const { data, isLoading } = useGetWeakPointsQuery()

  if (isLoading) return <Text color="fg.muted">Chargement…</Text>
  const weak = (data ?? []).filter((w) => w.wrong > 0).slice(0, 5)
  if (weak.length === 0) {
    return <Text color="fg.muted">Aucune erreur à revoir pour le moment. Passez un quiz pour commencer.</Text>
  }

  return (
    <Stack gap="3">
      {weak.map((w) => (
        <Box key={w.chapterId} borderWidth="1px" borderRadius="md" p="4">
          <HStack justify="space-between" wrap="wrap" gap="2">
            <Text fontWeight="semibold">{w.chapterTitle}</Text>
            <Badge colorPalette={w.stillWrong > 0 ? "red" : "green"}>
              {w.stillWrong > 0 ? `${w.stillWrong} à reprendre` : "Corrigé"}
            </Badge>
          </HStack>
          <Text fontSize="sm" color="fg.muted">
            {w.courseTitle} · {w.wrong} erreur(s) sur {w.answered} réponses ({Math.round(w.errorRate)} %)
          </Text>
          <HStack mt="2" gap="3" wrap="wrap">
            {w.lessons.slice(0, 3).map((l) => (
              <Link key={l.id} asChild fontSize="sm">
                <RouterLink to={`/courses/${w.courseId}/lessons/${l.id}`}>{l.title}</RouterLink>
              </Link>
            ))}
          </HStack>
        </Box>
      ))}
    </Stack>
  )
}

export default WeakPointsCard
