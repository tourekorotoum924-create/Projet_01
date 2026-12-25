import { Heading, Stack, Text } from "@chakra-ui/react"
import RemediationList from "../components/RemediationList"

/** Tous les chapitres à retravailler de l'élève. */
const RemediationPage = () => (
  <Stack gap="6">
    <div>
      <Heading as="h2" size="2xl">
        À retravailler
      </Heading>
      <Text color="fg.muted">
        Chaque chapitre où une question de quiz est encore fausse a son parcours : relire la leçon, revoir la
        méthode pas à pas, refaire les questions ratées sans note, puis repasser le quiz.
      </Text>
    </div>
    <RemediationList />
  </Stack>
)

export default RemediationPage
