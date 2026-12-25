import { useEffect, useRef } from "react"
import { useSearchParams } from "react-router-dom"
import { Alert, Badge, Button, Flex, Heading, Stack, Text } from "@chakra-ui/react"
import CourseTitle from "../../../components/common/CourseTitle"
import EmptyState from "../../../components/common/EmptyState"
import ErrorAlert from "../../../components/common/ErrorAlert"
import PageLoader from "../../../components/common/PageLoader"
import { formatDate, formatPrice } from "../../../utils/format"
import PaymentInstructions from "../components/PaymentInstructions"
import SubscriptionCard from "../components/SubscriptionCard"
import { useGetMyPaymentsQuery, useSyncPaymentMutation } from "../paymentsApi"
import { PAYMENT_METHODS } from "../types"

const STATUS: Record<string, { label: string; color: string }> = {
  pending: { label: "En attente", color: "orange" },
  paid: { label: "Payé", color: "green" },
  completed: { label: "Payé", color: "green" },
  failed: { label: "Échoué", color: "red" },
  refunded: { label: "Remboursé", color: "gray" },
}

const methodLabel = (method: string) =>
  PAYMENT_METHODS.find((m) => m.value === method)?.label ?? method

const PaymentsPage = () => {
  const { data: payments, isLoading, error } = useGetMyPaymentsQuery()
  // Retour de la page CinetPay : /payments?paiement=<id> -> le serveur vérifie la transaction
  const [params] = useSearchParams()
  const returned = params.get("paiement")
  const [sync, synced] = useSyncPaymentMutation()
  const done = useRef(false)
  useEffect(() => {
    if (returned && !done.current) {
      done.current = true
      sync(returned)
    }
  }, [returned, sync])

  if (isLoading) return <PageLoader />

  return (
    <Stack gap="6">
      <Heading as="h2" size="2xl">
        Mes paiements
      </Heading>

      {returned && (synced.isLoading || synced.data || synced.error) && (
        <Alert.Root
          status={synced.data?.status === "paid" ? "success" : synced.error ? "error" : "info"}
        >
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Description>
              {synced.isLoading && "Vérification du paiement…"}
              {synced.data?.status === "paid" && "Paiement confirmé : votre accès est ouvert. Merci !"}
              {synced.data?.status === "pending" &&
                (synced.data.providerStatus === "REFUSED"
                  ? "Le paiement a été refusé ou annulé. Vous pouvez réessayer."
                  : "Paiement pas encore confirmé. Si vous avez validé sur votre téléphone, vérifiez dans un instant.")}
              {synced.error && "Vérification impossible pour le moment."}
            </Alert.Description>
            {synced.data?.status === "pending" && synced.data.providerStatus !== "REFUSED" && (
              <Button size="xs" mt="2" variant="outline" loading={synced.isLoading} onClick={() => sync(returned)}>
                Vérifier à nouveau
              </Button>
            )}
          </Alert.Content>
        </Alert.Root>
      )}

      <SubscriptionCard />

      <ErrorAlert error={error} />
      {payments?.length === 0 && <EmptyState message="Aucun paiement pour le moment." />}

      <Stack gap="3">
        {payments?.map((payment) => {
          const status = STATUS[payment.status] ?? { label: payment.status, color: "gray" }
          return (
            <Stack key={payment.id} gap="3" borderWidth="1px" borderRadius="md" p="4">
            <Flex justify="space-between" align="center" gap="4" wrap="wrap">
              <div>
                {payment.kind === "subscription" ? (
                  <Text fontWeight="medium">Abonnement mensuel</Text>
                ) : (
                  <CourseTitle courseId={payment.courseId ?? undefined} fontWeight="medium" />
                )}
                <Text fontSize="sm" color="fg.muted">
                  {methodLabel(payment.method)}
                  {payment.paidAt && ` · ${formatDate(payment.paidAt)}`}
                </Text>
                <Text fontSize="xs" color="fg.muted">
                  Transaction : {payment.transactionId}
                </Text>
              </div>
              <Flex align="center" gap="3">
                <Text fontWeight="semibold">{formatPrice(payment.amount)}</Text>
                <Badge colorPalette={status.color}>{status.label}</Badge>
              </Flex>
            </Flex>
            {payment.status === "pending" && <PaymentInstructions payment={payment} />}
            </Stack>
          )
        })}
      </Stack>
    </Stack>
  )
}

export default PaymentsPage
