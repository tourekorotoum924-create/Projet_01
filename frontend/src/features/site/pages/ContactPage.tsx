import { useState, type FormEvent } from "react"
import { Alert, Button, Field, Heading, Input, Stack, Text, Textarea } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import { useGetSiteSettingsQuery, useSendContactMutation } from "../siteApi"

const ContactPage = () => {
  const { data: site } = useGetSiteSettingsQuery()
  const [send, { isLoading, error, isSuccess }] = useSendContactMutation()
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "", website: "" })
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    send(form).catch(() => undefined)
  }

  return (
    <Stack gap="6" maxW="2xl">
      <Heading as="h2" size="2xl">
        Contact
      </Heading>
      <Stack gap="0">
        {site?.contactEmail && <Text>E-mail : {site.contactEmail}</Text>}
        {site?.contactPhone && <Text>Téléphone : {site.contactPhone}</Text>}
        {site?.address && <Text>Adresse : {site.address}</Text>}
      </Stack>

      {isSuccess ? (
        <Alert.Root status="success">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Description>Message envoyé. Nous vous répondrons rapidement.</Alert.Description>
          </Alert.Content>
        </Alert.Root>
      ) : (
        <form onSubmit={onSubmit}>
          <Stack gap="3">
            <Field.Root required>
              <Field.Label>Nom</Field.Label>
              <Input value={form.name} maxLength={80} onChange={set("name")} />
            </Field.Root>
            <Field.Root required>
              <Field.Label>E-mail</Field.Label>
              <Input type="email" value={form.email} onChange={set("email")} />
            </Field.Root>
            <Field.Root>
              <Field.Label>Sujet</Field.Label>
              <Input value={form.subject} maxLength={150} onChange={set("subject")} />
            </Field.Root>
            <Field.Root required>
              <Field.Label>Message</Field.Label>
              <Textarea rows={6} minLength={10} maxLength={3000} value={form.message} onChange={set("message")} />
            </Field.Root>
            {/* Champ piège : invisible pour les humains, rempli par les robots */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ position: "absolute", left: "-9999px" }}
              value={form.website}
              onChange={set("website")}
            />
            <ErrorAlert error={error} title="Envoi impossible" />
            <Button type="submit" alignSelf="start" loading={isLoading}>
              Envoyer
            </Button>
          </Stack>
        </form>
      )}
    </Stack>
  )
}

export default ContactPage
