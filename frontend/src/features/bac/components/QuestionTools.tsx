import { useMemo, useRef, useState } from "react"
import { Box, Button, HStack, Input, Stack, Text } from "@chakra-ui/react"
import { MathText } from "../../lessons/components/RichContent"
import { CalculatriceScientifique } from "../../tutorials/Guided/CalculatriceScientifique"
import { checkExpr, checkNumbers, type Answer, type Verdict } from "../../tutorials/Guided/types"

/** Indices dévoilés un par un : le suivant n'est proposé qu'une fois le précédent lu. */
export function HintLadder({ hints }: { hints: string[] }) {
  const [shown, setShown] = useState(0)
  return (
    <Stack gap="1.5">
      {hints.slice(0, shown).map((hint, i) => (
        <Text key={i} fontSize="sm" color="fg.muted">
          💡 {hints.length > 1 && <Text as="span" fontWeight="semibold">Indice {i + 1} : </Text>}
          <MathText text={hint} />
        </Text>
      ))}
      {shown < hints.length && (
        <Button size="xs" variant="ghost" alignSelf="start" minH="9" onClick={() => setShown(shown + 1)}>
          {shown === 0 ? "Besoin d'un indice ?" : `Indice suivant (${shown + 1}/${hints.length})`}
        </Button>
      )}
    </Stack>
  )
}

const fieldCount = (a: Answer) => (a.kind === "numbers" ? a.labels.length : a.kind === "complex" ? 2 : 1)

function verdict(a: Answer, texts: string[], exact: boolean, choice?: number): Verdict {
  switch (a.kind) {
    case "number":
      return checkNumbers(texts, [a.value], false, exact)
    case "numbers":
      return checkNumbers(texts, a.values, a.unordered, exact)
    case "complex":
      return checkNumbers(texts.map((t) => t || "0"), [a.re, a.im], false, exact)
    case "expr":
      return checkExpr(texts[0], a)
    case "choice":
      return choice === a.correct ? { ok: true } : { ok: false, message: "Ce n'est pas la bonne proposition." }
    case "reveal":
      return { ok: true }
  }
}

/** Vérifie la réponse de l'élève à une question de calcul (mêmes règles que les exercices guidés). */
export function AnswerCheck({ answer, exact = false }: { answer: Answer; exact?: boolean }) {
  const [texts, setTexts] = useState<string[]>(Array(fieldCount(answer)).fill(""))
  const [result, setResult] = useState<Verdict | null>(null)
  const check = (choice?: number) => setResult(verdict(answer, texts, exact, choice))
  // Calculatrice : elle s'ouvre sur le champ de réponse touché (null = fermée), comme dans les exercices guidés
  const fields = useRef<(HTMLInputElement | null)[]>([])
  const [active, setActive] = useState<number | null>(null)
  const [systemKeyboard, setSystemKeyboard] = useState(false)
  const touch = useMemo(() => typeof window !== "undefined" && !!window.matchMedia?.("(pointer: coarse)").matches, [])
  const edit = (i: number) => (value: string) => {
    setTexts((t) => t.map((x, j) => (j === i ? value : x)))
    setResult(null)
  }

  if (result?.ok) {
    return (
      <Text fontSize="sm" color="green.fg" fontWeight="medium">
        ✓ Réponse juste.
      </Text>
    )
  }

  const labels =
    answer.kind === "numbers"
      ? answer.labels
      : answer.kind === "complex"
        ? ["partie réelle", "partie imaginaire"]
        : answer.kind === "expr"
          ? [answer.label ?? `en fonction de $${answer.variable}$`]
          : [""]

  return (
    <Stack gap="2" borderWidth="1px" borderStyle="dashed" borderRadius="md" p="3">
      <Text fontSize="xs" color="fg.muted">
        Vérifie ta réponse
      </Text>
      {answer.kind === "choice" ? (
        <Stack gap="2">
          {answer.options.map((option, i) => (
            <Button key={i} variant="outline" size="sm" h="auto" minH="11" py="2" whiteSpace="normal" textAlign="start" justifyContent="start" onClick={() => check(i)}>
              <Box>
                <MathText text={option} />
              </Box>
            </Button>
          ))}
        </Stack>
      ) : (
        <Stack gap="2">
          {labels.map((label, i) => (
            <HStack key={i} gap="2" align="center">
              {label && (
                <Box fontSize="sm" flexShrink={0}>
                  <MathText text={label} />
                </Box>
              )}
              <Input
                ref={(el) => {
                  fields.current[i] = el
                }}
                size="sm"
                minH="11"
                value={texts[i]}
                autoComplete="off"
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
                // Sur téléphone, la calculatrice remplace le clavier du système (touche ⌨ pour le rouvrir)
                inputMode={touch && active !== null && !systemKeyboard ? "none" : undefined}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-label={label || "Ta réponse"}
                placeholder={answer.kind === "expr" ? "ex. 2x+1/x" : "ex. 3, -1/2, √2, ln 5"}
                onChange={(e) => edit(i)(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && check()}
              />
            </HStack>
          ))}
          {active !== null && (
            <CalculatriceScientifique
              champ={{ current: fields.current[active] ?? null }}
              valeur={texts[active] ?? ""}
              onChange={edit(active)}
              variable={answer.kind === "expr" ? answer.variable : undefined}
              exact={exact}
              clavierSysteme={systemKeyboard}
              onClavierSysteme={setSystemKeyboard}
              onFermer={() => {
                setActive(null)
                setSystemKeyboard(false)
              }}
            />
          )}
          <Button size="sm" alignSelf="start" minH="11" colorPalette="teal" onClick={() => check()}>
            Vérifier
          </Button>
        </Stack>
      )}
      {result && !result.ok && (
        <Text fontSize="sm" color="fg.error">
          ✗ {result.message}
        </Text>
      )}
    </Stack>
  )
}
