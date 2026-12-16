export const MAX_LOGO_BYTES = 300_000
export const LOGO_TYPES = ["image/png", "image/jpeg", "image/webp", "image/svg+xml"]

/** Message d'erreur si le fichier ne convient pas, sinon null (mêmes limites que le serveur). */
export const logoFileError = (file: { type: string; size: number }): string | null => {
  if (!LOGO_TYPES.includes(file.type)) return "Formats acceptés : PNG, JPEG, WebP ou SVG."
  if (file.size > MAX_LOGO_BYTES) return `Logo trop lourd (max ${Math.round(MAX_LOGO_BYTES / 1000)} Ko).`
  return null
}

export const readAsDataUrl = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(new Error("Lecture du fichier impossible"))
    reader.readAsDataURL(file)
  })
