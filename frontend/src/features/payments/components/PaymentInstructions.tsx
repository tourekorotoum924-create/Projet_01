import { useState, type FormEvent } from "react"
import { Alert, Button, Field, HStack, Input, Stack, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import { formatPrice } from "../../../utils/format"
import { useDeclarePaymentMutation, useGetPaymentMethodsQuery, usePayOnlineMutation } from "../paymentsApi"
import type { Payment } from "../types"

/**
 * Paiement mobile en attente : où envoyer l'argent, puis déclaration de la référence reçue par SMS.
 * L'administration vérifie sur son compte marchand et confirme : l'accès s'ouvre alors.
 */
const PaymentInstructions = ({ payment }: { payment: Payment }) => {
  const { data } = useGetPaymentMethodsQuery()
  const [declare, { isLoading, error }] = useDeclarePaymentMutation()
  const [payOnline, online] = usePayOnlineMutation()
  const [manual, setManual] = useState(false)
  const [reference, setReference] = useState("")
  const [phone, setPhone] = useState("")

  const info = data?.methods.find((m) => m.value === payment.method)
  const currency = data?.currency

  if (payment.reference) {
    return (
      <Alert.Root status="info">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Description>
            Référence {payment.reference} reçue : l'accès s'ouvre dès que l'administration a vérifié le transfert.
          </Alert.Description>
        </Alert.Content>
      </Alert.Root>
    )
  }

  const goOnline = async () => {
    try {
      const { paymentUrl } = await payOnline(payment.id).unwrap()
      window.location.assign(paymentUrl) // page de paiement CinetPay, puis retour sur « Mes paiements »
    } catch {
      // Affiché via ErrorAlert
    }
  }

  // Paiement en ligne disponible : c'est le chemin principal, le transfert manuel reste possible
  if (data?.online && !manual) {
    return (
      <Stack gap="2" borderWidth="1px" borderRadius="md" p="3" bg="bg.subtle">
        <ErrorAlert error={online.error} title="Paiement en ligne impossible" />
        {payment.providerStatus === "WAITING_FOR_CUSTOMER" && (
          <Text fontSize="sm">Paiement commencé : validez-le sur votre téléphone, puis revenez sur cette page.</Text>
        )}
        <HStack gap="3" wrap="wrap">
          <Button size="sm" loading={online.isLoading} onClick={goOnline}>
            Payer {formatPrice(payment.amount, currency)} en ligne (Orange Money, Moov)
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setManual(true)}>
            Payer par transfert et déclarer la référence
          </Button>
        </HStack>
      </Stack>
    )
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    try {
      await declare({ id: payment.id, reference, payerPhone: phone }).unwrap()
    } catch {
      // Affiché via ErrorAlert
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <Stack gap="3" borderWidth="1px" borderRadius="md" p="3" bg="bg.subtle">
        <Text fontSize="sm">
          1. Envoyez <b>{formatPrice(payment.amount, currency)}</b>
          {info?.number ? (
            <>
              {" "}
              au <b>{info.number}</b>
            </>
          ) : (
            " au numéro communiqué par l'administration"
          )}{" "}
          avec {info?.label ?? "votre mobile money"}.
          <br />
          2. Saisissez ci-dessous la référence reçue par SMS et votre numéro.
        </Text>
        <ErrorAlert error={error} title="Déclaration impossible" />
        <HStack gap="3" align="start" wrap="wrap">
          <Field.Root required maxW="56">
            <Field.Label>Référence de la transaction</Field.Label>
            <Input value={reference} onChange={(e) => setReference(e.target.value)} placeholder="MP241212.1234.A56789" />
          </Field.Root>
          <Field.Root required maxW="48">
            <Field.Label>Votre numéro</Field.Label>
            <Input
              type="tel"
              inputMode="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="70 12 34 56"
            />
          </Field.Root>
        </HStack>
        <Button type="submit" size="sm" alignSelf="start" loading={isLoading}>
          J'ai envoyé l'argent
        </Button>
      </Stack>
    </form>
  )
}

export default PaymentInstructions
