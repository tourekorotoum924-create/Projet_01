import CommonBackLink from '../../../../components/common/BackLink'

/** Retour à la liste des tutoriels : le lien de retour commun du site. */
export function BackLink({ to = '/tutoriels', children = 'Tous les tutoriels' }: {
  to?: string
  children?: string
}) {
  return <CommonBackLink to={to}>{children}</CommonBackLink>
}
