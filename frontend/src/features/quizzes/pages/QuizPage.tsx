import { useCallback, useState } from "react"
import { useParams } from "react-router-dom"
import { Alert, Button, Heading, Stack, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import PageLoader from "../../../components/common/PageLoader"
import { useGetMyEnrollmentsQuery } from "../../enrollments/enrollmentsApi"
import { useGetQuizStatusQuery, useStartAttemptMutation, useSubmitAttemptMutation } from "../attemptsApi"
import QuizCorrection from "../components/QuizCorrection"
import QuizPlayer from "../components/QuizPlayer"
import RedoMistakesButton from "../components/RedoMistakesButton"
import QuizTimer from "../components/QuizTimer"
import { useGetQuestionsQuery, useGetQuizQuery } from "../quizzesApi"
import { useGetRemediationQuery } from "../../remediation/remediationApi"
import { planForQuiz } from "../../remediation/steps"
import { quizHeading } from "../quizHeading"
import type { AttemptStart } from "../types"
import BackLink from "../../../components/common/BackLink"

// 12,5 % et non 12.5 %
const pct = (value: number | null | undefined) => `${(value ?? 0).toLocaleString("fr-FR")} %`

interface RunningAttempt {
  data: AttemptStart
  receivedAt: number
}

const QuizPage = () => {
  const { courseId = "", quizId = "" } = useParams()
  const quiz = useGetQuizQuery(quizId)
  const questions = useGetQuestionsQuery(quizId)
  const enrollments = useGetMyEnrollmentsQuery()
  const [startAttempt, start] = useStartAttemptMutation()
  const [submitAttempt, submission] = useSubmitAttemptMutation()

  const [running, setRunning] = useState<RunningAttempt | null>(null)
  const [timeIsUp, setTimeIsUp] = useState(false)

  const onExpire = useCallback(() => setTimeIsUp(true), [])
  // Le backend rattache chaque tentative à une inscription
  const enrollment = enrollments.data?.find((e) => e.courseId === courseId)
  // Où en est l'élève, dès l'ouverture : dernier score, tentatives restantes, entraînement à faire
  const status = useGetQuizStatusQuery(
    { quizId, enrollmentId: enrollment?.id ?? "" },
    { skip: !enrollment, refetchOnMountOrArgChange: true },
  )
  // Des erreurs déjà commises : le parcours de remédiation du chapitre (recalculé par le serveur)
  const remediation = useGetRemediationQuery(undefined, {
    skip: !submission.data && !status.data?.attemptsUsed,
  })

  if (quiz.isLoading || questions.isLoading || enrollments.isLoading || status.isLoading) return <PageLoader />
  if (!quiz.data) return <ErrorAlert error={quiz.error} title="Quiz introuvable" />

  const result = submission.data
  const timed = Boolean(quiz.data.timeLimit)

  const handleStart = async () => {
    if (!enrollment) return
    try {
      const data = await startAttempt({ quizId, enrollmentId: enrollment.id }).unwrap()
      setTimeIsUp(false)
      setRunning({ data, receivedAt: Date.now() })
    } catch {
      // Affiché via ErrorAlert (tentatives épuisées, abonnement expiré...)
    }
  }

  const handleSubmit = async (answers: Parameters<typeof submitAttempt>[0]["answers"]) => {
    if (!enrollment) return
    try {
      await submitAttempt({ quizId, enrollmentId: enrollment.id, answers }).unwrap()
      // La tentative suivante tire de nouvelles questions : on recharge le tirage
      questions.refetch()
    } catch {
      // Affiché via ErrorAlert (temps dépassé, par exemple)
    } finally {
      // Un quiz chronométré se relance explicitement : chaque tentative a son propre départ
      if (timed) setRunning(null)
    }
  }

  // Plus de tentative : le quiz ne se rejoue qu'après l'entraînement (ou une tentative rendue par l'enseignant).
  // Juste après un envoi, la correction fait foi ; sinon l'état lu à l'ouverture.
  const exhausted = Boolean(
    (result && !result.passed && result.attemptsUsed >= result.attemptsAllowed && !status.data?.practiceReady) ||
      (!result && status.data?.exhausted),
  )
  const heading = quizHeading(quiz.data.title, quiz.data.description ?? "")
  const plan = planForQuiz(remediation.data?.chapters ?? [], quizId)
  // L'élève revient sur un quiz déjà tenté : on lui rappelle où il en est
  const back = !result && status.data && status.data.attemptsUsed > 0 ? status.data : null
  const showPlayer = Boolean(enrollment && questions.data && (!timed || running) && !exhausted)

  return (
    <Stack gap="6" maxW="3xl" mx="auto">
      <BackLink to={`/courses/${courseId}`}>Retour au cours</BackLink>

      <Stack gap="1">
        {heading.eyebrow && (
          <Text fontSize="sm" color="fg.muted">
            {heading.eyebrow}
          </Text>
        )}
        <Heading as="h2" size="2xl">
          {heading.title}
        </Heading>
      </Stack>
      {heading.description && <Text color="fg.muted">{heading.description}</Text>}
      <Text fontSize="sm">
        Score minimum pour réussir : {quiz.data.passingScore} % · {quiz.data.maxAttempts}{" "}
        tentative{quiz.data.maxAttempts > 1 ? "s" : ""} maximum
        {quiz.data.questionsPerAttempt
          ? ` · ${quiz.data.questionsPerAttempt} questions tirées au hasard, nouvelles à chaque tentative`
          : ""}
        {quiz.data.timeLimit ? ` · Durée : ${quiz.data.timeLimit} min` : ""}
      </Text>

      {!enrollment && (
        <Alert.Root status="warning">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>Inscription requise</Alert.Title>
            <Alert.Description>Inscris-toi à ce cours pour passer le quiz.</Alert.Description>
          </Alert.Content>
        </Alert.Root>
      )}

      {back && (
        <Alert.Root status={back.passed ? "success" : back.exhausted ? "warning" : back.practiceReady ? "success" : "info"}>
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>
              {back.passed
                ? `Quiz réussi : meilleur score ${pct(back.bestPercentage)}`
                : back.practiceReady
                  ? "Entraînement terminé : une nouvelle tentative est disponible"
                  : `Dernière tentative : ${pct(back.lastPercentage)}`}
            </Alert.Title>
            <Alert.Description>
              Tentatives utilisées : {back.attemptsUsed} sur {back.attemptsAllowed}.
              {back.passed
                ? back.exhausted
                  ? ""
                  : " Tu peux le refaire pour t'entraîner."
                : back.exhausted
                  ? " Tu as utilisé toutes tes tentatives. Refais juste tes erreurs, sans note : une nouvelle tentative s'ouvre dès qu'elles sont toutes réussies."
                  : back.practiceReady
                    ? ""
                    : " Avant de réessayer, refais tes erreurs sans note : c'est le meilleur moyen de progresser."}
            </Alert.Description>
            {plan && !back.practiceReady && <RedoMistakesButton plan={plan} urgent={!back.passed} />}
          </Alert.Content>
        </Alert.Root>
      )}

      <ErrorAlert error={questions.error} />
      <ErrorAlert error={start.error} title="Impossible de démarrer le quiz" />
      <ErrorAlert error={submission.error} title="Envoi impossible" />

      {result && (
        <Alert.Root status={result.passed ? "success" : "warning"}>
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>{result.passed ? "Quiz réussi" : "Quiz non validé"}</Alert.Title>
            <Alert.Description>
              Score : {result.score} / {result.maxScore} points ({pct(result.percentage)}). Tentatives
              utilisées : {result.attemptsUsed} sur {result.attemptsAllowed}.
              {!result.passed &&
                (exhausted
                  ? " Tu as utilisé toutes tes tentatives : refais juste tes erreurs, sans note, pour en débloquer une."
                  : " Regarde la correction ci-dessous, puis réessaie.")}
            </Alert.Description>
            {plan && <RedoMistakesButton plan={plan} urgent={!result.passed} />}
          </Alert.Content>
        </Alert.Root>
      )}

      {result && <QuizCorrection corrections={result.corrections ?? []} passed={result.passed} />}

      {/* Quiz chronométré : le chronomètre ne démarre qu'au clic, et continue si on quitte la page */}
      {timed && !running && enrollment && !exhausted && (
        <Stack gap="3" borderWidth="1px" borderRadius="md" p="5">
          <Text>
            Ce quiz est chronométré : tu disposes de <strong>{quiz.data.timeLimit} minutes</strong> à partir
            du moment où tu cliques. Le temps continue de s'écouler si tu quittes la page, et une réponse
            envoyée après l'heure limite est refusée.
          </Text>
          <Button alignSelf="start" loading={start.isLoading} onClick={handleStart}>
            {result ? "Nouvelle tentative" : "Commencer le quiz"}
          </Button>
        </Stack>
      )}

      {running?.data.deadline && (
        <QuizTimer
          deadline={running.data.deadline}
          serverTime={running.data.serverTime}
          receivedAt={running.receivedAt}
          onExpire={onExpire}
        />
      )}

      {showPlayer && questions.data && (
        <QuizPlayer
          // Réinitialise les réponses à chaque nouvelle tentative
          key={running?.data.attemptId ?? (result ? `done-${submission.requestId}` : "initial")}
          quizId={quizId}
          questions={questions.data}
          isSubmitting={submission.isLoading}
          forceSubmit={timeIsUp}
          onSubmit={handleSubmit}
        />
      )}
    </Stack>
  )
}

export default QuizPage
