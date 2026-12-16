import { Badge, Box, Image, Link, SimpleGrid, Stack, Text } from "@chakra-ui/react"
import { useGetAdsQuery } from "../siteApi"
import type { AdPlacement } from "../types"

/** Espace publicitaire : liens externes sponsorisés, ouverts dans un nouvel onglet. */
const AdBanner = ({ placement }: { placement: AdPlacement }) => {
  const { data } = useGetAdsQuery(placement)
  if (!data?.length) return null

  return (
    <SimpleGrid columns={{ base: 1, md: Math.min(data.length, 3) }} gap="4">
      {data.map((ad) => (
        <Link
          key={ad.id}
          href={ad.linkUrl}
          target="_blank"
          rel="noopener noreferrer sponsored"
          _hover={{ textDecoration: "none", shadow: "md" }}
          borderWidth="1px"
          borderRadius="md"
          overflow="hidden"
          display="block"
        >
          {ad.imageUrl && <Image src={ad.imageUrl} alt="" w="full" maxH="40" objectFit="cover" loading="lazy" />}
          <Stack gap="1" p="3">
            <Box>
              <Badge size="xs" variant="subtle">
                Publicité
              </Badge>
            </Box>
            <Text fontWeight="semibold">{ad.title}</Text>
            {ad.text && (
              <Text fontSize="sm" color="fg.muted">
                {ad.text}
              </Text>
            )}
          </Stack>
        </Link>
      ))}
    </SimpleGrid>
  )
}

export default AdBanner
