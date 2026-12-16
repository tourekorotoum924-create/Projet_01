import { useEffect, useRef } from "react"
import { Link as RouterLink, useSearchParams } from "react-router-dom"
import { Alert, Button, Heading, Spinner, Stack } from "@chakra-ui/react"
import { useVerifyEmailMutation } from "../authApi"

const VerifyEmailPage = () => {
  const [params] = useSearchParams()
  const token = params.get("token") ?? ""
  const [verifyEmail, { isSuccess, isError, isLoading }] = useVerifyEmailMutation()

  // Le lien ne sert qu'une fois : en mode développement React exécute les effets deux fois,
  // la seconde requête échouerait et masquerait le succès de la première.
  const called = useRef(false)
  useEffect(() => {
    if (!token || called.current) return
    called.current = true
    verifyEmail({ token })
  }, [token, verifyEmail])

  return (
    <Stack gap="6" maxW="md" mx="auto">
      <Heading as="h2" size="2xl">
        Vérification de l'adresse e-mail
      </Heading>

      {(isLoading || (!isSuccess && !isError && token)) && <Spinner />}

      {isSuccess && (
        <Alert.Root status="success">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>Adresse confirmée</Alert.Title>
            <Alert.Description>Merci, votre adresse e-mail est vérifiée.</Alert.Description>
          </Alert.Content>
        </Alert.Root>
      )}

      {(isError || !token) && (
        <Alert.Root status="error">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>Lien invalide ou expiré</Alert.Title>
            <Alert.Description>
              Connectez-vous, puis demandez un nouvel e-mail de confirmation depuis le bandeau en haut de la page.
            </Alert.Description>
          </Alert.Content>
        </Alert.Root>
      )}

      <Button asChild alignSelf="start">
        <RouterLink to="/courses">Voir les cours</RouterLink>
      </Button>
    </Stack>
  )
}

export default VerifyEmailPage
