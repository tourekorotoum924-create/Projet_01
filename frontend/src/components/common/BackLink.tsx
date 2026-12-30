import { Link } from "@chakra-ui/react"
import { LuArrowLeft } from "react-icons/lu"
import { Link as RouterLink } from "react-router-dom"

/**
 * Lien de retour, le même sur toutes les pages : une flèche, aligné sur le titre (pas de marge de bouton),
 * zone tactile de 44 px. Géré par le routeur : pas de rechargement, la session reste en mémoire.
 */
const BackLink = ({ to, children }: { to: string; children: string }) => (
  <Link
    asChild
    alignSelf="start"
    display="inline-flex"
    alignItems="center"
    gap="1.5"
    minH="11"
    my="-2"
    fontSize="sm"
    fontWeight="medium"
    color="fg.muted"
    textDecoration="none"
    _hover={{ color: "fg", textDecoration: "underline" }}
  >
    <RouterLink to={to}>
      <LuArrowLeft aria-hidden />
      {children}
    </RouterLink>
  </Link>
)

export default BackLink
