import { Alert, Button } from "@chakra-ui/react"
import { useResendVerificationMutation } from "../../features/auth/authApi"
import { useCurrentUser } from "../../hooks/useCurrentUser"

/** Rappel affiché tant que l'adresse e-mail de la personne connectée n'est pas confirmée. */
const VerifyEmailBanner = () => {
  const { user } = useCurrentUser()
  const [resend, { isLoading, isSuccess, isError }] = useResendVerificationMutation()

  // Compte créé avec un numéro de téléphone : pas d'adresse à confirmer
  if (!user || !user.email || user.isVerified) return null

  return (
    <Alert.Root status="info" borderRadius="0">
      <Alert.Indicator />
      <Alert.Content>
        <Alert.Title>Confirmez votre adresse e-mail</Alert.Title>
        <Alert.Description>
          {isSuccess
            ? "E-mail envoyé : ouvrez le lien qu'il contient."
            : isError
              ? "Envoi impossible pour le moment. Réessayez dans quelques minutes."
              : `Un lien de confirmation a été envoyé à ${user.email}.`}
        </Alert.Description>
      </Alert.Content>
      {!isSuccess && (
        <Button size="sm" variant="outline" loading={isLoading} onClick={() => resend()}>
          Renvoyer l'e-mail
        </Button>
      )}
    </Alert.Root>
  )
}

export default VerifyEmailBanner
