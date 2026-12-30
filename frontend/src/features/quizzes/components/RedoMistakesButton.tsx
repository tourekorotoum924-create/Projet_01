import { Link as RouterLink } from "react-router-dom"
import { Button } from "@chakra-ui/react"
import type { RemediationPlan } from "../../remediation/types"

/** Mène droit à l'entraînement sans note sur les questions ratées du chapitre. */
const RedoMistakesButton = ({ plan, urgent }: { plan: RemediationPlan; urgent: boolean }) => (
  <Button
    asChild
    size="sm"
    mt="3"
    maxW="full"
    h="auto"
    minH="8"
    py="1.5"
    whiteSpace="normal"
    textAlign="start"
    colorPalette={urgent ? "orange" : "gray"}
  >
    <RouterLink to={`/retravailler/${plan.chapterId}#entrainement`}>
      Refaire mes erreurs ({plan.missedCount} question{plan.missedCount > 1 ? "s" : ""} de « {plan.chapterTitle} »)
    </RouterLink>
  </Button>
)

export default RedoMistakesButton
