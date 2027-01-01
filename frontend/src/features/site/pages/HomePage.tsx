import type { ReactNode } from "react"
import { Link as RouterLink } from "react-router-dom"
import {
  Badge,
  Box,
  Button,
  Card,
  Container,
  Flex,
  Heading,
  HStack,
  Icon,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react"
import type { IconType } from "react-icons"
import {
  LuArrowRight,
  LuAward,
  LuBookOpen,
  LuChartLine,
  LuLightbulb,
  LuNotebookPen,
  LuPresentation,
  LuSigma,
  LuSmartphone,
  LuTrophy,
  LuWallet,
  LuWifiOff,
} from "react-icons/lu"
import { useCurrentUser } from "../../../hooks/useCurrentUser"
import AdBanner from "../components/AdBanner"
import Hero3D from "../components/hero3d/Hero3D"
import Testimonials from "../components/Testimonials"
import { useGetBlogQuery, useGetSiteSettingsQuery } from "../siteApi"

const FONCTIONNALITES: { icon: IconType; titre: string; texte: string }[] = [
  {
    icon: LuBookOpen,
    titre: "Des cours clairs",
    texte: "Chapitres, leçons et exemples rédigés pour le programme, avec de vraies formules bien affichées.",
  },
  {
    icon: LuNotebookPen,
    titre: "Un brouillon à côté de chaque question",
    texte: "Écris, dessine, tape tes calculs : ton enseignant voit ta démarche, pas seulement ta réponse.",
  },
  {
    icon: LuSigma,
    titre: "Un clavier de maths",
    texte: "Fractions, racines, π, puissances, congruences : écris comme dans ton cahier, même au téléphone.",
  },
  {
    icon: LuLightbulb,
    titre: "Des tutoriels pas à pas",
    texte: "Les méthodes d'arithmétique déroulées étape par étape, au rythme qui te convient.",
  },
  {
    icon: LuTrophy,
    titre: "Ta progression en un coup d'œil",
    texte: "Points, niveaux et badges récompensent ta régularité. Tes points faibles sont repérés pour toi.",
  },
  {
    icon: LuAward,
    titre: "Des attestations",
    texte: "Chaque cours terminé te donne une attestation numérotée, que tu peux montrer.",
  },
  {
    icon: LuWallet,
    titre: "Paiement Orange Money et Moov",
    texte: "Pas besoin de carte bancaire : tu paies depuis ton téléphone, en francs CFA.",
  },
  {
    icon: LuWifiOff,
    titre: "Pensé pour les petites connexions",
    texte: "Mode économie de données, pages légères, inscription avec ton seul numéro de téléphone.",
  },
]

const ETAPES = [
  { titre: "Inscris-toi", texte: "Avec ton numéro de téléphone ou ton e-mail. Un code par SMS, et c'est parti." },
  { titre: "Choisis ton cours", texte: "Lis la leçon, regarde les exemples, refais les exercices corrigés." },
  { titre: "Entraîne-toi et progresse", texte: "Quiz avec brouillon, tutoriels, badges : tu sais où tu en es." },
]

const Section = ({ titre, intro, children }: { titre: string; intro?: string; children: ReactNode }) => (
  <Stack gap="6">
    <Stack gap="2" maxW="2xl">
      <Heading as="h2" size={{ base: "2xl", md: "3xl" }}>
        {titre}
      </Heading>
      {intro && (
        <Text color="fg.muted" fontSize="lg">
          {intro}
        </Text>
      )}
    </Stack>
    {children}
  </Stack>
)

const HomePage = () => {
  const { user, isAuthenticated, isInstructor } = useCurrentUser()
  const { data: site } = useGetSiteSettingsQuery()
  const { data: posts } = useGetBlogQuery()
  const prenom = user?.username

  return (
    <Box>
      {/* ------------------------------------------------ En-tête 3D */}
      <Box
        as="section"
        position="relative"
        overflow="hidden"
        color="white"
        bgGradient="to-br"
        gradientFrom="brand.950"
        gradientVia="brand.900"
        gradientTo="#1b2c66"
        minH={{ base: "620px", md: "min(88vh, 760px)" }}
        display="flex"
        alignItems={{ base: "flex-end", md: "center" }}
      >
        <Hero3D />
        {/* Voile pour garder le texte lisible devant la scène */}
        <Box
          position="absolute"
          inset="0"
          pointerEvents="none"
          bgGradient={{ base: "to-t", md: "to-r" }}
          gradientFrom="rgba(11, 19, 48, 0.95)"
          gradientVia={{ base: "rgba(11, 19, 48, 0.75)", md: "rgba(11, 19, 48, 0.6)" }}
          gradientTo="rgba(11, 19, 48, 0)"
        />
        <Container position="relative" maxW="6xl" px={{ base: "5", md: "8" }} pt={{ base: "10", md: "20" }} pb={{ base: "16", md: "20" }}>
          <Stack gap="6" maxW="xl">
            <Badge
              alignSelf="start"
              colorPalette="xp"
              variant="subtle"
              size="lg"
              borderRadius="full"
              px="3"
            >
              🇲🇱 Plateforme de mathématiques
            </Badge>
            <Heading as="h1" size={{ base: "4xl", md: "6xl" }} lineHeight="1.05" letterSpacing="-0.03em">
              {prenom ? (
                <>
                  Bon retour, {prenom}.{" "}
                  <Text as="span" color="xp.300">
                    On continue ?
                  </Text>
                </>
              ) : (
                <>
                  Les maths, pas à pas,{" "}
                  <Text as="span" color="xp.300">
                    avec toi.
                  </Text>
                </>
              )}
            </Heading>
            <Text fontSize={{ base: "lg", md: "xl" }} color="whiteAlpha.800" maxW="lg">
              {site?.tagline && site.tagline !== "Les mathématiques, pas à pas"
                ? site.tagline
                : "Cours, exercices corrigés, tutoriels interactifs et quiz avec brouillon : Sira MathLab accompagne chaque élève jusqu'à la réussite, même avec une petite connexion."}
            </Text>
            <HStack gap="3" wrap="wrap">
              <Button asChild size="xl" colorPalette="xp">
                <RouterLink to={isAuthenticated ? "/my-learning" : "/register"}>
                  {isAuthenticated ? "Reprendre mon apprentissage" : "Créer mon compte"} <LuArrowRight />
                </RouterLink>
              </Button>
              <Button
                asChild
                size="xl"
                variant="outline"
                color="white"
                borderColor="whiteAlpha.400"
                _hover={{ bg: "whiteAlpha.100" }}
              >
                <RouterLink to="/courses">Voir les cours</RouterLink>
              </Button>
            </HStack>
            <HStack gap={{ base: "3", md: "5" }} wrap="wrap" fontSize="sm" color="whiteAlpha.800">
              <HStack gap="1.5">
                <Icon as={LuSmartphone} color="xp.300" /> Inscription par téléphone
              </HStack>
              <HStack gap="1.5">
                <Icon as={LuWifiOff} color="xp.300" /> Économie de données
              </HStack>
              <HStack gap="1.5">
                <Icon as={LuSigma} color="xp.300" /> Clavier de maths
              </HStack>
            </HStack>
          </Stack>
        </Container>
      </Box>

      <Container maxW="6xl" px={{ base: "4", md: "8" }} py={{ base: "12", md: "20" }}>
        <Stack gap={{ base: "16", md: "24" }}>
          {/* ------------------------------------------------ Fonctionnalités */}
          <Section
            titre="Tout ce qu'il faut pour progresser"
            intro="Une plateforme conçue au Mali, pour les élèves qui veulent comprendre, pas seulement réciter."
          >
            <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} gap="4">
              {FONCTIONNALITES.map((f) => (
                <Card.Root
                  key={f.titre}
                  variant="outline"
                  transition="transform 0.2s, box-shadow 0.2s"
                  _hover={{ transform: "translateY(-3px)", boxShadow: "lg" }}
                >
                  <Card.Body gap="3">
                    <Flex w="11" h="11" align="center" justify="center" borderRadius="xl" bg="xp.subtle" color="xp.fg">
                      <Icon as={f.icon} boxSize="5" />
                    </Flex>
                    <Card.Title fontSize="md">{f.titre}</Card.Title>
                    <Text fontSize="sm" color="fg.muted">
                      {f.texte}
                    </Text>
                  </Card.Body>
                </Card.Root>
              ))}
            </SimpleGrid>
          </Section>

          {/* ------------------------------------------------ Comment ça marche */}
          <Section titre="Comment ça marche ?">
            <SimpleGrid columns={{ base: 1, md: 3 }} gap="6">
              {ETAPES.map((e, i) => (
                <HStack key={e.titre} align="start" gap="4">
                  <Flex
                    w="12"
                    h="12"
                    flex="none"
                    align="center"
                    justify="center"
                    borderRadius="full"
                    bg="brand.solid"
                    color="white"
                    fontWeight="black"
                    fontSize="xl"
                    borderWidth="3px"
                    borderColor="xp.400"
                  >
                    {i + 1}
                  </Flex>
                  <Stack gap="1">
                    <Text fontWeight="bold" fontSize="lg">
                      {e.titre}
                    </Text>
                    <Text color="fg.muted">{e.texte}</Text>
                  </Stack>
                </HStack>
              ))}
            </SimpleGrid>
          </Section>

          <AdBanner placement="home" />

          {site?.presentation && (
            <Section titre="Qui sommes-nous ?">
              <Text whiteSpace="pre-wrap" lineClamp={5} fontSize="lg" maxW="3xl">
                {site.presentation}
              </Text>
              <Button asChild variant="ghost" alignSelf="start">
                <RouterLink to="/about">
                  En savoir plus <LuArrowRight />
                </RouterLink>
              </Button>
            </Section>
          )}

          <Testimonials limit={3} />

          {/* ------------------------------------------------ Enseignants */}
          <Card.Root bg="bg.panel" overflow="hidden">
            <Flex direction={{ base: "column", md: "row" }} align={{ md: "center" }} gap="6" p={{ base: "6", md: "10" }}>
              <Flex
                w="16"
                h="16"
                flex="none"
                align="center"
                justify="center"
                borderRadius="2xl"
                bg="brand.subtle"
                color="brand.fg"
              >
                <Icon as={LuPresentation} boxSize="8" />
              </Flex>
              <Stack gap="2" flex="1">
                <Heading as="h2" size="xl">
                  Vous enseignez ?
                </Heading>
                <Text color="fg.muted">
                  Créez vos cours et vos quiz, suivez la progression de chaque élève, voyez leur démarche dans leurs
                  brouillons, et générez des exercices avec l'aide de l'IA.
                </Text>
              </Stack>
              <Button asChild size="lg" variant="outline" flex="none">
                <RouterLink to={isInstructor ? "/studio" : "/contact"}>
                  {isInstructor ? "Ouvrir mon espace" : "Nous contacter"} <LuChartLine />
                </RouterLink>
              </Button>
            </Flex>
          </Card.Root>

          {posts && posts.length > 0 && (
            <Section titre="Du côté du blog">
              <SimpleGrid columns={{ base: 1, md: 3 }} gap="4">
                {posts.slice(0, 3).map((p) => (
                  <Card.Root key={p.id} asChild variant="outline" _hover={{ borderColor: "brand.border" }}>
                    <RouterLink to={`/blog/${p.slug}`}>
                      <Card.Body gap="2">
                        <Card.Title>{p.title}</Card.Title>
                        <Text fontSize="sm" color="fg.muted" lineClamp={3}>
                          {p.excerpt}
                        </Text>
                      </Card.Body>
                    </RouterLink>
                  </Card.Root>
                ))}
              </SimpleGrid>
              <Button asChild variant="ghost" alignSelf="start">
                <RouterLink to="/blog">
                  Tous les articles <LuArrowRight />
                </RouterLink>
              </Button>
            </Section>
          )}

          {/* ------------------------------------------------ Appel final */}
          {!isAuthenticated && (
            <Box
              borderRadius="card"
              bgGradient="to-r"
              gradientFrom="brand.900"
              gradientTo="brand.600"
              color="white"
              px={{ base: "6", md: "12" }}
              py={{ base: "10", md: "14" }}
              textAlign="center"
            >
              <Stack gap="5" align="center">
                <Heading as="h2" size={{ base: "2xl", md: "3xl" }}>
                  Prêt à progresser en maths ?
                </Heading>
                <Text color="whiteAlpha.800" maxW="lg">
                  Crée ton compte en une minute avec ton numéro de téléphone, et commence par le chapitre de ton choix.
                </Text>
                <Button asChild size="xl" colorPalette="xp">
                  <RouterLink to="/register">
                    Créer mon compte <LuArrowRight />
                  </RouterLink>
                </Button>
              </Stack>
            </Box>
          )}
        </Stack>
      </Container>
    </Box>
  )
}

export default HomePage
