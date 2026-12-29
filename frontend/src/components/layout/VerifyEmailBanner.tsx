import { useState } from "react"
import { Button, CloseButton, Flex, Text } from "@chakra-ui/react"
import { useResendVerificationMutation } from "../../features/auth/authApi"
import { useCurrentUser } from "../../hooks/useCurrentUser"

const HIDDEN_KEY = "sira:verify-email-hidden"

const readHidden = (): boolean => {
  try {
    return sessionStorage.getItem(HIDDEN_KEY) === "1"
  } catch {
    return false
  }
}

/**
 * Rappel tant que l'adresse e-mail n'est pas confirmée : une seule ligne, que l'on peut fermer
 * (il revient à la prochaine ouverture du site), pour ne pas manger le quart d'un écran de téléphone.
 */
const VerifyEmailBanner = () => {
  const { user } = useCurrentUser()
  const [resend, { isLoading, isSuccess, isError }] = useResendVerificationMutation()
  const [hidden, setHidden] = useState(readHidden)

  // Compte créé avec un numéro de téléphone : pas d'adresse à confirmer
  if (!user || !user.email || user.isVerified || hidden) return null

  const hide = () => {
    setHidden(true)
    try {
      sessionStorage.setItem(HIDDEN_KEY, "1")
    } catch {
      /* ignoré */
    }
  }

  return (
    <Flex
      role="status"
      bg="blue.subtle"
      color="blue.fg"
      px="4"
      py="1.5"
      gap="2"
      align="center"
      wrap="wrap"
      fontSize="sm"
    >
      <Text flex="1" minW="0">
        {isSuccess
          ? "E-mail envoyé : ouvre le lien qu'il contient."
          : isError
            ? "Envoi impossible pour le moment : réessaie dans quelques minutes."
            : "Confirme ton adresse e-mail grâce au lien reçu."}
      </Text>
      {!isSuccess && (
        <Button size="xs" variant="plain" textDecoration="underline" loading={isLoading} onClick={() => resend()}>
          Renvoyer
        </Button>
      )}
      <CloseButton size="xs" aria-label="Masquer ce rappel" onClick={hide} />
    </Flex>
  )
}

export default VerifyEmailBanner
