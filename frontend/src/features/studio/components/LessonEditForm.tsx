import { useState, type FormEvent } from "react"
import { Button, Field, HStack, Input, Spinner, Stack } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import { useGetLessonQuery, useUpdateLessonMutation } from "../../lessons/lessonsApi"
import type { Lesson } from "../../lessons/types"
import ContentField from "./ContentField"

interface FormProps {
  lesson: Lesson
  onDone: () => void
}

const Form = ({ lesson, onDone }: FormProps) => {
  const [title, setTitle] = useState(lesson.title)
  const [content, setContent] = useState(lesson.content)
  const [videoUrl, setVideoUrl] = useState(lesson.videoUrl ?? "")
  const [duration, setDuration] = useState(String(lesson.duration))
  const [updateLesson, { isLoading, error }] = useUpdateLessonMutation()

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    try {
      await updateLesson({
        id: lesson.id,
        title: title.trim(),
        content,
        videoUrl: videoUrl.trim() || null, // champ vidé = vidéo retirée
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
        <ErrorAlert error={error} title="Modification impossible" />
        <Field.Root required>
          <Field.Label>Titre de la leçon</Field.Label>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} />
        </Field.Root>
        <ContentField value={content} onChange={setContent} />
        <HStack gap="3" align="start">
          <Field.Root>
            <Field.Label>Adresse de la vidéo (facultatif)</Field.Label>
            <Input type="url" placeholder="https://..." value={videoUrl} onChange={(e) => setVideoUrl(e.target.value)} />
          </Field.Root>
          <Field.Root maxW="32">
            <Field.Label>Durée (min)</Field.Label>
            <Input type="number" min={0} value={duration} onChange={(e) => setDuration(e.target.value)} />
          </Field.Root>
        </HStack>
        <HStack gap="3">
          <Button type="submit" size="sm" loading={isLoading}>
            Enregistrer
          </Button>
          <Button type="button" size="sm" variant="outline" onClick={onDone}>
            Annuler
          </Button>
        </HStack>
      </Stack>
    </form>
  )
}

/** Charge la leçon complète (la liste du module ne contient pas le contenu), puis affiche le formulaire. */
const LessonEditForm = ({ lessonId, onDone }: { lessonId: string; onDone: () => void }) => {
  const { data: lesson, isLoading, error } = useGetLessonQuery(lessonId)

  if (isLoading) return <Spinner size="sm" />
  if (!lesson) return <ErrorAlert error={error} title="Leçon introuvable" />
  return <Form lesson={lesson} onDone={onDone} />
}

export default LessonEditForm
