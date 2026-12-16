import { useState, type FormEvent } from "react"
import { Alert, Button, Field, HStack, Input, Stack, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import { formatPrice } from "../../../utils/format"
import { useDeclarePaymentMutation, useGetPaymentMethodsQuery } from "../paymentsApi"
import type { Payment } from "../types"

/**
 * Paiement mobile en attente : où envoyer l'argent, puis déclaration de la référence reçue par SMS.
 * L'administration vérifie sur son compte marchand et confirme : l'accès s'ouvre alors.
 */
const PaymentInstructions = ({ payment }: { payment: Payment }) => {
  const { data } = useGetPaymentMethodsQuery()
  const [declare, { isLoading, error }] = useDeclarePaymentMutation()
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
