import { useState, type FormEvent } from "react"
import { Alert, Button, Field, HStack, IconButton, Input, NativeSelect, Stack, Textarea } from "@chakra-ui/react"
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query"
import type { SerializedError } from "@reduxjs/toolkit"
import ErrorAlert from "../../../components/common/ErrorAlert"
import { cleanOptions, getQuestionError } from "../validation"

export interface QuestionFormValues {
  question: string
  kind: "choice" | "number"
  options: string[]
  correctAnswer: string
  explanation: string
  points: number
}

interface Props {
  isLoading?: boolean
  error?: FetchBaseQueryError | SerializedError
  onSubmit: (values: QuestionFormValues) => void | Promise<void>
  onCancel: () => void
}

const MAX_OPTIONS = 6

const QuestionForm = ({ isLoading, error, onSubmit, onCancel }: Props) => {
  const [question, setQuestion] = useState("")
  const [kind, setKind] = useState<"choice" | "number">("choice")
  const [options, setOptions] = useState<string[]>(["", ""])
  const [correctAnswer, setCorrectAnswer] = useState("")
  const [explanation, setExplanation] = useState("")
  const [points, setPoints] = useState("1")
  const [localError, setLocalError] = useState<string | null>(null)

  const filled = cleanOptions(options)

  const setOption = (index: number, value: string) =>
    setOptions((prev) => prev.map((o, i) => (i === index ? value : o)))

  const removeOption = (index: number) => {
    setOptions((prev) => prev.filter((_, i) => i !== index))
    // Si la bonne réponse était ce choix, on la désélectionne
    if (options[index].trim() === correctAnswer) setCorrectAnswer("")
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const values: QuestionFormValues = {
      question: question.trim(),
      kind,
      options: kind === "number" ? [] : filled,
      correctAnswer: correctAnswer.trim(),
      explanation: explanation.trim(),
      points: Number(points),
    }
    const problem = getQuestionError(values)
    setLocalError(problem)
    if (!problem) await onSubmit(values)
  }

  return (
    <form onSubmit={handleSubmit}>
      <Stack gap="3" borderWidth="1px" borderRadius="md" p="4" bg="bg.subtle">
        {localError && (
          <Alert.Root status="warning">
            <Alert.Indicator />
            <Alert.Content>
              <Alert.Description>{localError}</Alert.Description>
            </Alert.Content>
          </Alert.Root>
        )}
        <ErrorAlert error={error} title="Création de la question impossible" />

        <Field.Root required>
          <Field.Label>Énoncé</Field.Label>
          <Textarea rows={2} value={question} onChange={(e) => setQuestion(e.target.value)} />
        </Field.Root>

        <Field.Root maxW="sm">
          <Field.Label>Type de réponse</Field.Label>
          <NativeSelect.Root>
            <NativeSelect.Field
              value={kind}
              onChange={(e) => {
                setKind(e.currentTarget.value as "choice" | "number")
                setCorrectAnswer("")
              }}
            >
              <option value="choice">Choix multiple (QCM)</option>
              <option value="number">Réponse numérique (l'élève tape la valeur)</option>
            </NativeSelect.Field>
            <NativeSelect.Indicator />
          </NativeSelect.Root>
        </Field.Root>

        {kind === "choice" && (
          <Stack gap="2">
            <Field.Root>
              <Field.Label>Choix de réponse (2 à {MAX_OPTIONS})</Field.Label>
            </Field.Root>
            {options.map((option, index) => (
              <HStack key={index} gap="2">
                <Input
                  aria-label={`Choix ${index + 1}`}
                  placeholder={`Choix ${index + 1}`}
                  value={option}
                  onChange={(e) => setOption(index, e.target.value)}
                />
                {options.length > 2 && (
                  <IconButton
                    aria-label={`Retirer le choix ${index + 1}`}
                    size="sm"
                    variant="outline"
                    onClick={() => removeOption(index)}
                  >
                    ✕
                  </IconButton>
                )}
              </HStack>
            ))}
            {options.length < MAX_OPTIONS && (
              <Button
                type="button"
                size="xs"
                variant="outline"
                alignSelf="start"
                onClick={() => setOptions((prev) => [...prev, ""])}
              >
                Ajouter un choix
              </Button>
            )}
          </Stack>
        )}

        <HStack gap="3" align="start" wrap="wrap">
          {kind === "number" ? (
            <Field.Root required maxW="64">
              <Field.Label>Valeur attendue</Field.Label>
              <Input
                value={correctAnswer}
                placeholder="18, 2/3, sqrt(2), ln(5)…"
                onChange={(e) => setCorrectAnswer(e.target.value)}
              />
              <Field.HelperText>
                Entier : réponse exacte exigée. Sinon, 0,2 % d'écart toléré (0,667 accepté pour 2/3).
              </Field.HelperText>
            </Field.Root>
          ) : (
            <Field.Root required maxW="64">
              <Field.Label>Bonne réponse</Field.Label>
              <NativeSelect.Root>
                <NativeSelect.Field value={correctAnswer} onChange={(e) => setCorrectAnswer(e.currentTarget.value)}>
                  <option value="">Choisir…</option>
                  {filled.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </NativeSelect.Field>
                <NativeSelect.Indicator />
              </NativeSelect.Root>
            </Field.Root>
          )}
          <Field.Root maxW="24">
            <Field.Label>Points</Field.Label>
            <Input type="number" min={1} value={points} onChange={(e) => setPoints(e.target.value)} />
          </Field.Root>
        </HStack>

        <Field.Root>
          <Field.Label>Explication (facultatif)</Field.Label>
          <Textarea rows={2} value={explanation} onChange={(e) => setExplanation(e.target.value)} />
          <Field.HelperText>Montrée à l'élève quand il réussit le quiz, et dans « À retravailler ».</Field.HelperText>
        </Field.Root>

        <HStack gap="3">
          <Button type="submit" size="sm" loading={isLoading}>
            Ajouter la question
          </Button>
          <Button type="button" size="sm" variant="outline" onClick={onCancel}>
            Annuler
          </Button>
        </HStack>
      </Stack>
    </form>
  )
}

export default QuestionForm
