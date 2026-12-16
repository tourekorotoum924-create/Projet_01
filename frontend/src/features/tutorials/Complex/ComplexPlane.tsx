import { useId, useRef, useState, type PointerEvent } from 'react'
import { Box } from '@chakra-ui/react'
import { formatC, type C } from './complex'

export interface PlanePoint {
  id: string
  z: C
  /** nom affiché à côté du point (z, z′, Ω…) */
  label: string
  color: string
  /** le point peut être déplacé à la souris ou au doigt (aimanté au demi-entier) */
  draggable?: boolean
}

export interface PlaneSegment {
  from: C
  to: C
  color: string
  dashed?: boolean
  arrow?: boolean
}

/** Droite passant par un point, de direction donnée (angle en radians). */
export interface PlaneLine {
  through: C
  angle: number
  color: string
}

interface ComplexPlaneProps {
  points: PlanePoint[]
  segments?: PlaneSegment[]
  lines?: PlaneLine[]
  onDrag?: (id: string, z: C) => void
}

/** Couleurs du thème (variables CSS de Chakra) : lisibles en mode clair comme en mode sombre. */
export const COLORS = {
  z: 'var(--chakra-colors-blue-500)',
  image: 'var(--chakra-colors-green-500)',
  center: 'var(--chakra-colors-red-500)',
  vector: 'var(--chakra-colors-orange-500)',
  axis: 'var(--chakra-colors-fg)',
  grid: 'var(--chakra-colors-border)',
  text: 'var(--chakra-colors-fg-muted)',
}

const SIZE = 500 // unités SVG ; la largeur réelle suit l'écran (viewBox)
const snap = (x: number) => Math.round(x * 2) / 2

/**
 * Plan complexe : repère gradué qui s'agrandit pour montrer tous les points, adapté à la largeur de l'écran.
 * Les points « draggable » se déplacent à la souris ou au doigt.
 */
export function ComplexPlane({ points, segments = [], lines = [], onDrag }: ComplexPlaneProps) {
  const uid = useId().replace(/:/g, '')
  const svgRef = useRef<SVGSVGElement>(null)
  const [dragging, setDragging] = useState<{ id: string; R: number } | null>(null)

  // Demi-largeur du repère (en unités) : au moins 4, assez pour tous les points, figée pendant un déplacement.
  const extent = Math.max(4, ...points.flatMap((p) => [Math.abs(p.z.re), Math.abs(p.z.im)]).map((v) => Math.ceil(v + 1)))
  const R = dragging?.R ?? Math.min(extent, 60)
  const unit = SIZE / 2 / R
  const step = R <= 8 ? 1 : R <= 16 ? 2 : R <= 40 ? 5 : 10
  const X = (re: number) => SIZE / 2 + re * unit
  const Y = (im: number) => SIZE / 2 - im * unit

  const toComplex = (e: PointerEvent): C | null => {
    const svg = svgRef.current
    const ctm = svg?.getScreenCTM()
    if (!svg || !ctm) return null
    const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse())
    return { re: snap((pt.x - SIZE / 2) / unit), im: snap((SIZE / 2 - pt.y) / unit) }
  }

  const ticks: number[] = []
  for (let t = -Math.floor(R / step) * step; t <= R; t += step) ticks.push(t)

  return (
    <Box w="full" maxW="520px" mx="auto" borderWidth="1px" borderRadius="md" bg="bg">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        width="100%"
        role="img"
        aria-label={`Plan complexe : ${points.map((p) => `${p.label} = ${formatC(p.z)}`).join(', ')}`}
        style={{ touchAction: dragging ? 'none' : 'pan-y', display: 'block' }}
        onPointerMove={(e) => {
          if (!dragging || !onDrag) return
          const z = toComplex(e)
          if (z && Math.abs(z.re) <= R && Math.abs(z.im) <= R) onDrag(dragging.id, z)
        }}
        onPointerUp={() => setDragging(null)}
        onPointerLeave={() => setDragging(null)}
      >
        <defs>
          {[...new Set([COLORS.axis, ...segments.filter((s) => s.arrow).map((s) => s.color)])].map((col, i) => (
            <marker
              key={col}
              id={`${uid}-arrow-${i}`}
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M0,0 L10,5 L0,10 z" fill={col} />
            </marker>
          ))}
        </defs>

        {/* grille et graduations */}
        {ticks.map((t) => (
          <g key={t}>
            <line x1={X(t)} y1={0} x2={X(t)} y2={SIZE} stroke={COLORS.grid} strokeWidth={1} />
            <line x1={0} y1={Y(t)} x2={SIZE} y2={Y(t)} stroke={COLORS.grid} strokeWidth={1} />
            {t !== 0 && Math.abs(t) < R && (
              <>
                <text x={X(t)} y={Y(0) + 16} fontSize={12} textAnchor="middle" fill={COLORS.text}>
                  {t}
                </text>
                <text x={X(0) - 6} y={Y(t) + 4} fontSize={12} textAnchor="end" fill={COLORS.text}>
                  {t === 1 ? 'i' : t === -1 ? '−i' : `${t}i`.replace('-', '−')}
                </text>
              </>
            )}
          </g>
        ))}

        {/* axes */}
        <line x1={0} y1={Y(0)} x2={SIZE - 2} y2={Y(0)} stroke={COLORS.axis} strokeWidth={1.5} markerEnd={`url(#${uid}-arrow-0)`} />
        <line x1={X(0)} y1={SIZE} x2={X(0)} y2={2} stroke={COLORS.axis} strokeWidth={1.5} markerEnd={`url(#${uid}-arrow-0)`} />
        <text x={X(0) - 6} y={Y(0) + 16} fontSize={12} textAnchor="end" fill={COLORS.text}>
          O
        </text>

        {/* droites (axes de symétrie) */}
        {lines.map((l, i) => {
          const d = 3 * R
          const dx = Math.cos(l.angle) * d
          const dy = Math.sin(l.angle) * d
          return (
            <line
              key={i}
              x1={X(l.through.re - dx)}
              y1={Y(l.through.im - dy)}
              x2={X(l.through.re + dx)}
              y2={Y(l.through.im + dy)}
              stroke={l.color}
              strokeWidth={2}
              strokeDasharray="8 5"
            />
          )
        })}

        {/* segments et vecteurs */}
        {segments.map((s, i) => {
          const colorIndex = [...new Set([COLORS.axis, ...segments.filter((x) => x.arrow).map((x) => x.color)])].indexOf(s.color)
          return (
            <line
              key={i}
              x1={X(s.from.re)}
              y1={Y(s.from.im)}
              x2={X(s.to.re)}
              y2={Y(s.to.im)}
              stroke={s.color}
              strokeWidth={2}
              strokeDasharray={s.dashed ? '5 4' : undefined}
              markerEnd={s.arrow ? `url(#${uid}-arrow-${colorIndex})` : undefined}
            />
          )
        })}

        {/* points */}
        {points.map((p) => (
          <g key={p.id}>
            <circle
              cx={X(p.z.re)}
              cy={Y(p.z.im)}
              r={p.draggable ? 9 : 6}
              fill={p.color}
              stroke="var(--chakra-colors-bg)"
              strokeWidth={2}
              style={{ cursor: p.draggable ? 'grab' : undefined }}
              onPointerDown={(e) => {
                if (!p.draggable || !onDrag) return
                ;(e.target as Element).setPointerCapture?.(e.pointerId)
                setDragging({ id: p.id, R })
              }}
            />
            <text x={X(p.z.re) + 11} y={Y(p.z.im) - 9} fontSize={14} fontWeight={700} fill={p.color}>
              {p.label}
            </text>
          </g>
        ))}
      </svg>
    </Box>
  )
}
