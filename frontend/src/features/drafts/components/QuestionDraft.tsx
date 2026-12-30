import { useCallback, useState } from "react"
import { Box, Button, Stack, Text } from "@chakra-ui/react"
import { Brouillon, normaliser, type DonneesBrouillon } from "../../../components/brouillon"
import { MathText } from "../../lessons/components/RichContent"
import { readDataSaver } from "../../offline/dataSaver"
import { useSaveDraftMutation } from "../draftsApi"
import type { ServerDraft } from "../types"

interface Props {
  quizId: string
  questionId: string
  /** Texte de la question : rappelé en plein écran et copiable dans le brouillon. */
  enonce: string
  /** Brouillon déjà enregistré sur le serveur (undefined pendant le chargement). */
  serveur: ServerDraft | null | undefined
  enregistrerVidage: (vider: () => Promise<void>) => () => void
  /**
   * Ouverture pilotée par la page (un seul bouton « Brouillon » pour tout le quiz) : le bouton propre à la
   * question est alors remplacé par un lien « Masquer ». Absent : la question a son propre bouton.
   */
  open?: boolean
  onClose?: () => void
}

const statutDe = (error: unknown): number | string | undefined =>
  typeof error === "object" && error !== null && "status" in error
    ? (error as { status: number | string }).status
    : undefined

/** Brouillon chargé une seule fois, au premier affichage : un rechargement de la liste
 *  ne doit pas remplacer ce que l'élève est en train d'écrire. */
const BrouillonServeur = ({
  quizId,
  questionId,
  enonce,
  serveur,
  enregistrerVidage,
  onTropGros,
}: Omit<Props, "serveur"> & { serveur: ServerDraft | null; onTropGros: () => void }) => {
  const [initial] = useState(() => (serveur ? normaliser(serveur.data) : null))
  const [saveDraft] = useSaveDraftMutation()
  // Économie de données : on envoie moins souvent (le brouillon reste enregistré sur l'appareil)
  const [delai] = useState(() => (readDataSaver() ? 15000 : 3000))

  const onChange = useCallback(
    async (data: DonneesBrouillon) => {
      try {
        await saveDraft({ quizId, questionId, data }).unwrap()
      } catch (error) {
        const status = statutDe(error)
        // Trop volumineux ou refusé : inutile de réessayer en boucle
        if (status === 413 || status === 422) {
          onTropGros()
          return
        }
        throw error
      }
    },
    [quizId, questionId, saveDraft, onTropGros]
  )

  return (
    <Brouillon
      questionId={questionId}
      enonce={enonce}
      enonceAffiche={<MathText text={enonce} />}
      initial={initial}
      onChange={onChange}
      delaiServeur={delai}
      enregistrerVidage={enregistrerVidage}
    />
  )
}

const QuestionDraft = ({ quizId, questionId, enonce, serveur, enregistrerVidage, open, onClose }: Props) => {
  const pilote = open !== undefined
  const [ouvertLocal, setOuvert] = useState(false)
  const ouvert = pilote ? open : ouvertLocal
  // Une fois ouvert, le brouillon reste monté (caché) : rien n'est perdu en le refermant
  const [monte, setMonte] = useState(false)
  const [tropGros, setTropGros] = useState(false)
  const onTropGros = useCallback(() => setTropGros(true), [])
  const charge = serveur !== undefined
  // Ouvert depuis le bouton commun : on monte le brouillon (il reste monté, caché, une fois refermé)
  if (pilote && open && !monte) setMonte(true)

  const basculer = () => {
    setMonte(true)
    setOuvert((v) => !v)
  }

  return (
    <Stack gap="2">
      {pilote ? (
        ouvert ? (
          <Button size="xs" variant="ghost" alignSelf="start" onClick={onClose}>
            ✏️ Masquer le brouillon
          </Button>
        ) : (
          serveur && (
            <Text fontSize="xs" color="fg.muted">
              ✏️ Brouillon enregistré pour cette question
            </Text>
          )
        )
      ) : (
        <Button
          size="sm"
          variant="outline"
          alignSelf="start"
          onClick={basculer}
          loading={!charge}
          aria-expanded={ouvert}
        >
          ✏️ {ouvert ? "Masquer le brouillon" : serveur ? "Reprendre mon brouillon" : "Ouvrir un brouillon"}
        </Button>
      )}

      {monte && charge && (
        <Box display={ouvert ? "block" : "none"}>
          <BrouillonServeur
            quizId={quizId}
            questionId={questionId}
            enonce={enonce}
            serveur={serveur}
            enregistrerVidage={enregistrerVidage}
            onTropGros={onTropGros}
          />
          <Text fontSize="xs" color="fg.muted" mt="2">
            Enregistré automatiquement. Ton enseignant pourra voir ce brouillon pour suivre ta démarche.
          </Text>
          {tropGros && (
            <Text fontSize="sm" color="orange.fg" mt="1">
              Ce brouillon est trop volumineux pour être envoyé : il reste enregistré sur cet appareil.
            </Text>
          )}
        </Box>
      )}
    </Stack>
  )
}

export default QuestionDraft
