import { Heading, HStack, Image } from "@chakra-ui/react"
import { Monogramme } from "../../../components/layout/Sidebar"
import { useGetSiteSettingsQuery } from "../siteApi"

/** Logo du site (image envoyée par l'administration) ou, à défaut, le symbole Sira MathLab, suivi du nom. */
const Logo = ({ height = "36px" }: { height?: string }) => {
  const { data, isLoading } = useGetSiteSettingsQuery()
  const name = data?.companyName ?? "Sira Mathlab"
  return (
    <HStack gap="2">
      {data?.logo && <Image src={data.logo} alt={`Logo ${name}`} h={height} w="auto" />}
      {!isLoading && !data?.logo && <Monogramme taille={height} />}
      <Heading as="span" size="lg">
        {name}
      </Heading>
    </HStack>
  )
}

export default Logo
