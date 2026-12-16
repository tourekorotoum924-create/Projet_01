import type { ReactNode } from "react"
import { Link as RouterLink } from "react-router-dom"
import { Alert, Box, Button, Container, Flex, HStack, Link } from "@chakra-ui/react"
import { useCurrentUser } from "../../hooks/useCurrentUser"
import Logo from "../../features/site/components/Logo"
import { useLogoutMutation } from "../../features/auth/authApi"

const NavLink = ({ to, children }: { to: string; children: ReactNode }) => (
  <Button asChild variant="ghost" size="sm">
    <RouterLink to={to}>{children}</RouterLink>
  </Button>
)

const DashHeader = () => {
  const { user, isAuthenticated, isAdmin, isInstructor } = useCurrentUser()
  const [logout, { isLoading }] = useLogoutMutation()

  return (
    <Box
      as="header"
      position="sticky"
      top="0"
      zIndex="sticky"
      bg="bg"
      borderBottomWidth="1px"
      borderColor="border"
    >
      <Container maxW="7xl">
        <Flex align="center" justify="space-between" py="3" gap="4" wrap="wrap">
          <RouterLink to="/" aria-label="Accueil">
            <Logo />
          </RouterLink>

          <HStack as="nav" gap="1" wrap="wrap">
            <NavLink to="/courses">Cours</NavLink>
            <NavLink to="/blog">Blog</NavLink>
            <NavLink to="/about">À propos</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            {isAuthenticated && (
              <>
                <NavLink to="/my-learning">Mon apprentissage</NavLink>
                <NavLink to="/tutoriels">Tutoriels</NavLink>
                <NavLink to="/progress">Ma progression</NavLink>
                <NavLink to="/certificates">Certificats</NavLink>
                <NavLink to="/payments">Paiements</NavLink>
                <NavLink to="/security">Sécurité</NavLink>
              </>
            )}
            {isInstructor && <NavLink to="/studio">Espace formateur</NavLink>}
            {isAdmin && <NavLink to="/admin/users">Utilisateurs</NavLink>}
            {isAdmin && <NavLink to="/admin/payments">Paiements à confirmer</NavLink>}
            {isAdmin && <NavLink to="/admin/site">Site</NavLink>}

            {isAuthenticated ? (
              <Button
                size="sm"
                variant="outline"
                loading={isLoading}
                onClick={() => logout()}
              >
                Se déconnecter
              </Button>
            ) : (
              <>
                <NavLink to="/login">Se connecter</NavLink>
                <Button asChild size="sm">
                  <RouterLink to="/register">Créer un compte</RouterLink>
                </Button>
              </>
            )}
          </HStack>
        </Flex>
        {user?.admin2faPending && (
          <Alert.Root status="warning" variant="subtle" mb="3" size="sm">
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
      </Container>
    </Box>
  )
}

export default DashHeader
