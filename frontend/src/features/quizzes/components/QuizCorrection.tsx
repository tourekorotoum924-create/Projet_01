import { Box, HStack, Stack, Text } from "@chakra-ui/react"
import { MathText } from "../../lessons/components/RichContent"
import type { QuestionCorrection } from "../types"

interface Props {
  corrections: QuestionCorrection[]
  passed: boolean
}

/**
 * Correction après l'envoi : juste ou faux pour chaque question.
 * La bonne réponse et l'explication ne viennent qu'avec la réussite (le serveur ne les envoie pas avant) :
 * l'élève qui a raté refait d'abord les questions dans « À retravailler ».
 */
const QuizCorrection = ({ corrections, passed }: Props) => {
  if (corrections.length === 0) return null
  return (
    <Stack gap="3" borderWidth="1px" borderRadius="md" p="4">
      <Text fontWeight="semibold">Correction</Text>
      {corrections.map((c, i) => (
        <Stack key={c.questionId} gap="1" borderTopWidth={i ? "1px" : 0} pt={i ? "3" : 0}>
          <HStack align="start" gap="2">
            <Text color={c.isCorrect ? "green.fg" : "red.fg"} fontWeight="bold" aria-hidden>
              {c.isCorrect ? "✓" : "✗"}
            </Text>
            <Box>
              <Text fontWeight="medium">
                {i + 1}. <MathText text={c.question} />
              </Text>
              <Text fontSize="sm" color="fg.muted">
                {c.isCorrect ? "Juste" : "Faux"} · ta réponse :{" "}
                {c.selectedAnswer ? <MathText text={c.selectedAnswer} /> : "aucune"}
              </Text>
              {!c.isCorrect && c.correctAnswer && (
                <Text fontSize="sm">
                  Bonne réponse : <MathText text={c.correctAnswer} />
                </Text>
              )}
              {c.explanation && (
                <Text fontSize="sm" color="fg.muted" mt="1">
                  <MathText text={c.explanation} />
                </Text>
              )}
            </Box>
          </HStack>
        </Stack>
      ))}
      {!passed && (
        <Text fontSize="sm" color="fg.muted">
          Les bonnes réponses et les explications s'affichent quand le quiz est réussi. En attendant, refais les
          questions fausses dans « À retravailler » : l'application t'aide pas à pas.
        </Text>
      )}
    </Stack>
  )
}

export default QuizCorrection
