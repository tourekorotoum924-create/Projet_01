import { useState, type FormEvent } from "react"
import { Button, Field, HStack, Input, Stack } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import { useCreateLessonMutation } from "../../lessons/lessonsApi"
import ContentField from "./ContentField"

interface Props {
  moduleId: string
  onDone: () => void
}

const LessonForm = ({ moduleId, onDone }: Props) => {
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [videoUrl, setVideoUrl] = useState("")
  const [duration, setDuration] = useState("10")
  const [createLesson, { isLoading, error }] = useCreateLessonMutation()

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    try {
      await createLesson({
        moduleId,
        title: title.trim(),
        content,
        videoUrl: videoUrl.trim() || undefined,
        duration: Number(duration) || 0,
      }).unwrap()
      onDone()
    } catch {
      // Affiché via ErrorAlert
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <Stack gap="3" borderWidth="1px" borderRadius="md" p="4" bg="bg.subtle">
        <ErrorAlert error={error} title="Création de la leçon impossible" />
        <Field.Root required>
          <Field.Label>Titre de la leçon</Field.Label>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} />
        </Field.Root>
        <ContentField value={content} onChange={setContent} />
        <HStack gap="3" align="start">
          <Field.Root>
            <Field.Label>Adresse de la vidéo (facultatif)</Field.Label>
            <Input
              type="url"
              placeholder="https://..."
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
            />
          </Field.Root>
          <Field.Root maxW="32">
            <Field.Label>Durée (min)</Field.Label>
            <Input type="number" min={0} value={duration} onChange={(e) => setDuration(e.target.value)} />
          </Field.Root>
        </HStack>
        <HStack gap="3">
          <Button type="submit" size="sm" loading={isLoading}>
            Ajouter la leçon
          </Button>
          <Button type="button" size="sm" variant="outline" onClick={onDone}>
            Annuler
          </Button>
        </HStack>
      </Stack>
    </form>
  )
}

export default LessonForm
