import { Box, Card, HStack, Text } from "@chakra-ui/react"
import CourseTitle from "../../../components/common/CourseTitle"
import { Monogramme } from "../../../components/layout/Sidebar"
import { formatDate } from "../../../utils/format"
import type { Certificate } from "../types"

const CertificateCard = ({ certificate }: { certificate: Certificate }) => (
  <Card.Root>
    <Card.Body gap="2">
      <HStack gap="3" align="center">
        <Monogramme />
        <Box minW="0">
          <CourseTitle courseId={certificate.courseId} fontWeight="semibold" fontSize="lg" />
        </Box>
      </HStack>
      <Text fontSize="sm" color="fg.muted">
        Délivré le {formatDate(certificate.issuedAt)}
      </Text>
      <Text fontSize="sm">Numéro : {certificate.certificateNumber}</Text>
    </Card.Body>
  </Card.Root>
)

export default CertificateCard
