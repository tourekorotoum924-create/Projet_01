import { useMediaQuery } from "../../../../components/brouillon/hooks"

/**
 * Illustration légère (SVG, quelques Ko) : affichée pendant le chargement de la 3D,
 * en mode économie de données, ou quand l'appareil n'a pas WebGL.
 * Même composition que la scène 3D : icosaèdre doré à droite, symboles autour, spirale de points.
 */
const SYMBOLES: [string, number, number, number][] = [
  ["∑", 640, 120, 44],
  ["√", 900, 160, 40],
  ["π", 960, 420, 46],
  ["∞", 600, 470, 38],
  ["≡", 540, 300, 34],
  ["∫", 1010, 260, 44],
]

const IllustrationMaths = () => {
  // Écran en hauteur (téléphone) : on cadre sur l'icosaèdre, placé en haut, au-dessus du texte
  const portrait = useMediaQuery("(max-aspect-ratio: 1/1)")
  // Quelques points de la spirale de Sacks (premiers en or)
  const points: { x: number; y: number; premier: boolean }[] = []
  const estPremier = (k: number) => {
    if (k < 2) return false
    for (let d = 2; d * d <= k; d++) if (k % d === 0) return false
    return true
  }
  for (let k = 1; k <= 360; k++) {
    const r = Math.sqrt(k) * 11
    const a = 2 * Math.PI * Math.sqrt(k)
    points.push({ x: 790 + r * Math.cos(a), y: 300 + r * Math.sin(a) * 0.55, premier: estPremier(k) })
  }

  return (
    <svg
      viewBox={portrait ? "470 60 660 700" : "0 0 1200 600"}
      preserveAspectRatio={portrait ? "xMidYMin slice" : "xMidYMid slice"}
      width="100%"
      height="100%"
      role="presentation"
      style={{ display: "block" }}
    >
      <g opacity="0.55">
        {points.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={p.premier ? 2.6 : 1.4}
            fill={p.premier ? "#e8b52e" : "#9fb3ea"}
            opacity={p.premier ? 0.95 : 0.35}
          />
        ))}
      </g>
      {/* Icosaèdre stylisé */}
      <g transform="translate(800 300)" stroke="#e8b52e" strokeWidth="2.5" fill="none" strokeLinejoin="round">
        <polygon points="0,-130 113,-65 113,65 0,130 -113,65 -113,-65" fill="#2f4a9a" fillOpacity="0.55" />
        <polyline points="0,-130 0,-40 -113,-65" />
        <polyline points="0,-40 113,-65" />
        <polygon points="0,-40 70,40 -70,40" fill="#4361c2" fillOpacity="0.45" />
        <polyline points="-113,65 -70,40 -113,-65" />
        <polyline points="113,65 70,40 113,-65" />
        <polyline points="-70,40 0,130 70,40" />
      </g>
      {SYMBOLES.map(([s, x, y, taille], i) => (
        <text
          key={s}
          x={x}
          y={y}
          fontSize={taille}
          fontWeight="700"
          fill={i % 3 === 0 ? "#f2cf6b" : "#dce4f7"}
          opacity="0.75"
          fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, serif"
        >
          {s}
        </text>
      ))}
    </svg>
  )
}

export default IllustrationMaths
