import { useNavigate, useParams } from "react-router-dom"
import { Alert, Box, Button, Heading, Stack, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import PageLoader from "../../../components/common/PageLoader"
import { formatPrice } from "../../../utils/format"
import { useGetSimulatedPaymentQuery, useSimulatePaymentMutation } from "../paymentsApi"

/**
 * Remplace la page CinetPay quand CINETPAY_SIMULATION=true (développement) : on choisit le résultat du paiement.
 * Aucun argent n'est débité. En production, cette page répond « introuvable ».
 */
const SimulatedCheckoutPage = () => {
  const { transactionId = "" } = useParams()
  const navigate = useNavigate()
  const { data, isLoading, error } = useGetSimulatedPaymentQuery(transactionId)
  const [simulate, simulation] = useSimulatePaymentMutation()

  if (isLoading) return <PageLoader />
  if (!data) return <ErrorAlert error={error} title="Paiement de test introuvable" />

  const choose = async (result: "accept" | "refuse" | "wait") => {
    try {
      const { returnPath } = await simulate({ transactionId, result }).unwrap()
      navigate(returnPath)
    } catch {
      // Affiché via ErrorAlert
    }
  }

  return (
    <Stack gap="5" maxW="lg" mx="auto" py="6">
      <Alert.Root status="warning">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>Mode test : paiement simulé</Alert.Title>
          <Alert.Description>
            Cette page remplace CinetPay pendant les essais. Aucun argent n'est débité.
          </Alert.Description>
        </Alert.Content>
      </Alert.Root>

      <Box borderWidth="1px" borderRadius="md" p="5">
        <Text color="fg.muted">{data.description}</Text>
        <Heading as="h2" size="2xl" mt="1">
          {formatPrice(data.amount, data.currency)}
        </Heading>
      </Box>

      <ErrorAlert error={simulation.error} />
      <Button colorPalette="green" loading={simulation.isLoading} onClick={() => choose("accept")}>
        Simuler un paiement réussi
      </Button>
      <Button colorPalette="red" variant="outline" loading={simulation.isLoading} onClick={() => choose("refuse")}>
        Simuler un refus (solde insuffisant, annulation)
      </Button>
      <Button variant="ghost" loading={simulation.isLoading} onClick={() => choose("wait")}>
        Revenir sans valider (paiement en attente)
      </Button>
    </Stack>
  )
}

export default SimulatedCheckoutPage
