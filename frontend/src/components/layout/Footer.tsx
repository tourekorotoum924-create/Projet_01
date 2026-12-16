import { Link as RouterLink } from "react-router-dom"
import { Box, Container, Flex, HStack, Link, Stack, Text } from "@chakra-ui/react"
import DataSaverToggle from "../../features/offline/DataSaverToggle"
import { useGetSiteSettingsQuery } from "../../features/site/siteApi"

const Footer = () => {
  const { data: site } = useGetSiteSettingsQuery()

  return (
    <Box as="footer" borderTopWidth="1px" borderColor="border" py="6">
      <Container maxW="7xl">
        <Flex justify="space-between" gap="6" wrap="wrap">
          <Stack gap="1">
            <Text fontWeight="semibold">{site?.companyName ?? "Sira Mathlab"}</Text>
            {site?.tagline && (
              <Text fontSize="sm" color="fg.muted">
                {site.tagline}
              </Text>
            )}
            {site?.contactEmail && <Text fontSize="sm">{site.contactEmail}</Text>}
            {site?.contactPhone && <Text fontSize="sm">{site.contactPhone}</Text>}
          </Stack>
          <HStack gap="4" align="start" wrap="wrap">
            <Link asChild fontSize="sm">
              <RouterLink to="/about">À propos</RouterLink>
            </Link>
            <Link asChild fontSize="sm">
              <RouterLink to="/blog">Blog</RouterLink>
            </Link>
            <Link asChild fontSize="sm">
              <RouterLink to="/contact">Contact</RouterLink>
            </Link>
            {site?.facebookUrl && (
              <Link href={site.facebookUrl} target="_blank" rel="noopener noreferrer" fontSize="sm">
                Facebook
              </Link>
            )}
            {site?.whatsappUrl && (
              <Link href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" fontSize="sm">
                WhatsApp
              </Link>
            )}
          </HStack>
        </Flex>
        <Stack gap="3" mt="4">
          <DataSaverToggle />
          <Text fontSize="sm" color="fg.muted">
            © {new Date().getFullYear()} {site?.companyName ?? "Sira Mathlab"}. Tous droits réservés.
          </Text>
        </Stack>
      </Container>
    </Box>
  )
}

export default Footer
