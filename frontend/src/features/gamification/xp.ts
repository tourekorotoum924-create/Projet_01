import type { LevelInfo } from "./types"

/** Part (0-100) du chemin parcouru dans le niveau courant ; 100 au niveau maximal. */
export const levelProgress = (xp: number, level: LevelInfo): number => {
  if (level.nextXp === null) return 100
  const span = level.nextXp - level.xpFloor
  if (span <= 0) return 100
  return Math.max(0, Math.min(100, Math.round(((xp - level.xpFloor) / span) * 100)))
}
