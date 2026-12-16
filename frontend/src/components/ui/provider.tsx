import { ChakraProvider } from "@chakra-ui/react"
import { system } from "../../theme"
import { ThemeProvider, type ThemeProviderProps } from "next-themes"

/** Équivalent du snippet « provider » de la CLI Chakra, versionné dans le dépôt (aucune commande à lancer). */
export function Provider(props: ThemeProviderProps) {
  return (
    <ChakraProvider value={system}>
      <ThemeProvider attribute="class" disableTransitionOnChange {...props} />
    </ChakraProvider>
  )
}
