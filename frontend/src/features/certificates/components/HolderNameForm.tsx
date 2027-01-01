import { useState, type FormEvent } from "react"
import { Alert, Box, Button, Field, Heading, HStack, Input, Stack, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import { useSetHolderNameMutation } from "../certificatesApi"

/** Nom complet demandé avant la première impression. Relecture obligatoire : il est ensuite définitif. */
const HolderNameForm = ({ suggestion }: { suggestion: string | null }) => {
  const [name, setName] = useState(suggestion ?? "")
  const [checking, setChecking] = useState(false)
  const [save, { isLoading, error }] = useSetHolderNameMutation()
  const clean = name.replace(/\s+/g, " ").trim()

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!checking) setChecking(true)
    else void save({ fullName: clean })
  }

  return (
    <Box as="form" onSubmit={submit} maxW="lg" borderWidth="1px" borderRadius="lg" p="6">
      <Stack gap="4">
        <Heading size="lg">Quel nom écrire sur ton attestation ?</Heading>
        <ErrorAlert error={error} title="Le nom n'a pas été enregistré" />
        {checking ? (
          <Stack gap="3">
            <Text>Ton attestation portera ce nom :</Text>
            <Text fontSize="2xl" fontWeight="bold" overflowWrap="anywhere">{clean}</Text>
            <Alert.Root status="warning">
              <Alert.Indicator />
              <Alert.Title>Vérifie chaque lettre : tu ne pourras plus le modifier toi-même.</Alert.Title>
            </Alert.Root>
          </Stack>
        ) : (
          <Field.Root required>
            <Field.Label>Prénom et nom</Field.Label>
            <Input
              size="lg"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={80}
              autoComplete="name"
              placeholder="Exemple : Fanta Kamissa Traoré"
            />
            <Field.HelperText>Écris-le comme sur ta carte scolaire. Il servira à toutes tes attestations.</Field.HelperText>
          </Field.Root>
        )}
        <HStack gap="2" wrap="wrap">
          <Button type="submit" minH="11" colorPalette="teal" loading={isLoading} disabled={clean.length < 3}>
            {checking ? "Oui, c'est bien mon nom" : "Continuer"}
          </Button>
          {checking && (
            <Button minH="11" variant="outline" disabled={isLoading} onClick={() => setChecking(false)}>
              Corriger
            </Button>
          )}
        </HStack>
      </Stack>
    </Box>
  )
}

export default HolderNameForm
