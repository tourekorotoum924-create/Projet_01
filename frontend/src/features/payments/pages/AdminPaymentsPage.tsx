import { Badge, Button, Flex, Heading, Stack, Text } from "@chakra-ui/react"
import CourseTitle from "../../../components/common/CourseTitle"
import EmptyState from "../../../components/common/EmptyState"
import ErrorAlert from "../../../components/common/ErrorAlert"
import PageLoader from "../../../components/common/PageLoader"
import { formatPrice } from "../../../utils/format"
import { useConfirmPaymentMutation, useGetPaymentMethodsQuery, useGetPendingPaymentsQuery } from "../paymentsApi"
import { PAYMENT_METHODS } from "../types"

const methodLabel = (method: string) => PAYMENT_METHODS.find((m) => m.value === method)?.label ?? method

/** Administration : vérifier les transferts sur le compte marchand, puis confirmer. */
const AdminPaymentsPage = () => {
  const { data: payments, isLoading, error } = useGetPendingPaymentsQuery()
  const { data: methods } = useGetPaymentMethodsQuery()
  const [confirm, { isLoading: confirming, error: confirmError, originalArgs }] = useConfirmPaymentMutation()

  if (isLoading) return <PageLoader />

  return (
    <Stack gap="6">
      <Heading as="h2" size="2xl">
        Paiements en attente
      </Heading>
      <Text color="fg.muted" fontSize="sm">
        Comparez la référence, le montant et le numéro avec votre compte marchand avant de confirmer.
        Les paiements avec référence sont en premier.
      </Text>
      <ErrorAlert error={error} />
      <ErrorAlert error={confirmError} title="Confirmation impossible" />
      {payments?.length === 0 && <EmptyState message="Aucun paiement en attente." />}

      <Stack gap="3">
        {payments?.map((payment) => (
          <Flex
            key={payment.id}
            justify="space-between"
            align="center"
            gap="4"
            wrap="wrap"
            borderWidth="1px"
            borderRadius="md"
            p="4"
          >
            <div>
              <Text fontWeight="medium">
                {payment.username ?? payment.userId} ·{" "}
                {payment.kind === "subscription" ? (
                  "Abonnement mensuel"
                ) : (
                  <CourseTitle courseId={payment.courseId ?? undefined} />
                )}
              </Text>
              <Text fontSize="sm" color="fg.muted">
                {methodLabel(payment.method)} · {formatPrice(payment.amount, methods?.currency)}
              </Text>
              {payment.reference ? (
                <Text fontSize="sm">
                  Référence <b>{payment.reference}</b> · {payment.payerPhone}
                </Text>
              ) : (
                <Badge colorPalette="gray">Pas encore de référence</Badge>
              )}
            </div>
            <Button
              size="sm"
              loading={confirming && originalArgs === payment.id}
              onClick={() => {
                if (window.confirm(`Confirmer ${formatPrice(payment.amount, methods?.currency)} pour ${payment.username ?? "cet utilisateur"} ?`)) {
                  confirm(payment.id)
                }
              }}
            >
              Confirmer
            </Button>
          </Flex>
        ))}
      </Stack>
    </Stack>
  )
}

export default AdminPaymentsPage
