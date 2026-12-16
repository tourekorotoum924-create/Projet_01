import { Heading, HStack, Image } from "@chakra-ui/react"
import { useGetSiteSettingsQuery } from "../siteApi"

/** Logo du site (image envoyée par l'administration) ou, à défaut, le nom de l'entreprise. */
const Logo = ({ height = "36px" }: { height?: string }) => {
  const { data } = useGetSiteSettingsQuery()
  const name = data?.companyName ?? "Sira Mathlab"
  return (
    <HStack gap="2">
      {data?.logo && <Image src={data.logo} alt={`Logo ${name}`} h={height} w="auto" />}
      <Heading as="span" size="lg">
        {name}
      </Heading>
    </HStack>
  )
}

export default Logo
