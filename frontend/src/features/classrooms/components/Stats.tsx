import { Box, HStack, Stack, Text } from "@chakra-ui/react"

export const Tile = ({ label, value, hint }: { label: string; value: string; hint?: string }) => (
  <Stack gap="0" borderWidth="1px" borderRadius="md" p="4">
    <Text fontSize="sm" color="fg.muted">
      {label}
    </Text>
    <Text fontSize="2xl" fontWeight="bold">
      {value}
    </Text>
    {hint && (
      <Text fontSize="xs" color="fg.muted">
        {hint}
      </Text>
    )}
  </Stack>
)

/** Barre de 0 à 100 : rouge sous 50, orange sous 70, verte au-delà. */
export const RateBar = ({ value }: { value: number }) => (
  <HStack gap="2" w="full">
    <Box flex="1" h="2" bg="bg.muted" borderRadius="full" overflow="hidden">
      <Box
        h="full"
        w={`${Math.max(0, Math.min(100, value))}%`}
        bg={value < 50 ? "red.500" : value < 70 ? "orange.400" : "green.500"}
      />
    </Box>
    <Text fontSize="sm" w="14" textAlign="right">
      {value} %
    </Text>
  </HStack>
)
