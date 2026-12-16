const KEY = "sira:data-saver"

/** Lit le réglage "économie de données" (localStorage peut être indisponible). */
export const readDataSaver = (): boolean => {
  try {
    if (localStorage.getItem(KEY) !== null) return localStorage.getItem(KEY) === "1"
  } catch {
    /* ignoré */
  }
  // Par défaut : activé si le navigateur signale Save-Data ou une connexion 2G
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } })
    .connection
  return Boolean(conn?.saveData) || conn?.effectiveType === "2g" || conn?.effectiveType === "slow-2g"
}

export const writeDataSaver = (value: boolean): void => {
  try {
    localStorage.setItem(KEY, value ? "1" : "0")
  } catch {
    /* ignoré */
  }
}

/** Demande au service worker d'effacer les données mises en cache (déconnexion). */
export const clearOfflineData = (): void => {
  navigator.serviceWorker?.controller?.postMessage("clear-data")
}

export const registerServiceWorker = (): void => {
  if (!import.meta.env.PROD || !("serviceWorker" in navigator)) return
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => undefined)
  })
}
