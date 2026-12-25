import { useRef, useState, type ChangeEvent } from "react"
import { Alert, Badge, Box, Button, HStack, Stack, Table, Text } from "@chakra-ui/react"
import ErrorAlert from "../../../components/common/ErrorAlert"
import { decodeCsv, downloadText, TEMPLATE_CSV } from "../csvFile"
import { useImportStudentsMutation, usePreviewImportMutation } from "../schoolsApi"
import type { ImportResult } from "../types"

const ACTION = {
  create: { label: "Nouveau compte", color: "blue" },
  attach: { label: "Compte existant rattaché", color: "purple" },
  already: { label: "Déjà dans l'école", color: "gray" },
} as const

/** Import des élèves : choisir le fichier, contrôler (rien n'est écrit), puis importer tout le fichier. */
const ImportPanel = () => {
  const input = useRef<HTMLInputElement>(null)
  const [csv, setCsv] = useState("")
  const [fileName, setFileName] = useState("")
  const [preview, previewState] = usePreviewImportMutation()
  const [commit, commitState] = useImportStudentsMutation()
  const [result, setResult] = useState<ImportResult | null>(null)
  const data = previewState.data

  const choose = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const text = decodeCsv(await file.arrayBuffer())
    setCsv(text)
    setFileName(file.name)
    setResult(null)
    preview(text)
    e.target.value = "" // pouvoir rechoisir le même fichier après correction
  }

  const run = async () => {
    try {
      const r = await commit(csv).unwrap()
      setResult(r)
      downloadText(r.credentialsCsv, "identifiants-eleves.csv")
    } catch {
      // Affiché via ErrorAlert
    }
  }

  const shown = data ? [...data.rows].sort((a, b) => b.errors.length - a.errors.length).slice(0, 100) : []

  return (
    <Stack gap="4">
      <Text color="fg.muted">
        Un fichier CSV (Excel : « Enregistrer sous » → CSV) avec les colonnes <b>Prénom, Nom, Classe</b>, et si vous
        les avez : <b>Téléphone de l'élève, E-mail, Téléphone du parent</b>. Chaque élève reçoit un identifiant (ex.
        « aissata.traore ») et un mot de passe provisoire à changer à sa première connexion. Le téléphone du parent
        sert au bilan du dimanche ; des frères et sœurs peuvent avoir le même.
      </Text>
      <HStack gap="3" wrap="wrap">
        <input ref={input} type="file" accept=".csv,text/csv" hidden onChange={choose} />
        <Button onClick={() => input.current?.click()} loading={previewState.isLoading}>
          Choisir le fichier des élèves
        </Button>
        <Button variant="ghost" onClick={() => downloadText(TEMPLATE_CSV, "modele-eleves.csv")}>
          Télécharger le modèle
        </Button>
        {fileName && <Text fontSize="sm" color="fg.muted">{fileName}</Text>}
      </HStack>

      <ErrorAlert error={previewState.error} title="Lecture impossible" />

      {data && !result && (
        <Stack gap="3">
          <HStack gap="2" wrap="wrap">
            <Badge colorPalette="blue">{data.summary.create} nouveau(x)</Badge>
            <Badge colorPalette="purple">{data.summary.attach} rattaché(s)</Badge>
            <Badge>{data.summary.already} déjà présent(s)</Badge>
            <Badge colorPalette="teal">{data.summary.parents} parent(s)</Badge>
            <Badge colorPalette={data.summary.errors ? "red" : "green"}>{data.summary.errors} ligne(s) en erreur</Badge>
            <Text fontSize="sm" color="fg.muted">
              {data.summary.seatsLeft} place(s) libre(s) dans la licence
            </Text>
          </HStack>
          {data.problems.map((p) => (
            <Text key={p} color="red.600">
              {p}
            </Text>
          ))}
          {data.summary.errors > 0 && (
            <Text color="red.600">Corrigez les lignes en erreur dans le fichier, puis choisissez-le de nouveau.</Text>
          )}

          <Table.ScrollArea maxH="96" borderWidth="1px" borderRadius="md">
            <Table.Root size="sm" stickyHeader>
              <Table.Header>
                <Table.Row>
                  <Table.ColumnHeader>Ligne</Table.ColumnHeader>
                  <Table.ColumnHeader>Élève</Table.ColumnHeader>
                  <Table.ColumnHeader>Contact</Table.ColumnHeader>
                  <Table.ColumnHeader>Parent</Table.ColumnHeader>
                  <Table.ColumnHeader>Classe</Table.ColumnHeader>
                  <Table.ColumnHeader>Résultat</Table.ColumnHeader>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {shown.map((r) => (
                  <Table.Row key={r.line}>
                    <Table.Cell>{r.line}</Table.Cell>
                    <Table.Cell>
                      {r.firstName} {r.lastName}
                    </Table.Cell>
                    <Table.Cell>{r.phone ?? r.email ?? "—"}</Table.Cell>
                    <Table.Cell>{r.parentPhone ?? "—"}</Table.Cell>
                    <Table.Cell>{r.classroom || "—"}</Table.Cell>
                    <Table.Cell>
                      {r.errors.length ? (
                        <Text color="red.600" fontSize="sm">
                          {r.errors.join(" ; ")}
                        </Text>
                      ) : (
                        <Badge colorPalette={ACTION[r.action].color}>{ACTION[r.action].label}</Badge>
                      )}
                    </Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Root>
          </Table.ScrollArea>

          <ErrorAlert error={commitState.error} title="Import impossible" />
          <Button
            alignSelf="start"
            colorPalette="green"
            disabled={!data.valid}
            loading={commitState.isLoading}
            onClick={run}
          >
            Importer {data.summary.create + data.summary.attach} élève(s)
          </Button>
        </Stack>
      )}

      {result && (
        <Alert.Root status="success">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>Import terminé</Alert.Title>
            <Alert.Description>
              {result.created} compte(s) créé(s), {result.attached} rattaché(s), {result.classrooms} classe(s). La fiche
              des identifiants et mots de passe provisoires a été téléchargée : imprimez-la et distribuez-la aux
              élèves. Chaque élève choisit son propre mot de passe à sa première connexion (provisoire valable 30
              jours).
            </Alert.Description>
            <Box mt="2">
              <Button size="sm" variant="outline" onClick={() => downloadText(result.credentialsCsv, "identifiants-eleves.csv")}>
                Télécharger de nouveau la fiche
              </Button>
            </Box>
          </Alert.Content>
        </Alert.Root>
      )}
    </Stack>
  )
}

export default ImportPanel
