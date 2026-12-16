import { useState } from "react"
import { Badge, Button, Flex, HStack, Spinner, Stack, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import { useGetLeaderboardQuery } from "../gamificationApi"
import type { LeaderboardPeriod } from "../types"

const PERIODS: { value: LeaderboardPeriod; label: string }[] = [
  { value: "week", label: "Cette semaine" },
  { value: "month", label: "Ce mois" },
  { value: "all", label: "Général" },
]

const LeaderboardCard = () => {
  const [period, setPeriod] = useState<LeaderboardPeriod>("week")
  const { data, isLoading, error } = useGetLeaderboardQuery(period)

  return (
    <Stack gap="3">
      <HStack gap="2" wrap="wrap">
        {PERIODS.map((p) => (
          <Button
            key={p.value}
            size="sm"
            variant={period === p.value ? "solid" : "outline"}
            onClick={() => setPeriod(p.value)}
          >
            {p.label}
          </Button>
        ))}
      </HStack>

      <ErrorAlert error={error} title="Classement indisponible" />
      {isLoading && <Spinner size="sm" />}

      {data && data.entries.length === 0 && (
        <Text color="fg.muted" fontSize="sm">
          Personne n'a encore marqué de points sur cette période. Terminez une leçon pour ouvrir le classement !
        </Text>
      )}

      <Stack gap="1">
        {data?.entries.map((entry) => (
          <Flex
            key={entry.rank}
            justify="space-between"
            align="center"
            gap="3"
            borderWidth="1px"
            borderRadius="md"
            px="3"
            py="2"
            bg={entry.isMe ? "bg.subtle" : undefined}
          >
            <HStack gap="3">
              <Text fontWeight="bold" minW="6">
                {entry.rank}
              </Text>
              <Text fontWeight={entry.isMe ? "bold" : "normal"}>{entry.username}</Text>
              <Badge size="sm">{entry.level}</Badge>
            </HStack>
            <Text fontWeight="semibold">{entry.xp} XP</Text>
          </Flex>
        ))}
      </Stack>

      {data?.me && !data.entries.some((e) => e.isMe) && (
        <Text fontSize="sm" color="fg.muted">
          Votre position : n° {data.me.rank} avec {data.me.xp} XP.
        </Text>
      )}
    </Stack>
  )
}

export default LeaderboardCard
