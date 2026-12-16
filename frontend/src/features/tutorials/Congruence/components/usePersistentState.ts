import { useEffect, useState } from 'react'

/**
 * useState sauvegardé dans localStorage.
 * La lecture se fait dans l'initialiseur de useState (et non dans un useEffect) :
 * pas d'écrasement par les valeurs par défaut, y compris en StrictMode.
 * `isValid` écarte une sauvegarde corrompue ou d'une ancienne version.
 */
export function usePersistentState<T>(key: string, initial: T, isValid: (v: unknown) => v is T) {
  const [state, setState] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key)
      if (raw) {
        const parsed: unknown = JSON.parse(raw)
        if (isValid(parsed)) return parsed
      }
    } catch {
      // stockage indisponible ou JSON invalide : valeurs par défaut
    }
    return initial
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state))
    } catch {
      // quota dépassé / navigation privée : on ignore
    }
  }, [key, state])

  return [state, setState] as const
}

/** Garde de type utilitaire : objet dont chaque clé listée est un entier. */
export const hasIntegers =
  <K extends string>(...keys: K[]) =>
  (v: unknown): v is Record<K, number> =>
    typeof v === 'object' && v !== null && keys.every((k) => Number.isInteger((v as Record<string, unknown>)[k]))
