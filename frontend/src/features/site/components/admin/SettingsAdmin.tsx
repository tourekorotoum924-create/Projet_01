import { useState, type FormEvent } from "react"
import { Button, Field, HStack, Image, Input, Stack, Text, Textarea } from "@chakra-ui/react"
import ErrorAlert from "../../../../components/common/ErrorAlert"
import { logoFileError, readAsDataUrl } from "../../logoFile"
import { useGetSiteSettingsQuery, useUpdateSiteSettingsMutation } from "../../siteApi"
import type { SiteSettings } from "../../types"

const Form = ({ site }: { site: SiteSettings }) => {
  const [save, { isLoading, error, isSuccess }] = useUpdateSiteSettingsMutation()
  const [logoError, setLogoError] = useState<string | null>(null)
  const [v, setV] = useState({
    companyName: site.companyName,
    tagline: site.tagline,
    presentation: site.presentation,
    contactEmail: site.contactEmail ?? "",
    contactPhone: site.contactPhone ?? "",
    address: site.address ?? "",
    facebookUrl: site.facebookUrl ?? "",
    whatsappUrl: site.whatsappUrl ?? "",
  })
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => setV((p) => ({ ...p, [k]: e.target.value }))

  const onLogo = async (file: File | undefined) => {
    if (!file) return
    const problem = logoFileError(file)
    setLogoError(problem)
    if (problem) return
    try {
      await save({ logo: await readAsDataUrl(file) }).unwrap()
    } catch {
      // Affiché via ErrorAlert
    }
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const { contactEmail, ...rest } = v
    // Un e-mail vide n'est pas envoyé (le serveur n'accepte qu'une adresse valide)
    save({ ...rest, ...(contactEmail.trim() ? { contactEmail: contactEmail.trim() } : {}) }).catch(() => undefined)
  }

  return (
    <Stack gap="6" maxW="2xl">
      <Stack gap="2">
        <Text fontWeight="semibold">Logo</Text>
        {site.logo ? <Image src={site.logo} alt="Logo actuel" h="16" w="auto" alignSelf="start" /> : <Text color="fg.muted">Aucun logo.</Text>}
        <HStack gap="2" wrap="wrap">
          <Input type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" w="auto" onChange={(e) => onLogo(e.target.files?.[0])} />
          {site.logo && (
            <Button size="sm" variant="outline" colorPalette="red" onClick={() => save({ logo: "" })}>
              Retirer
            </Button>
          )}
        </HStack>
        <Text fontSize="xs" color="fg.muted">
          PNG, JPEG, WebP ou SVG, 300 Ko maximum.
        </Text>
        {logoError && <Text color="fg.error">{logoError}</Text>}
      </Stack>

      <form onSubmit={onSubmit}>
        <Stack gap="3">
          <Field.Root required>
            <Field.Label>Nom de l'entreprise</Field.Label>
            <Input value={v.companyName} maxLength={100} onChange={set("companyName")} />
          </Field.Root>
          <Field.Root>
            <Field.Label>Slogan</Field.Label>
            <Input value={v.tagline} maxLength={200} onChange={set("tagline")} />
          </Field.Root>
          <Field.Root>
            <Field.Label>Présentation de l'entreprise</Field.Label>
            <Textarea rows={8} maxLength={8000} value={v.presentation} onChange={set("presentation")} />
          </Field.Root>
          <Field.Root>
            <Field.Label>E-mail de contact</Field.Label>
            <Input type="email" value={v.contactEmail} onChange={set("contactEmail")} />
          </Field.Root>
          <Field.Root>
            <Field.Label>Téléphone</Field.Label>
            <Input value={v.contactPhone} maxLength={40} onChange={set("contactPhone")} />
          </Field.Root>
          <Field.Root>
            <Field.Label>Adresse</Field.Label>
            <Input value={v.address} maxLength={300} onChange={set("address")} />
          </Field.Root>
          <Field.Root>
            <Field.Label>Lien Facebook</Field.Label>
            <Input type="url" value={v.facebookUrl} onChange={set("facebookUrl")} />
          </Field.Root>
          <Field.Root>
            <Field.Label>Lien WhatsApp</Field.Label>
            <Input type="url" value={v.whatsappUrl} onChange={set("whatsappUrl")} />
          </Field.Root>
          <ErrorAlert error={error} title="Enregistrement impossible" />
          <HStack gap="3">
            <Button type="submit" loading={isLoading}>
              Enregistrer
            </Button>
            {isSuccess && <Text color="fg.success">Enregistré.</Text>}
          </HStack>
        </Stack>
      </form>
    </Stack>
  )
}

const SettingsAdmin = () => {
  const { data } = useGetSiteSettingsQuery()
  return data ? <Form site={data} /> : null
}

export default SettingsAdmin
