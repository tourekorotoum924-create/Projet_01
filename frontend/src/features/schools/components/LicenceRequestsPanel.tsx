import { Badge, Button, Heading, HStack, NativeSelect, Stack, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import { formatPrice } from "../../../utils/format"
import {
  useDeleteLicenceRequestMutation,
  useGetLicenceRequestsQuery,
  useSetLicenceRequestStatusMutation,
} from "../../site/siteApi"
import type { LicenceRequestStatus } from "../../site/types"

const STATUS: Record<LicenceRequestStatus, { label: string; color: string }> = {
  new: { label: "Nouvelle", color: "blue" },
  contacted: { label: "Contactée", color: "orange" },
  won: { label: "Signée", color: "green" },
  lost: { label: "Sans suite", color: "gray" },
}

/** Demandes de licence envoyées depuis la page Tarifs, à rappeler puis à transformer en école. */
const LicenceRequestsPanel = () => {
  const { data: requests = [], error } = useGetLicenceRequestsQuery()
  const [setStatus, setting] = useSetLicenceRequestStatusMutation()
  const [remove, removing] = useDeleteLicenceRequestMutation()
  const open = requests.filter((r) => r.status === "new").length

  return (
    <Stack gap="3">
      <Heading as="h3" size="lg">
        Demandes de licence {open > 0 && <Badge colorPalette="blue">{open} nouvelle{open > 1 ? "s" : ""}</Badge>}
      </Heading>
      <ErrorAlert error={error ?? setting.error ?? removing.error} />
      {requests.length === 0 && <Text color="fg.muted">Aucune demande pour le moment.</Text>}
      {requests.map((r) => (
        <Stack key={r.id} gap="2" borderWidth="1px" borderRadius="md" p="4">
          <HStack justify="space-between" wrap="wrap" gap="2">
            <Text fontWeight="semibold">
              {r.school}
              {r.city && ` (${r.city})`}
            </Text>
            <Badge colorPalette={STATUS[r.status].color}>{STATUS[r.status].label}</Badge>
          </HStack>
          <Text fontSize="sm">
            {r.contactName} · {r.phone}
            {r.email && ` · ${r.email}`}
          </Text>
          <Text fontSize="sm">
            {r.students} élèves → {r.seats} places, {formatPrice(r.total)} par an ·{" "}
            {new Date(r.createdAt).toLocaleDateString("fr-FR")}
          </Text>
          {r.message && (
            <Text fontSize="sm" color="fg.muted" whiteSpace="pre-wrap">
              {r.message}
            </Text>
          )}
          <HStack gap="2" wrap="wrap">
            <NativeSelect.Root size="sm" maxW="44">
              <NativeSelect.Field
                aria-label={`Statut de la demande de ${r.school}`}
                value={r.status}
                onChange={(e) => setStatus({ id: r.id, status: e.target.value as LicenceRequestStatus })}
              >
                {Object.entries(STATUS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v.label}
                  </option>
                ))}
              </NativeSelect.Field>
              <NativeSelect.Indicator />
            </NativeSelect.Root>
            <Button
              size="sm"
              variant="ghost"
              colorPalette="red"
              onClick={() => {
                if (window.confirm(`Supprimer la demande de ${r.school} ?`)) remove(r.id)
              }}
            >
              Supprimer
            </Button>
          </HStack>
        </Stack>
      ))}
    </Stack>
  )
}

export default LicenceRequestsPanel
