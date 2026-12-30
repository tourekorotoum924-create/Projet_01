import { Badge, Card, Heading, HStack, LinkBox, LinkOverlay, SimpleGrid, Stack, Text } from "@chakra-ui/react"
import { Link as RouterLink } from "react-router-dom"
import { COURSES, TUTORIAL_LIST, type TutorialInfo } from "../catalog"

const GUIDED = "Exercices guidés"

const TutorialCard = ({ t }: { t: TutorialInfo }) => (
  <LinkBox asChild>
    <Card.Root variant="outline" _hover={{ borderColor: "teal.solid" }}>
      <Card.Body gap="1">
        <HStack justify="space-between" align="start" gap="2">
          <LinkOverlay asChild>
            <RouterLink to={`/tutoriels/${t.path}`}>
              <Text fontWeight="semibold">{t.title}</Text>
            </RouterLink>
          </LinkOverlay>
          {/* Presque tous sont des exercices guidés : seule l'exception est signalée */}
          {t.chapter !== GUIDED && (
            <Badge size="sm" variant="subtle" colorPalette="purple" flexShrink={0}>
              tutoriel interactif
            </Badge>
          )}
        </HStack>
        <Text fontSize="sm" color="fg.muted">
          {t.description}
        </Text>
      </Card.Body>
    </Card.Root>
  </LinkBox>
)

/** Liste des tutoriels pas à pas, par cours : steppers interactifs puis exercices guidés de chaque chapitre. */
const TutorialsPage = () => (
  <Stack gap="8">
    <Stack gap="2">
      <Heading size="xl">Tutoriels pas à pas</Heading>
      <Text color="fg.muted">
        Des exercices guidés : tu calcules chaque étape, l'application vérifie et t'aide en cas d'erreur. Chaque exercice
        des cours d'Algèbre, d'Analyse, d'Arithmétique et de Géométrie y renvoie avec le bouton « Revoir la méthode pas à
        pas ».
      </Text>
    </Stack>
    {COURSES.map((course) => {
      const items = TUTORIAL_LIST.filter((t) => t.course === course)
      const steppers = items.filter((t) => t.chapter !== GUIDED)
      const guided = items.filter((t) => t.chapter === GUIDED)
      return (
        <Stack key={course} gap="3">
          <Heading size="lg">{course}</Heading>
          {steppers.length > 0 && (
            <SimpleGrid columns={{ base: 1, md: 2 }} gap="4">
              {steppers.map((t) => (
                <TutorialCard key={t.path} t={t} />
              ))}
            </SimpleGrid>
          )}
          <SimpleGrid columns={{ base: 1, md: 2 }} gap="4">
            {guided.map((t) => (
              <TutorialCard key={t.path} t={t} />
            ))}
          </SimpleGrid>
        </Stack>
      )
    })}
  </Stack>
)

export default TutorialsPage
