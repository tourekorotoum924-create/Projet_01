import { useState, type FormEvent } from "react"
import { Badge, Button, Field, HStack, Input, Stack, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../../components/common/ErrorAlert"
import PageLoader from "../../../../components/common/PageLoader"
import ContentField from "../../../studio/components/ContentField"
import {
  useDeletePostMutation,
  useGetAdminBlogQuery,
  useGetAdminPostQuery,
  useSavePostMutation,
} from "../../siteApi"
import type { BlogPostInput } from "../../types"

const EMPTY: BlogPostInput = { title: "", excerpt: "", content: "", coverUrl: null, published: false }

const PostForm = ({ initial, id, onDone }: { initial: BlogPostInput; id?: string; onDone: () => void }) => {
  const [save, { isLoading, error }] = useSavePostMutation()
  const [v, setV] = useState(initial)

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    try {
      await save({ id, data: { ...v, coverUrl: v.coverUrl?.trim() || null } }).unwrap()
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
          <Input value={v.title} maxLength={200} onChange={(e) => setV({ ...v, title: e.target.value })} />
        </Field.Root>
        <Field.Root>
          <Field.Label>Résumé (liste des articles)</Field.Label>
          <Input value={v.excerpt} maxLength={400} onChange={(e) => setV({ ...v, excerpt: e.target.value })} />
        </Field.Root>
        <Field.Root>
          <Field.Label>Image de couverture (https://…, facultatif)</Field.Label>
          <Input type="url" value={v.coverUrl ?? ""} onChange={(e) => setV({ ...v, coverUrl: e.target.value })} />
        </Field.Root>
        <ContentField value={v.content} onChange={(content) => setV({ ...v, content })} />
        <label>
          <input type="checkbox" checked={v.published} onChange={(e) => setV({ ...v, published: e.target.checked })} /> Publié
        </label>
        <ErrorAlert error={error} title="Enregistrement impossible" />
        <HStack gap="2">
          <Button type="submit" size="sm" loading={isLoading} disabled={!v.content.trim()}>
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

/** Charge l'article complet (la liste n'en contient que le résumé) avant d'ouvrir le formulaire. */
const EditLoader = ({ id, onDone }: { id: string; onDone: () => void }) => {
  const { data } = useGetAdminPostQuery(id)
  if (!data) return <PageLoader />
  return (
    <PostForm
      id={id}
      onDone={onDone}
      initial={{
        title: data.title,
        excerpt: data.excerpt,
        content: data.content ?? "",
        coverUrl: data.coverUrl,
        published: data.published,
      }}
    />
  )
}

const BlogAdmin = () => {
  const { data, error } = useGetAdminBlogQuery()
  const [remove] = useDeletePostMutation()
  const [editing, setEditing] = useState<string | "new" | null>(null)

  return (
    <Stack gap="4" maxW="3xl">
      <Button size="sm" alignSelf="start" onClick={() => setEditing("new")}>
        Nouvel article
      </Button>
      <ErrorAlert error={error} />
      {editing === "new" && <PostForm initial={EMPTY} onDone={() => setEditing(null)} />}
      {editing && editing !== "new" && <EditLoader id={editing} onDone={() => setEditing(null)} />}
      {data?.length === 0 && <Text color="fg.muted">Aucun article.</Text>}
      {data?.map((p) => (
        <HStack key={p.id} justify="space-between" borderWidth="1px" borderRadius="md" p="3" wrap="wrap">
          <Stack gap="0">
            <Text fontWeight="semibold">{p.title}</Text>
            <Badge alignSelf="start" colorPalette={p.published ? "green" : "orange"}>
              {p.published ? "Publié" : "Brouillon"}
            </Badge>
          </Stack>
          <HStack gap="2">
            <Button size="xs" variant="outline" onClick={() => setEditing(p.id)}>
              Modifier
            </Button>
            <Button
              size="xs"
              variant="outline"
              colorPalette="red"
              onClick={() => window.confirm("Supprimer cet article ?") && remove(p.id)}
            >
              Supprimer
            </Button>
          </HStack>
        </HStack>
      ))}
    </Stack>
  )
}

export default BlogAdmin
