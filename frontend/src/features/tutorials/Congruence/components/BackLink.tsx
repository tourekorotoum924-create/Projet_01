import { Link } from '@chakra-ui/react'
import { Link as RouterLink } from 'react-router-dom'

/** Lien de retour géré par le routeur (pas de rechargement de page, la session reste en mémoire). */
export function BackLink({ to = '/tutoriels', children = '← Tous les tutoriels' }: {
  to?: string
  children?: string
}) {
  return (
    <Link asChild color="teal.600" fontWeight="medium" alignSelf="flex-start">
      <RouterLink to={to}>{children}</RouterLink>
    </Link>
  )
}
