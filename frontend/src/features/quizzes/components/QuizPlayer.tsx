import { useEffect, useState } from "react"
import { MathText } from "../../lessons/components/RichContent"
import { Button, RadioGroup, Stack, Text } from "@chakra-ui/react"
import type { AnswerDto, Question } from "../types"

interface Props {
  questions: Question[]
  isSubmitting?: boolean
  /** Passe à true quand le temps est écoulé : les réponses données sont envoyées d'office. */
  forceSubmit?: boolean
  onSubmit: (answers: AnswerDto[]) => void
}

// Le backend n'accepte qu'une réponse par question (correct_answer: str)
const QuizPlayer = ({ questions, isSubmitting, forceSubmit, onSubmit }: Props) => {
  // questionId -> texte de l'option choisie
  const [selected, setSelected] = useState<Record<string, string>>({})

  const sorted = questions.filter((q) => q.active).sort((a, b) => a.order - b.order)
  const allAnswered = sorted.every((q) => selected[q.id] !== undefined)

  // Seules les questions répondues sont envoyées ; le serveur compte les autres comme fausses
  const send = () =>
    onSubmit(
      sorted
        .filter((q) => selected[q.id] !== undefined)
        .map((q) => ({ questionId: q.id, selectedAnswer: selected[q.id] }))
    )

  useEffect(() => {
    if (forceSubmit) send()
    // On ne réagit qu'au passage à true : les réponses sont lues à ce moment-là
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [forceSubmit])

  return (
    <Stack gap="8">
      {sorted.map((q, qi) => (
        <Stack key={q.id} gap="3">
          <Text fontWeight="semibold">
            {qi + 1}. <MathText text={q.question} />{" "}
            <Text as="span" fontWeight="normal" color="fg.muted" fontSize="sm">
              ({q.points} pt{q.points > 1 ? "s" : ""})
            </Text>
          </Text>

          <RadioGroup.Root
            value={selected[q.id] ?? ""}
            onValueChange={(e) => {
              const value = e.value
              if (value) setSelected((prev) => ({ ...prev, [q.id]: value }))
            }}
          >
            <Stack gap="2">
              {q.options.map((option) => (
                <RadioGroup.Item key={option} value={option}>
                  <RadioGroup.ItemHiddenInput />
                  <RadioGroup.ItemIndicator />
                  <RadioGroup.ItemText>
                    <MathText text={option} />
                  </RadioGroup.ItemText>
                </RadioGroup.Item>
              ))}
            </Stack>
          </RadioGroup.Root>
        </Stack>
      ))}

      <Button alignSelf="start" disabled={!allAnswered} loading={isSubmitting} onClick={send}>
        Envoyer mes réponses
      </Button>
    </Stack>
  )
}

export default QuizPlayer
