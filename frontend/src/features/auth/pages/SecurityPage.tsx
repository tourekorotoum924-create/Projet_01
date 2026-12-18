import { useEffect, useState, type FormEvent } from "react"
import QRCode from "qrcode"
import { Alert, Badge, Box, Button, Card, Code, Field, Heading, HStack, Image, Input, List, Stack, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import PageLoader from "../../../components/common/PageLoader"
import {
  useDisableTwoFactorMutation,
  useEnableTwoFactorMutation,
  useGetTwoFactorStatusQuery,
  useRegenerateRecoveryCodesMutation,
  useStartTwoFactorSetupMutation,
} from "../authApi"
import type { TwoFactorSetup } from "../types"
import PhoneCard from "../components/PhoneCard"

/** Codes de secours : montrés une seule fois, à recopier ou télécharger. */
const RecoveryCodesBox = ({ codes, onClose }: { codes: string[]; onClose: () => void }) => {
  const download = () => {
    const text = `Codes de secours Sira Mathlab (chacun ne sert qu'une fois)\n\n${codes.join("\n")}\n`
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }))
    const a = document.createElement("a")
    a.href = url
    a.download = "sira-mathlab-codes-de-secours.txt"
    a.click()
    URL.revokeObjectURL(url)
  }
  return (
    <Alert.Root status="warning" variant="subtle">
      <Alert.Indicator />
      <Alert.Content gap="3">
        <Alert.Title>Tes codes de secours (affichés une seule fois)</Alert.Title>
        <Alert.Description>
          Garde-les en lieu sûr (papier, gestionnaire de mots de passe). Sans ton téléphone, chacun permet une connexion.
        </Alert.Description>
        <Box display="grid" gridTemplateColumns="repeat(2, max-content)" columnGap="6" rowGap="1" fontFamily="mono">
          {codes.map((c) => (
            <Text key={c}>{c}</Text>
          ))}
        </Box>
        <HStack gap="2">
          <Button size="sm" variant="outline" onClick={download}>
            Télécharger
          </Button>
          <Button size="sm" onClick={onClose}>
            Je les ai notés
          </Button>
        </HStack>
      </Alert.Content>
    </Alert.Root>
  )
}

/** Activation : mot de passe, puis QR code à scanner, puis premier code. */
const EnableFlow = ({ onCodes }: { onCodes: (codes: string[]) => void }) => {
  const [password, setPassword] = useState("")
  const [code, setCode] = useState("")
  const [setup, setSetup] = useState<TwoFactorSetup | null>(null)
  const [qr, setQr] = useState<string | null>(null)
  const [start, startState] = useStartTwoFactorSetupMutation()
  const [enable, enableState] = useEnableTwoFactorMutation()

  useEffect(() => {
    if (!setup) return
    let alive = true
    QRCode.toDataURL(setup.otpauthUri, { margin: 1, width: 220 })
      .then((url) => alive && setQr(url))
      .catch(() => alive && setQr(null))
    return () => {
      alive = false
    }
  }, [setup])

  const submitPassword = async (e: FormEvent) => {
    e.preventDefault()
    try {
      setSetup(await start({ password }).unwrap())
      setPassword("")
    } catch {
      // Affiché via ErrorAlert
    }
  }

  const submitCode = async (e: FormEvent) => {
    e.preventDefault()
    try {
      const res = await enable({ code: code.trim() }).unwrap()
      onCodes(res.recoveryCodes)
    } catch {
      // Affiché via ErrorAlert
    }
  }

  if (!setup) {
    return (
      <form onSubmit={submitPassword}>
        <Stack gap="3" maxW="sm">
          <ErrorAlert error={startState.error} title="Impossible de commencer" />
          <Field.Root required>
            <Field.Label>Ton mot de passe actuel</Field.Label>
            <Input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </Field.Root>
          <Button type="submit" loading={startState.isLoading} alignSelf="start">
            Activer la double authentification
          </Button>
        </Stack>
      </form>
    )
  }

  return (
    <form onSubmit={submitCode}>
      <Stack gap="4">
        <List.Root as="ol" ps="5" gap="1">
          <List.Item>
            Installe une application d'authentification sur ton téléphone (Google Authenticator, Microsoft Authenticator,
            FreeOTP, Aegis…).
          </List.Item>
          <List.Item>Scanne ce QR code avec l'application, ou saisis la clé à la main.</List.Item>
          <List.Item>Recopie ici le code à 6 chiffres qu'elle affiche.</List.Item>
        </List.Root>
        {qr && <Image src={qr} alt="QR code à scanner avec l'application d'authentification" w="220px" h="220px" />}
        <Text fontSize="sm">
          Clé : <Code wordBreak="break-all">{setup.secret}</Code>
        </Text>
        <ErrorAlert error={enableState.error} title="Code refusé" />
        <Field.Root required maxW="xs">
          <Field.Label>Code affiché par l'application</Field.Label>
          <Input inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} onChange={(e) => setCode(e.target.value)} />
        </Field.Root>
        <Button type="submit" loading={enableState.isLoading} alignSelf="start">
          Confirmer
        </Button>
      </Stack>
    </form>
  )
}

/** Gestion quand la 2FA est active : nouveaux codes de secours, désactivation. */
const ManageTwoFactor = ({ required, onCodes }: { required: boolean; onCodes: (codes: string[]) => void }) => {
  const [code, setCode] = useState("")
  const [password, setPassword] = useState("")
  const [regenerate, regenState] = useRegenerateRecoveryCodesMutation()
  const [disable, disableState] = useDisableTwoFactorMutation()

  const renew = async () => {
    try {
      const res = await regenerate({ code: code.trim() }).unwrap()
      setCode("")
      onCodes(res.recoveryCodes)
    } catch {
      // Affiché via ErrorAlert
    }
  }

  const turnOff = async (e: FormEvent) => {
    e.preventDefault()
    try {
      await disable({ password, code: code.trim() }).unwrap()
      setCode("")
      setPassword("")
    } catch {
      // Affiché via ErrorAlert
    }
  }

  return (
    <Stack gap="4" maxW="md">
      <ErrorAlert error={regenState.error ?? disableState.error} title="Action refusée" />
      <Field.Root>
        <Field.Label>Code de l'application (ou code de secours)</Field.Label>
        <Input inputMode="numeric" autoComplete="one-time-code" maxLength={20} value={code} onChange={(e) => setCode(e.target.value)} />
      </Field.Root>
      <Button variant="outline" alignSelf="start" disabled={!code} loading={regenState.isLoading} onClick={renew}>
        Générer de nouveaux codes de secours
      </Button>
      <form onSubmit={turnOff}>
        <Stack gap="3">
          {required && (
            <Text fontSize="sm" color="fg.muted">
              La double authentification est obligatoire pour les administrateurs : sans elle, tu perds l'accès aux
              pages d'administration.
            </Text>
          )}
          <Field.Root>
            <Field.Label>Mot de passe (pour désactiver)</Field.Label>
            <Input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </Field.Root>
          <Button type="submit" colorPalette="red" variant="outline" alignSelf="start" disabled={!code || !password} loading={disableState.isLoading}>
            Désactiver la double authentification
          </Button>
        </Stack>
      </form>
    </Stack>
  )
}

/** Page « Sécurité » du compte : double authentification. */
const SecurityPage = () => {
  const { data, isLoading, error } = useGetTwoFactorStatusQuery()
  const [codes, setCodes] = useState<string[] | null>(null)

  if (isLoading) return <PageLoader />

  return (
    <Stack gap="6" maxW="3xl">
      <Heading size="xl">Sécurité du compte</Heading>
      <ErrorAlert error={error} />
      {codes && <RecoveryCodesBox codes={codes} onClose={() => setCodes(null)} />}
      <PhoneCard />
      {data && (
        <Card.Root>
          <Card.Body gap="4">
            <HStack justify="space-between" wrap="wrap" gap="2">
              <Heading size="md">Double authentification</Heading>
              <Badge colorPalette={data.enabled ? "green" : data.required ? "red" : "gray"}>
                {data.enabled ? "activée" : data.required ? "obligatoire, non activée" : "désactivée"}
              </Badge>
            </HStack>
            <Text color="fg.muted">
              À chaque connexion, en plus du mot de passe, un code à 6 chiffres donné par ton téléphone. Quelqu'un qui
              connaît ton mot de passe ne peut pas entrer sans ton téléphone.
            </Text>
            {data.enabled ? (
              <>
                <Text fontSize="sm">Codes de secours restants : {data.recoveryCodesLeft}</Text>
                <ManageTwoFactor required={data.required} onCodes={setCodes} />
              </>
            ) : (
              <EnableFlow onCodes={setCodes} />
            )}
          </Card.Body>
        </Card.Root>
      )}
    </Stack>
  )
}

export default SecurityPage
