import { useState } from "react"
import { Badge, Box, Button, Heading, HStack, NativeSelect, Stack, Text } from "@chakra-ui/react"
import { MathText } from "../../lessons/components/RichContent"
import { questionKey, type BacQuestion, type BacSubject } from "../types"
import { AnswerCheck, HintLadder } from "./QuestionTools"

/**
 * Un sujet, selon le mode :
 * - travail : indices, vérification des réponses, corrigé à afficher question par question ;
 * - examen : l'énoncé seul ;
 * - correction : corrigé affiché et note de chaque question (auto-évaluation avec le barème) ;
 * - impression : énoncé, puis, si demandé, tout le corrigé à partir d'une nouvelle page.
 */
export type SubjectMode = "study" | "exam" | "grade" | "print"

const pts = (p: number) => `${String(p).replace(".", ",")} pt${p > 1 ? "s" : ""}`

/** Notes possibles d'une question : de 0 au barème, par quart de point. */
const steps = (max: number) => Array.from({ length: Math.round(max * 4) + 1 }, (_, i) => i / 4)

function Solution({ text }: { text: string }) {
  return (
    <Box borderLeftWidth="3px" borderColor="green.solid" bg="bg.subtle" px="3" py="2" borderRadius="sm" whiteSpace="pre-wrap" fontSize="sm">
      <Text fontWeight="semibold" mb="1" fontSize="xs" color="green.fg">
        Corrigé
      </Text>
      <MathText text={text} />
    </Box>
  )
}

function StudyTools({ q }: { q: BacQuestion }) {
  const [open, setOpen] = useState(false)
  return (
    <Stack gap="2">
      {q.hints && q.hints.length > 0 && <HintLadder hints={q.hints} />}
      {q.answer && <AnswerCheck answer={q.answer} exact={q.exact} />}
      {open ? (
        <Solution text={q.solution} />
      ) : (
        <Button size="xs" variant="outline" alignSelf="start" minH="9" onClick={() => setOpen(true)}>
          Voir le corrigé
        </Button>
      )}
    </Stack>
  )
}

interface Props {
  subject: BacSubject
  mode: SubjectMode
  /** impression : corrigé complet après l'énoncé */
  withSolutions?: boolean
  scores?: Record<string, number>
  onScore?: (key: string, value: number) => void
}

export default function SubjectView({ subject, mode, withSolutions = false, scores = {}, onScore }: Props) {
  return (
    <Stack gap="6">
      {subject.parts.map((part, pi) => (
        <Stack key={pi} as="section" gap="3" className="bac-part">
          <HStack justify="space-between" align="baseline" gap="3" wrap="wrap">
            <Heading as="h2" size="md">
              {part.title}
            </Heading>
            <Badge variant="subtle" colorPalette="purple">
              {pts(part.points)}
            </Badge>
          </HStack>
          <Box whiteSpace="pre-wrap">
            <MathText text={part.intro} />
          </Box>
          {part.questions.map((q, qi) => {
            const key = questionKey(pi, q)
            return (
              <Stack key={key} gap="2" className="bac-question">
                {part.sections?.[qi] && (
                  <Heading as="h3" size="sm" color="teal.fg" mt="2">
                    {part.sections[qi]}
                  </Heading>
                )}
                <Box>
                  <Text as="span" fontWeight="bold">
                    {q.n}.{" "}
                  </Text>
                  <MathText text={q.text} />{" "}
                  <Text as="span" fontSize="xs" color="fg.muted" whiteSpace="nowrap">
                    ({pts(q.points)})
                  </Text>
                </Box>
                {mode === "study" && <StudyTools q={q} />}
                {mode === "grade" && (
                  <Stack gap="2">
                    <Solution text={q.solution} />
                    <HStack gap="2">
                      <Text fontSize="sm">Ma note :</Text>
                      <NativeSelect.Root size="sm" width="auto">
                        <NativeSelect.Field
                          aria-label={`Note de la question ${part.title} ${q.n}`}
                          value={String(scores[key] ?? 0)}
                          onChange={(e) => onScore?.(key, Number(e.target.value))}
                        >
                          {steps(q.points).map((v) => (
                            <option key={v} value={v}>
                              {String(v).replace(".", ",")}
                            </option>
                          ))}
                        </NativeSelect.Field>
                        <NativeSelect.Indicator />
                      </NativeSelect.Root>
                      <Text fontSize="sm" color="fg.muted">
                        / {String(q.points).replace(".", ",")}
                      </Text>
                    </HStack>
                  </Stack>
                )}
              </Stack>
            )
          })}
        </Stack>
      ))}
      {mode === "print" && withSolutions && (
        <Stack gap="4" className="bac-solutions">
          <Heading as="h2" size="md">
            Corrigé
          </Heading>
          {subject.parts.map((part, pi) => (
            <Stack key={pi} gap="2">
              <Heading as="h3" size="sm">
                {part.title}
              </Heading>
              {part.questions.map((q) => (
                <Box key={q.n} whiteSpace="pre-wrap" className="bac-question">
                  <Text as="span" fontWeight="bold">
                    {q.n}.{" "}
                  </Text>
                  <MathText text={q.solution} />
                </Box>
              ))}
            </Stack>
          ))}
        </Stack>
      )}
    </Stack>
  )
}
