import { GUIDE_CONTENT } from '.'

/** Texte exact de backend/app/data/guided_exercises.json : { chemin: { path, method, problems } }, trié par chemin. */
export function guidedJson(): string {
  const byPath = Object.fromEntries(
    [...GUIDE_CONTENT].sort((a, b) => a.path.localeCompare(b.path)).map((g) => [g.path, g]),
  )
  return `${JSON.stringify(byPath, null, 1)}\n`
}
