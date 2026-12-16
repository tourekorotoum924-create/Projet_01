import { useState, type FormEvent } from "react"
import { Link as RouterLink, useSearchParams } from "react-router-dom"
import { Alert, Button, Field, Heading, Input, Stack } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import { useResetPasswordMutation } from "../authApi"
import { getPasswordError } from "../passwordRules"

const ResetPasswordPage = () => {
  const [params] = useSearchParams()
  const token = params.get("token") ?? ""

  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const [resetPassword, { isLoading, isSuccess, error }] = useResetPasswordMutation()

  const passwordError = password ? getPasswordError(password) : null
  const mismatch = confirm !== "" && confirm !== password

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (getPasswordError(password) || password !== confirm) return
    try {
      await resetPassword({ token, password }).unwrap()
    } catch {
      // Affiché via ErrorAlert (lien expiré ou déjà utilisé)
    }
  }

  if (!token) {
    return (
      <Stack gap="4" maxW="md" mx="auto">
        <Alert.Root status="error">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>Lien incomplet</Alert.Title>
            <Alert.Description>Ouvrez le lien tel qu'il figure dans l'e-mail, ou refaites une demande.</Alert.Description>
          </Alert.Content>
        </Alert.Root>
        <Button asChild alignSelf="start">
          <RouterLink to="/forgot-password">Nouvelle demande</RouterLink>
        </Button>
      </Stack>
    )
  }

  return (
    <Stack gap="6" maxW="md" mx="auto">
      <Heading as="h2" size="2xl">
        Nouveau mot de passe
      </Heading>

      {isSuccess ? (
        <Stack gap="4">
          <Alert.Root status="success">
            <Alert.Indicator />
            <Alert.Content>
              <Alert.Title>Mot de passe modifié</Alert.Title>
              <Alert.Description>Vous avez été déconnecté partout. Connectez-vous avec le nouveau mot de passe.</Alert.Description>
            </Alert.Content>
          </Alert.Root>
          <Button asChild alignSelf="start">
            <RouterLink to="/login">Se connecter</RouterLink>
          </Button>
        </Stack>
      ) : (
        <form onSubmit={handleSubmit}>
          <Stack gap="4">
            <ErrorAlert error={error} title="Réinitialisation impossible" />
            <Field.Root required invalid={passwordError !== null}>
              <Field.Label>Nouveau mot de passe</Field.Label>
              <Input type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
              {passwordError ? (
                <Field.ErrorText>{passwordError}</Field.ErrorText>
              ) : (
                <Field.HelperText>8 caractères minimum, avec majuscule, minuscule, chiffre et caractère spécial.</Field.HelperText>
              )}
            </Field.Root>
            <Field.Root required invalid={mismatch}>
              <Field.Label>Confirmer le mot de passe</Field.Label>
              <Input type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
              {mismatch && <Field.ErrorText>Les deux mots de passe sont différents.</Field.ErrorText>}
            </Field.Root>
            <Button type="submit" loading={isLoading} disabled={!password || passwordError !== null || password !== confirm}>
              Enregistrer
            </Button>
          </Stack>
        </form>
      )}
    </Stack>
  )
}

export default ResetPasswordPage
