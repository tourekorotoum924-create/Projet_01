import { useState } from "react"
import { Alert, Badge, Button, Heading, HStack, Stack, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import { formatDate, formatPrice } from "../../../utils/format"
import { useGetPaymentMethodsQuery, useGetSubscriptionQuery, useSubscribeMutation } from "../paymentsApi"
import MethodSelect from "./MethodSelect"

const SubscriptionCard = () => {
  const { data: subscription } = useGetSubscriptionQuery()
  const [subscribe, { isLoading, isSuccess, error }] = useSubscribeMutation()
  const [method, setMethod] = useState<string>("")
  const { data: methods } = useGetPaymentMethodsQuery()

  // Abonnement désactivé côté serveur : rien à proposer
  if (!subscription?.enabled) return null

  return (
    <Stack gap="3" borderWidth="1px" borderRadius="md" p="5">
      <HStack gap="3">
        <Heading as="h3" size="lg">
          Abonnement mensuel
        </Heading>
        <Badge colorPalette={subscription.active ? "green" : "gray"}>
          {subscription.active ? "Actif" : "Inactif"}
        </Badge>
      </HStack>

      <Text color="fg.muted">
        {formatPrice(subscription.price)} pour {subscription.periodDays} jours : accès à tous les cours payants,
        sans les acheter un par un. L'accès à ces cours s'arrête à la fin de la période.
      </Text>

      {subscription.active && subscription.paidUntil && (
        <Text fontWeight="medium">Actif jusqu'au {formatDate(subscription.paidUntil)}</Text>
      )}

      <ErrorAlert error={error} title="Demande impossible" />
      {isSuccess && (
        <Alert.Root status="success">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Description>
              {methods?.online
                ? "Paiement créé : finalise-le ci-dessous avec « Payer en ligne »."
                : "Demande enregistrée : l'abonnement s'active dès que le paiement est confirmé par l'administration."}
            </Alert.Description>
          </Alert.Content>
        </Alert.Root>
      )}

      <HStack gap="3" wrap="wrap">
        <MethodSelect value={method} onChange={setMethod} />
        <Button loading={isLoading} disabled={!method} onClick={() => subscribe({ method })}>
          {subscription.active ? "Prolonger" : "S'abonner"}
        </Button>
      </HStack>
    </Stack>
  )
}

export default SubscriptionCard
