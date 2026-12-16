import { useState, type FormEvent } from "react"
import { Link as RouterLink } from "react-router-dom"
import { Alert, Button, Field, Heading, Input, Link, Stack, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import { useForgotPasswordMutation } from "../authApi"

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState("")
  const [forgotPassword, { isLoading, isSuccess, error }] = useForgotPasswordMutation()

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    try {
      await forgotPassword({ email }).unwrap()
    } catch {
      // Affiché via ErrorAlert
    }
  }

  return (
    <Stack gap="6" maxW="md" mx="auto">
      <Heading as="h2" size="2xl">
        Mot de passe oublié
      </Heading>

      {isSuccess ? (
        <Alert.Root status="success">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>Vérifiez votre boîte mail</Alert.Title>
            <Alert.Description>
              Si un compte existe pour cette adresse, un e-mail contenant un lien de réinitialisation
              vient d'être envoyé. Le lien est valable une heure.
            </Alert.Description>
          </Alert.Content>
        </Alert.Root>
      ) : (
        <form onSubmit={handleSubmit}>
          <Stack gap="4">
            <Text color="fg.muted">
              Saisissez l'adresse de votre compte : nous vous enverrons un lien pour choisir un nouveau mot de passe.
            </Text>
            <ErrorAlert error={error} title="Demande impossible" />
            <Field.Root required>
              <Field.Label>Adresse e-mail</Field.Label>
              <Input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </Field.Root>
            <Button type="submit" loading={isLoading}>
              Envoyer le lien
            </Button>
          </Stack>
        </form>
      )}

      <Link asChild fontSize="sm">
        <RouterLink to="/login">Retour à la connexion</RouterLink>
      </Link>
    </Stack>
  )
}

export default ForgotPasswordPage
