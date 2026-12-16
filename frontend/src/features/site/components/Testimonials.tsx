import { Box, Heading, SimpleGrid, Stack, Text } from "@chakra-ui/react"
import { useGetTestimonialsQuery } from "../siteApi"

const Stars = ({ n }: { n: number }) => (
  <Text color="orange.400" aria-label={`${n} sur 5`}>
    {"★".repeat(n)}
    {"☆".repeat(5 - n)}
  </Text>
)

/** Témoignages validés par l'administration. */
const Testimonials = ({ limit }: { limit?: number }) => {
  const { data } = useGetTestimonialsQuery()
  const items = (data ?? []).slice(0, limit)
  if (items.length === 0) return null

  return (
    <Stack gap="4">
      <Heading as="h3" size="xl">
        Ils nous font confiance
      </Heading>
      <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap="4">
        {items.map((t) => (
          <Box key={t.id} borderWidth="1px" borderRadius="md" p="4">
            {t.rating ? <Stars n={t.rating} /> : null}
            <Text my="2" whiteSpace="pre-wrap">
              « {t.text} »
            </Text>
            <Text fontWeight="semibold">{t.authorName}</Text>
            {t.role && (
              <Text fontSize="sm" color="fg.muted">
                {t.role}
              </Text>
            )}
          </Box>
        ))}
      </SimpleGrid>
    </Stack>
  )
}

export default Testimonials
