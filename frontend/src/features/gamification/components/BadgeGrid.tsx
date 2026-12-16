import { Badge, SimpleGrid, Stack, Text } from "@chakra-ui/react"
import type { BadgeInfo } from "../types"

const BadgeGrid = ({ badges }: { badges: BadgeInfo[] }) => (
  <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} gap="3">
    {badges.map((badge) => (
      <Stack
        key={badge.code}
        gap="1"
        borderWidth="1px"
        borderRadius="md"
        p="3"
        opacity={badge.earned ? 1 : 0.55}
      >
        <Text fontWeight="semibold">{badge.name}</Text>
        <Text fontSize="sm" color="fg.muted">
          {badge.description}
        </Text>
        <Badge alignSelf="start" size="sm" colorPalette={badge.earned ? "green" : "gray"}>
          {badge.earned ? "Obtenu" : "À débloquer"}
        </Badge>
      </Stack>
    ))}
  </SimpleGrid>
)

export default BadgeGrid
