import { Link as RouterLink, useParams } from "react-router-dom"
import { Button, Heading, Stack, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import PageLoader from "../../../components/common/PageLoader"
import { useAnswerParentLinkMutation, useGetParentLinkQuery } from "../parentsApi"

/**
 * Page ouverte par le parent depuis le SMS, sans compte : /p/o/<jeton> pour accepter, /p/s/<jeton> pour arrêter.
 * Rien ne change à l'ouverture : il faut cliquer (les aperçus de liens des messageries ne déclenchent rien).
 */
const ParentLinkPage = ({ action }: { action: "confirm" | "stop" }) => {
  const { token = "" } = useParams()
  const info = useGetParentLinkQuery(token)
  const [answer, result] = useAnswerParentLinkMutation()

  if (info.isLoading) return <PageLoader />
  if (!info.data) return <ErrorAlert error={info.error} title="Lien invalide ou expiré" />

  const status = result.data?.status ?? info.data.status
  const student = info.data.student

  return (
    <Stack gap="5" maxW="lg" mx="auto" py="8">
      <Heading as="h2" size="xl">
        Bilan de {student} sur Sira Mathlab
      </Heading>
      <ErrorAlert error={result.error} />

      {status === "active" && (
        <Text>
          C'est activé : vous recevrez chaque dimanche soir un SMS avec le bilan de la semaine de {student}. Chaque
          SMS contient un lien pour arrêter.
        </Text>
      )}
      {status === "stopped" && <Text>Vous ne recevrez plus de bilan. Merci et à bientôt.</Text>}

      {action === "confirm" && status === "pending" && (
        <>
          <Text>
            {student} souhaite vous envoyer chaque dimanche un court bilan de ses mathématiques : leçons faites,
            quiz réussis, progression et chapitres à retravailler.
          </Text>
          <Button loading={result.isLoading} onClick={() => answer({ token, action: "confirm" })}>
            J'accepte de recevoir le bilan
          </Button>
        </>
      )}
      {action === "stop" && status !== "stopped" && (
        <>
          <Text>Vous ne souhaitez plus recevoir le bilan hebdomadaire de {student} ?</Text>
          <Button colorPalette="red" loading={result.isLoading} onClick={() => answer({ token, action: "stop" })}>
            Arrêter les SMS
          </Button>
        </>
      )}
      {action === "confirm" && status === "stopped" && (
        <Button variant="outline" onClick={() => answer({ token, action: "confirm" })}>
          Réactiver le bilan
        </Button>
      )}

      <Button asChild variant="ghost" alignSelf="start" size="sm">
        <RouterLink to="/">Découvrir Sira Mathlab</RouterLink>
      </Button>
    </Stack>
  )
}

export default ParentLinkPage
