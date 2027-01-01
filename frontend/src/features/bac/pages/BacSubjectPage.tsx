import { useEffect, useMemo, useState } from "react"
import { Link as RouterLink, useParams, useSearchParams } from "react-router-dom"
import { Alert, Badge, Box, Button, Container, Heading, HStack, Stack, Text } from "@chakra-ui/react"
import BackLink from "../../../components/common/BackLink"
import ErrorAlert from "../../../components/common/ErrorAlert"
import { useAbandonBacExamMutation, useEndBacExamMutation, useFinishBacExamMutation, useGetBacExamQuery, useGetBacSubjectQuery, useStartBacExamMutation } from "../bacApi"
import SubjectView from "../components/SubjectView"
import type { BacExam, BacSubject } from "../types"

const fr = (v: number) => v.toLocaleString("fr-FR")

/** Temps restant, rafraîchi chaque seconde : « 3 h 12 min 05 s ». */
function useRemaining(deadline: string | undefined) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    if (!deadline) return
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [deadline])
  return deadline ? new Date(deadline).getTime() - now : 0
}

const clock = (ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000))
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  return `${h} h ${String(m).padStart(2, "0")} min ${String(s % 60).padStart(2, "0")} s`
}

function ExamMode({ subject, exam }: { subject: BacSubject; exam: BacExam | null }) {
  const [start, { isLoading: starting }] = useStartBacExamMutation()
  const [finish, { data: result, isLoading: saving }] = useFinishBacExamMutation()
  const [abandon] = useAbandonBacExamMutation()
  const [end, { isLoading: ending, error: endError }] = useEndBacExamMutation()
  const [confirmEnd, setConfirmEnd] = useState(false)
  const [confirmAbandon, setConfirmAbandon] = useState(false)
  const [scores, setScores] = useState<Record<string, number>>({})
  const remaining = useRemaining(exam?.deadline)
  const total = useMemo(() => Object.values(scores).reduce((a, b) => a + b, 0), [scores])
  const over = Boolean(exam) && remaining <= 0

  if (result) {
    return (
      <Stack gap="4" align="start">
        <Alert.Root status="success" borderRadius="md">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>Ta note : {fr(result.total ?? 0)} / 20</Alert.Title>
            <Alert.Description>
              {result.late ? `Copie rendue après les ${subject.durationMin / 60} heures : en conditions réelles, elle n'aurait pas été entièrement prise en compte. ` : ""}
              Repasse les questions ratées en mode travail, avec les indices.
            </Alert.Description>
          </Alert.Content>
        </Alert.Root>
        <Button asChild minH="11" colorPalette="teal">
          <RouterLink to={`/sujets-bac/${subject.id}`}>Retravailler ce sujet</RouterLink>
        </Button>
      </Stack>
    )
  }

  if (!exam) {
    return (
      <Stack gap="4" align="start">
        <Alert.Root status="info" borderRadius="md">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>En conditions réelles</Alert.Title>
            <Alert.Description>
              Tu as {subject.durationMin / 60} heures. Le chronomètre démarre maintenant et continue même si tu fermes la page. Pas d'indice ni de corrigé
              pendant l'épreuve : rédige sur ta feuille, calculatrice autorisée. À la fin, tu notes ta copie avec le corrigé et le barème.
            </Alert.Description>
          </Alert.Content>
        </Alert.Root>
        <Button minH="11" colorPalette="teal" loading={starting} onClick={() => start(subject.id)}>
          Commencer l'examen
        </Button>
      </Stack>
    )
  }

  const abandonAction = (
    <HStack>
      {confirmAbandon ? (
        <>
          <Text fontSize="sm">Abandonner sans note ?</Text>
          <Button size="sm" minH="11" colorPalette="red" variant="outline" onClick={() => abandon(subject.id)}>
            Oui, abandonner
          </Button>
          <Button size="sm" minH="11" variant="ghost" onClick={() => setConfirmAbandon(false)}>
            Annuler
          </Button>
        </>
      ) : (
        <Button size="sm" minH="11" variant="ghost" onClick={() => setConfirmAbandon(true)}>
          Abandonner l'examen
        </Button>
      )}
    </HStack>
  )

  if (exam.endedAt) {
    return (
      <Stack gap="5">
        <Text>Compare ta copie au corrigé et choisis ta note pour chaque question. Sois honnête : c'est ta préparation qui compte.</Text>
        <SubjectView subject={subject} mode="grade" scores={scores} onScore={(k, v) => setScores((s) => ({ ...s, [k]: v }))} />
        {abandonAction}
        <Box position="sticky" bottom="0" bg="bg" borderTopWidth="1px" py="3" zIndex="docked">
          <HStack justify="space-between" gap="3" wrap="wrap">
            <Text fontWeight="semibold">Total : {fr(total)} / 20</Text>
            <Button minH="11" colorPalette="teal" loading={saving} onClick={() => finish({ id: subject.id, scores })}>
              Enregistrer ma note
            </Button>
          </HStack>
        </Box>
      </Stack>
    )
  }

  return (
    <Stack gap="5">
      <Box position="sticky" top="0" bg="bg" borderBottomWidth="1px" py="2" zIndex="docked">
        <HStack justify="space-between" gap="3" wrap="wrap">
          <Text fontWeight="semibold" color={over ? "fg.error" : remaining < 15 * 60_000 ? "orange.fg" : undefined} aria-live="polite">
            {over ? "Temps écoulé : pose ton stylo." : `Temps restant : ${clock(remaining)}`}
          </Text>
          {confirmEnd ? (
            <HStack gap="2" wrap="wrap">
              <Text fontSize="sm">Rendre ta copie ? Le corrigé va s'afficher.</Text>
              <Button size="sm" minH="11" colorPalette="teal" loading={ending} onClick={() => end(subject.id)}>
                Oui, rendre ma copie
              </Button>
              <Button size="sm" minH="11" variant="ghost" onClick={() => setConfirmEnd(false)}>
                Continuer l'examen
              </Button>
            </HStack>
          ) : (
            <Button
              size="sm"
              minH="11"
              colorPalette="teal"
              loading={ending}
              // Temps écoulé : rien à confirmer
              onClick={() => (over ? end(subject.id) : setConfirmEnd(true))}
            >
              J'ai fini : corriger ma copie
            </Button>
          )}
        </HStack>
        <ErrorAlert error={endError} title="Copie non rendue : réessaie" />
      </Box>
      <SubjectView subject={subject} mode="exam" />
      {abandonAction}
    </Stack>
  )
}

export default function BacSubjectPage() {
  const { subjectId = "" } = useParams()
  const [params] = useSearchParams()
  const examMode = params.get("mode") === "examen"
  const { data: subject, error, isLoading } = useGetBacSubjectQuery(subjectId)
  const { data: examData, isLoading: examLoading } = useGetBacExamQuery(subjectId, { skip: !examMode })
  const status = error && "status" in error ? error.status : null

  return (
    <Container maxW="3xl" py={{ base: "6", md: "8" }}>
      <Stack gap="5">
        <BackLink to="/sujets-bac">Tous les sujets</BackLink>
        {isLoading && <Text color="fg.muted">Chargement du sujet…</Text>}
        {status === 402 && (
          <Alert.Root status="info" borderRadius="md">
            <Alert.Indicator />
            <Alert.Content>
              <Alert.Title>Sujet réservé</Alert.Title>
              <Alert.Description>Ce sujet fait partie de la banque de sujets de bac.</Alert.Description>
              <Button asChild size="sm" mt="2" minH="11" colorPalette="teal">
                <RouterLink to="/sujets-bac">Voir comment y accéder</RouterLink>
              </Button>
            </Alert.Content>
          </Alert.Root>
        )}
        {status === 404 && <Text>Ce sujet n'existe pas.</Text>}
        {error && status !== 402 && status !== 404 && <Text color="fg.error">Impossible de charger le sujet. Vérifie ta connexion.</Text>}

        {subject && (
          <>
            <Stack gap="2">
              <HStack gap="2" wrap="wrap">
                <Text fontSize="sm" color="fg.muted">
                  Sujet n° {subject.number} · durée {subject.durationMin / 60} h · noté sur 20
                </Text>
                {examMode && <Badge colorPalette="orange">Mode examen</Badge>}
              </HStack>
              <Heading size="xl">{subject.title}</Heading>
              {!examMode && (
                <HStack gap="2" wrap="wrap">
                  <Button asChild size="sm" minH="11" variant="outline">
                    <RouterLink to={`/sujets-bac/${subject.id}?mode=examen`}>Passer en mode examen</RouterLink>
                  </Button>
                  <Button asChild size="sm" minH="11" variant="ghost">
                    <RouterLink to={`/sujets-bac/${subject.id}/imprimer`}>Imprimer le sujet</RouterLink>
                  </Button>
                  <Button asChild size="sm" minH="11" variant="ghost">
                    <RouterLink to={`/sujets-bac/${subject.id}/imprimer?corrige=1`}>Imprimer avec le corrigé</RouterLink>
                  </Button>
                </HStack>
              )}
            </Stack>
            {examMode ? (
              examLoading ? (
                <Text color="fg.muted">Chargement…</Text>
              ) : (
                <ExamMode subject={subject} exam={examData?.exam ?? null} />
              )
            ) : (
              <SubjectView subject={subject} mode="study" />
            )}
          </>
        )}
      </Stack>
    </Container>
  )
}
