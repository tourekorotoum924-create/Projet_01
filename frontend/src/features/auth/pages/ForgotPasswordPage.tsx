import { useState, type FormEvent } from "react"
import { Link as RouterLink } from "react-router-dom"
import { Alert, Button, Field, Heading, Input, Link, Stack, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import {
  useForgotPasswordMutation,
  useForgotPasswordPhoneMutation,
  useResetPasswordPhoneMutation,
} from "../authApi"
import { ChampCodeSms, ChampTelephone, ChoixIdentifiant, lireChoix, type Identifiant } from "../components/PhoneFields"
import { getPasswordError } from "../passwordRules"

/** Par e-mail : un lien de réinitialisation. */
const ParEmail = () => {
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

  if (isSuccess) {
    return (
      <Alert.Root status="success">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>Vérifiez votre boîte mail</Alert.Title>
          <Alert.Description>
            Si un compte existe pour cette adresse, un e-mail contenant un lien de réinitialisation vient d'être
            envoyé. Le lien est valable une heure.
          </Alert.Description>
        </Alert.Content>
      </Alert.Root>
    )
  }

  return (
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
  )
}

/** Par téléphone : un code par SMS, puis le nouveau mot de passe. */
const ParTelephone = () => {
  const [phone, setPhone] = useState("")
  const [code, setCode] = useState("")
  const [password, setPassword] = useState("")
  const [etape, setEtape] = useState<"numero" | "code" | "fini">("numero")
  const [demander, demande] = useForgotPasswordPhoneMutation()
  const [reinitialiser, reinitialisation] = useResetPasswordPhoneMutation()
  const passwordError = password ? getPasswordError(password) : null

  const envoyer = async (e?: FormEvent) => {
    e?.preventDefault()
    try {
      await demander({ phone }).unwrap()
      setEtape("code")
    } catch {
      // Affiché via ErrorAlert
    }
  }

  const valider = async (e: FormEvent) => {
    e.preventDefault()
    if (getPasswordError(password)) return
    try {
      await reinitialiser({ phone, code, password }).unwrap()
      setEtape("fini")
    } catch {
      // Affiché via ErrorAlert
    }
  }

  if (etape === "fini") {
    return (
      <Alert.Root status="success">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>Mot de passe modifié</Alert.Title>
          <Alert.Description>Tu peux te connecter avec ton numéro et ton nouveau mot de passe.</Alert.Description>
        </Alert.Content>
      </Alert.Root>
    )
  }

  if (etape === "code") {
    return (
      <form onSubmit={valider}>
        <Stack gap="4">
          <Text color="fg.muted">
            Si un compte utilise ce numéro, tu vas recevoir un code par SMS. Saisis-le avec ton nouveau mot de passe.
          </Text>
          <ErrorAlert error={reinitialisation.error ?? demande.error} title="Modification impossible" />
          <ChampCodeSms
            valeur={code}
            onChange={setCode}
            onRenvoyer={() => demander({ phone }).unwrap().catch(() => undefined)}
            renvoiEnCours={demande.isLoading}
          />
          <Field.Root required invalid={passwordError !== null}>
            <Field.Label>Nouveau mot de passe</Field.Label>
            <Input
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {passwordError ? (
              <Field.ErrorText>{passwordError}</Field.ErrorText>
            ) : (
              <Field.HelperText>
                8 caractères minimum, avec majuscule, minuscule, chiffre et caractère spécial.
              </Field.HelperText>
            )}
          </Field.Root>
          <Button type="submit" loading={reinitialisation.isLoading} disabled={code.length !== 6}>
            Changer mon mot de passe
          </Button>
        </Stack>
      </form>
    )
  }

  return (
    <form onSubmit={envoyer}>
      <Stack gap="4">
        <Text color="fg.muted">Saisis le numéro de ton compte : nous t'enverrons un code par SMS.</Text>
        <ErrorAlert error={demande.error} title="Demande impossible" />
        <ChampTelephone valeur={phone} onChange={setPhone} aide=" " />
        <Button type="submit" loading={demande.isLoading}>
          Recevoir un code
        </Button>
      </Stack>
    </form>
  )
}

const ForgotPasswordPage = () => {
  const [choix, setChoix] = useState<Identifiant>(lireChoix)

  return (
    <Stack gap="6" maxW="md" mx="auto">
      <Heading as="h2" size="2xl">
        Mot de passe oublié
      </Heading>

      <ChoixIdentifiant valeur={choix} onChange={setChoix} />
      {choix === "phone" ? <ParTelephone /> : <ParEmail />}

      <Link asChild fontSize="sm">
        <RouterLink to="/login">Retour à la connexion</RouterLink>
      </Link>
    </Stack>
  )
}

export default ForgotPasswordPage
