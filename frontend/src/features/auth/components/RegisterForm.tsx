import { useState, type FormEvent } from "react"
import { Link as RouterLink, useNavigate } from "react-router-dom"
import { Button, Field, Input, Link, Stack, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import {
  useLoginMutation,
  useRegisterMutation,
  useResendSignupCodeMutation,
  useVerifySignupPhoneMutation,
} from "../authApi"
import { getPasswordError } from "../passwordRules"
import {
  ChampCodeSms,
  ChampTelephone,
  ChoixIdentifiant,
  formaterTelephone,
  garderChoix,
  type Identifiant,
} from "./PhoneFields"

/** Après une inscription par téléphone : le code reçu par SMS confirme le numéro et ouvre la session. */
export const EtapeCodeInscription = ({
  phone,
  intro,
  attenteInitiale = true,
  onDone,
}: {
  phone: string
  intro?: string
  attenteInitiale?: boolean
  onDone: () => void
}) => {
  const [code, setCode] = useState("")
  const [verify, { isLoading, error }] = useVerifySignupPhoneMutation()
  const [resend, resendState] = useResendSignupCodeMutation()

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    try {
      await verify({ phone, code }).unwrap()
      onDone()
    } catch {
      // Affiché via ErrorAlert
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <Stack gap="4">
        <ErrorAlert error={error ?? resendState.error} title="Code refusé" />
        <Text>{intro ?? `Nous avons envoyé un code par SMS au ${formaterTelephone(phone)}. Saisis-le pour activer ton compte.`}</Text>
        <ChampCodeSms
          key={attenteInitiale ? "attente" : "libre"}
          valeur={code}
          onChange={setCode}
          onRenvoyer={() => resend({ phone }).unwrap().catch(() => undefined)}
          renvoiEnCours={resendState.isLoading}
          attenteInitiale={attenteInitiale ? 60 : 0}
        />
        <Button type="submit" loading={isLoading} disabled={code.length !== 6}>
          Activer mon compte
        </Button>
      </Stack>
    </form>
  )
}

const RegisterForm = () => {
  const [choix, setChoix] = useState<Identifiant>("phone")
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")
  const [numeroEnvoye, setNumeroEnvoye] = useState<string | null>(null)
  const [register, { isLoading: registering, error: registerError }] = useRegisterMutation()
  const [login, { isLoading: loggingIn, error: loginError }] = useLoginMutation()
  const navigate = useNavigate()

  const passwordError = password ? getPasswordError(password) : null

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (getPasswordError(password)) return
    try {
      garderChoix(choix)
      if (choix === "phone") {
        const result = await register({ username, phone, password }).unwrap()
        setNumeroEnvoye(result.phone ?? phone)
        return
      }
      await register({ username, email, password }).unwrap()
      // register() ne crée pas de session : on connecte la personne ensuite
      await login({ email, password }).unwrap()
      navigate("/my-learning", { replace: true })
    } catch {
      // Affiché via ErrorAlert
    }
  }

  if (numeroEnvoye) {
    return <EtapeCodeInscription phone={numeroEnvoye} onDone={() => navigate("/my-learning", { replace: true })} />
  }

  return (
    <form onSubmit={handleSubmit}>
      <Stack gap="4">
        <ErrorAlert error={registerError ?? loginError} title="Inscription impossible" />

        <Field.Root required>
          <Field.Label>Nom d'utilisateur</Field.Label>
          <Input
            autoComplete="username"
            minLength={3}
            maxLength={50}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <Field.HelperText>Entre 3 et 50 caractères.</Field.HelperText>
        </Field.Root>

        <Stack gap="2">
          <Text fontSize="sm" fontWeight="medium">
            S'inscrire avec
          </Text>
          <ChoixIdentifiant valeur={choix} onChange={setChoix} />
        </Stack>

        {choix === "phone" ? (
          <ChampTelephone
            valeur={phone}
            onChange={setPhone}
            aide="Tu recevras un code par SMS pour activer ton compte. Tu pourras ajouter un e-mail plus tard."
          />
        ) : (
          <Field.Root required>
            <Field.Label>Adresse e-mail</Field.Label>
            <Input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </Field.Root>
        )}

        <Field.Root required invalid={passwordError !== null}>
          <Field.Label>Mot de passe</Field.Label>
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

        <Button type="submit" loading={registering || loggingIn}>
          {choix === "phone" ? "Recevoir mon code par SMS" : "Créer mon compte"}
        </Button>

        <Text fontSize="sm" color="fg.muted">
          Déjà inscrit ?{" "}
          <Link asChild>
            <RouterLink to="/login">Se connecter</RouterLink>
          </Link>
        </Text>
      </Stack>
    </form>
  )
}

export default RegisterForm
