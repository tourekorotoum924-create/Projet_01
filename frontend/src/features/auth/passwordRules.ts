/** Mêmes règles que validate_password_strength côté backend : longueur, pas de mot de passe courant. */
const COMMON = new Set([
  "1234567890", "12345678910", "0123456789", "1111111111", "0000000000", "9876543210",
  "azertyuiop", "qwertyuiop", "azerty1234", "azerty12345", "qwerty1234", "qwerty12345",
  "motdepasse", "motdepasse1", "motdepasse123", "password12", "password123", "password1234",
  "passw0rd123", "bonjour123", "bonjour1234", "soleil1234", "iloveyou12", "jetaime123",
  "abcdef1234", "abcdefghij", "azerty123456", "sira123456", "siramathlab", "mathlab123",
  "mathematiques", "mathematique", "bamako1234", "bamako2026", "mali123456", "mali2026!",
  "welcome123", "admin12345", "administrateur", "football123", "1q2w3e4r5t", "a1b2c3d4e5",
])

/** Texte d'aide affiché sous les champs « mot de passe ». */
export const PASSWORD_HINT = "10 caractères minimum. Une petite phrase facile à retenir convient très bien."

export const getPasswordError = (password: string): string | null => {
  if (password.length < 10) return "Le mot de passe doit faire au moins 10 caractères."
  if (new TextEncoder().encode(password).length > 72) return "Le mot de passe est trop long."
  if (COMMON.has(password.toLowerCase()) || new Set(password.toLowerCase()).size < 4) {
    return "Ce mot de passe est trop courant : choisis-en un autre, par exemple une petite phrase."
  }
  return null
}
