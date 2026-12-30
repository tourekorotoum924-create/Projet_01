import { Badge, Flex, Heading, HStack, Progress, Stack, Text } from "@chakra-ui/react"
import type { GamificationProfile } from "../types"
import { levelProgress } from "../xp"

const Stat = ({ label, value }: { label: string; value: number | string }) => (
  <Stack gap="0" align="center" minW="20">
    <Text fontSize="xl" fontWeight="bold">
      {value}
    </Text>
    <Text fontSize="xs" color="fg.muted">
      {label}
    </Text>
  </Stack>
)

const LevelCard = ({ profile }: { profile: GamificationProfile }) => {
  const { xp, level, rank, stats } = profile
  return (
    <Stack gap="4" borderWidth="1px" borderRadius="md" p="5">
      <Flex justify="space-between" align="center" gap="3" wrap="wrap">
        <div>
          <Text fontSize="sm" color="fg.muted">
            Niveau {level.index}
          </Text>
          <Heading as="h3" size="xl">
            {level.name}
          </Heading>
        </div>
        <HStack gap="3">
          <Badge size="lg" colorPalette="blue">
            {xp} XP
          </Badge>
          {rank !== null && <Badge size="lg">Rang n° {rank}</Badge>}
        </HStack>
      </Flex>

      <Stack gap="1">
        <Progress.Root value={levelProgress(xp, level)} size="md">
          <Progress.Track bg="bg.emphasized">
            <Progress.Range />
          </Progress.Track>
        </Progress.Root>
        <Text fontSize="xs" color="fg.muted">
          {level.nextXp === null
            ? "Niveau maximal atteint"
            : `Encore ${level.nextXp - xp} XP pour le niveau suivant`}
        </Text>
      </Stack>

      <Flex gap="4" wrap="wrap" justify="space-around">
        <Stat label="Leçons" value={stats.lessons} />
        <Stat label="Quiz réussis" value={stats.quizzes} />
        <Stat label="Chapitres" value={stats.modules} />
        <Stat label="Cours terminés" value={stats.courses} />
        <Stat label="Jours actifs" value={stats.activeDays} />
      </Flex>
    </Stack>
  )
}

export default LevelCard
