import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { MathText } from "../../lessons/components/RichContent"
import { Button, RadioGroup, Stack, Text } from "@chakra-ui/react"
import QuestionDraft from "../../drafts/components/QuestionDraft"
import NumberAnswer from "./NumberAnswer"
import { useGetMyQuizDraftsQuery } from "../../drafts/draftsApi"
import type { AnswerDto, Question } from "../types"

interface Props {
  quizId: string
  questions: Question[]
  isSubmitting?: boolean
  /** Passe à true quand le temps est écoulé : les réponses données sont envoyées d'office. */
  forceSubmit?: boolean
  onSubmit: (answers: AnswerDto[]) => void
}

// Le backend n'accepte qu'une réponse par question (correct_answer: str)
const QuizPlayer = ({ quizId, questions, isSubmitting, forceSubmit, onSubmit }: Props) => {
  // questionId -> texte de l'option choisie
  const [selected, setSelected] = useState<Record<string, string>>({})

  // Brouillons : ceux déjà enregistrés, et de quoi forcer leur envoi avant la remise
  const drafts = useGetMyQuizDraftsQuery(quizId)
  const draftByQuestion = useMemo(
    () => new Map((drafts.data ?? []).map((d) => [d.questionId, d])),
    [drafts.data]
  )
  const vidages = useRef(new Set<() => Promise<void>>())
  const enregistrerVidage = useCallback((vider: () => Promise<void>) => {
    vidages.current.add(vider)
    return () => {
      vidages.current.delete(vider)
    }
  }, [])
  const [flushing, setFlushing] = useState(false)

  const sorted = questions.filter((q) => q.active).sort((a, b) => a.order - b.order)
  // Une réponse numérique vide ne compte pas comme donnée
  const answered = (id: string) => (selected[id] ?? "").trim() !== ""
  const allAnswered = sorted.every((q) => answered(q.id))

  // Seules les questions répondues sont envoyées ; le serveur compte les autres comme fausses
  const answers = () =>
    sorted
      .filter((q) => answered(q.id))
      .map((q) => ({ questionId: q.id, selectedAnswer: selected[q.id].trim() }))

  // Les brouillons sont envoyés d'abord : le serveur les fige avec les réponses pour l'enseignant.
  // On n'attend pas plus de 4 s : un réseau lent ne doit pas bloquer la remise.
  const send = async () => {
    setFlushing(true)
    const envois = Promise.allSettled([...vidages.current].map((vider) => vider()))
    await Promise.race([envois, new Promise((resolve) => window.setTimeout(resolve, 4000))])
    setFlushing(false)
    onSubmit(answers())
  }

  useEffect(() => {
    if (!forceSubmit) return
    // Temps écoulé : on remet tout de suite (le délai de grâce est court), les brouillons partent en parallèle
    vidages.current.forEach((vider) => void vider())
    onSubmit(answers())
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

{q.kind === "number" ? (
            <NumberAnswer
              value={selected[q.id] ?? ""}
              onChange={(value) => setSelected((prev) => ({ ...prev, [q.id]: value }))}
            />
          ) : (
            <RadioGroup.Root
              value={selected[q.id] ?? ""}
              onValueChange={(e) => {
                const value = e.value
                if (value) setSelected((prev) => ({ ...prev, [q.id]: value }))
              }}
            >
              <Stack gap="2">
                {q.options.map((option) => (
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

          <QuestionDraft
            quizId={quizId}
            questionId={q.id}
            enonce={q.question}
            serveur={drafts.isLoading ? undefined : (draftByQuestion.get(q.id) ?? null)}
            enregistrerVidage={enregistrerVidage}
          />
        </Stack>
      ))}

      <Button alignSelf="start" disabled={!allAnswered} loading={isSubmitting || flushing} onClick={() => void send()}>
        Envoyer mes réponses
      </Button>
    </Stack>
  )
}

export default QuizPlayer
