import { useEffect, useState, type ReactNode } from "react"
import { Button, Field, HStack, Input, Text } from "@chakra-ui/react"

export type Identifiant = "phone" | "email"
/** Connexion : en plus, l'identifiant donné par l'école (élèves importés) */
export type Connexion = Identifiant | "username"

const CLE_CHOIX = "sira:identifiant"

/** Dernier choix (téléphone ou e-mail) gardé sur l'appareil, pour la prochaine connexion. */
export const lireChoix = (): Identifiant => {
  try {
    return localStorage.getItem(CLE_CHOIX) === "email" ? "email" : "phone"
  } catch {
    return "phone"
  }
}

/** Dernier choix de connexion, identifiant d'école compris. */
export const lireConnexion = (): Connexion => {
  try {
    return localStorage.getItem(CLE_CHOIX) === "username" ? "username" : lireChoix()
  } catch {
    return "phone"
  }
}

export const garderChoix = (choix: Connexion) => {
  try {
    localStorage.setItem(CLE_CHOIX, choix)
  } catch {
    // stockage indisponible : pas grave
  }
}

/** « +22376112233 » → « +223 76 11 22 33 » (affichage seulement) */
export const formaterTelephone = (numero: string) => {
  const m = /^\+223(\d{2})(\d{2})(\d{2})(\d{2})$/.exec(numero)
  return m ? `+223 ${m.slice(1).join(" ")}` : numero
}

/** Choix « Téléphone » / « E-mail » au-dessus du champ. */
export const ChoixIdentifiant = <T extends Connexion>({
  valeur,
  onChange,
  avecIdentifiant = false,
}: {
  valeur: T
  onChange: (v: T) => void
  /** Connexion seulement : « Identifiant » (comptes créés par une école) */
  avecIdentifiant?: boolean
}) => (
  <HStack gap="2" role="radiogroup" aria-label="Se connecter avec" wrap="wrap">
    {(
      [
        ["phone", "📱 Téléphone"],
        ["email", "✉️ E-mail"],
        ...(avecIdentifiant ? ([["username", "🏫 Identifiant d'école"]] as const) : []),
      ] as [T, string][]
    ).map(([id, label]) => (
      <Button
        key={id}
        type="button"
        size="sm"
        role="radio"
        aria-checked={valeur === id}
        variant={valeur === id ? "solid" : "outline"}
        onClick={() => onChange(id)}
      >
        {label}
      </Button>
    ))}
  </HStack>
)

/** Numéro malien : 8 chiffres, l'indicatif +223 est ajouté par le serveur. */
export const ChampTelephone = ({
  valeur,
  onChange,
  aide,
}: {
  valeur: string
  onChange: (v: string) => void
  aide?: ReactNode
}) => (
  <Field.Root required>
    <Field.Label>Numéro de téléphone</Field.Label>
    <HStack gap="2" w="full">
      <Text color="fg.muted" flex="none" fontWeight="medium">
        +223
      </Text>
      <Input
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        placeholder="70 12 34 56"
        value={valeur}
        onChange={(e) => onChange(e.target.value)}
      />
    </HStack>
    <Field.HelperText>{aide ?? "Numéro Orange, Moov ou Telecel qui reçoit les SMS."}</Field.HelperText>
  </Field.Root>
)

/** Champ du code à 6 chiffres reçu par SMS, avec « Renvoyer le code » après 60 s. */
export const ChampCodeSms = ({
  valeur,
  onChange,
  onRenvoyer,
  renvoiEnCours,
  attenteInitiale = 60,
}: {
  valeur: string
  onChange: (v: string) => void
  onRenvoyer?: () => Promise<unknown> | void
  renvoiEnCours?: boolean
  /** Secondes avant de pouvoir redemander un code (0 : tout de suite) */
  attenteInitiale?: number
}) => {
  const [attente, setAttente] = useState(attenteInitiale)

  useEffect(() => {
    if (attente <= 0) return
    const minuteur = window.setTimeout(() => setAttente((s) => s - 1), 1000)
    return () => window.clearTimeout(minuteur)
  }, [attente])

  return (
    <Field.Root required>
      <Field.Label>Code reçu par SMS</Field.Label>
      <Input
        autoFocus
        inputMode="numeric"
        autoComplete="one-time-code"
        pattern="[0-9]{6}"
        maxLength={6}
        placeholder="123456"
        letterSpacing="0.3em"
        fontSize="xl"
        value={valeur}
        onChange={(e) => onChange(e.target.value.replace(/\D/g, ""))}
      />
      <Field.HelperText>
        Le code est valable 10 minutes.{" "}
        {onRenvoyer &&
          (attente > 0 ? (
            <>Tu pourras demander un nouveau code dans {attente} s.</>
          ) : (
            <Button
              variant="plain"
              size="xs"
              px="0"
              h="auto"
              textDecoration="underline"
              loading={renvoiEnCours}
              onClick={async () => {
                await onRenvoyer()
                setAttente(60)
              }}
            >
              Renvoyer le code
            </Button>
          ))}
      </Field.HelperText>
    </Field.Root>
  )
}
