import { Link as RouterLink } from "react-router-dom"
import { Card, Heading, Image, SimpleGrid, Stack, Text } from "@chakra-ui/react"
import EmptyState from "../../../components/common/EmptyState"
import ErrorAlert from "../../../components/common/ErrorAlert"
import PageLoader from "../../../components/common/PageLoader"
import { formatDate } from "../formatDate"
import { useGetBlogQuery } from "../siteApi"

const BlogPage = () => {
  const { data, isLoading, error } = useGetBlogQuery()
  if (isLoading) return <PageLoader />

  return (
    <Stack gap="6">
      <Heading as="h2" size="2xl">
        Blog
      </Heading>
      <ErrorAlert error={error} title="Blog indisponible" />
      {data?.length === 0 && <EmptyState message="Aucun article pour le moment." />}
      <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap="6">
        {data?.map((p) => (
          <Card.Root key={p.id} overflow="hidden">
            {p.coverUrl && <Image src={p.coverUrl} alt="" h="40" objectFit="cover" loading="lazy" />}
            <Card.Body gap="2">
              <Card.Title>
                <RouterLink to={`/blog/${p.slug}`}>{p.title}</RouterLink>
              </Card.Title>
              <Text fontSize="xs" color="fg.muted">
                {formatDate(p.publishedAt)} · {p.author}
              </Text>
              <Text fontSize="sm">{p.excerpt}</Text>
            </Card.Body>
          </Card.Root>
        ))}
      </SimpleGrid>
    </Stack>
  )
}

export default BlogPage
