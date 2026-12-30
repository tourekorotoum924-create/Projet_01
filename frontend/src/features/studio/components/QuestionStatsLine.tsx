import { Badge, HStack, Text } from "@chakra-ui/react"
import { MathText } from "../../lessons/components/RichContent"
import type { QuestionStatsRow } from "../types"

// Seuils de couleur : à revoir sous 50 %, à surveiller sous 75 %
const palette = (rate: number) => (rate < 50 ? "red" : rate < 75 ? "orange" : "green")

const plural = (n: number, word: string) => `${n} ${word}${n > 1 ? "s" : ""}`

const QuestionStatsLine = ({ row }: { row?: QuestionStatsRow }) => {
  if (!row || row.answered === 0 || row.successRate === null) {
    return (
      <Text fontSize="sm" color="fg.muted">
        Pas encore de réponse d'élève.
      </Text>
    )
  }
  return (
    <HStack gap="2" wrap="wrap" fontSize="sm">
      <Badge colorPalette={row.reliable ? palette(row.successRate) : "gray"} size="md">
        {Math.round(row.successRate)} % de réussite
      </Badge>
      <Text color="fg.muted">
        {plural(row.answered, "réponse")}
        {row.reliable ? "" : " · trop peu pour conclure"}
        {row.unanswered ? ` · ${row.unanswered} sans réponse` : ""}
      </Text>
      {row.topWrongAnswer && row.topWrongCount > 0 && (
        <Text color="fg.muted">
          · Erreur la plus fréquente : « <MathText text={row.topWrongAnswer} /> » ({row.topWrongCount} fois)
        </Text>
      )}
    </HStack>
  )
}

export default QuestionStatsLine
