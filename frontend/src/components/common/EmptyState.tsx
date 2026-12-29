import type { ReactNode } from "react"
import { Box, Stack, Text } from "@chakra-ui/react"

/** Zone vide ; `action` : la suite à proposer (un bouton), pour ne pas laisser l'utilisateur sans issue. */
const EmptyState = ({ message, action }: { message: string; action?: ReactNode }) => (
  <Box borderWidth="1px" borderStyle="dashed" borderRadius="md" p="8">
    <Stack gap="4" align="center">
      <Text color="fg.muted" textAlign="center">
        {message}
      </Text>
      {action}
    </Stack>
  </Box>
)

export default EmptyState
