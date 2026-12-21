import { useState, type FormEvent } from "react"
import { Badge, Button, Card, Field, Heading, HStack, Input, Stack, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import { useCurrentUser } from "../../../hooks/useCurrentUser"
import {
  useAddPhoneMutation,
  useConfirmPhoneMutation,
  useRemovePhoneMutation,
  useResendPhoneCodeMutation,
} from "../authApi"
import { ChampCodeSms, ChampTelephone, formaterTelephone } from "./PhoneFields"

/** Page « Sécurité » : numéro de téléphone du compte (connexion et récupération par SMS). */
const PhoneCard = () => {
  const { user } = useCurrentUser()
  const [ajout, setAjout] = useState(false)
  const [retrait, setRetrait] = useState(false)
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")
  const [code, setCode] = useState("")
  const [ajouter, ajoutState] = useAddPhoneMutation()
  const [renvoyer, renvoiState] = useResendPhoneCodeMutation()
  const [confirmer, confirmation] = useConfirmPhoneMutation()
  const [retirer, retraitState] = useRemovePhoneMutation()

  if (!user) return null
  const enAttente = user.phonePending

  const demanderCode = async (e: FormEvent) => {
    e.preventDefault()
    try {
      await ajouter({ phone, password }).unwrap()
      setPassword("")
      setAjout(false)
    } catch {
      // Affiché via ErrorAlert
    }
  }

  const valider = async (e: FormEvent) => {
    e.preventDefault()
    try {
      await confirmer({ code }).unwrap()
      setCode("")
    } catch {
      // Affiché via ErrorAlert
    }
  }

  const supprimer = async (e: FormEvent) => {
    e.preventDefault()
    try {
      await retirer({ password }).unwrap()
      setPassword("")
      setRetrait(false)
    } catch {
      // Affiché via ErrorAlert
    }
  }

  return (
    <Card.Root>
      <Card.Body gap="4">
        <HStack justify="space-between" wrap="wrap" gap="2">
          <Heading size="md">Numéro de téléphone</Heading>
          <Badge colorPalette={user.phone ? "green" : enAttente ? "orange" : "gray"}>
            {user.phone ? "vérifié" : enAttente ? "en attente du code" : "aucun"}
          </Badge>
        </HStack>
        <Text color="fg.muted">
          Avec un numéro vérifié, tu peux te connecter avec ton téléphone et recevoir un code par SMS si tu oublies ton
          mot de passe.
        </Text>
        {user.phone && <Text fontWeight="medium">{formaterTelephone(user.phone)}</Text>}

        <ErrorAlert error={ajoutState.error ?? confirmation.error ?? renvoiState.error ?? retraitState.error} />

        {enAttente && (
          <form onSubmit={valider}>
            <Stack gap="3">
              <Text fontSize="sm">Un code a été envoyé par SMS au {formaterTelephone(enAttente)}.</Text>
              <ChampCodeSms
                valeur={code}
                onChange={setCode}
                onRenvoyer={() => renvoyer().unwrap().catch(() => undefined)}
                renvoiEnCours={renvoiState.isLoading}
              />
              <Button type="submit" alignSelf="start" loading={confirmation.isLoading} disabled={code.length !== 6}>
                Confirmer ce numéro
              </Button>
            </Stack>
          </form>
        )}

        {ajout ? (
          <form onSubmit={demanderCode}>
            <Stack gap="3">
              <ChampTelephone valeur={phone} onChange={setPhone} />
              <Field.Root required>
                <Field.Label>Mot de passe actuel</Field.Label>
                <Input
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </Field.Root>
              <HStack gap="2">
                <Button type="submit" loading={ajoutState.isLoading}>
                  Recevoir un code
                </Button>
                <Button variant="ghost" onClick={() => setAjout(false)}>
                  Annuler
                </Button>
              </HStack>
            </Stack>
          </form>
        ) : retrait ? (
          <form onSubmit={supprimer}>
            <Stack gap="3">
              <Field.Root required>
                <Field.Label>Mot de passe actuel</Field.Label>
                <Input
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </Field.Root>
              <HStack gap="2">
                <Button type="submit" colorPalette="red" loading={retraitState.isLoading}>
                  Retirer le numéro
                </Button>
                <Button variant="ghost" onClick={() => setRetrait(false)}>
                  Annuler
                </Button>
              </HStack>
            </Stack>
          </form>
        ) : (
          <HStack gap="2" wrap="wrap">
            <Button size="sm" variant="outline" onClick={() => setAjout(true)}>
              {user.phone || enAttente ? "Changer de numéro" : "Ajouter un numéro"}
            </Button>
            {user.phone && user.email && (
              <Button size="sm" variant="ghost" colorPalette="red" onClick={() => setRetrait(true)}>
                Retirer
              </Button>
            )}
          </HStack>
        )}
      </Card.Body>
    </Card.Root>
  )
}

export default PhoneCard
