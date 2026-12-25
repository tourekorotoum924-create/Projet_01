import { useState, type FormEvent } from "react"
import { Badge, Box, Button, Heading, HStack, Stack, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import PageLoader from "../../../components/common/PageLoader"
import { formatDate } from "../../../utils/format"
import { ChampTelephone } from "../../auth/components/PhoneFields"
import {
  useGetParentContactQuery,
  useRemoveParentContactMutation,
  useResendParentInviteMutation,
  useSetParentContactMutation,
} from "../parentsApi"

const STATUS = {
  pending: { label: "En attente d'accord", color: "orange" },
  active: { label: "Bilan activé", color: "green" },
  stopped: { label: "Arrêté par le parent", color: "gray" },
} as const

/** L'élève indique le numéro d'un parent, qui recevra chaque dimanche un SMS avec son bilan. */
const ParentsPage = () => {
  const { data: contact, isLoading, error } = useGetParentContactQuery()
  const [setContact, saving] = useSetParentContactMutation()
  const [resend, resending] = useResendParentInviteMutation()
  const [remove, removing] = useRemoveParentContactMutation()
  const [phone, setPhone] = useState("")
  const [editing, setEditing] = useState(false)
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null)

  const save = async (e: FormEvent) => {
    e.preventDefault()
    setNotice(null)
    try {
      const r = await setContact(phone).unwrap()
      setEditing(false)
      setPhone("")
      setNotice(
        r.sent
          ? { ok: true, text: "SMS envoyé : votre parent doit ouvrir le lien reçu pour accepter." }
          : {
              ok: false,
              text: "Numéro enregistré, mais le SMS n'a pas pu partir. Réessayez plus tard avec « Renvoyer le SMS ».",
            }
      )
    } catch {
      // Affiché via ErrorAlert
    }
  }

  if (isLoading) return <PageLoader />

  return (
    <Stack gap="6" maxW="2xl">
      <div>
        <Heading as="h2" size="2xl">
          Bilan aux parents
        </Heading>
        <Text color="fg.muted">
          Chaque dimanche soir, un de vos parents peut recevoir par SMS un court bilan de votre semaine : leçons
          faites, quiz réussis, progression et chapitres à retravailler. Il doit d'abord accepter, et peut arrêter
          à tout moment.
        </Text>
      </div>

      <ErrorAlert error={error ?? saving.error ?? resending.error ?? removing.error} />
      {notice && <Text color={notice.ok ? "green.600" : "orange.600"}>{notice.text}</Text>}

      {contact && !editing && (
        <Box borderWidth="1px" borderRadius="md" p="5">
          <HStack justify="space-between" wrap="wrap" gap="3">
            <Text fontSize="lg" fontWeight="medium">
              {contact.phone}
            </Text>
            <Badge colorPalette={STATUS[contact.status].color}>{STATUS[contact.status].label}</Badge>
          </HStack>
          <Text fontSize="sm" color="fg.muted" mt="2">
            {contact.status === "pending" &&
              (contact.invitedAt
                ? "Le parent a reçu un SMS avec un lien pour accepter."
                : "Le SMS d'invitation n'est pas encore parti : utilisez « Renvoyer le SMS ».")}
            {contact.status === "active" &&
              (contact.lastReportAt
                ? `Dernier bilan envoyé le ${formatDate(contact.lastReportAt)}.`
                : "Le premier bilan partira dimanche soir.")}
            {contact.status === "stopped" && "Le parent a arrêté les bilans. Vous pouvez l'inviter de nouveau."}
          </Text>
          <HStack gap="2" mt="4" wrap="wrap">
            {contact.status === "pending" && (
              <Button size="sm" variant="outline" loading={resending.isLoading} onClick={async () => {
                  try {
                    const r = await resend().unwrap()
                    setNotice(
                      r.sent
                        ? { ok: true, text: "SMS renvoyé." }
                        : { ok: false, text: "Le SMS n'a pas pu partir. Réessayez plus tard." }
                    )
                  } catch {
                    // Affiché via ErrorAlert
                  }
                }}
              >
                Renvoyer le SMS
              </Button>
            )}
            <Button size="sm" variant="outline" onClick={() => setEditing(true)}>
              {contact.status === "stopped" ? "Inviter de nouveau" : "Changer de numéro"}
            </Button>
            <Button
              size="sm"
              variant="ghost"
              colorPalette="red"
              loading={removing.isLoading}
              onClick={() => {
                if (window.confirm("Ne plus envoyer de bilan à ce numéro ?")) remove()
              }}
            >
              Supprimer
            </Button>
          </HStack>
        </Box>
      )}

      {(!contact || editing) && (
        <form onSubmit={save}>
          <Stack gap="4" borderWidth="1px" borderRadius="md" p="5">
            <ChampTelephone valeur={phone} onChange={setPhone} aide="Numéro mobile d'un parent (Orange, Moov ou Telecel)." />
            <HStack gap="3">
              <Button type="submit" loading={saving.isLoading} disabled={phone.replace(/\D/g, "").length < 8}>
                Envoyer l'invitation par SMS
              </Button>
              {editing && (
                <Button type="button" variant="outline" onClick={() => setEditing(false)}>
                  Annuler
                </Button>
              )}
            </HStack>
          </Stack>
        </form>
      )}
    </Stack>
  )
}

export default ParentsPage
