import { useRef, useState } from "react"
import { Button, Field, HStack, Stack, Text, Textarea } from "@chakra-ui/react"
import RichContent from "../../lessons/components/RichContent"
import { applySnippet, SNIPPET_GROUPS } from "../latexTools"

interface Props {
  value: string
  onChange: (value: string) => void
}

/** Contenu d'une leçon : barre de symboles LaTeX, aperçu en direct tel que les élèves le verront. */
const ContentField = ({ value, onChange }: Props) => {
  const [preview, setPreview] = useState(true)
  const ref = useRef<HTMLTextAreaElement>(null)

  const insert = (snippet: string) => {
    const el = ref.current
    const start = el?.selectionStart ?? value.length
    const end = el?.selectionEnd ?? value.length
    const result = applySnippet(value, start, end, snippet)
    onChange(result.text)
    // Le curseur ne peut être replacé qu'après le rendu du nouveau texte
    requestAnimationFrame(() => {
      el?.focus()
      el?.setSelectionRange(result.cursor, result.cursor)
    })
  }

  return (
    <Stack gap="2">
      <Stack gap="1" borderWidth="1px" borderRadius="md" p="2" bg="bg.subtle">
        {SNIPPET_GROUPS.map((group) => (
          <HStack key={group.title} gap="1" wrap="wrap">
            <Text fontSize="xs" color="fg.muted" minW="20" flexShrink={0}>
              {group.title}
            </Text>
            {group.items.map((item) => (
              <Button
                key={item.label}
                type="button"
                size="2xs"
                variant="outline"
                onClick={() => insert(item.insert)}
              >
                {item.label}
              </Button>
            ))}
          </HStack>
        ))}
      </Stack>

      <Field.Root required>
        <Field.Label>Contenu</Field.Label>
        <Textarea
          ref={ref}
          rows={12}
          fontFamily="mono"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <Field.HelperText>
          Sélectionnez du texte puis cliquez sur un bouton pour l'entourer. Indices : une ligne « Indice 1 : … »
          par indice ; solution masquée : « —— SOLUTION —— » suivie du corrigé ; bouton vers un stepper
          interactif : « Tutoriel : congruence/periodicite » (avant la solution).
        </Field.HelperText>
      </Field.Root>

      <Button type="button" size="xs" variant="outline" alignSelf="start" onClick={() => setPreview((v) => !v)}>
        {preview ? "Masquer l'aperçu" : "Afficher l'aperçu"}
      </Button>
      {preview && (
        <Stack borderWidth="1px" borderRadius="md" p="3" bg="bg">
          <Text fontSize="xs" color="fg.muted">
            Aperçu
          </Text>
          {value.trim() ? <RichContent content={value} /> : <Text color="fg.muted">Rien à afficher.</Text>}
        </Stack>
      )}
    </Stack>
  )
}

export default ContentField
