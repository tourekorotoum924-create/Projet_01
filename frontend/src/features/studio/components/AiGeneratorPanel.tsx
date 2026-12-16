import { useState } from "react"
import { Alert, Badge, Button, Checkbox, Field, HStack, Input, NativeSelect, Stack, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import { MathText } from "../../lessons/components/RichContent"
import { useAddQuestionsBulkMutation, useGenerateExercisesMutation, useGetAiStatusQuery } from "../studioApi"
import type { GenerateExercisesDto, QuestionDraft } from "../types"

/** Génère des questions par IA : ce sont des brouillons, rien n'est enregistré avant votre accord. */
const AiGeneratorPanel = ({
  quizId,
  lessonId,
  onClose,
}: {
  quizId: string
  lessonId: string
  onClose: () => void
}) => {
  const status = useGetAiStatusQuery()
  const [generate, { isLoading: generating, error: genError }] = useGenerateExercisesMutation()
  const [save, { isLoading: saving, error: saveError }] = useAddQuestionsBulkMutation()

  const [topic, setTopic] = useState("")
  const [level, setLevel] = useState("Terminale C")
  const [difficulty, setDifficulty] = useState<GenerateExercisesDto["difficulty"]>("moyenne")
  const [count, setCount] = useState("5")
  const [useLesson, setUseLesson] = useState(true)
  const [drafts, setDrafts] = useState<QuestionDraft[]>([])
  const [keep, setKeep] = useState<number[]>([])

  if (status.data && !status.data.enabled) {
    return (
      <Alert.Root status="info">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Description>
            Le générateur IA n'est pas activé : l'administrateur doit renseigner ANTHROPIC_API_KEY sur le
            serveur.
          </Alert.Description>
        </Alert.Content>
      </Alert.Root>
    )
  }

  const run = async () => {
    try {
      const res = await generate({
        topic: topic.trim(),
        level,
        difficulty,
        count: Number(count),
        lessonId: useLesson ? lessonId : undefined,
      }).unwrap()
      setDrafts(res.questions)
      setKeep(res.questions.map((_, i) => i))
    } catch {
      // Affiché via ErrorAlert
    }
  }

  const saveSelected = async () => {
    try {
      await save({ quizId, questions: keep.map((i) => drafts[i]) }).unwrap()
      onClose()
    } catch {
      // Affiché via ErrorAlert
    }
  }

  return (
    <Stack gap="3" borderWidth="1px" borderRadius="md" p="4" bg="bg.subtle">
      <Field.Root required>
        <Field.Label>Notion à travailler</Field.Label>
        <Input
          placeholder="ex. limites de suites, congruences modulo n…"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />
      </Field.Root>
      <HStack gap="3" wrap="wrap">
        <Field.Root w="40">
          <Field.Label>Niveau</Field.Label>
          <Input value={level} onChange={(e) => setLevel(e.target.value)} />
        </Field.Root>
        <Field.Root w="36">
          <Field.Label>Difficulté</Field.Label>
          <NativeSelect.Root>
            <NativeSelect.Field
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as GenerateExercisesDto["difficulty"])}
            >
              <option value="facile">Facile</option>
              <option value="moyenne">Moyenne</option>
              <option value="difficile">Difficile</option>
            </NativeSelect.Field>
          </NativeSelect.Root>
        </Field.Root>
        <Field.Root w="24">
          <Field.Label>Nombre</Field.Label>
          <Input type="number" min={1} max={10} value={count} onChange={(e) => setCount(e.target.value)} />
        </Field.Root>
      </HStack>
      <Checkbox.Root checked={useLesson} onCheckedChange={(e) => setUseLesson(Boolean(e.checked))}>
        <Checkbox.HiddenInput />
        <Checkbox.Control />
        <Checkbox.Label>S'appuyer sur le contenu de la leçon de ce quiz</Checkbox.Label>
      </Checkbox.Root>

      <HStack gap="2">
        <Button size="sm" loading={generating} disabled={topic.trim().length < 3} onClick={run}>
          {drafts.length ? "Régénérer" : "Générer"}
        </Button>
        <Button size="sm" variant="ghost" onClick={onClose}>
          Fermer
        </Button>
      </HStack>
      <ErrorAlert error={genError} title="Génération impossible" />

      {drafts.length > 0 && (
        <Stack gap="3">
          <Alert.Root status="warning">
            <Alert.Indicator />
            <Alert.Content>
              <Alert.Description>
                Relisez chaque question : l'IA peut se tromper (calculs, bonne réponse). Décochez celles que
                vous ne voulez pas garder.
              </Alert.Description>
            </Alert.Content>
          </Alert.Root>
          {drafts.map((d, i) => (
            <Checkbox.Root
              key={i}
              alignItems="start"
              checked={keep.includes(i)}
              onCheckedChange={() =>
                setKeep((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]))
              }
            >
              <Checkbox.HiddenInput />
              <Checkbox.Control />
              <Checkbox.Label>
                <Stack gap="1">
                  <Text fontWeight="semibold">
                    <MathText text={d.question} />
                  </Text>
                  {d.options.map((o) => (
                    <Text key={o} color={o === d.correctAnswer ? "fg.success" : undefined}>
                      {o === d.correctAnswer ? "✓ " : "• "}
                      <MathText text={o} />
                    </Text>
                  ))}
                  {d.explanation && (
                    <Text fontSize="sm" color="fg.muted">
                      <Badge mr="1">Explication</Badge>
                      <MathText text={d.explanation} />
                    </Text>
                  )}
                </Stack>
              </Checkbox.Label>
            </Checkbox.Root>
          ))}
          <ErrorAlert error={saveError} title="Enregistrement impossible" />
          <Button size="sm" alignSelf="start" loading={saving} disabled={keep.length === 0} onClick={saveSelected}>
            Ajouter {keep.length} question{keep.length > 1 ? "s" : ""} au quiz
          </Button>
        </Stack>
      )}
    </Stack>
  )
}

export default AiGeneratorPanel
