import { useState, type FormEvent } from "react"
import { Badge, Button, Field, HStack, Input, NativeSelect, Stack, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../../components/common/ErrorAlert"
import { useDeleteAdMutation, useGetAdminAdsQuery, useSaveAdMutation } from "../../siteApi"
import type { Ad, AdInput, AdPlacement } from "../../types"

const EMPTY: AdInput = { title: "", text: "", imageUrl: null, linkUrl: "", placement: "home", active: true, order: 0 }

const AdForm = ({ initial, id, onDone }: { initial: AdInput; id?: string; onDone: () => void }) => {
  const [save, { isLoading, error }] = useSaveAdMutation()
  const [v, setV] = useState(initial)

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    try {
      await save({ id, data: { ...v, imageUrl: v.imageUrl?.trim() || null } }).unwrap()
      onDone()
    } catch {
      // Affiché via ErrorAlert
    }
  }

  return (
    <form onSubmit={onSubmit}>
      <Stack gap="3" borderWidth="1px" borderRadius="md" p="4" bg="bg.subtle">
        <Field.Root required>
          <Field.Label>Titre</Field.Label>
          <Input value={v.title} maxLength={120} onChange={(e) => setV({ ...v, title: e.target.value })} />
        </Field.Root>
        <Field.Root>
          <Field.Label>Texte</Field.Label>
          <Input value={v.text} maxLength={300} onChange={(e) => setV({ ...v, text: e.target.value })} />
        </Field.Root>
        <Field.Root required>
          <Field.Label>Lien (https://…)</Field.Label>
          <Input type="url" value={v.linkUrl} onChange={(e) => setV({ ...v, linkUrl: e.target.value })} />
        </Field.Root>
        <Field.Root>
          <Field.Label>Image (https://…, facultatif)</Field.Label>
          <Input type="url" value={v.imageUrl ?? ""} onChange={(e) => setV({ ...v, imageUrl: e.target.value })} />
        </Field.Root>
        <HStack gap="3" wrap="wrap">
          <Field.Root w="44">
            <Field.Label>Emplacement</Field.Label>
            <NativeSelect.Root>
              <NativeSelect.Field value={v.placement} onChange={(e) => setV({ ...v, placement: e.target.value as AdPlacement })}>
                <option value="home">Accueil</option>
                <option value="courses">Catalogue de cours</option>
              </NativeSelect.Field>
            </NativeSelect.Root>
          </Field.Root>
          <Field.Root w="28">
            <Field.Label>Ordre</Field.Label>
            <Input type="number" value={v.order} onChange={(e) => setV({ ...v, order: Number(e.target.value) })} />
          </Field.Root>
        </HStack>
        <label>
          <input type="checkbox" checked={v.active} onChange={(e) => setV({ ...v, active: e.target.checked })} /> Active
        </label>
        <ErrorAlert error={error} title="Enregistrement impossible" />
        <HStack gap="2">
          <Button type="submit" size="sm" loading={isLoading}>
            Enregistrer
          </Button>
          <Button type="button" size="sm" variant="ghost" onClick={onDone}>
            Annuler
          </Button>
        </HStack>
      </Stack>
    </form>
  )
}

const AdsAdmin = () => {
  const { data, error } = useGetAdminAdsQuery()
  const [remove] = useDeleteAdMutation()
  const [editing, setEditing] = useState<Ad | "new" | null>(null)

  return (
    <Stack gap="4" maxW="3xl">
      <Button size="sm" alignSelf="start" onClick={() => setEditing("new")}>
        Nouvelle publicité
      </Button>
      <ErrorAlert error={error} />
      {editing && (
        <AdForm
          key={editing === "new" ? "new" : editing.id}
          id={editing === "new" ? undefined : editing.id}
          initial={editing === "new" ? EMPTY : editing}
          onDone={() => setEditing(null)}
        />
      )}
      {data?.length === 0 && <Text color="fg.muted">Aucune publicité.</Text>}
      {data?.map((ad) => (
        <HStack key={ad.id} justify="space-between" borderWidth="1px" borderRadius="md" p="3" wrap="wrap">
          <Stack gap="0">
            <Text fontWeight="semibold">{ad.title}</Text>
            <HStack gap="2">
              <Badge>{ad.placement === "home" ? "Accueil" : "Cours"}</Badge>
              <Badge colorPalette={ad.active ? "green" : "gray"}>{ad.active ? "Active" : "Inactive"}</Badge>
            </HStack>
          </Stack>
          <HStack gap="2">
            <Button size="xs" variant="outline" onClick={() => setEditing(ad)}>
              Modifier
            </Button>
            <Button
              size="xs"
              variant="outline"
              colorPalette="red"
              onClick={() => window.confirm("Supprimer cette publicité ?") && remove(ad.id)}
            >
              Supprimer
            </Button>
          </HStack>
        </HStack>
      ))}
    </Stack>
  )
}

export default AdsAdmin
