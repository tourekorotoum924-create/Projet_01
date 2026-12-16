import { useState, type FormEvent } from "react"
import { Badge, Button, Field, HStack, Input, Stack, Text, Textarea } from "@chakra-ui/react"
import ErrorAlert from "../../../../components/common/ErrorAlert"
import {
  useDeleteTestimonialMutation,
  useGetAdminTestimonialsQuery,
  useSaveTestimonialMutation,
} from "../../siteApi"

const NewForm = ({ onDone }: { onDone: () => void }) => {
  const [save, { isLoading, error }] = useSaveTestimonialMutation()
  const [v, setV] = useState({ authorName: "", role: "", text: "", rating: "5" })

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    try {
      await save({ data: { ...v, rating: Number(v.rating) || null } }).unwrap()
      onDone()
    } catch {
      // Affiché via ErrorAlert
    }
  }
  return (
    <form onSubmit={onSubmit}>
      <Stack gap="3" borderWidth="1px" borderRadius="md" p="4" bg="bg.subtle">
        <Field.Root required>
          <Field.Label>Nom</Field.Label>
          <Input value={v.authorName} maxLength={80} onChange={(e) => setV({ ...v, authorName: e.target.value })} />
        </Field.Root>
        <Field.Root>
          <Field.Label>Situation</Field.Label>
          <Input value={v.role} maxLength={120} onChange={(e) => setV({ ...v, role: e.target.value })} />
        </Field.Root>
        <Field.Root required>
          <Field.Label>Témoignage (accord du client obligatoire)</Field.Label>
          <Textarea rows={3} minLength={10} maxLength={1000} value={v.text} onChange={(e) => setV({ ...v, text: e.target.value })} />
        </Field.Root>
        <Field.Root w="28">
          <Field.Label>Note</Field.Label>
          <Input type="number" min={1} max={5} value={v.rating} onChange={(e) => setV({ ...v, rating: e.target.value })} />
        </Field.Root>
        <ErrorAlert error={error} title="Enregistrement impossible" />
        <HStack gap="2">
          <Button type="submit" size="sm" loading={isLoading}>
            Ajouter (publié)
          </Button>
          <Button type="button" size="sm" variant="ghost" onClick={onDone}>
            Annuler
          </Button>
        </HStack>
      </Stack>
    </form>
  )
}

const TestimonialsAdmin = () => {
  const { data, error } = useGetAdminTestimonialsQuery()
  const [save] = useSaveTestimonialMutation()
  const [remove] = useDeleteTestimonialMutation()
  const [adding, setAdding] = useState(false)

  return (
    <Stack gap="4" maxW="3xl">
      {!adding && (
        <Button size="sm" alignSelf="start" onClick={() => setAdding(true)}>
          Ajouter un témoignage
        </Button>
      )}
      {adding && <NewForm onDone={() => setAdding(false)} />}
      <ErrorAlert error={error} />
      {data?.length === 0 && <Text color="fg.muted">Aucun témoignage.</Text>}
      {data?.map((t) => (
        <Stack key={t.id} gap="2" borderWidth="1px" borderRadius="md" p="3">
          <HStack justify="space-between" wrap="wrap">
            <Text fontWeight="semibold">
              {t.authorName} {t.rating ? `· ${t.rating}/5` : ""}
            </Text>
            <Badge colorPalette={t.approved ? "green" : "orange"}>{t.approved ? "Publié" : "À valider"}</Badge>
          </HStack>
          <Text whiteSpace="pre-wrap">{t.text}</Text>
          <HStack gap="2">
            <Button size="xs" variant="outline" onClick={() => save({ id: t.id, data: { approved: !t.approved } })}>
              {t.approved ? "Dépublier" : "Publier"}
            </Button>
            <Button
              size="xs"
              variant="outline"
              colorPalette="red"
              onClick={() => window.confirm("Supprimer ce témoignage ?") && remove(t.id)}
            >
              Supprimer
            </Button>
          </HStack>
        </Stack>
      ))}
    </Stack>
  )
}

export default TestimonialsAdmin
