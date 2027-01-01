import { useState, type FormEvent } from "react"
import { Badge, Box, Button, Checkbox, Field, Heading, HStack, Input, SimpleGrid, Stack, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import PageLoader from "../../../components/common/PageLoader"
import { useGetCoursesQuery } from "../../courses/coursesApi"
import LicenceRequestsPanel from "../components/LicenceRequestsPanel"
import { formatLicenceDate } from "../csvFile"
import {
  useAddDirectorMutation,
  useCreateSchoolMutation,
  useGetSchoolsQuery,
  useUpdateSchoolMutation,
} from "../schoolsApi"
import type { School, SchoolDto } from "../types"

const SchoolForm = ({
  initial,
  submitLabel,
  isLoading,
  onSubmit,
  onCancel,
}: {
  initial?: School
  submitLabel: string
  isLoading: boolean
  onSubmit: (values: SchoolDto) => void
  onCancel: () => void
}) => {
  const { data: courses = [] } = useGetCoursesQuery()
  const [name, setName] = useState(initial?.name ?? "")
  const [city, setCity] = useState(initial?.city ?? "")
  const [seats, setSeats] = useState(String(initial?.seats ?? 50))
  const [until, setUntil] = useState(initial?.licenceUntil?.slice(0, 10) ?? "")
  const [courseIds, setCourseIds] = useState<string[]>(initial?.courses.map((c) => c.id) ?? [])

  const submit = (e: FormEvent) => {
    e.preventDefault()
    onSubmit({ name: name.trim(), city: city.trim(), seats: Number(seats), licenceUntil: until || null, courseIds })
  }

  return (
    <form onSubmit={submit}>
      <Stack gap="4" borderWidth="1px" borderRadius="md" p="5">
        <SimpleGrid columns={{ base: 1, md: 2 }} gap="4">
          <Field.Root required>
            <Field.Label>Nom de l'école</Field.Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} />
          </Field.Root>
          <Field.Root>
            <Field.Label>Ville</Field.Label>
            <Input value={city} onChange={(e) => setCity(e.target.value)} />
          </Field.Root>
          <Field.Root required>
            <Field.Label>Places élèves</Field.Label>
            <Input type="number" min={1} value={seats} onChange={(e) => setSeats(e.target.value)} />
          </Field.Root>
          <Field.Root>
            <Field.Label>Licence valable jusqu'au (inclus)</Field.Label>
            <Input type="date" value={until} onChange={(e) => setUntil(e.target.value)} />
          </Field.Root>
        </SimpleGrid>
        <Stack gap="2">
          <Text fontWeight="medium">Cours inclus dans la licence</Text>
          {courses
            .filter((c) => !c.archived)
            .map((c) => (
              <Checkbox.Root
                key={c.id}
                checked={courseIds.includes(c.id)}
                onCheckedChange={(d) =>
                  setCourseIds((ids) => (d.checked === true ? [...ids, c.id] : ids.filter((x) => x !== c.id)))
                }
              >
                <Checkbox.HiddenInput />
                <Checkbox.Control />
                <Checkbox.Label>{c.title}</Checkbox.Label>
              </Checkbox.Root>
            ))}
        </Stack>
        <HStack gap="3">
          <Button type="submit" loading={isLoading} disabled={!name.trim() || Number(seats) < 1}>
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

const SchoolCard = ({ school }: { school: School }) => {
  const [editing, setEditing] = useState(false)
  const [director, setDirector] = useState("")
  const [update, updating] = useUpdateSchoolMutation()
  const [addDirector, adding] = useAddDirectorMutation()

  if (editing) {
    return (
      <SchoolForm
        initial={school}
        submitLabel="Enregistrer"
        isLoading={updating.isLoading}
        onCancel={() => setEditing(false)}
        onSubmit={async (values) => {
          try {
            await update({ id: school.id, ...values }).unwrap()
            setEditing(false)
          } catch {
            // Affiché via ErrorAlert
          }
        }}
      />
    )
  }

  return (
    <Box borderWidth="1px" borderRadius="md" p="5">
      <HStack justify="space-between" wrap="wrap" gap="2">
        <HStack gap="2">
          <Heading as="h3" size="md">
            {school.name}
          </Heading>
          <Badge colorPalette={school.licenceActive ? "green" : "red"}>
            {school.licenceActive ? "Licence active" : "Sans licence active"}
          </Badge>
        </HStack>
        <Button size="sm" variant="outline" onClick={() => setEditing(true)}>
          Modifier la licence
        </Button>
      </HStack>
      <Text fontSize="sm" color="fg.muted" mt="1">
        {school.city} · {school.students} / {school.seats} élèves · {school.teachers} enseignant(s) ·{" "}
        {school.directors} directeur(s)
        {school.licenceUntil && ` · jusqu'au ${formatLicenceDate(school.licenceUntil)}`}
      </Text>
      <Text fontSize="sm" mt="1">
        Cours : {school.courses.map((c) => c.title).join(", ") || "aucun"}
      </Text>
      <ErrorAlert error={updating.error ?? adding.error} />
      <HStack gap="2" mt="3" wrap="wrap">
        <Input
          size="sm"
          maxW="xs"
          placeholder="E-mail ou téléphone du directeur"
          value={director}
          onChange={(e) => setDirector(e.target.value)}
        />
        <Button
          size="sm"
          loading={adding.isLoading}
          disabled={director.trim().length < 5}
          onClick={async () => {
            try {
              await addDirector({ id: school.id, identifier: director }).unwrap()
              setDirector("")
            } catch {
              // Affiché via ErrorAlert
            }
          }}
        >
          Nommer directeur
        </Button>
      </HStack>
    </Box>
  )
}

/** Administration : écoles, licences (places, date de fin, cours inclus) et directeurs. */
const AdminSchoolsPage = () => {
  const { data: schools, isLoading, error } = useGetSchoolsQuery()
  const [create, creating] = useCreateSchoolMutation()
  const [showForm, setShowForm] = useState(false)

  if (isLoading) return <PageLoader />

  return (
    <Stack gap="6">
      <HStack justify="space-between" wrap="wrap">
        <div>
          <Heading as="h2" size="2xl">
            Écoles et licences
          </Heading>
          <Text color="fg.muted">
            Les élèves d'une école sous licence s'inscrivent gratuitement aux cours inclus, jusqu'à la fin de la
            licence. Le directeur importe ses élèves et ajoute ses enseignants depuis « Mon école ».
          </Text>
        </div>
        {!showForm && <Button onClick={() => setShowForm(true)}>Nouvelle école</Button>}
      </HStack>
      <ErrorAlert error={error ?? creating.error} />
      {showForm && (
        <SchoolForm
          submitLabel="Créer l'école"
          isLoading={creating.isLoading}
          onCancel={() => setShowForm(false)}
          onSubmit={async (values) => {
            try {
              await create(values).unwrap()
              setShowForm(false)
            } catch {
              // Affiché via ErrorAlert
            }
          }}
        />
      )}
      {schools?.length === 0 && !showForm && <Text color="fg.muted">Aucune école pour le moment.</Text>}
      {schools?.map((s) => <SchoolCard key={s.id} school={s} />)}
      <LicenceRequestsPanel />
    </Stack>
  )
}

export default AdminSchoolsPage
