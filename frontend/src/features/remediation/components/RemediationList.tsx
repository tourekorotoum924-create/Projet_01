import { Link as RouterLink } from "react-router-dom"
import { Badge, Box, Button, Flex, HStack, Stack, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import { useGetRemediationQuery } from "../remediationApi"
import { STEP_LABEL, stepProgress } from "../steps"

/** Chapitres à retravailler, chacun avec sa prochaine étape ; puis les chapitres consolidés récemment. */
const RemediationList = ({ limit, showResolved = true }: { limit?: number; showResolved?: boolean }) => {
  const { data, isLoading, error } = useGetRemediationQuery()

  if (isLoading) return <Text color="fg.muted">Chargement…</Text>
  if (!data) return <ErrorAlert error={error} title="Parcours indisponibles" />

  const plans = limit ? data.chapters.slice(0, limit) : data.chapters

  return (
    <Stack gap="3">
      {plans.length === 0 && (
        <Text color="fg.muted">
          Rien à retravailler : toutes vos dernières réponses aux quiz sont justes. Bravo !
        </Text>
      )}
      {plans.map((plan) => {
        const { done, total } = stepProgress(plan)
        return (
          <Box key={plan.chapterId} borderWidth="1px" borderRadius="md" p="4">
            <Flex justify="space-between" align="start" gap="3" wrap="wrap">
              <Stack gap="0">
                <Text fontWeight="semibold">{plan.chapterTitle}</Text>
                <Text fontSize="sm" color="fg.muted">
                  {plan.courseTitle}
                </Text>
              </Stack>
              <Badge colorPalette="red">
                {plan.missedCount} question{plan.missedCount > 1 ? "s" : ""} ratée{plan.missedCount > 1 ? "s" : ""}
              </Badge>
            </Flex>
            <HStack mt="3" justify="space-between" wrap="wrap" gap="2">
              <Text fontSize="sm">
                Étape {Math.min(done + 1, total)} / {total} : <strong>{STEP_LABEL[plan.nextStep]}</strong>
              </Text>
              <Button asChild size="sm">
                <RouterLink to={`/retravailler/${plan.chapterId}`}>{done === 0 ? "Commencer" : "Continuer"}</RouterLink>
              </Button>
            </HStack>
          </Box>
        )
      })}
      {limit && data.chapters.length > limit && (
        <Button asChild size="sm" variant="outline" alignSelf="start">
          <RouterLink to="/retravailler">Voir les {data.chapters.length} chapitres à retravailler</RouterLink>
        </Button>
      )}

      {showResolved && data.resolved.length > 0 && (
        <Stack gap="2" mt="2">
          <Text fontWeight="medium">Consolidés ces 30 derniers jours</Text>
          <Flex gap="2" wrap="wrap">
            {data.resolved.map((r) => (
              <Badge key={r.chapterId} colorPalette="green" size="lg">
                ✓ {r.chapterTitle}
              </Badge>
            ))}
          </Flex>
        </Stack>
      )}
    </Stack>
  )
}

export default RemediationList
