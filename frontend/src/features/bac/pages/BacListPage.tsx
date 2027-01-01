import { useMemo, useState } from "react"
import { Link as RouterLink } from "react-router-dom"
import { Alert, Badge, Box, Button, Card, Container, Heading, HStack, NativeSelect, SimpleGrid, Stack, Text } from "@chakra-ui/react"
import { formatPrice } from "../../../utils/format"
import { useGetBacOverviewQuery } from "../bacApi"
import { NOTION, PROGRAMME, type Notion } from "../programme"
import type { BacSummary } from "../types"

const COURSES: Notion["course"][] = ["Arithmétique", "Algèbre", "Analyse", "Géométrie"]
const LEVELS = { 1: "Abordable", 2: "Type bac", 3: "Exigeant" } as const
const note = (v: number) => `${v.toLocaleString("fr-FR")} / 20`

function SubjectCard({ s, access }: { s: BacSummary; access: boolean }) {
  const courses = COURSES.filter((c) => s.notions.some((n) => NOTION[n]?.course === c))
  return (
    <Card.Root h="full">
      <Card.Body gap="3">
        <HStack justify="space-between" align="start" gap="2">
          <Text fontSize="xs" color="fg.muted" fontWeight="medium">
            Sujet n° {s.number} · {s.durationMin / 60} h{s.durationMin < 240 ? " (épreuve courte)" : ""}
          </Text>
          <Badge variant="subtle" colorPalette={s.level === 1 ? "green" : s.level === 2 ? "blue" : "red"}>
            {LEVELS[s.level]}
          </Badge>
        </HStack>
        <Card.Title fontSize="md">{s.title}</Card.Title>
        <Text fontSize="sm" color="fg.muted">
          {s.parts.map((p) => `${p.title} (${p.points} pts)`).join(" · ")}
        </Text>
        <HStack gap="1.5" wrap="wrap">
          {courses.map((c) => (
            <Badge key={c} variant="outline" size="sm">
              {c}
            </Badge>
          ))}
        </HStack>
        {s.result?.best != null && (
          <Text fontSize="sm" fontWeight="medium" color="teal.fg">
            Meilleure note en examen : {note(s.result.best)}
          </Text>
        )}
        {s.result?.inProgress && (
          <Badge alignSelf="start" colorPalette="orange">
            Examen en cours
          </Badge>
        )}
      </Card.Body>
      {access && (
        <Card.Footer gap="2" flexWrap="wrap">
          <Button asChild size="sm" minH="11" colorPalette="teal">
            <RouterLink to={`/sujets-bac/${s.id}`}>Travailler</RouterLink>
          </Button>
          <Button asChild size="sm" minH="11" variant="outline">
            <RouterLink to={`/sujets-bac/${s.id}?mode=examen`}>{s.result?.inProgress ? "Reprendre l'examen" : "Mode examen"}</RouterLink>
          </Button>
        </Card.Footer>
      )}
    </Card.Root>
  )
}

export default function BacListPage() {
  const { data, isLoading, isError } = useGetBacOverviewQuery()
  const [course, setCourse] = useState<Notion["course"] | "">("")
  const [notion, setNotion] = useState("")

  const subjects = useMemo(
    () =>
      (data?.subjects ?? []).filter(
        (s) => (!course || s.notions.some((n) => NOTION[n]?.course === course)) && (!notion || s.notions.includes(notion as never)),
      ),
    [data, course, notion],
  )

  return (
    <Container maxW="6xl" py={{ base: "6", md: "8" }}>
      <Stack gap="5">
        <Stack gap="1">
          <Heading size="xl">Sujets de bac</Heading>
          <Text color="fg.muted">
            Des sujets complets de Terminale C, notés sur 20, avec indices, réponses vérifiées et corrigés détaillés. Travaille-les question par question,
            passe-les en conditions réelles, en temps limité, ou imprime-les.
          </Text>
        </Stack>

        {isLoading && <Text color="fg.muted">Chargement…</Text>}
        {isError && <Text color="fg.error">Impossible de charger les sujets. Vérifie ta connexion.</Text>}

        {data && !data.access && (
          <Alert.Root status="info" borderRadius="md">
            <Alert.Indicator />
            <Alert.Content>
              <Alert.Title>Accès réservé</Alert.Title>
              <Alert.Description>
                {data.courseId
                  ? `Les sujets s'ouvrent avec le Pass Bac (${formatPrice(data.price ?? 0)}, une seule fois), avec un abonnement en cours ou avec la licence de ton école.`
                  : "La banque de sujets sera bientôt disponible."}
              </Alert.Description>
              {data.courseId && (
                <HStack gap="2" mt="2" wrap="wrap">
                  <Button asChild size="sm" minH="11" colorPalette="teal">
                    <RouterLink to={`/courses/${data.courseId}`}>Acheter le Pass Bac</RouterLink>
                  </Button>
                  <Button asChild size="sm" minH="11" variant="outline">
                    <RouterLink to="/tarifs">Voir les trois formules</RouterLink>
                  </Button>
                </HStack>
              )}
            </Alert.Content>
          </Alert.Root>
        )}

        {data && (
          <Stack gap="3">
            <HStack gap="2" wrap="wrap">
              <Button size="sm" minH="9" variant={course === "" ? "solid" : "outline"} onClick={() => (setCourse(""), setNotion(""))}>
                Tous
              </Button>
              {COURSES.map((c) => (
                <Button key={c} size="sm" minH="9" variant={course === c ? "solid" : "outline"} onClick={() => (setCourse(c), setNotion(""))}>
                  {c}
                </Button>
              ))}
            </HStack>
            <NativeSelect.Root size="sm" maxW="sm">
              <NativeSelect.Field aria-label="Notion du programme" value={notion} onChange={(e) => setNotion(e.target.value)}>
                <option value="">Toutes les notions</option>
                {PROGRAMME.filter((n) => !course || n.course === course).map((n) => (
                  <option key={n.id} value={n.id}>
                    {n.course} : {n.label}
                  </option>
                ))}
              </NativeSelect.Field>
              <NativeSelect.Indicator />
            </NativeSelect.Root>
            <Text fontSize="sm" color="fg.muted">
              {subjects.length} sujet{subjects.length > 1 ? "s" : ""}
            </Text>
          </Stack>
        )}

        <SimpleGrid columns={{ base: 1, md: 2, xl: 3 }} gap="4">
          {subjects.map((s) => (
            <Box key={s.id}>
              <SubjectCard s={s} access={Boolean(data?.access)} />
            </Box>
          ))}
        </SimpleGrid>
      </Stack>
    </Container>
  )
}
