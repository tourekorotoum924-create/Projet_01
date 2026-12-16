import { Heading, Stack, Tabs } from '@chakra-ui/react'
import { BackLink } from '../components/BackLink'
import FermatCorollaireStepper from './FermatCorollaireStepper'
import FermatStepper from './FermatStepper'

export default function FermatMethodsStepper() {
  return (
    <Stack gap="5">
      <BackLink />
      <Heading size="lg">Méthodes basées sur le théorème de Fermat</Heading>

      <Tabs.Root defaultValue="fermat" variant="enclosed" colorPalette="teal" lazyMount>
        <Tabs.List>
          <Tabs.Trigger value="fermat">Petit théorème de Fermat</Tabs.Trigger>
          <Tabs.Trigger value="corollaire">Corollaire</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="fermat">
          <FermatStepper />
        </Tabs.Content>
        <Tabs.Content value="corollaire">
          <FermatCorollaireStepper />
        </Tabs.Content>
      </Tabs.Root>
    </Stack>
  )
}
