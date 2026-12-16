import { Heading, Link, Stack, Text } from "@chakra-ui/react"
import { Link as RouterLink } from "react-router-dom"
import PageLoader from "../../../components/common/PageLoader"
import TestimonialForm from "../components/TestimonialForm"
import Testimonials from "../components/Testimonials"
import { useGetSiteSettingsQuery } from "../siteApi"

const AboutPage = () => {
  const { data: site, isLoading } = useGetSiteSettingsQuery()
  if (isLoading) return <PageLoader />

  return (
    <Stack gap="10" maxW="4xl">
      <Stack gap="3">
        <Heading as="h2" size="2xl">
          À propos de {site?.companyName}
        </Heading>
        <Text fontSize="lg" color="fg.muted">
          {site?.tagline}
        </Text>
        <Text whiteSpace="pre-wrap">{site?.presentation || "Présentation à venir."}</Text>
      </Stack>

      <Stack gap="1">
        <Heading as="h3" size="lg">
          Nous contacter
        </Heading>
        {site?.contactEmail && <Text>E-mail : {site.contactEmail}</Text>}
        {site?.contactPhone && <Text>Téléphone : {site.contactPhone}</Text>}
        {site?.address && <Text>Adresse : {site.address}</Text>}
        <Link asChild alignSelf="start">
          <RouterLink to="/contact">Écrire un message</RouterLink>
        </Link>
      </Stack>

      <Testimonials />

      <Stack gap="3">
        <Heading as="h3" size="lg">
          Partagez votre expérience
        </Heading>
        <TestimonialForm />
      </Stack>
    </Stack>
  )
}

export default AboutPage
