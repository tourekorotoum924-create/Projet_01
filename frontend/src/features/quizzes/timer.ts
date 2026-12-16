/**
 * Temps restant d'un quiz chronométré.
 * On ne se fie pas à l'horloge du navigateur seule : le serveur donne l'heure limite ET son heure
 * actuelle ; on suit ensuite le temps écoulé localement depuis la réception de cette réponse.
 */
export const remainingMs = (
  deadlineMs: number,
  serverTimeMs: number,
  receivedAtMs: number,
  nowMs: number
): number => deadlineMs - (serverTimeMs + (nowMs - receivedAtMs))

/** 65000 -> "01:05" ; jamais négatif. */
export const formatClock = (ms: number): string => {
  const total = Math.max(0, Math.ceil(ms / 1000))
  const minutes = Math.floor(total / 60)
  const seconds = total % 60
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
}
