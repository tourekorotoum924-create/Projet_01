import { useState, type FormEvent } from "react"
import { Button, Checkbox, Field, HStack, Input, Stack, Text, Textarea } from "@chakra-ui/react"
import { useGetCoursesQuery } from "../../courses/coursesApi"
import type { CreateClassroomDto } from "../types"

interface Props {
  initial?: CreateClassroomDto
  submitLabel: string
  isLoading?: boolean
  onSubmit: (values: CreateClassroomDto) => void
  onCancel: () => void
}

/** Nom, description et cours suivis par la classe (vos cours et les cours publiés du catalogue). */
const ClassroomForm = ({ initial, submitLabel, isLoading, onSubmit, onCancel }: Props) => {
  const [name, setName] = useState(initial?.name ?? "")
  const [description, setDescription] = useState(initial?.description ?? "")
  const [courseIds, setCourseIds] = useState<string[]>(initial?.courseIds ?? [])
  // Le catalogue renvoie les cours publiés + les brouillons du formateur connecté
  const { data: courses = [], isLoading: loadingCourses } = useGetCoursesQuery()
  const choices = courses.filter((c) => !c.archived)

  const toggle = (id: string, checked: boolean) =>
    setCourseIds((ids) => (checked ? [...ids, id] : ids.filter((x) => x !== id)))

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    onSubmit({ name: name.trim(), description: description.trim(), courseIds })
  }

  return (
    <form onSubmit={handleSubmit}>
      <Stack gap="4">
        <Field.Root required>
          <Field.Label>Nom de la classe</Field.Label>
          <Input
            value={name}
            maxLength={100}
            placeholder="Terminale C1 — Lycée de Badalabougou"
            onChange={(e) => setName(e.target.value)}
          />
        </Field.Root>
        <Field.Root>
          <Field.Label>Description</Field.Label>
          <Textarea
            rows={2}
            maxLength={500}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </Field.Root>
        <Stack gap="2">
          <Text fontWeight="medium">Cours suivis par la classe</Text>
          {loadingCourses && <Text color="fg.muted">Chargement des cours…</Text>}
          {!loadingCourses && choices.length === 0 && (
            <Text color="fg.muted">Aucun cours disponible : créez d'abord un cours.</Text>
          )}
          {choices.map((course) => (
            <Checkbox.Root
              key={course.id}
              checked={courseIds.includes(course.id)}
              onCheckedChange={(d) => toggle(course.id, d.checked === true)}
            >
              <Checkbox.HiddenInput />
              <Checkbox.Control />
              <Checkbox.Label>
                {course.title}
                {!course.active && (
                  <Text as="span" color="fg.muted">
                    {" "}
                    (brouillon : invisible des élèves tant qu'il n'est pas publié)
                  </Text>
                )}
              </Checkbox.Label>
            </Checkbox.Root>
          ))}
        </Stack>
        <HStack gap="3">
          <Button type="submit" loading={isLoading} disabled={!name.trim()}>
            {submitLabel}
          </Button>
          <Button type="button" variant="outline" onClick={onCancel}>
            Annuler
          </Button>
        </HStack>
      </Stack>
    </form>
  )
}

export default ClassroomForm
