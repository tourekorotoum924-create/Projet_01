import { useState, type FormEvent } from "react"
import { Button, Field, HStack, Input, Stack, Textarea } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import { useUpdateModuleMutation } from "../../modules/modulesApi"
import type { CourseModule } from "../../modules/types"

const ModuleEditForm = ({ module, onDone }: { module: CourseModule; onDone: () => void }) => {
  const [title, setTitle] = useState(module.title)
  const [description, setDescription] = useState(module.description)
  const [order, setOrder] = useState(String(module.order))
  const [updateModule, { isLoading, error }] = useUpdateModuleMutation()

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    try {
      await updateModule({
        id: module.id,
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
      <Stack gap="3" borderWidth="1px" borderRadius="md" p="4" bg="bg.subtle">
        <ErrorAlert error={error} title="Modification impossible" />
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
            Enregistrer
          </Button>
          <Button type="button" size="sm" variant="outline" onClick={onDone}>
            Annuler
          </Button>
        </HStack>
      </Stack>
    </form>
  )
}

export default ModuleEditForm
