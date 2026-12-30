import { useEffect, useRef, useState } from "react"
import { Box, Button, Icon } from "@chakra-ui/react"
import { LuSparkles } from "react-icons/lu"
import { readDataSaver } from "../../../offline/dataSaver"
import IllustrationMaths from "./IllustrationMaths"

const webglDisponible = () => {
  try {
    const c = document.createElement("canvas")
    return Boolean(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")))
  } catch {
    return false
  }
}

const mouvementReduit = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

/**
 * Téléphone ou connexion lente (3G comprise) : la 3D ne part pas d'elle-même, l'illustration
 * s'affiche tout de suite et le bouton laisse le choix. Sur grand écran et bonne connexion, elle démarre.
 */
const chargementAutomatique = () => {
  const conn = (navigator as Navigator & { connection?: { effectiveType?: string } }).connection
  const lente = ["slow-2g", "2g", "3g"].includes(conn?.effectiveType ?? "")
  const grandEcran = window.matchMedia("(min-width: 768px)").matches
  return grandEcran && !lente && !readDataSaver()
}

type Etat = "illustration" | "chargement" | "3d"

/**
 * Fond 3D de l'accueil. three.js (≈ 150 Ko compressés) n'est téléchargé que si c'est raisonnable :
 * - téléphone, connexion 3G ou plus lente, ou économie de données : illustration légère,
 *   avec un bouton pour afficher la 3D ;
 * - pas de WebGL : l'illustration reste ;
 * - « réduire les animations » : une seule image fixe.
 */
const Hero3D = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [autorise, setAutorise] = useState(chargementAutomatique)
  const [etat, setEtat] = useState<Etat>("illustration")
  const [possible] = useState(webglDisponible)

  useEffect(() => {
    if (!autorise || !possible || !canvasRef.current) return
    let arreter: (() => void) | undefined
    let annule = false
    setEtat("chargement")
    import("./scene")
      .then(({ creerScene }) => {
        if (annule || !canvasRef.current) return
        arreter = creerScene(canvasRef.current, { immobile: mouvementReduit() }).arreter
        setEtat("3d")
      })
      .catch(() => setEtat("illustration")) // hors ligne ou erreur : l'illustration suffit
    return () => {
      annule = true
      arreter?.()
    }
  }, [autorise, possible])

  return (
    <Box position="absolute" inset="0" aria-hidden="true">
      {/* Sur téléphone, le texte passe devant le décor : on le met en retrait pour garder le titre lisible */}
      <Box position="absolute" inset="0" opacity={{ base: 0.35, md: 1 }}>
        <Box
          position="absolute"
          inset="0"
          opacity={etat === "3d" ? 0 : 1}
          transition="opacity 0.8s ease"
          pointerEvents="none"
        >
          <IllustrationMaths />
        </Box>
        <Box
          asChild
          position="absolute"
          inset="0"
          w="full"
          h="full"
          opacity={etat === "3d" ? 1 : 0}
          transition="opacity 0.8s ease"
        >
          <canvas ref={canvasRef} />
        </Box>
      </Box>
      {/* Sur téléphone : discret, sous les boutons principaux, pour ne pas leur voler l'attention */}
      {!autorise && possible && (
        <Button
          position="absolute"
          left={{ base: "5", md: "auto" }}
          right={{ base: "auto", md: "6" }}
          bottom={{ base: "3", md: "6" }}
          zIndex="1"
          size="xs"
          variant={{ base: "ghost", md: "surface" }}
          colorPalette="xp"
          onClick={() => setAutorise(true)}
          aria-hidden="false"
        >
          <Icon as={LuSparkles} /> Afficher l'animation 3D
        </Button>
      )}
    </Box>
  )
}

export default Hero3D
