import { Badge, Button, HStack, Link, Stack, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../../components/common/ErrorAlert"
import { formatDate } from "../../formatDate"
import { useDeleteMessageMutation, useGetMessagesQuery, useSetMessageReadMutation } from "../../siteApi"

const MessagesAdmin = () => {
  const { data, error } = useGetMessagesQuery()
  const [setRead] = useSetMessageReadMutation()
  const [remove] = useDeleteMessageMutation()

  return (
    <Stack gap="3" maxW="3xl">
      <ErrorAlert error={error} />
      {data?.length === 0 && <Text color="fg.muted">Aucun message.</Text>}
      {data?.map((m) => (
        <Stack key={m.id} gap="1" borderWidth="1px" borderRadius="md" p="3" bg={m.read ? undefined : "bg.subtle"}>
          <HStack justify="space-between" wrap="wrap">
            <Text fontWeight="semibold">
              {m.name} · {m.subject || "(sans sujet)"}
            </Text>
            {!m.read && <Badge colorPalette="blue">Nouveau</Badge>}
          </HStack>
          <Text fontSize="xs" color="fg.muted">
            {formatDate(m.createdAt)} · <Link href={`mailto:${m.email}`}>{m.email}</Link>
          </Text>
          <Text whiteSpace="pre-wrap">{m.message}</Text>
          <HStack gap="2">
            <Button size="xs" variant="outline" onClick={() => setRead({ id: m.id, read: !m.read })}>
              {m.read ? "Marquer non lu" : "Marquer lu"}
            </Button>
            <Button
              size="xs"
              variant="outline"
              colorPalette="red"
              onClick={() => window.confirm("Supprimer ce message ?") && remove(m.id)}
            >
              Supprimer
            </Button>
          </HStack>
        </Stack>
      ))}
    </Stack>
  )
}

export default MessagesAdmin
