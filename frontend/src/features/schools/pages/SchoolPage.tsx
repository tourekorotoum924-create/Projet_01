import { useState, type FormEvent } from "react"
import { Alert, Badge, Button, Code, Field, Heading, HStack, Input, SimpleGrid, Stack, Table, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import PageLoader from "../../../components/common/PageLoader"
import { Tile } from "../../classrooms/components/Stats"
import { formatLicenceDate } from "../csvFile"
import ImportPanel from "../components/ImportPanel"
import {
  useAddTeacherMutation,
  useGetMySchoolQuery,
  useInviteParentsMutation,
  useRemoveMemberMutation,
  useResetStudentPasswordMutation,
} from "../schoolsApi"

const ROLE = { director: "Direction", teacher: "Enseignant", student: "Élève" } as const

const PASSWORD = {
  ok: { label: "Connecté", color: "green" },
  temporary: { label: "Pas encore connecté", color: "orange" },
  expired: { label: "Provisoire expiré", color: "red" },
} as const

const PARENT = {
  not_invited: { label: "À inviter", color: "gray" },
  pending: { label: "Invité", color: "orange" },
  active: { label: "Bilan actif", color: "green" },
  stopped: { label: "Arrêté", color: "gray" },
} as const

/** Espace de la direction d'une école : licence, enseignants, import des élèves, classes. */
const SchoolPage = () => {
  const { data: school, isLoading, error } = useGetMySchoolQuery()
  const [addTeacher, adding] = useAddTeacherMutation()
  const [removeMember, removing] = useRemoveMemberMutation()
  const [identifier, setIdentifier] = useState("")
  const [resetPassword, resetting] = useResetStudentPasswordMutation()
  const [inviteParents, inviting] = useInviteParentsMutation()
  const [newCredentials, setNewCredentials] = useState<{ name: string; login: string; password: string } | null>(null)

  if (isLoading) return <PageLoader />
  if (!school) return <ErrorAlert error={error} title="École indisponible" />

  const staff = school.members.filter((m) => m.orgRole !== "student")
  const students = school.members.filter((m) => m.orgRole === "student")

  const submitTeacher = async (e: FormEvent) => {
    e.preventDefault()
    try {
      await addTeacher(identifier).unwrap()
      setIdentifier("")
    } catch {
      // Affiché via ErrorAlert
    }
  }

  const remove = (userId: string, label: string) => {
    if (window.confirm(`Retirer ${label} de l'école ? Le compte est conservé, mais sans l'accès de la licence.`)) {
      removeMember(userId)
    }
  }

  return (
    <Stack gap="8">
      <Stack gap="1">
        <HStack gap="3" wrap="wrap">
          <Heading as="h2" size="2xl">
            {school.name}
          </Heading>
          <Badge colorPalette={school.licenceActive ? "green" : "red"}>
            {school.licenceActive ? "Licence active" : "Licence expirée"}
          </Badge>
        </HStack>
        <Text color="fg.muted">
          {school.city}
          {school.licenceUntil && ` · licence jusqu'au ${formatLicenceDate(school.licenceUntil)}`} · cours inclus :{" "}
          {school.courses.map((c) => c.title).join(", ") || "aucun"}
        </Text>
      </Stack>

      <SimpleGrid columns={{ base: 2, md: 4 }} gap="4">
        <Tile label="Élèves" value={`${school.students} / ${school.seats}`} hint="places de la licence" />
        <Tile label="Enseignants" value={String(school.teachers)} />
        <Tile label="Classes" value={String(school.classrooms.length)} />
        <Tile label="Places libres" value={String(Math.max(0, school.seats - school.students))} />
      </SimpleGrid>

      <ErrorAlert error={removing.error ?? resetting.error ?? inviting.error} />

      {school.parentsToInvite > 0 && (
        <Alert.Root status="info">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Description>
              {school.parentsToInvite} numéro(s) de parent fourni(s) par l'import. Chaque parent reçoit un SMS (un seul
              pour des frères et sœurs) et doit accepter avant de recevoir le bilan du dimanche.
            </Alert.Description>
            <Button size="sm" mt="2" loading={inviting.isLoading} onClick={() => inviteParents()}>
              Envoyer les invitations par SMS
            </Button>
          </Alert.Content>
        </Alert.Root>
      )}
      {inviting.data && (
        <Text color={inviting.data.failed ? "orange.600" : "green.600"}>
          {inviting.data.sent} invitation(s) envoyée(s)
          {inviting.data.failed ? `, ${inviting.data.failed} non envoyée(s) : réessayez plus tard.` : "."}
        </Text>
      )}

      <Stack gap="3">
        <Heading as="h3" size="lg">
          Importer des élèves
        </Heading>
        <ImportPanel />
      </Stack>

      <Stack gap="3">
        <Heading as="h3" size="lg">
          Équipe
        </Heading>
        <form onSubmit={submitTeacher}>
          <HStack gap="3" align="end" wrap="wrap">
            <Field.Root maxW="sm">
              <Field.Label>Ajouter un enseignant (e-mail ou téléphone de son compte)</Field.Label>
              <Input value={identifier} onChange={(e) => setIdentifier(e.target.value)} placeholder="76 11 22 33" />
            </Field.Root>
            <Button type="submit" loading={adding.isLoading} disabled={identifier.trim().length < 5}>
              Ajouter
            </Button>
          </HStack>
        </form>
        <ErrorAlert error={adding.error} title="Ajout impossible" />
        {staff.map((m) => (
          <HStack key={m.userId} justify="space-between" borderBottomWidth="1px" py="2">
            <Text>
              {m.name || m.username} <Badge ml="2">{ROLE[m.orgRole]}</Badge>
            </Text>
            <HStack gap="3">
              <Text fontSize="sm" color="fg.muted">
                {m.login}
              </Text>
              {m.orgRole === "teacher" && (
                <Button size="xs" variant="ghost" colorPalette="red" onClick={() => remove(m.userId, m.username)}>
                  Retirer
                </Button>
              )}
            </HStack>
          </HStack>
        ))}
      </Stack>

      <Stack gap="3">
        <Heading as="h3" size="lg">
          Classes
        </Heading>
        {school.classrooms.length === 0 ? (
          <Text color="fg.muted">Les classes sont créées par l'import (colonne « Classe ») ou par les enseignants.</Text>
        ) : (
          school.classrooms.map((c) => (
            <HStack key={c.id} justify="space-between" borderBottomWidth="1px" py="2">
              <Text fontWeight="medium">{c.name}</Text>
              <Text fontSize="sm" color="fg.muted">
                {c.students} élève(s) · {c.teacher}
              </Text>
            </HStack>
          ))
        )}
      </Stack>

      <Stack gap="3">
        <Heading as="h3" size="lg">
          Élèves ({students.length})
        </Heading>
        {newCredentials && (
          <Alert.Root status="success">
            <Alert.Indicator />
            <Alert.Content>
              <Alert.Title>Nouveau mot de passe provisoire pour {newCredentials.name}</Alert.Title>
              <Alert.Description>
                Identifiant : <Code>{newCredentials.login}</Code> · mot de passe : <Code>{newCredentials.password}</Code>.
                Notez-le maintenant : il ne sera plus affiché. L'élève le remplace à sa prochaine connexion.
              </Alert.Description>
            </Alert.Content>
          </Alert.Root>
        )}
        {students.length > 0 && (
          <Table.ScrollArea maxH="lg">
            <Table.Root size="sm" stickyHeader>
              <Table.Header>
                <Table.Row>
                  <Table.ColumnHeader>Nom</Table.ColumnHeader>
                  <Table.ColumnHeader>Identifiant</Table.ColumnHeader>
                  <Table.ColumnHeader>Compte</Table.ColumnHeader>
                  <Table.ColumnHeader>Parent</Table.ColumnHeader>
                  <Table.ColumnHeader />
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {students.map((m) => (
                  <Table.Row key={m.userId}>
                    <Table.Cell>{m.name || m.username}</Table.Cell>
                    <Table.Cell>{m.login}</Table.Cell>
                    <Table.Cell>
                      <Badge colorPalette={PASSWORD[m.password].color}>{PASSWORD[m.password].label}</Badge>
                    </Table.Cell>
                    <Table.Cell>
                      {m.parent ? <Badge colorPalette={PARENT[m.parent].color}>{PARENT[m.parent].label}</Badge> : "—"}
                    </Table.Cell>
                    <Table.Cell textAlign="end" whiteSpace="nowrap">
                      <Button
                        size="xs"
                        variant="ghost"
                        loading={resetting.isLoading && resetting.originalArgs === m.userId}
                        onClick={async () => {
                          const name = m.name || m.username
                          if (!window.confirm(`Donner un nouveau mot de passe provisoire à ${name} ?`)) return
                          try {
                            const r = await resetPassword(m.userId).unwrap()
                            setNewCredentials({ name, ...r })
                          } catch {
                            // Affiché via ErrorAlert
                          }
                        }}
                      >
                        Nouveau mot de passe
                      </Button>
                      <Button size="xs" variant="ghost" colorPalette="red" onClick={() => remove(m.userId, m.name || m.username)}>
                        Retirer
                      </Button>
                    </Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Root>
          </Table.ScrollArea>
        )}
      </Stack>
    </Stack>
  )
}

export default SchoolPage
