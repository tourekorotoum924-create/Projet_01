import { useState, type FormEvent } from "react"
import { Alert, Button, Field, HStack, Input, Stack, Textarea } from "@chakra-ui/react"
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query"
import type { SerializedError } from "@reduxjs/toolkit"
import ErrorAlert from "../../../components/common/ErrorAlert"
import type { QuizFormValues } from "../types"
import { getQuizError, parseOptionalInt } from "../validation"

interface Props {
  initialValues?: QuizFormValues
  submitLabel: string
  isLoading?: boolean
  error?: FetchBaseQueryError | SerializedError
  onSubmit: (values: QuizFormValues) => void | Promise<void>
  onCancel: () => void
}

const EMPTY: QuizFormValues = {
  title: "",
  description: "",
  passingScore: 70,
  maxAttempts: 3,
  timeLimit: null,
  questionsPerAttempt: 8,
}

const QuizForm = ({ initialValues = EMPTY, submitLabel, isLoading, error, onSubmit, onCancel }: Props) => {
  const [title, setTitle] = useState(initialValues.title)
  const [description, setDescription] = useState(initialValues.description)
  const [passingScore, setPassingScore] = useState(String(initialValues.passingScore))
  const [maxAttempts, setMaxAttempts] = useState(String(initialValues.maxAttempts))
  const [timeLimit, setTimeLimit] = useState(
    initialValues.timeLimit === null ? "" : String(initialValues.timeLimit)
  )
  const [perAttempt, setPerAttempt] = useState(
    initialValues.questionsPerAttempt == null ? "" : String(initialValues.questionsPerAttempt)
  )
  const [localError, setLocalError] = useState<string | null>(null)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const values: QuizFormValues = {
      title: title.trim(),
      description: description.trim(),
      passingScore: Number(passingScore),
      maxAttempts: Number(maxAttempts),
      timeLimit: parseOptionalInt(timeLimit),
      questionsPerAttempt: parseOptionalInt(perAttempt),
    }
    const problem = getQuizError(values)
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
        <ErrorAlert error={error} title="Enregistrement impossible" />

        <Field.Root required>
          <Field.Label>Titre du quiz</Field.Label>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} />
        </Field.Root>
        <Field.Root>
          <Field.Label>Description</Field.Label>
          <Textarea rows={2} value={description} onChange={(e) => setDescription(e.target.value)} />
        </Field.Root>
        <HStack gap="3" align="start" wrap="wrap">
          <Field.Root maxW="40">
            <Field.Label>Seuil de réussite (%)</Field.Label>
            <Input type="number" min={0} max={100} value={passingScore} onChange={(e) => setPassingScore(e.target.value)} />
          </Field.Root>
          <Field.Root maxW="40">
            <Field.Label>Tentatives maximum</Field.Label>
            <Input type="number" min={1} value={maxAttempts} onChange={(e) => setMaxAttempts(e.target.value)} />
          </Field.Root>
          <Field.Root maxW="40">
            <Field.Label>Durée (min, facultatif)</Field.Label>
            <Input type="number" min={1} value={timeLimit} onChange={(e) => setTimeLimit(e.target.value)} />
            <Field.HelperText>Imposée par le serveur dès le clic sur « Commencer ».</Field.HelperText>
          </Field.Root>
          <Field.Root maxW="56">
            <Field.Label>Questions par tentative</Field.Label>
            <Input type="number" min={1} max={50} value={perAttempt} onChange={(e) => setPerAttempt(e.target.value)} />
            <Field.HelperText>
              Tirées au hasard dans les questions du quiz, nouvelles à chaque tentative. Vide : toutes.
            </Field.HelperText>
          </Field.Root>
        </HStack>
        <HStack gap="3">
          <Button type="submit" size="sm" loading={isLoading}>
            {submitLabel}
          </Button>
          <Button type="button" size="sm" variant="outline" onClick={onCancel}>
            Annuler
          </Button>
        </HStack>
      </Stack>
    </form>
  )
}

export default QuizForm
