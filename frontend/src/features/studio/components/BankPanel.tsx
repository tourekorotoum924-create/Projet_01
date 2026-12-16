import { useState } from "react"
import { Badge, Button, Checkbox, HStack, Input, Stack, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import { MathText } from "../../lessons/components/RichContent"
import { useAddFromBankMutation, useSearchBankQuery } from "../studioApi"

/** Banque de questions : toutes les questions de vos cours, à copier dans ce quiz. */
const BankPanel = ({ quizId, onClose }: { quizId: string; onClose: () => void }) => {
  const [text, setText] = useState("")
  const [selected, setSelected] = useState<string[]>([])
  const { data, isFetching, error } = useSearchBankQuery({ q: text })
  const [addFromBank, { isLoading, error: addError }] = useAddFromBankMutation()

  // Les questions du quiz courant sont écartées : on ne se copie pas soi-même
  const items = (data ?? []).filter((q) => q.quizId !== quizId)

  const toggle = (id: string) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  const submit = async () => {
    try {
      await addFromBank({ quizId, questionIds: selected }).unwrap()
      onClose()
    } catch {
      // Affiché via ErrorAlert
    }
  }

  return (
    <Stack gap="3" borderWidth="1px" borderRadius="md" p="4" bg="bg.subtle">
      <Input placeholder="Rechercher dans vos questions…" value={text} onChange={(e) => setText(e.target.value)} />
      <ErrorAlert error={error} title="Banque indisponible" />
      <ErrorAlert error={addError} title="Copie impossible" />
      {!isFetching && items.length === 0 && <Text color="fg.muted">Aucune question trouvée.</Text>}
      <Stack gap="2" maxH="96" overflowY="auto">
        {items.map((q) => (
          <Checkbox.Root key={q.id} checked={selected.includes(q.id)} onCheckedChange={() => toggle(q.id)}>
            <Checkbox.HiddenInput />
            <Checkbox.Control />
            <Checkbox.Label>
              <Stack gap="0">
                <Text>
                  <MathText text={q.question} />
                </Text>
                <HStack gap="2">
                  <Badge size="xs">{q.courseTitle}</Badge>
                  <Text fontSize="xs" color="fg.muted">
                    {q.quizTitle}
                  </Text>
                </HStack>
              </Stack>
            </Checkbox.Label>
          </Checkbox.Root>
        ))}
      </Stack>
      <HStack gap="2">
        <Button size="sm" disabled={selected.length === 0} loading={isLoading} onClick={submit}>
          Ajouter {selected.length || ""} question{selected.length > 1 ? "s" : ""}
        </Button>
        <Button size="sm" variant="ghost" onClick={onClose}>
          Fermer
        </Button>
      </HStack>
    </Stack>
  )
}

export default BankPanel
