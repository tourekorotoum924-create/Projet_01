import { useState } from "react"
import { Link as RouterLink, useNavigate, useParams } from "react-router-dom"
import {
  Badge,
  Button,
  Code,
  Flex,
  Heading,
  HStack,
  SimpleGrid,
  Stack,
  Table,
  Text,
} from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import PageLoader from "../../../components/common/PageLoader"
import { MathText } from "../../lessons/components/RichContent"
import {
  useDeleteClassroomMutation,
  useGetClassroomDashboardQuery,
  useGetClassroomQuery,
  useRegenerateClassroomCodeMutation,
  useRemoveClassroomStudentMutation,
  useGrantQuizAttemptMutation,
  useUpdateClassroomMutation,
} from "../classroomsApi"
import ClassroomForm from "../components/ClassroomForm"
import { RateBar, Tile } from "../components/Stats"
import {
  formatJoinCode,
  formatLastActivity,
  formatPercent,
  STATUS_COLOR,
  STATUS_HELP,
  STATUS_LABEL,
} from "../status"

/** Tableau de bord d'une classe : code d'invitation, élèves à aider en premier, chapitres difficiles. */
const ClassroomDashboardPage = () => {
  const { classroomId = "" } = useParams()
  const navigate = useNavigate()
  const detail = useGetClassroomQuery(classroomId)
  const dashboard = useGetClassroomDashboardQuery(classroomId)
  const [updateClassroom, update] = useUpdateClassroomMutation()
  const [regenerateCode, regen] = useRegenerateClassroomCodeMutation()
  const [removeStudent, removal] = useRemoveClassroomStudentMutation()
  const [grantAttempt, granting] = useGrantQuizAttemptMutation()
  const [deleteClassroom, deletion] = useDeleteClassroomMutation()
  const [editing, setEditing] = useState(false)
  const [copied, setCopied] = useState(false)

  if (detail.isLoading || dashboard.isLoading) return <PageLoader />
  if (!detail.data || !dashboard.data) {
    return <ErrorAlert error={detail.error ?? dashboard.error} title="Classe indisponible" />
  }

  const c = detail.data
  const d = dashboard.data
  const s = d.summary
  const courseTitle = new Map(d.courses.map((course) => [course.id, course.title]))

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(c.joinCode)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Presse-papiers indisponible (http, navigateur ancien) : le code reste lisible à l'écran
    }
  }

  return (
    <Stack gap="8">
      <Button asChild variant="ghost" size="sm" alignSelf="start">
        <RouterLink to="/enseigner/classes">← Mes classes</RouterLink>
      </Button>

      <Flex justify="space-between" align="start" gap="4" wrap="wrap">
        <Stack gap="1">
          <HStack gap="2">
            <Heading as="h2" size="2xl">
              {c.name}
            </Heading>
            {c.archived && <Badge>Archivée</Badge>}
          </HStack>
          {c.description && <Text color="fg.muted">{c.description}</Text>}
        </Stack>
        <Flex gap="2" wrap="wrap">
          <Button size="sm" variant="outline" onClick={() => setEditing((v) => !v)}>
            {editing ? "Fermer" : "Modifier"}
          </Button>
          <Button
            size="sm"
            variant="outline"
            loading={update.isLoading}
            onClick={() => updateClassroom({ id: c.id, archived: !c.archived })}
          >
            {c.archived ? "Rouvrir" : "Archiver"}
          </Button>
          <Button
            size="sm"
            variant="outline"
            colorPalette="red"
            loading={deletion.isLoading}
            onClick={async () => {
              const ok = window.confirm(
                `Supprimer la classe « ${c.name} » ? Les élèves gardent leurs inscriptions et leurs résultats.`
              )
              if (!ok) return
              try {
                await deleteClassroom(c.id).unwrap()
                navigate("/enseigner/classes")
              } catch {
                // Affiché via ErrorAlert
              }
            }}
          >
            Supprimer
          </Button>
        </Flex>
      </Flex>
      <ErrorAlert error={update.error ?? deletion.error ?? regen.error ?? removal.error ?? granting.error} />

      {editing && (
        <Stack borderWidth="1px" borderRadius="md" p="6">
          <ClassroomForm
            initial={{ name: c.name, description: c.description, courseIds: c.courses.map((x) => x.id) }}
            submitLabel="Enregistrer"
            isLoading={update.isLoading}
            onCancel={() => setEditing(false)}
            onSubmit={async (values) => {
              try {
                await updateClassroom({ id: c.id, ...values }).unwrap()
                setEditing(false)
              } catch {
                // Affiché via ErrorAlert
              }
            }}
          />
        </Stack>
      )}

      {!c.archived && (
        <Stack gap="2" borderWidth="1px" borderRadius="md" p="5" bg="bg.subtle">
          <Text fontWeight="medium">Code d'invitation</Text>
          <HStack gap="3" wrap="wrap">
            <Code fontSize="2xl" px="3" py="1" letterSpacing="widest">
              {formatJoinCode(c.joinCode)}
            </Code>
            <Button size="sm" variant="outline" onClick={copyCode}>
              {copied ? "Copié !" : "Copier"}
            </Button>
            <Button
              size="sm"
              variant="ghost"
              loading={regen.isLoading}
              onClick={() => {
                if (window.confirm("Créer un nouveau code ? L'ancien ne fonctionnera plus.")) regenerateCode(c.id)
              }}
            >
              Nouveau code
            </Button>
          </HStack>
          <Text fontSize="sm" color="fg.muted">
            Les élèves se connectent, ouvrent « Mes classes » et saisissent ce code. Ils s'inscrivent ensuite aux
            cours de la classe comme d'habitude.
          </Text>
        </Stack>
      )}

      <SimpleGrid columns={{ base: 2, md: 4 }} gap="4">
        <Tile label="Élèves" value={String(s.students)} hint={`${s.activeRecently} actif(s) cette semaine`} />
        <Tile label="Progression moyenne" value={formatPercent(s.averageProgress)} />
        <Tile label="Moyenne aux quiz" value={formatPercent(s.averageQuizScore)} />
        <Tile
          label="À suivre"
          value={String(s.struggling + s.inactive)}
          hint={`${s.struggling} en difficulté · ${s.inactive} inactif(s) · ${s.notStarted} pas commencé · ${s.toRework} en remédiation`}
        />
      </SimpleGrid>

      <Stack gap="3">
        <Heading as="h3" size="lg">
          Élèves
        </Heading>
        {d.students.length === 0 ? (
          <Text color="fg.muted">Aucun élève pour le moment : donnez-leur le code d'invitation.</Text>
        ) : (
          <Table.ScrollArea>
            <Table.Root size="sm">
              <Table.Header>
                <Table.Row>
                  <Table.ColumnHeader>Élève</Table.ColumnHeader>
                  <Table.ColumnHeader>Statut</Table.ColumnHeader>
                  <Table.ColumnHeader minW="40">Progression</Table.ColumnHeader>
                  <Table.ColumnHeader textAlign="end">Quiz</Table.ColumnHeader>
                  <Table.ColumnHeader textAlign="end">Moyenne</Table.ColumnHeader>
                  <Table.ColumnHeader>Dernière activité</Table.ColumnHeader>
                  <Table.ColumnHeader />
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {d.students.map((st) => (
                  <Table.Row key={st.userId}>
                    <Table.Cell>
                      <Text fontWeight="medium">{st.username || "—"}</Text>
                      {d.courses.length > 1 && (
                        <Text fontSize="xs" color="fg.muted">
                          {st.courses
                            .filter((x) => x.enrolled)
                            .map((x) => `${courseTitle.get(x.courseId) ?? ""} ${x.progress} %`)
                            .join(" · ") || "aucun cours commencé"}
                        </Text>
                      )}
                      {st.reworkChapters.length > 0 && (
                        <Text fontSize="xs" color="orange.600">
                          À retravailler : {st.reworkChapters.map((ch) => ch.chapterTitle).join(", ")}
                        </Text>
                      )}
                      {st.guided && (st.guided.done > 0 || st.guided.started > 0) && (
                        <Text fontSize="xs" color="fg.muted">
                          Exercices guidés : {st.guided.done} terminé{st.guided.done > 1 ? "s" : ""}
                          {st.guided.started > 0 && `, ${st.guided.started} en cours`}
                          {st.guided.shown > 0 &&
                            ` · ${st.guided.shown} réponse${st.guided.shown > 1 ? "s" : ""} montrée${st.guided.shown > 1 ? "s" : ""}`}
                        </Text>
                      )}
                      {(st.blockedQuizzes ?? []).map((bq) => (
                        <HStack key={bq.quizId} gap="2" mt="1" flexWrap="wrap">
                          <Text fontSize="xs" color="red.600">
                            Bloqué : {bq.title} ({bq.attemptsUsed} tentatives)
                          </Text>
                          <Button
                            size="2xs"
                            variant="outline"
                            loading={granting.isLoading && granting.originalArgs?.quizId === bq.quizId}
                            onClick={() => grantAttempt({ id: c.id, userId: st.userId, quizId: bq.quizId })}
                          >
                            Rendre une tentative
                          </Button>
                        </HStack>
                      ))}
                    </Table.Cell>
                    <Table.Cell>
                      <Badge colorPalette={STATUS_COLOR[st.status]} title={STATUS_HELP[st.status]}>
                        {STATUS_LABEL[st.status]}
                      </Badge>
                    </Table.Cell>
                    <Table.Cell>
                      {st.averageProgress === null ? "—" : <RateBar value={st.averageProgress} />}
                    </Table.Cell>
                    <Table.Cell textAlign="end">
                      {st.quizzesPassed}/{st.quizAttempts}
                    </Table.Cell>
                    <Table.Cell textAlign="end">{formatPercent(st.averageQuizScore)}</Table.Cell>
                    <Table.Cell>{formatLastActivity(st.lastActivity)}</Table.Cell>
                    <Table.Cell textAlign="end">
                      <Button
                        size="xs"
                        variant="ghost"
                        colorPalette="red"
                        onClick={() => {
                          if (window.confirm(`Retirer ${st.username || "cet élève"} de la classe ?`)) {
                            removeStudent({ id: c.id, userId: st.userId })
                          }
                        }}
                      >
                        Retirer
                      </Button>
                    </Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Root>
          </Table.ScrollArea>
        )}
        <Text fontSize="xs" color="fg.muted">
          Quiz : réussis / passés. Les élèves à aider apparaissent en premier.
        </Text>
      </Stack>

      <Stack gap="3">
        <Heading as="h3" size="lg">
          Chapitres de la classe
        </Heading>
        {d.chapters.length === 0 ? (
          <Text color="fg.muted">Pas encore de réponses aux quiz : les chapitres apparaîtront ensuite.</Text>
        ) : (
          d.chapters.map((ch) => (
            <Stack key={ch.chapterId} gap="1">
              <HStack justify="space-between">
                <Text fontWeight="medium">
                  {ch.chapterTitle}
                  {d.courses.length > 1 && (
                    <Text as="span" color="fg.muted" fontWeight="normal">
                      {" "}
                      · {courseTitle.get(ch.courseId)}
                    </Text>
                  )}
                </Text>
                <Text fontSize="xs" color="fg.muted">
                  {ch.students} élève(s) · {ch.answered} réponses
                </Text>
              </HStack>
              <RateBar value={ch.successRate} />
            </Stack>
          ))
        )}
        <Text fontSize="xs" color="fg.muted">
          Taux de bonnes réponses des élèves de cette classe, du chapitre le plus difficile au plus facile.
        </Text>
      </Stack>

      {d.hardestQuestions.length > 0 && (
        <Stack gap="3">
          <Heading as="h3" size="lg">
            Questions à reprendre en classe
          </Heading>
          {d.hardestQuestions.map((q) => (
            <Stack key={q.questionId} gap="1" borderWidth="1px" borderRadius="md" p="3">
              <HStack justify="space-between" align="start" gap="3">
                <Text>
                  <MathText text={q.text} />
                </Text>
                <Badge colorPalette="red" flexShrink={0}>
                  {q.errorRate} % d'erreurs
                </Badge>
              </HStack>
              <Text fontSize="sm" color="fg.muted">
                {q.chapterTitle} › {q.lessonTitle} · {q.answered} réponses
              </Text>
              <Button asChild size="xs" variant="outline" alignSelf="start">
                <RouterLink to={`/courses/${q.courseId}/lessons/${q.lessonId}`}>Voir la leçon</RouterLink>
              </Button>
            </Stack>
          ))}
        </Stack>
      )}
    </Stack>
  )
}

export default ClassroomDashboardPage
