import { useState } from "react"
import katex from "katex"
import "katex/dist/katex.min.css"
import type { ReactNode } from "react"
import { Badge, Box, Button, Heading as Title, HStack, Icon, Stack, Text } from "@chakra-ui/react"
import type { IconType } from "react-icons"
import { LuBookOpen, LuExternalLink, LuLightbulb, LuPenLine, LuSigma, LuTriangleAlert } from "react-icons/lu"
import { Link as RouterLink } from "react-router-dom"
import { parseLesson, splitMath, type Block, type Heading, type HeadingKind } from "../richContent"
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

const BlockView = ({ block }: { block: Block }) => {
  if (block.type === "hints") return <Hints hints={block.hints} />
  if (block.type === "solution") return <Solution text={block.text} />
  if (block.type === "tutorial") return <TutorialLink path={block.path} />
  if (block.type === "heading") return null
  return (
    <Box whiteSpace="pre-wrap">
      <MathText text={block.text} />
    </Box>
  )
}

/* ---------- En-têtes : encadrés de cours, cartes d'exercices, sous-titres ---------- */

// Rubriques de cours : un encadré coloré chacune (les teintes suivent le mode sombre)
const BOXES: Partial<Record<HeadingKind, { palette: string; icon: IconType }>> = {
  definition: { palette: "blue", icon: LuBookOpen },
  theorem: { palette: "purple", icon: LuSigma },
  retain: { palette: "yellow", icon: LuLightbulb },
  warning: { palette: "red", icon: LuTriangleAlert },
  proof: { palette: "gray", icon: LuPenLine },
}

// Niveau d'un exercice (« Niveau moyen ») et médaille d'un défi
const LEVELS: Record<string, string> = { facile: "green", moyen: "orange", difficile: "red", avancé: "purple" }
const MEDALS: Record<string, [string, string]> = {
  BRONZE: ["🥉", "orange"],
  ARGENT: ["🥈", "gray"],
  OR: ["🥇", "yellow"],
}

/** « EXERCICE 2 » -> « Exercice 2 », « DÉFI BRONZE » -> « Défi Bronze » (cartes seulement). */
const cardTitle = (title: string): string => {
  const lower = title.toLocaleLowerCase("fr")
  const text = lower.charAt(0).toLocaleUpperCase("fr") + lower.slice(1)
  return text.replace(/^Défi (\p{L})/u, (_, c: string) => `Défi ${c.toLocaleUpperCase("fr")}`)
}

const Detail = ({ text }: { text: string }) =>
  text ? (
    <Text as="span" fontWeight="normal">
      <MathText text={text} />
    </Text>
  ) : null

const Section = ({ heading, children }: { heading: Heading; children: ReactNode }) => {
  const box = BOXES[heading.kind]
  if (box) {
    return (
      <Stack
        as="section"
        gap="2"
        colorPalette={box.palette}
        bg="colorPalette.subtle"
        borderInlineStartWidth="4px"
        borderColor="colorPalette.solid"
        borderRadius="md"
        px="4"
        py="3"
      >
        <HStack gap="2" align="start" color="colorPalette.fg">
          <Icon as={box.icon} boxSize="4" mt="1" flexShrink={0} aria-hidden />
          <Text fontWeight="bold" fontSize="sm" letterSpacing="wide">
            {heading.title} <Detail text={heading.detail} />
          </Text>
        </HStack>
        {children}
      </Stack>
    )
  }

  if (heading.kind === "exercise" || heading.kind === "example" || heading.kind === "challenge") {
    const level = heading.kind === "exercise" ? heading.detail.replace(/^Niveau\s+/i, "") : ""
    const medal = heading.kind === "challenge" ? MEDALS[heading.title.split(/\s+/).at(-1) ?? ""] : undefined
    return (
      <Stack as="section" gap="3" borderWidth="1px" borderRadius="lg" p="4" bg="bg.panel" shadow="xs">
        <HStack gap="2" wrap="wrap">
          {medal && <span aria-hidden>{medal[0]}</span>}
          <Title as="h3" size="md">
            {cardTitle(heading.title)}
            {heading.kind === "example" && heading.detail && (
              <>
                {" : "}
                <Detail text={heading.detail} />
              </>
            )}
          </Title>
          {level && (
            <Badge colorPalette={LEVELS[level.toLocaleLowerCase("fr")] ?? "gray"} variant="subtle">
              {level}
            </Badge>
          )}
          {heading.kind === "challenge" && heading.detail && <Detail text={heading.detail} />}
        </HStack>
        {children}
      </Stack>
    )
  }

  // Sous-titre de cours (« CONJUGUÉ ET MODULE », « Exemples ») : pas d'encadré
  return (
    <Stack as="section" gap="2">
      <Title as="h3" size="sm" textTransform="uppercase" letterSpacing="wide" color="fg.muted">
        {heading.title} <Detail text={heading.detail} />
      </Title>
      {children}
    </Stack>
  )
}

/** Blocs regroupés sous leur en-tête : un en-tête ouvre une section, jusqu'au suivant. */
const sections = (blocks: Block[]): { heading: Heading | null; blocks: Block[] }[] => {
  const out: { heading: Heading | null; blocks: Block[] }[] = []
  for (const block of blocks) {
    if (block.type === "heading") out.push({ heading: block.heading, blocks: [] })
    else if (out.length) out[out.length - 1].blocks.push(block)
    else out.push({ heading: null, blocks: [block] })
  }
  return out
}

/**
 * Affiche le contenu d'une leçon : rubriques de cours en encadrés, exercices et défis en cartes, formules
 * LaTeX, indices, lien vers le stepper et solution à dévoiler.
 */
const RichContent = ({ content }: { content: string }) => (
  <Stack gap="4" lineHeight="tall">
    {sections(parseLesson(content)).map((section, index) => {
      const body = section.blocks.map((block, i) => <BlockView key={i} block={block} />)
      return section.heading ? (
        <Section key={index} heading={section.heading}>
          {body}
        </Section>
      ) : (
        <Stack key={index} gap="3">
          {body}
        </Stack>
      )
    })}
  </Stack>
)

export default RichContent
