import type { StudentStatus } from "./types"

/** Libellés et couleurs des statuts d'élève du tableau de bord (règles calculées par le backend). */
export const STATUS_LABEL: Record<StudentStatus, string> = {
  struggling: "En difficulté",
  inactive: "Inactif",
  not_started: "Pas commencé",
  ok: "Régulier",
}

export const STATUS_COLOR: Record<StudentStatus, string> = {
  struggling: "red",
  inactive: "orange",
  not_started: "gray",
  ok: "green",
}

export const STATUS_HELP: Record<StudentStatus, string> = {
  struggling: "Moyenne aux quiz sous 50 %",
  inactive: "Aucune activité depuis plus de 7 jours",
  not_started: "Inscrit à aucun cours de la classe",
  ok: "Actif cette semaine, moyenne correcte",
}

/** « ABC123 » -> « ABC-123 », plus facile à dicter et à recopier au tableau. */
export const formatJoinCode = (code: string): string =>
  code.length === 6 ? `${code.slice(0, 3)}-${code.slice(3)}` : code

/** « aujourd'hui », « hier », « il y a 5 jours », « jamais ». */
export const formatLastActivity = (iso: string | null, now: Date = new Date()): string => {
  if (!iso) return "jamais"
  const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()
  const days = Math.round((startOfDay(now) - startOfDay(new Date(iso))) / 86_400_000)
  if (days <= 0) return "aujourd'hui"
  if (days === 1) return "hier"
  return `il y a ${days} jours`
}

/** Moyenne ou tiret quand il n'y a pas encore de données. */
export const formatPercent = (value: number | null): string => (value === null ? "—" : `${value} %`)
