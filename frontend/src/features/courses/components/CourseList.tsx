import { SimpleGrid } from "@chakra-ui/react"
import EmptyState from "../../../components/common/EmptyState"
import { useCurrentUser } from "../../../hooks/useCurrentUser"
import { useGetMyEnrollmentsQuery } from "../../enrollments/enrollmentsApi"
import { catalogueRank, parseCourseDescription } from "../courseDescription"
import type { Course } from "../types"
import CourseCard from "./CourseCard"

const rankOf = (c: Course) => catalogueRank(c.title, parseCourseDescription(c.description).level)

const CourseList = ({ courses }: { courses: Course[] }) => {
  const { isAuthenticated } = useCurrentUser()
  const { data: enrollments } = useGetMyEnrollmentsQuery(undefined, { skip: !isAuthenticated })
  const progressOf = new Map(enrollments?.map((e) => [e.courseId, e.progress]))

  if (courses.length === 0) {
    return <EmptyState message="Aucun cours ne correspond à ta recherche." />
  }

  // Les cours de la classe d'abord, par ordre alphabétique ; la préparation aux concours ensuite
  const ordered = [...courses].sort((a, b) => rankOf(a) - rankOf(b) || a.title.localeCompare(b.title, "fr"))

  return (
    <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap="6">
      {ordered.map((course) => (
        <CourseCard key={course.id} course={course} progress={progressOf.get(course.id)} />
      ))}
    </SimpleGrid>
  )
}

export default CourseList
