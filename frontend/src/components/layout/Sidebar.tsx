import { useState, type ReactElement, type ReactNode } from "react"
import { Link as RouterLink, NavLink } from "react-router-dom"
import {
  Box,
  CloseButton,
  Drawer,
  Flex,
  HStack,
  Icon,
  IconButton,
  Portal,
  Stack,
  Text,
  Tooltip,
  type BoxProps,
  type FlexProps,
} from "@chakra-ui/react"
import type { IconType } from "react-icons"
import { LuLogIn, LuLogOut, LuMenu, LuMoon, LuPanelLeftClose, LuPanelLeftOpen, LuSun, LuUserPlus } from "react-icons/lu"
import { useTheme } from "next-themes"
import { useLogoutMutation } from "../../features/auth/authApi"
import { useGetSiteSettingsQuery } from "../../features/site/siteApi"
import { useCurrentUser } from "../../hooks/useCurrentUser"
import { sectionsDeNavigation, type NavItem } from "./navigation"

const CLE_DEPLIE = "sira:bandeau-deplie"
const LARGEUR_REPLIE = "76px"
const LARGEUR_DEPLIE = "252px"

const lirePreference = () => {
  try {
    return localStorage.getItem(CLE_DEPLIE) !== "non"
  } catch {
    return true
  }
}

/** Monogramme doré de Sira Mathlab (aucune image à télécharger). */
export const Monogramme = ({ taille = "10" }: { taille?: string }) => (
  <Flex
    w={taille}
    h={taille}
    flex="none"
    align="center"
    justify="center"
    borderRadius="xl"
    bgGradient="to-br"
    gradientFrom="xp.300"
    gradientTo="xp.500"
    color="xp.950"
    fontWeight="black"
    fontSize="xl"
    boxShadow="0 4px 14px rgba(232, 181, 46, 0.35)"
    aria-hidden="true"
  >
    ∑
  </Flex>
)

/** Libellé affiché au survol quand le bandeau est replié (seules les icônes sont visibles). */
const InfoBulle = ({ label, actif, children }: { label: string; actif: boolean; children: ReactElement }) =>
  actif ? (
    <Tooltip.Root positioning={{ placement: "right" }} openDelay={150} closeDelay={0}>
      <Tooltip.Trigger asChild>{children}</Tooltip.Trigger>
      <Portal>
        <Tooltip.Positioner>
          <Tooltip.Content>{label}</Tooltip.Content>
        </Tooltip.Positioner>
      </Portal>
    </Tooltip.Root>
  ) : (
    children
  )

const styleOnglet = (deplie: boolean, actif = false): FlexProps => ({
  position: "relative",
  align: "center",
  gap: "3",
  h: "11",
  px: deplie ? "3" : "0",
  justify: deplie ? "flex-start" : "center",
  borderRadius: "lg",
  color: actif ? "xp.300" : "whiteAlpha.800",
  bg: actif ? "whiteAlpha.100" : "transparent",
  transition: "background 0.15s, color 0.15s",
  _hover: { bg: "whiteAlpha.100", color: actif ? "xp.200" : "white" },
})

const Onglet = ({ item, deplie, onNavigate }: { item: NavItem; deplie: boolean; onNavigate?: () => void }) => (
  <InfoBulle label={item.label} actif={!deplie}>
    <NavLink to={item.to} end={item.end} onClick={onNavigate} aria-label={deplie ? undefined : item.label}>
      {({ isActive }) => (
        <Flex {...styleOnglet(deplie, isActive)}>
          {isActive && (
            <Box position="absolute" left="-3" top="2.5" bottom="2.5" w="1" borderRadius="full" bg="xp.400" />
          )}
          <Icon boxSize="5" flex="none">
            <item.icon />
          </Icon>
          {deplie && (
            <Text fontSize="sm" fontWeight={isActive ? "semibold" : "medium"} truncate>
              {item.label}
            </Text>
          )}
        </Flex>
      )}
    </NavLink>
  </InfoBulle>
)

/** Bouton du bas du bandeau (mode sombre, repli, déconnexion…), au même format que les onglets. */
const Action = ({
  label,
  icon,
  deplie,
  onClick,
  children,
}: {
  label: string
  icon: IconType
  deplie: boolean
  onClick: () => void
  children?: ReactNode
}) => (
  <InfoBulle label={label} actif={!deplie}>
    <Flex asChild w="full" cursor="pointer" {...styleOnglet(deplie)}>
      <button type="button" onClick={onClick} aria-label={label}>
        <Icon as={icon} boxSize="5" flex="none" />
        {deplie && (
          <Text fontSize="sm" fontWeight="medium" truncate>
            {children ?? label}
          </Text>
        )}
      </button>
    </Flex>
  </InfoBulle>
)

const ModeCouleur = ({ deplie }: { deplie: boolean }) => {
  const { resolvedTheme, setTheme } = useTheme()
  const sombre = resolvedTheme === "dark"
  return (
    <Action
      label={sombre ? "Passer en mode clair" : "Passer en mode sombre"}
      icon={sombre ? LuSun : LuMoon}
      deplie={deplie}
      onClick={() => setTheme(sombre ? "light" : "dark")}
    >
      {sombre ? "Mode clair" : "Mode sombre"}
    </Action>
  )
}

const ROLES: Record<string, string> = { student: "Élève", instructor: "Formateur", admin: "Administrateur" }

const Profil = ({ deplie }: { deplie: boolean }) => {
  const { user } = useCurrentUser()
  const [logout, { isLoading }] = useLogoutMutation()

  if (!user) {
    return (
      <Stack gap="1">
        <InfoBulle label="Se connecter" actif={!deplie}>
          <RouterLink to="/login" aria-label={deplie ? undefined : "Se connecter"}>
            <Flex {...styleOnglet(deplie)}>
              <Icon boxSize="5" flex="none">
                <LuLogIn />
              </Icon>
              {deplie && <Text fontSize="sm" fontWeight="medium">Se connecter</Text>}
            </Flex>
          </RouterLink>
        </InfoBulle>
        <InfoBulle label="Créer un compte" actif={!deplie}>
          <RouterLink to="/register" aria-label={deplie ? undefined : "Créer un compte"}>
            <Flex
              {...styleOnglet(deplie)}
              bg="xp.400"
              color="xp.950"
              _hover={{ bg: "xp.300", color: "xp.950" }}
              fontWeight="semibold"
            >
              <Icon boxSize="5" flex="none">
                <LuUserPlus />
              </Icon>
              {deplie && <Text fontSize="sm">Créer un compte</Text>}
            </Flex>
          </RouterLink>
        </InfoBulle>
      </Stack>
    )
  }

  const initiale = user.username.charAt(0).toUpperCase()
  return (
    <Stack gap="1">
      <HStack gap="3" px={deplie ? "2" : "0"} py="2" justify={deplie ? "flex-start" : "center"}>
        <Flex
          w="9"
          h="9"
          flex="none"
          align="center"
          justify="center"
          borderRadius="full"
          bg="brand.400"
          color="white"
          fontWeight="bold"
          borderWidth="2px"
          borderColor="xp.400"
          title={user.username}
          aria-hidden="true"
        >
          {initiale}
        </Flex>
        {deplie && (
          <Box minW="0">
            <Text fontSize="sm" fontWeight="semibold" color="white" truncate>
              {user.username}
            </Text>
            <Text fontSize="xs" color="whiteAlpha.600">
              {ROLES[user.role] ?? user.role}
            </Text>
          </Box>
        )}
      </HStack>
      <Action label="Se déconnecter" icon={LuLogOut} deplie={deplie} onClick={() => !isLoading && logout()} />
    </Stack>
  )
}

/** Contenu du bandeau : utilisé à gauche sur grand écran et dans le tiroir sur téléphone. */
const ContenuBandeau = ({
  deplie,
  onNavigate,
  onBasculer,
}: {
  deplie: boolean
  onNavigate?: () => void
  onBasculer?: () => void
}) => {
  const { isAuthenticated, isInstructor, isAdmin, isDirector } = useCurrentUser()
  const { data: site } = useGetSiteSettingsQuery()
  const sections = sectionsDeNavigation({ isAuthenticated, isInstructor, isAdmin, isDirector })

  return (
    <Flex
      direction="column"
      h="full"
      bgGradient="to-b"
      gradientFrom="brand.950"
      gradientTo="brand.900"
      color="white"
      py="4"
      px="3"
      gap="3"
    >
      <RouterLink to="/" onClick={onNavigate} aria-label="Accueil Sira Mathlab">
        <HStack gap="3" px={deplie ? "1" : "0"} justify={deplie ? "flex-start" : "center"}>
          <Monogramme />
          {deplie && (
            <Box minW="0">
              <Text fontWeight="bold" fontSize="md" lineHeight="1.2" truncate>
                {site?.companyName ?? "Sira Mathlab"}
              </Text>
              <Text fontSize="xs" color="xp.300" truncate>
                Les maths, pas à pas
              </Text>
            </Box>
          )}
        </HStack>
      </RouterLink>

      <Box as="nav" aria-label="Navigation principale" flex="1" overflowY="auto" mt="3" mx="-1" px="1">
        {sections.map((section, index) => (
          <Box key={section.id} mb="3">
            {deplie ? (
              <Text
                fontSize="2xs"
                fontWeight="semibold"
                textTransform="uppercase"
                letterSpacing="wider"
                color="whiteAlpha.500"
                px="3"
                mb="1"
              >
                {section.title}
              </Text>
            ) : (
              index > 0 && <Box h="1px" bg="whiteAlpha.200" mx="3" mb="3" />
            )}
            <Stack gap="1">
              {section.items.map((item) => (
                <Onglet key={item.to} item={item} deplie={deplie} onNavigate={onNavigate} />
              ))}
            </Stack>
          </Box>
        ))}
      </Box>

      <Stack gap="1" borderTopWidth="1px" borderColor="whiteAlpha.200" pt="3">
        <ModeCouleur deplie={deplie} />
        {onBasculer && (
          <Action
            label={deplie ? "Replier le menu" : "Déplier le menu"}
            icon={deplie ? LuPanelLeftClose : LuPanelLeftOpen}
            deplie={deplie}
            onClick={onBasculer}
          />
        )}
        <Profil deplie={deplie} />
      </Stack>
    </Flex>
  )
}

/** Grand écran : bandeau fixe à gauche, replié (icônes) ou déplié (icônes et libellés). */
export const Sidebar = (props: BoxProps) => {
  const [deplie, setDeplie] = useState(lirePreference)
  const basculer = () =>
    setDeplie((v) => {
      try {
        localStorage.setItem(CLE_DEPLIE, v ? "non" : "oui")
      } catch {
        // pas grave
      }
      return !v
    })

  return (
    <Box
      as="aside"
      position="sticky"
      top="0"
      h="100dvh"
      w={deplie ? LARGEUR_DEPLIE : LARGEUR_REPLIE}
      flex="none"
      transition="width 0.2s ease"
      zIndex="docked"
      borderInlineEndWidth="1px"
      borderColor="transparent"
      _dark={{ borderColor: "whiteAlpha.200" }}
      {...props}
    >
      <ContenuBandeau deplie={deplie} onBasculer={basculer} />
    </Box>
  )
}

/** Téléphone : barre du haut avec le menu, qui ouvre le même bandeau dans un tiroir à gauche. */
export const BarreMobile = (props: FlexProps) => {
  const [ouvert, setOuvert] = useState(false)
  const { data: site } = useGetSiteSettingsQuery()
  const { resolvedTheme, setTheme } = useTheme()
  const sombre = resolvedTheme === "dark"

  return (
    <Flex
      as="header"
      position="sticky"
      top="0"
      zIndex="sticky"
      h="14"
      align="center"
      gap="2"
      px="2"
      bg="brand.950"
      color="white"
      boxShadow="0 2px 12px rgba(0, 0, 0, 0.2)"
      // Mode sombre : la page est presque de la même couleur, un liseré marque la limite
      borderBottomWidth="1px"
      borderColor="transparent"
      _dark={{ borderColor: "whiteAlpha.200" }}
      {...props}
    >
      <IconButton
        aria-label="Ouvrir le menu"
        variant="ghost"
        color="white"
        _hover={{ bg: "whiteAlpha.200" }}
        onClick={() => setOuvert(true)}
      >
        <LuMenu />
      </IconButton>
      <RouterLink to="/" aria-label="Accueil Sira Mathlab">
        <HStack gap="2">
          <Monogramme taille="8" />
          <Text fontWeight="bold">{site?.companyName ?? "Sira Mathlab"}</Text>
        </HStack>
      </RouterLink>
      <Box flex="1" />
      <IconButton
        aria-label={sombre ? "Passer en mode clair" : "Passer en mode sombre"}
        variant="ghost"
        color="white"
        _hover={{ bg: "whiteAlpha.200" }}
        onClick={() => setTheme(sombre ? "light" : "dark")}
      >
        {sombre ? <LuSun /> : <LuMoon />}
      </IconButton>

      <Drawer.Root open={ouvert} onOpenChange={(e) => setOuvert(e.open)} placement="start">
        <Portal>
          <Drawer.Backdrop />
          <Drawer.Positioner>
            <Drawer.Content maxW="280px" bg="brand.950">
              <Drawer.CloseTrigger asChild position="absolute" top="3" right="2" zIndex="1">
                <CloseButton size="sm" color="white" _hover={{ bg: "whiteAlpha.200" }} aria-label="Fermer le menu" />
              </Drawer.CloseTrigger>
              <ContenuBandeau deplie onNavigate={() => setOuvert(false)} />
            </Drawer.Content>
          </Drawer.Positioner>
        </Portal>
      </Drawer.Root>
    </Flex>
  )
}
