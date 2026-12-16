import { useEffect } from "react"
import { NativeSelect } from "@chakra-ui/react"
import { useGetPaymentMethodsQuery } from "../paymentsApi"

interface Props {
  value: string
  onChange: (value: string) => void
}

/** Moyens de paiement proposés par le serveur (Orange Money, Moov Money selon sa configuration). */
const MethodSelect = ({ value, onChange }: Props) => {
  const { data } = useGetPaymentMethodsQuery()
  const methods = data?.methods

  // Sélectionne le premier moyen disponible dès que la liste est connue
  useEffect(() => {
    if (methods && methods.length > 0 && !methods.some((m) => m.value === value)) onChange(methods[0].value)
  }, [methods, value, onChange])

  return (
    <NativeSelect.Root size="sm" width="48">
      <NativeSelect.Field value={value} onChange={(e) => onChange(e.currentTarget.value)}>
        {methods?.map((m) => (
          <option key={m.value} value={m.value}>
            {m.label}
          </option>
        ))}
      </NativeSelect.Field>
      <NativeSelect.Indicator />
    </NativeSelect.Root>
  )
}

export default MethodSelect
