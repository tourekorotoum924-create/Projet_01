import { Badge, Flex, Heading, Stack, Text } from "@chakra-ui/react"
import CourseTitle from "../../../components/common/CourseTitle"
import EmptyState from "../../../components/common/EmptyState"
import ErrorAlert from "../../../components/common/ErrorAlert"
import PageLoader from "../../../components/common/PageLoader"
import { formatDate, formatPrice } from "../../../utils/format"
import PaymentInstructions from "../components/PaymentInstructions"
import SubscriptionCard from "../components/SubscriptionCard"
import { useGetMyPaymentsQuery } from "../paymentsApi"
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

  if (isLoading) return <PageLoader />

  return (
    <Stack gap="6">
      <Heading as="h2" size="2xl">
        Mes paiements
      </Heading>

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
