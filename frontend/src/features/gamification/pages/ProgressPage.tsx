import { Link as RouterLink } from "react-router-dom"
import { Button, Heading, HStack, Stack } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import PageLoader from "../../../components/common/PageLoader"
import BadgeGrid from "../components/BadgeGrid"
import LeaderboardCard from "../components/LeaderboardCard"
import LevelCard from "../components/LevelCard"
import RemediationList from "../../remediation/components/RemediationList"
import { useGetMyGamificationQuery } from "../gamificationApi"

/** Tableau de bord de l'apprenant : niveau, points, badges et classement. */
const ProgressPage = () => {
  const { data: profile, isLoading, error } = useGetMyGamificationQuery()

  if (isLoading) return <PageLoader />

  return (
    <Stack gap="8" maxW="4xl" mx="auto">
      <HStack justify="space-between" wrap="wrap" gap="3">
        <Heading as="h2" size="2xl">
          Ma progression
        </Heading>
        <HStack gap="2">
          <Button asChild size="sm" variant="outline">
            <RouterLink to="/my-learning">Mes cours</RouterLink>
          </Button>
          <Button asChild size="sm" variant="outline">
            <RouterLink to="/certificates">Mes certificats</RouterLink>
          </Button>
        </HStack>
      </HStack>

      <ErrorAlert error={error} title="Progression indisponible" />
      {profile && <LevelCard profile={profile} />}

      {profile && (
        <Stack gap="3">
          <Heading as="h3" size="lg">
            Badges
          </Heading>
          <BadgeGrid badges={profile.badges} />
        </Stack>
      )}

      <Stack gap="3">
        <Heading as="h3" size="lg">
          À retravailler
        </Heading>
        <RemediationList limit={3} />
      </Stack>

      <Stack gap="3">
        <Heading as="h3" size="lg">
          Classement
        </Heading>
        <LeaderboardCard />
      </Stack>
    </Stack>
  )
}

export default ProgressPage
