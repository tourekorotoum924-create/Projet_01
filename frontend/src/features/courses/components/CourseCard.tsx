import { Link as RouterLink } from "react-router-dom"
import { Badge, Box, Button, Card, Circle, HStack, Icon, Text } from "@chakra-ui/react"
import type { IconType } from "react-icons"
import { LuBookOpen, LuChartSpline, LuFileText, LuHash, LuSigma, LuTriangle, LuTrophy } from "react-icons/lu"
import { formatPrice } from "../../../utils/format"
import { parseCourseDescription, shortDuration, shortLevel } from "../courseDescription"
import type { Course } from "../types"

// Une couleur et un symbole par matière : les cartes se distinguent d'un coup d'œil
const SUBJECTS: [RegExp, IconType, string][] = [
  [/sujets de bac/i, LuFileText, "red"],
  [/concours/i, LuTrophy, "yellow"],
  [/arithm/i, LuHash, "orange"],
  [/géom/i, LuTriangle, "teal"],
  [/analyse/i, LuChartSpline, "blue"],
  [/algèbre/i, LuSigma, "purple"],
]
const subjectOf = (title: string): [IconType, string] => {
  const found = SUBJECTS.find(([re]) => re.test(title))
  return found ? [found[1], found[2]] : [LuBookOpen, "gray"]
}

/** `progress` : progression de l'élève inscrit, en % (absent s'il ne suit pas le cours). */
const CourseCard = ({ course, progress }: { course: Course; progress?: number }) => {
  const info = parseCourseDescription(course.description)
  const [icon, palette] = subjectOf(course.title)
  const level = shortLevel(info.level)
  const duration = shortDuration(info.duration)
  // Résumé : les premiers objectifs, propres à chaque cours (la présentation est la même partout)
  const summary = info.objectives.length ? info.objectives.slice(0, 2).join(" ") : info.rest
  const enrolled = progress !== undefined

  return (
    <Card.Root h="full" overflow="hidden" colorPalette={palette}>
      <Box h="1.5" bg="colorPalette.solid" />
      <Card.Body gap="3">
        <HStack gap="3" align="start">
          <Circle size="10" bg="colorPalette.subtle" color="colorPalette.fg" flexShrink={0}>
            <Icon as={icon} boxSize="5" aria-hidden />
          </Circle>
          <Card.Title>{course.title}</Card.Title>
        </HStack>
        <HStack gap="2" wrap="wrap">
          {level && <Badge variant="outline">{level}</Badge>}
          {duration && <Badge variant="outline">{duration}</Badge>}
          {enrolled && <Badge colorPalette="green">Inscrit · {Math.round(progress)} %</Badge>}
          {!course.active && <Badge colorPalette="orange">Inactif</Badge>}
        </HStack>
        <Card.Description lineClamp="3">{summary}</Card.Description>
      </Card.Body>
      <Card.Footer justifyContent="space-between">
        <Text fontWeight="semibold">{enrolled ? "" : formatPrice(course.price)}</Text>
        <Button asChild size="sm" variant={enrolled ? "outline" : "solid"} colorPalette="blue">
          <RouterLink to={`/courses/${course.id}`}>{enrolled ? "Continuer" : "Voir le cours"}</RouterLink>
        </Button>
      </Card.Footer>
    </Card.Root>
  )
}

export default CourseCard
