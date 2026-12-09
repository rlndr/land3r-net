/**
 * Lightweight inline pixel-art SVG sprites (< 2 KB total, zero image downloads).
 * Drawn on integer pixel grids with crispEdges for authentic 16-bit sharpness.
 */

interface SpriteProps {
  className?: string
}

/** 16×9 horizontal ZIG starfighter pointing right */
export function ZigShip({ className = 'w-8 h-5' }: SpriteProps) {
  return (
    <svg
      viewBox="0 0 16 9"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Thruster flame */}
      <rect x="0" y="4" width="2" height="1" fill="#f43f5e" />
      <rect x="2" y="3" width="1" height="3" fill="#fb7185" />
      {/* Upper & lower wing fins */}
      <rect x="3" y="0" width="3" height="1" fill="#1cc94a" />
      <rect x="4" y="1" width="4" height="1" fill="#39ff6a" />
      <rect x="5" y="2" width="5" height="1" fill="#1cc94a" />
      <rect x="3" y="8" width="3" height="1" fill="#1cc94a" />
      <rect x="4" y="7" width="4" height="1" fill="#39ff6a" />
      <rect x="5" y="6" width="5" height="1" fill="#1cc94a" />
      {/* Main fuselage */}
      <rect x="3" y="3" width="9" height="3" fill="#39ff6a" />
      <rect x="4" y="4" width="7" height="1" fill="#0f2a15" />
      {/* Nose cone */}
      <rect x="12" y="3" width="2" height="3" fill="#8effa8" />
      <rect x="14" y="4" width="2" height="1" fill="#e4fce9" />
      {/* Cockpit canopy */}
      <rect x="8" y="3" width="3" height="1" fill="#e4fce9" />
      <rect x="9" y="4" width="2" height="1" fill="#8effa8" />
    </svg>
  )
}

/**
 * 20×20 pixel-art CRT portrait of a hooded cyborg commander (Zero Wing / CATS homage)
 * rendered in P31 green phosphor tones with a red cybernetic ocular sensor.
 */
const CATS_ROWS = [
  '......GGGGGGGG......',
  '....GGggggggggGG....',
  '...GggDDDDDDDDggG...',
  '..GggDDddddddDDggG..',
  '..GgDDdggggggdDDgG..',
  '.GggDdggddddggdDggG.',
  '.GgDDdgdd..ddgdDDgG.',
  '.GgDDd.RRRRRR.dDDgG.',
  '.GgDDd.RrWWrr.dDDgG.',
  '.GgDDd.dd..dd.dDDgG.',
  '.GgDDd..dddd..dDDgG.',
  '.GggDd..gddg..dDggG.',
  '..GgDDd.dddd.dDDgG..',
  '..GggDDddddddDDggG..',
  '.GGGggDDDDDDDDggGGG.',
  'GgggGGggDDDDggGGgggG',
  'GggDDDDGGGGGGDDDDggG',
  'GgDDdGGdGGGGdGGdDDgG',
  'GgDDdGGdGGGGdGGdDDgG',
  'GGGGGGGGGGGGGGGGGGGG',
] as const

const CATS_PALETTE: Record<string, string> = {
  G: '#39ff6a', // bright phosphor green
  g: '#1cc94a', // mid phosphor green
  D: '#0f2a15', // deep shadow green
  d: '#07140a', // near-black recess
  R: '#f43f5e', // cyber visor crimson
  r: '#be123c', // visor dark red
  W: '#ffe4e6', // visor glint
}

export function CatsPortrait({ className = 'w-20 h-20' }: SpriteProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={className}
      shapeRendering="crispEdges"
      role="img"
      aria-label="16-bit space commander portrait"
    >
      <rect width="20" height="20" fill="#030904" />
      {CATS_ROWS.map((row, y) =>
        [...row].map((ch, x) => {
          const fill = CATS_PALETTE[ch]
          return fill ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={fill} /> : null
        }),
      )}
    </svg>
  )
}

/** 16×14 pixel-art CRT monitor with red alert exclamation for 404 screen */
export function BrokenSignalIcon({ className = 'w-16 h-14' }: SpriteProps) {
  return (
    <svg
      viewBox="0 0 16 14"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Monitor bezel */}
      <rect x="1" y="0" width="14" height="1" fill="#39ff6a" />
      <rect x="0" y="1" width="1" height="9" fill="#39ff6a" />
      <rect x="15" y="1" width="1" height="9" fill="#39ff6a" />
      <rect x="1" y="10" width="14" height="1" fill="#39ff6a" />
      {/* Screen interior */}
      <rect x="1" y="1" width="14" height="9" fill="#07140a" />
      {/* Static specks */}
      <rect x="2" y="2" width="2" height="1" fill="#1a4824" />
      <rect x="11" y="3" width="3" height="1" fill="#1a4824" />
      <rect x="3" y="7" width="3" height="1" fill="#1a4824" />
      <rect x="12" y="8" width="2" height="1" fill="#1a4824" />
      {/* Red alert exclamation mark */}
      <rect x="7" y="2" width="2" height="4" fill="#f43f5e" />
      <rect x="7" y="7" width="2" height="2" fill="#f43f5e" />
      {/* Monitor stand */}
      <rect x="6" y="11" width="4" height="1" fill="#1cc94a" />
      <rect x="4" y="12" width="8" height="2" fill="#39ff6a" />
    </svg>
  )
}
