import { Box, Text } from '@chakra-ui/react'

interface ModularCircleProps {
  /** n : les restes 0 … n − 1 sont placés sur le cercle */
  modulus: number
  /** Reste mis en évidence (le résultat) */
  highlight?: number
  /** Plusieurs restes mis en évidence (ex. toutes les solutions d'une équation) */
  marks?: number[]
  /** Suite de restes reliés par des flèches (ex. b, b², b⁴… de l'exponentiation rapide) */
  path?: number[]
  /** Légende sous le cercle */
  label?: string
  size?: number
}

const C = {
  point: 'var(--chakra-colors-gray-400)',
  text: 'var(--chakra-colors-fg-muted)',
  highlight: 'var(--chakra-colors-teal-500)',
  path: 'var(--chakra-colors-blue-400)',
}

/**
 * Cercle des restes modulo n : chaque reste r est placé à l'angle 2πr/n (0 en haut,
 * sens des aiguilles d'une montre), comme une horloge à n heures.
 */
export function ModularCircle({ modulus, highlight, marks, path, label, size = 260 }: ModularCircleProps) {
  const n = Math.max(1, Math.floor(modulus))
  const R = size / 2 - 28
  const pos = (r: number, radius = R) => {
    const angle = (2 * Math.PI * r) / n - Math.PI / 2
    return { x: radius * Math.cos(angle), y: radius * Math.sin(angle) }
  }
  // Trop de points : on n'écrit que 0, le résultat et les points du chemin.
  const showAllLabels = n <= 24
  const pathSet = new Set(path ?? [])
  const markSet = new Set(marks ?? [])

  return (
    <Box textAlign="center" css={{ "& svg": { display: "block", marginInline: "auto" } }}>
      <svg
        width={size}
        height={size}
        viewBox={`${-size / 2} ${-size / 2} ${size} ${size}`}
        role="img"
        aria-label={label ?? `Cercle des restes modulo ${n}`}
      >
        <defs>
          <marker id="mc-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill={C.path} />
          </marker>
        </defs>
        <circle r={R} fill="none" stroke={C.point} strokeOpacity={0.4} />

        {/* Chemin (flèches entre restes successifs, en ignorant les boucles r -> r) */}
        {path?.slice(1).map((to, i) => {
          const from = path[i]
          if (from === to) return null
          const p1 = pos(from)
          const p2 = pos(to)
          // on raccourcit la flèche pour ne pas recouvrir les points
          const dx = p2.x - p1.x
          const dy = p2.y - p1.y
          const len = Math.hypot(dx, dy) || 1
          const k = 9 / len
          return (
            <line
              key={i}
              x1={p1.x + dx * k}
              y1={p1.y + dy * k}
              x2={p2.x - dx * k}
              y2={p2.y - dy * k}
              stroke={C.path}
              strokeWidth={1.5}
              markerEnd="url(#mc-arrow)"
            />
          )
        })}

        {Array.from({ length: n }, (_, r) => {
          const { x, y } = pos(r)
          const t = pos(r, R + 16)
          const isHi = r === highlight || markSet.has(r)
          const onPath = pathSet.has(r)
          const showLabel = showAllLabels || isHi || onPath || r === 0
          return (
            <g key={r}>
              <circle
                cx={x}
                cy={y}
                r={isHi ? 8 : onPath ? 5 : n > 60 ? 2 : 4}
                fill={isHi ? C.highlight : onPath ? C.path : C.point}
              />
              {showLabel && (
                <text
                  x={t.x}
                  y={t.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize={isHi ? 13 : 11}
                  fontWeight={isHi ? 700 : 400}
                  fill={isHi ? C.highlight : C.text}
                >
                  {r}
                </text>
              )}
            </g>
          )
        })}
        <text textAnchor="middle" dominantBaseline="middle" fontSize={13} fill={C.text}>
          mod {n}
        </text>
      </svg>
      {label && (
        <Text fontSize="sm" color="fg.muted">
          {label}
        </Text>
      )}
    </Box>
  )
}
