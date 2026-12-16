import { Link as RouterLink } from "react-router-dom"
import { Box, Button, Card, Heading, HStack, Image, SimpleGrid, Stack, Text } from "@chakra-ui/react"
import { useCurrentUser } from "../../../hooks/useCurrentUser"
import AdBanner from "../components/AdBanner"
import Testimonials from "../components/Testimonials"
import { useGetBlogQuery, useGetSiteSettingsQuery } from "../siteApi"

const HomePage = () => {
  const { isAuthenticated } = useCurrentUser()
  const { data: site } = useGetSiteSettingsQuery()
  const { data: posts } = useGetBlogQuery()

  return (
    <Stack gap="12">
      <Stack gap="4" py="8" align="start">
        {site?.logo && <Image src={site.logo} alt="" h="16" w="auto" />}
        <Heading as="h1" size="4xl">
          {site?.companyName ?? "Sira Mathlab"}
        </Heading>
        <Text fontSize="xl" color="fg.muted" maxW="2xl">
          {site?.tagline}
        </Text>
        <HStack gap="3" wrap="wrap">
          <Button asChild size="lg">
            <RouterLink to="/courses">Voir les cours</RouterLink>
          </Button>
          {!isAuthenticated && (
            <Button asChild size="lg" variant="outline">
              <RouterLink to="/register">Créer un compte</RouterLink>
            </Button>
          )}
        </HStack>
      </Stack>

      <AdBanner placement="home" />

      {site?.presentation && (
        <Stack gap="2">
          <Heading as="h3" size="xl">
            Qui sommes-nous ?
          </Heading>
          <Text whiteSpace="pre-wrap" lineClamp={5}>
            {site.presentation}
          </Text>
          <Button asChild variant="ghost" alignSelf="start" size="sm">
            <RouterLink to="/about">En savoir plus</RouterLink>
          </Button>
        </Stack>
      )}

      <Testimonials limit={3} />

      {posts && posts.length > 0 && (
        <Stack gap="4">
          <HStack justify="space-between">
            <Heading as="h3" size="xl">
              Du côté du blog
            </Heading>
            <Button asChild variant="ghost" size="sm">
              <RouterLink to="/blog">Tous les articles</RouterLink>
            </Button>
          </HStack>
          <SimpleGrid columns={{ base: 1, md: 3 }} gap="4">
            {posts.slice(0, 3).map((p) => (
              <Card.Root key={p.id}>
                <Card.Body gap="1">
                  <Card.Title>
                    <RouterLink to={`/blog/${p.slug}`}>{p.title}</RouterLink>
                  </Card.Title>
                  <Text fontSize="sm" color="fg.muted">
                    {p.excerpt}
                  </Text>
                </Card.Body>
              </Card.Root>
            ))}
          </SimpleGrid>
        </Stack>
      )}
      <Box />
    </Stack>
  )
}

export default HomePage
