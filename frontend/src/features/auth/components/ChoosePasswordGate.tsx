import { useState, type FormEvent } from "react"
import { Button, Field, Heading, Input, Stack, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import { useCurrentUser } from "../../../hooks/useCurrentUser"
import { useChoosePasswordMutation } from "../authApi"
import { getPasswordError } from "../passwordRules"

/**
 * Compte créé par une école avec un mot de passe provisoire : tant qu'il n'est pas remplacé, seule cette page
 * s'affiche (le serveur refuse de son côté toute autre action).
 */
const ChoosePasswordGate = () => {
  const { user } = useCurrentUser()
  const [current, setCurrent] = useState("")
  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const [choose, { isLoading, error }] = useChoosePasswordMutation()

  const passwordError = password ? getPasswordError(password) : null
  const mismatch = confirm !== "" && confirm !== password
  const same = password !== "" && password === current

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (getPasswordError(password) || password !== confirm || same) return
    try {
      await choose({ oldPassword: current, newPassword: password }).unwrap()
    } catch {
      // Affiché via ErrorAlert
    }
  }

  return (
    <form onSubmit={submit}>
      <Stack gap="4" maxW="md" mx="auto">
        <Heading as="h2" size="xl">
          Bienvenue{user?.username ? `, ${user.username}` : ""} !
        </Heading>
        <Text>
          Ton école t'a donné un mot de passe provisoire. Choisis maintenant ton propre mot de passe : toi seul dois le
          connaître.
        </Text>
        <ErrorAlert error={error} title="Changement impossible" />
        <Field.Root required>
          <Field.Label>Mot de passe provisoire (sur ta fiche)</Field.Label>
          <Input type="password" autoComplete="current-password" value={current} onChange={(e) => setCurrent(e.target.value)} />
        </Field.Root>
        <Field.Root required invalid={Boolean(passwordError) || same}>
          <Field.Label>Nouveau mot de passe</Field.Label>
          <Input type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <Field.HelperText>8 caractères minimum, avec majuscule, minuscule, chiffre et caractère spécial.</Field.HelperText>
          {passwordError && <Field.ErrorText>{passwordError}</Field.ErrorText>}
          {same && <Field.ErrorText>Choisis un mot de passe différent du provisoire.</Field.ErrorText>}
        </Field.Root>
        <Field.Root required invalid={mismatch}>
          <Field.Label>Confirme le nouveau mot de passe</Field.Label>
          <Input type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
          {mismatch && <Field.ErrorText>Les deux mots de passe sont différents.</Field.ErrorText>}
        </Field.Root>
        <Button type="submit" loading={isLoading} disabled={!current || Boolean(passwordError) || mismatch || same || !confirm}>
          Enregistrer mon mot de passe
        </Button>
      </Stack>
    </form>
  )
}

export default ChoosePasswordGate
