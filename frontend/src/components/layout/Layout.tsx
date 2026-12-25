import { Link as RouterLink, Outlet, useLocation } from "react-router-dom"
import { Alert, Box, Container, Flex, Link } from "@chakra-ui/react"
import Footer from "./Footer"
import { BarreMobile, Sidebar } from "./Sidebar"
import VerifyEmailBanner from "./VerifyEmailBanner"
import ChoosePasswordGate from "../../features/auth/components/ChoosePasswordGate"
import { useGetMeQuery } from "../../features/auth/authApi"
import { useCurrentUser } from "../../hooks/useCurrentUser"

/**
 * Mise en page : bandeau latéral à icônes à gauche (grand écran) ou barre du haut avec tiroir (téléphone),
 * puis la page. L'accueil occupe toute la largeur (scène 3D) ; les autres pages sont centrées.
 */
const Layout = () => {
  // Restaure la session au chargement de l'app (cookie -> utilisateur)
  useGetMeQuery()
  const { user } = useCurrentUser()
  const { pathname } = useLocation()
  const accueil = pathname === "/"

  return (
    <Flex minH="100dvh">
      {/* Accessibilité : passer directement au contenu au clavier */}
      <Link
        href="#contenu"
        position="absolute"
        left="-9999px"
        _focus={{ left: "4", top: "4", zIndex: "skipLink", bg: "bg", p: "2", borderRadius: "md" }}
      >
        Aller au contenu
      </Link>

      <Sidebar display={{ base: "none", md: "block" }} />

      <Flex direction="column" flex="1" minW="0">
        <BarreMobile display={{ base: "flex", md: "none" }} />
        <VerifyEmailBanner />
        {user?.admin2faPending && (
          <Alert.Root status="warning" variant="subtle" borderRadius="0" size="sm">
            <Alert.Indicator />
            <Alert.Content>
              <Alert.Description>
                Les droits d'administration demandent la double authentification.{" "}
                <Link asChild fontWeight="semibold">
                  <RouterLink to="/security">Active-la sur la page Sécurité</RouterLink>
                </Link>
                .
              </Alert.Description>
            </Alert.Content>
          </Alert.Root>
        )}

        {accueil && !user?.mustChangePassword ? (
          <Box as="main" id="contenu" flex="1">
            <Outlet />
          </Box>
        ) : (
          <Container as="main" id="contenu" maxW="6xl" flex="1" py={{ base: "6", md: "10" }} px={{ base: "4", md: "8" }}>
            {/* Mot de passe provisoire d'un élève importé : à remplacer avant tout le reste */}
            {user?.mustChangePassword ? <ChoosePasswordGate /> : <Outlet />}
          </Container>
        )}
        <Footer />
      </Flex>
    </Flex>
  )
}

export default Layout
