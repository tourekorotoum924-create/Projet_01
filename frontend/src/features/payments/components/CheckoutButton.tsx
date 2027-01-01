import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button, HStack } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import { useCurrentUser } from "../../../hooks/useCurrentUser"
import { formatPrice } from "../../../utils/format"
import { useCreatePaymentMutation } from "../paymentsApi"
import MethodSelect from "./MethodSelect"

interface Props {
  courseId: string
  price: number
}

const CheckoutButton = ({ courseId, price }: Props) => {
  const navigate = useNavigate()
  const { isAuthenticated } = useCurrentUser()
  const [method, setMethod] = useState<string>("")
  const [createPayment, { isLoading, error }] = useCreatePaymentMutation()

  const handleClick = async () => {
    if (!isAuthenticated) {
      navigate("/login", { state: { from: `/courses/${courseId}` } })
      return
    }
    try {
      await createPayment({ courseId, method }).unwrap()
      navigate("/payments")
    } catch {
      // Affiché via ErrorAlert
    }
  }

  return (
    <>
      {/* Téléphone : le bouton passe sous le choix du moyen de paiement au lieu de sortir de l'écran */}
      <HStack gap="3" wrap="wrap">
        <MethodSelect value={method} onChange={setMethod} />

        <Button loading={isLoading} disabled={!method} onClick={handleClick}>
          Acheter pour {formatPrice(price)}
        </Button>
      </HStack>
      <ErrorAlert error={error} title="Paiement impossible" />
    </>
  )
}

export default CheckoutButton
