import { Link as RouterLink, useParams, useSearchParams } from "react-router-dom"
import { Box, Button, Heading, HStack, Stack, Text } from "@chakra-ui/react"
import { SiraLogo } from "../../../components/SiraLogo"
import { useGetBacSubjectQuery } from "../bacApi"
import SubjectView from "../components/SubjectView"

/**
 * Version imprimable d'un sujet (hors de la mise en page du site : ni menu ni en-tête). Le bouton ouvre la
 * fenêtre d'impression du navigateur, qui permet aussi d'enregistrer un PDF. ?corrige=1 : avec le corrigé.
 */
const PRINT_CSS = `
@page { size: A4; margin: 16mm 14mm; }
@media print {
  .no-print { display: none !important; }
  .bac-print { padding: 0 !important; }
  .bac-question { break-inside: avoid; }
  .bac-solutions { break-before: page; }
}
`

export default function BacPrintPage() {
  const { subjectId = "" } = useParams()
  const [params] = useSearchParams()
  const withSolutions = params.get("corrige") === "1"
  const { data: subject, error, isLoading } = useGetBacSubjectQuery(subjectId)

  return (
    <Box className="bac-print" bg="white" color="black" minH="100vh" px={{ base: "4", md: "10" }} py="6" maxW="4xl" mx="auto" fontSize="sm">
      <style>{PRINT_CSS}</style>
      <HStack className="no-print" gap="2" mb="6" wrap="wrap">
        <Button minH="11" colorPalette="teal" onClick={() => window.print()} disabled={!subject}>
          Imprimer / Enregistrer en PDF
        </Button>
        <Button asChild minH="11" variant="outline">
          <RouterLink to={`/sujets-bac/${subjectId}`}>Retour au sujet</RouterLink>
        </Button>
      </HStack>
      {isLoading && <Text>Chargement…</Text>}
      {error && <Text>Ce sujet n'est pas accessible avec ton compte.</Text>}
      {subject && (
        <Stack gap="5">
          <Stack gap="1" align="center" textAlign="center" borderBottomWidth="2px" borderColor="black" pb="3">
            <SiraLogo tone="noir" height={40} />
            <Text fontSize="xs" textTransform="uppercase" letterSpacing="wide">
              Baccalauréat blanc · Série C · Mathématiques
            </Text>
            <Heading size="lg">
              Sujet n° {subject.number} : {subject.title}
            </Heading>
            <Text fontSize="xs">
              Durée : {subject.durationMin / 60} heures · Calculatrice autorisée · Le sujet est noté sur 20
              {withSolutions ? " · Avec corrigé" : ""}
            </Text>
          </Stack>
          <SubjectView subject={subject} mode="print" withSolutions={withSolutions} />
        </Stack>
      )}
    </Box>
  )
}
