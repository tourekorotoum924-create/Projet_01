import { useCallback, useState } from "react"
import { Link as RouterLink, useParams } from "react-router-dom"
import { Box, Button, HStack, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import { useCurrentUser } from "../../../hooks/useCurrentUser"
import { useGetCertificateQuery, useGetHolderNameQuery } from "../certificatesApi"
import CertificateSheet from "../components/CertificateSheet"
import HolderNameForm from "../components/HolderNameForm"

/** Attestation imprimable, hors de la mise en page du site. Le nom complet est demandé la première fois. */
export default function CertificatePrintPage() {
  const { certificateId = "" } = useParams()
  const { user } = useCurrentUser()
  const { data: certificate, error, isLoading } = useGetCertificateQuery(certificateId)
  const [ready, setReady] = useState(false)
  const onReady = useCallback(() => setReady(true), [])

  const isOwner = certificate?.userId === user?.id
  const needsName = Boolean(certificate && !certificate.holderName)
  const { data: holder, error: holderError } = useGetHolderNameQuery(undefined, { skip: !needsName || !isOwner })

  return (
    <Box className="attestation-page light" minH="100vh" bg="white" color="black" colorPalette="teal" px={{ base: "3", md: "8" }} py="6">
      <HStack className="no-print" gap="2" mb="6" wrap="wrap">
        {certificate?.holderName && (
          <Button minH="11" onClick={() => window.print()} disabled={!ready}>
            Imprimer / Enregistrer en PDF
          </Button>
        )}
        <Button asChild minH="11" variant="outline" color="black">
          <RouterLink to="/certificates">Retour à mes attestations</RouterLink>
        </Button>
      </HStack>
      {isLoading && <Text>Chargement…</Text>}
      <ErrorAlert error={error ?? holderError} />
      {needsName && !isOwner && <Text>L'élève n'a pas encore donné son nom complet.</Text>}
      {needsName && holder && <HolderNameForm suggestion={holder.suggestion} />}
      {certificate?.holderName && (
        <CertificateSheet certificate={certificate} holderName={certificate.holderName} onReady={onReady} />
      )}
    </Box>
  )
}
