import { useState, type FormEvent } from "react"
import { Link as RouterLink, useLocation, useNavigate } from "react-router-dom"
import { Button, Field, Input, Link, Stack, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import { useLoginMutation, useLoginTwoFactorMutation } from "../authApi"
import { ChampTelephone, ChoixIdentifiant, garderChoix, lireConnexion, type Connexion } from "./PhoneFields"
import { EtapeCodeInscription } from "./RegisterForm"

const numeroNonConfirme = (error: unknown) =>
  typeof error === "object" &&
  error !== null &&
  (error as { status?: number }).status === 403 &&
  (error as { data?: { detail?: string } }).data?.detail === "Phone not verified"

const provisoireExpire = (error: unknown) =>
  typeof error === "object" &&
  error !== null &&
  (error as { data?: { detail?: string } }).data?.detail === "Temporary password expired"

/** Deuxième étape : code de l'application d'authentification, ou code de secours. */
const TwoFactorStep = ({ challenge, onDone, onCancel }: { challenge: string; onDone: () => void; onCancel: () => void }) => {
  const [code, setCode] = useState("")
  const [loginTwoFactor, { isLoading, error }] = useLoginTwoFactorMutation()

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    try {
      await loginTwoFactor({ challenge, code: code.trim() }).unwrap()
      onDone()
    } catch {
      // Affiché via ErrorAlert
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <Stack gap="4">
        <ErrorAlert error={error} title="Code refusé" />
        <Text>
          Ouvre ton application d'authentification et saisis le code à 6 chiffres affiché pour Sira Mathlab. Sans ton
          téléphone, utilise un de tes codes de secours.
        </Text>
        <Field.Root required>
          <Field.Label>Code de vérification</Field.Label>
          <Input
            autoFocus
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={20}
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
        </Field.Root>
        <Button type="submit" loading={isLoading}>
          Valider
        </Button>
        <Button variant="ghost" size="sm" onClick={onCancel}>
          Revenir à la connexion
        </Button>
      </Stack>
    </form>
  )
}

const LoginForm = () => {
  const [choix, setChoix] = useState<Connexion>(lireConnexion)
  const [email, setEmail] = useState("")
  const [username, setUsername] = useState("")
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")
  const [challenge, setChallenge] = useState<string | null>(null)
  const [aConfirmer, setAConfirmer] = useState<string | null>(null)
  const [login, { isLoading, error }] = useLoginMutation()
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from ?? "/my-learning"

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    try {
      const body =
        choix === "phone" ? { phone, password } : choix === "email" ? { email, password } : { username, password }
      const result = await login(body).unwrap()
      garderChoix(choix)
      if (result.twoFactorRequired && result.challenge) {
        setChallenge(result.challenge)
        return
      }
      navigate(from, { replace: true })
    } catch (err) {
      // Inscription par téléphone pas encore confirmée : on propose le code
      if (numeroNonConfirme(err)) setAConfirmer(phone)
      // Autres erreurs : affichées via ErrorAlert
    }
  }

  if (aConfirmer) {
    return (
      <EtapeCodeInscription
        phone={aConfirmer}
        attenteInitiale={false}
        intro="Ton numéro n'est pas encore confirmé. Saisis le code reçu par SMS à l'inscription, ou demande un nouveau code."
        onDone={() => navigate(from, { replace: true })}
      />
    )
  }

  if (challenge) {
    return (
      <TwoFactorStep
        challenge={challenge}
        onDone={() => navigate(from, { replace: true })}
        onCancel={() => {
          setChallenge(null)
          setPassword("")
        }}
      />
    )
  }

  return (
    <form onSubmit={handleSubmit}>
      <Stack gap="4">
        {provisoireExpire(error) ? (
          <Text color="red.600">
            Ton mot de passe provisoire a expiré (30 jours). Demande à ton école de t'en donner un nouveau.
          </Text>
        ) : (
          <ErrorAlert error={numeroNonConfirme(error) ? undefined : error} title="Connexion impossible" />
        )}

        <ChoixIdentifiant valeur={choix} onChange={setChoix} avecIdentifiant />

        {choix === "phone" ? (
          <ChampTelephone valeur={phone} onChange={setPhone} aide=" " />
        ) : choix === "username" ? (
          <Field.Root required>
            <Field.Label>Identifiant</Field.Label>
            <Input
              autoComplete="username"
              autoCapitalize="none"
              placeholder="prenom.nom"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <Field.HelperText>Celui de la fiche remise par ton école.</Field.HelperText>
          </Field.Root>
        ) : (
          <Field.Root required>
            <Field.Label>Adresse e-mail</Field.Label>
            <Input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Field.Root>
        )}

        <Field.Root required>
          <Field.Label>Mot de passe</Field.Label>
          <Input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Field.Root>

        <Link asChild alignSelf="end" fontSize="sm">
          <RouterLink to="/forgot-password">Mot de passe oublié ?</RouterLink>
        </Link>

        <Button type="submit" loading={isLoading}>
          Se connecter
        </Button>

        <Text fontSize="sm" color="fg.muted">
          Pas encore de compte ?{" "}
          <Link asChild>
            <RouterLink to="/register">Créer un compte</RouterLink>
          </Link>
        </Text>
      </Stack>
    </form>
  )
}

export default LoginForm
