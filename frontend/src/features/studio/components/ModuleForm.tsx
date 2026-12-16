import { useState, type FormEvent } from "react"
import { Button, Field, HStack, Input, Stack, Textarea } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import { useCreateModuleMutation } from "../../modules/modulesApi"

interface Props {
  courseId: string
  defaultOrder: number
  onDone: () => void
}

const ModuleForm = ({ courseId, defaultOrder, onDone }: Props) => {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [order, setOrder] = useState(String(defaultOrder))
  const [createModule, { isLoading, error }] = useCreateModuleMutation()

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    try {
      await createModule({
        courseId,
        title: title.trim(),
        description: description.trim(),
        order: Number(order),
      }).unwrap()
      onDone()
    } catch {
      // Affiché via ErrorAlert
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <Stack gap="3" borderWidth="1px" borderRadius="md" p="4">
        <ErrorAlert error={error} title="Création du module impossible" />
        <Field.Root required>
          <Field.Label>Titre du module</Field.Label>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} />
        </Field.Root>
        <Field.Root>
          <Field.Label>Description</Field.Label>
          <Textarea rows={2} value={description} onChange={(e) => setDescription(e.target.value)} />
        </Field.Root>
        <Field.Root required maxW="32">
          <Field.Label>Ordre</Field.Label>
          <Input type="number" min={1} value={order} onChange={(e) => setOrder(e.target.value)} />
        </Field.Root>
        <HStack gap="3">
          <Button type="submit" size="sm" loading={isLoading}>
            Ajouter le module
          </Button>
          <Button type="button" size="sm" variant="outline" onClick={onDone}>
            Annuler
          </Button>
        </HStack>
      </Stack>
    </form>
  )
}

export default ModuleForm
