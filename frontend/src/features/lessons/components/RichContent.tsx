import { useState } from "react"
import katex from "katex"
import "katex/dist/katex.min.css"
import { Box, Button, Stack, Text } from "@chakra-ui/react"
import { LuExternalLink } from "react-icons/lu"
import { Link as RouterLink } from "react-router-dom"
import { parseLesson, splitMath } from "../richContent"
import { tutorialLabel, tutorialUrl } from "../tutorials"

// strict: "ignore" : une commande inconnue n'écrit rien dans la console ; throwOnError: false :
// une formule invalide s'affiche en rouge au lieu de casser la page. KaTeX n'exécute pas de script.
const renderTex = (tex: string, displayMode: boolean): string =>
  katex.renderToString(tex, { displayMode, throwOnError: false, strict: "ignore", trust: false })

export const MathText = ({ text }: { text: string }) => (
  <>
    {splitMath(text).map((segment, index) => {
      if (segment.kind === "text") return <span key={index}>{segment.value}</span>
      if (segment.kind === "inline") {
        return <span key={index} dangerouslySetInnerHTML={{ __html: renderTex(segment.value, false) }} />
      }
      return (
        <Box
          key={index}
          my="2"
          overflowX="auto"
          dangerouslySetInnerHTML={{ __html: renderTex(segment.value, true) }}
        />
      )
    })}
  </>
)

/** Indices dévoilés un par un : l'indice suivant n'est proposé qu'après avoir lu le précédent. */
const Hints = ({ hints }: { hints: string[] }) => {
  const [shown, setShown] = useState(0)
  return (
    <Stack gap="2" borderLeftWidth="3px" borderColor="border.emphasized" pl="3" my="2">
      {hints.slice(0, shown).map((hint, index) => (
        <Box key={index}>
          <Text as="span" fontWeight="semibold">
            Indice {index + 1} :{" "}
          </Text>
          <MathText text={hint} />
        </Box>
      ))}
      {shown < hints.length && (
        <Button size="xs" variant="outline" alignSelf="start" onClick={() => setShown(shown + 1)}>
          {shown === 0 ? "Besoin d'un indice ?" : "Un autre indice"}
        </Button>
      )}
    </Stack>
  )
}

const Solution = ({ text }: { text: string }) => {
  const [open, setOpen] = useState(false)
  if (!open) {
    return (
      <Button size="sm" variant="outline" alignSelf="start" onClick={() => setOpen(true)}>
        Afficher la solution (essayez d'abord !)
      </Button>
    )
  }
  return (
    <Box borderWidth="1px" borderRadius="md" p="3" bg="bg.subtle" my="2">
      <Text fontWeight="semibold" mb="1">
        Solution
      </Text>
      <Box whiteSpace="pre-wrap">
        <MathText text={text} />
      </Box>
      <Button size="xs" variant="ghost" mt="2" onClick={() => setOpen(false)}>
        Masquer
      </Button>
    </Box>
  )
}

/**
 * Bouton vers le stepper interactif corrigé qui reprend la méthode de l'exercice (page /tutoriels/…).
 * Il s'ouvre dans un nouvel onglet : l'élève garde l'exercice, ses indices et la solution sous les yeux.
 */
const TutorialLink = ({ path }: { path: string }) => {
  const url = tutorialUrl(path)
  if (!url) return null
  return (
    // Titre long sur téléphone : le texte passe à la ligne au lieu d'élargir toute la page
    <Button
      asChild
      size="sm"
      variant="subtle"
      colorPalette="teal"
      alignSelf="start"
      maxW="full"
      h="auto"
      minH="8"
      py="1.5"
      whiteSpace="normal"
      textAlign="start"
    >
      <RouterLink to={url} target="_blank" rel="noopener" title={tutorialLabel(path)}>
        Revoir la méthode pas à pas : {tutorialLabel(path)} <LuExternalLink />
      </RouterLink>
    </Button>
  )
}

/** Affiche le contenu d'une leçon : texte, formules LaTeX, indices, lien vers le stepper et solution à dévoiler. */
const RichContent = ({ content }: { content: string }) => (
  <Stack gap="3" lineHeight="tall">
    {parseLesson(content).map((block, index) => {
      if (block.type === "hints") return <Hints key={index} hints={block.hints} />
      if (block.type === "solution") return <Solution key={index} text={block.text} />
      if (block.type === "tutorial") return <TutorialLink key={index} path={block.path} />
      return (
        <Box key={index} whiteSpace="pre-wrap">
          <MathText text={block.text} />
        </Box>
      )
    })}
  </Stack>
)

export default RichContent
