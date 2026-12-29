import { useState } from "react"
import { Badge, Box, Button, HStack, RadioGroup, Stack, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import { MathText } from "../../lessons/components/RichContent"
import NumberAnswer from "../../quizzes/components/NumberAnswer"
import { useCheckPracticeMutation } from "../remediationApi"
import type { PracticeQuestion as Question, PracticeResult } from "../types"

/** Une question ratée, à refaire sans note : correction immédiate et explication. */
const PracticeQuestion = ({ chapterId, question, index }: { chapterId: string; question: Question; index: number }) => {
  const [answer, setAnswer] = useState("")
  const [result, setResult] = useState<PracticeResult | null>(null)
  const [check, { isLoading, error }] = useCheckPracticeMutation()
  const solved = question.solved || result?.correct === true

  const submit = async () => {
    try {
      setResult(await check({ chapterId, questionId: question.id, answer }).unwrap())
    } catch {
      // Affiché via ErrorAlert
    }
  }

  return (
    <Box borderWidth="1px" borderRadius="md" p="4" borderColor={solved ? "green.300" : undefined}>
      <HStack justify="space-between" align="start" gap="3">
        <Text fontWeight="medium">
          {index + 1}. <MathText text={question.question} />
        </Text>
        {solved && <Badge colorPalette="green">Réussie</Badge>}
      </HStack>
      {!solved && (
        <Stack gap="3" mt="3">
          {question.kind === "number" ? (
            <NumberAnswer
              value={answer}
              onChange={(value) => {
                setAnswer(value)
                setResult(null)
              }}
              onSubmit={() => answer.trim() && void submit()}
            />
          ) : (
            <RadioGroup.Root
              value={answer}
              onValueChange={(e) => {
                if (e.value) {
                  setAnswer(e.value)
                  setResult(null)
                }
              }}
            >
              <Stack gap="2">
                {question.options.map((option) => (
                  <RadioGroup.Item
                    key={option}
                    value={option}
                    // Toute la ligne se touche : 44 px de haut au moins, avec un cadre
                    minH="11"
                    px="3"
                    py="2"
                    borderWidth="1px"
                    borderRadius="md"
                    cursor="pointer"
                    _checked={{ borderColor: "colorPalette.solid", bg: "colorPalette.subtle" }}
                  >
                    <RadioGroup.ItemHiddenInput />
                    <RadioGroup.ItemIndicator />
                    <RadioGroup.ItemText>
                      <MathText text={option} />
                    </RadioGroup.ItemText>
                  </RadioGroup.Item>
                ))}
              </Stack>
            </RadioGroup.Root>
          )}
          <Button size="sm" alignSelf="start" disabled={!answer.trim()} loading={isLoading} onClick={submit}>
            Vérifier
          </Button>
          <ErrorAlert error={error} />
        </Stack>
      )}
      {result && (
        <Stack gap="1" mt="3" p="3" borderRadius="md" bg={result.correct ? "green.subtle" : "orange.subtle"}>
          <Text fontWeight="medium">{result.correct ? "Juste !" : "Pas encore : réessayez."}</Text>
          {!result.correct && !result.explanation && (
            <Text fontSize="sm">Relisez la méthode : l'explication s'affichera après un deuxième essai.</Text>
          )}
          {result.explanation && (
            <Text fontSize="sm">
              <MathText text={result.explanation} />
            </Text>
          )}
        </Stack>
      )}
    </Box>
  )
}

export default PracticeQuestion
