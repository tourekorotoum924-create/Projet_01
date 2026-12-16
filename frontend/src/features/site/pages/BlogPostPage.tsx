import { Link as RouterLink, useParams } from "react-router-dom"
import { Button, Heading, Image, Stack, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import PageLoader from "../../../components/common/PageLoader"
import RichContent from "../../lessons/components/RichContent"
import { formatDate } from "../formatDate"
import { useGetPostQuery } from "../siteApi"

const BlogPostPage = () => {
  const { slug = "" } = useParams()
  const { data, isLoading, error } = useGetPostQuery(slug)
  if (isLoading) return <PageLoader />
  if (!data) return <ErrorAlert error={error} title="Article introuvable" />

  return (
    <Stack gap="5" maxW="3xl" mx="auto">
      <Button asChild variant="ghost" size="sm" alignSelf="start">
        <RouterLink to="/blog">← Blog</RouterLink>
      </Button>
      {data.coverUrl && <Image src={data.coverUrl} alt="" borderRadius="md" maxH="72" objectFit="cover" />}
      <Heading as="h2" size="3xl">
        {data.title}
      </Heading>
      <Text fontSize="sm" color="fg.muted">
        {formatDate(data.publishedAt)} · {data.author}
      </Text>
      {/* Texte brut + formules LaTeX : jamais de HTML venant du contenu */}
      <RichContent content={data.content ?? ""} />
    </Stack>
  )
}

export default BlogPostPage
