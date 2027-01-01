import { useState, type FormEvent } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { Alert, Box, Button, Card, Field, Heading, Input, Stack, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import { formatDate } from "../../../utils/format"
import { useVerifyCertificateQuery } from "../certificatesApi"

/** Page publique ouverte par le QR code d'une attestation, ou en tapant son numéro. */
export default function VerifyCertificatePage() {
  const { number = "" } = useParams()
  const navigate = useNavigate()
  const [typed, setTyped] = useState(number)
  const { currentData: found, error, isFetching } = useVerifyCertificateQuery(number, { skip: !number })
  const unknown = Boolean(error && "status" in error && error.status === 404)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const value = typed.replace(/\s+/g, "").toUpperCase()
    if (value) navigate(`/verifier/${encodeURIComponent(value)}`)
  }

  return (
    <Stack gap="6" maxW="xl" mx="auto">
      <Heading as="h2" size="2xl">
        Vérifier une attestation
      </Heading>
      <Box as="form" onSubmit={submit}>
        <Stack gap="3">
          <Field.Root>
            <Field.Label>Numéro de l'attestation</Field.Label>
            <Input size="lg" value={typed} onChange={(e) => setTyped(e.target.value)} placeholder="SM-2027-1A2B3C4D" maxLength={40} />
          </Field.Root>
          <Button type="submit" minH="11" alignSelf="flex-start" colorPalette="teal" loading={isFetching}>
            Vérifier
          </Button>
        </Stack>
      </Box>

      {!isFetching && unknown && (
        <Alert.Root status="error">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>Aucune attestation ne porte ce numéro</Alert.Title>
            <Alert.Description>Vérifie chaque caractère du numéro {number}.</Alert.Description>
          </Alert.Content>
        </Alert.Root>
      )}
      {!isFetching && !unknown && <ErrorAlert error={error} />}
      {found && (
        <Card.Root>
          <Card.Body gap="3">
            <Alert.Root status="success">
              <Alert.Indicator />
              <Alert.Title>Attestation authentique</Alert.Title>
            </Alert.Root>
            <Text fontSize="xl" fontWeight="bold" overflowWrap="anywhere">{found.holder ?? "Compte supprimé"}</Text>
            <Text>Cours : {found.courseTitle ?? "cours retiré du catalogue"}</Text>
            <Text>Délivrée le {formatDate(found.issuedAt)}</Text>
            <Text color="fg.muted">Numéro : {found.certificateNumber}</Text>
          </Card.Body>
        </Card.Root>
      )}
    </Stack>
  )
}
