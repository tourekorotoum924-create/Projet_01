import { useState, type FormEvent } from "react"
import { Alert, Button, Field, Input, Stack, Textarea } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import { useCurrentUser } from "../../../hooks/useCurrentUser"
import { useSubmitTestimonialMutation } from "../siteApi"

/** Un élève connecté peut proposer son témoignage ; il est publié après relecture. */
const TestimonialForm = () => {
  const { user, isAuthenticated } = useCurrentUser()
  const [submit, { isLoading, error, isSuccess }] = useSubmitTestimonialMutation()
  const [name, setName] = useState(user?.username ?? "")
  const [role, setRole] = useState("")
  const [text, setText] = useState("")
  const [rating, setRating] = useState("5")

  if (!isAuthenticated) return null
  if (isSuccess) {
    return (
      <Alert.Root status="success">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Description>Merci ! Votre témoignage sera publié après relecture.</Alert.Description>
        </Alert.Content>
      </Alert.Root>
    )
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    submit({ authorName: name.trim(), role: role.trim(), text: text.trim(), rating: Number(rating) }).catch(() => undefined)
  }

  return (
    <form onSubmit={onSubmit}>
      <Stack gap="3" maxW="lg" borderWidth="1px" borderRadius="md" p="4">
        <Field.Root required>
          <Field.Label>Votre nom (affiché)</Field.Label>
          <Input value={name} maxLength={80} onChange={(e) => setName(e.target.value)} />
        </Field.Root>
        <Field.Root>
          <Field.Label>Votre situation (ex. élève de Terminale C)</Field.Label>
          <Input value={role} maxLength={120} onChange={(e) => setRole(e.target.value)} />
        </Field.Root>
        <Field.Root required>
          <Field.Label>Votre témoignage</Field.Label>
          <Textarea rows={4} minLength={10} maxLength={1000} value={text} onChange={(e) => setText(e.target.value)} />
        </Field.Root>
        <Field.Root w="28">
          <Field.Label>Note (1 à 5)</Field.Label>
          <Input type="number" min={1} max={5} value={rating} onChange={(e) => setRating(e.target.value)} />
        </Field.Root>
        <ErrorAlert error={error} title="Envoi impossible" />
        <Button type="submit" alignSelf="start" loading={isLoading}>
          Envoyer mon témoignage
        </Button>
      </Stack>
    </form>
  )
}

export default TestimonialForm
