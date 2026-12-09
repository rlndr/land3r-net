import { useEffect } from 'react'
import { ZigShip } from './PixelSprites'

interface ZigOverlayProps {
  active: boolean
  onDone: () => void
}

const SQUADRON = [
  { top: '18%', delay: '0ms', size: 'w-12 h-7' },
  { top: '34%', delay: '180ms', size: 'w-16 h-9' },
  { top: '52%', delay: '90ms', size: 'w-14 h-8' },
  { top: '68%', delay: '260ms', size: 'w-12 h-7' },
  { top: '80%', delay: '380ms', size: 'w-10 h-6' },
]

/**
 * Konami Code Easter egg: launches a formation of ZIG starfighters across the screen.
 */
export default function ZigOverlay({ active, onDone }: ZigOverlayProps) {
  useEffect(() => {
    if (!active) return
    const timer = window.setTimeout(onDone, 3200)
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') onDone()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', onKey)
    }
  }, [active, onDone])

  if (!active) return null

  return (
    <div
      onClick={onDone}
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-40 overflow-hidden bg-zinc-950/75 backdrop-blur-[1px] flex items-center justify-center cursor-pointer"
    >
      {/* Squadron flying across */}
      {SQUADRON.map((ship, i) => (
        <div
          key={i}
          className="fixed left-0 animate-zig-fly pointer-events-none"
          style={{ top: ship.top, animationDelay: ship.delay }}
        >
          <ZigShip className={`${ship.size} drop-shadow-[0_0_10px_rgba(57,255,106,0.7)]`} />
        </div>
      ))}

      {/* Command banner */}
      <div className="relative z-10 mx-4 border-2 border-phosphor bg-zinc-950/95 px-6 py-5 text-center shadow-pixel-glow">
        <p className="font-pixel text-[10px] text-rose-400 tracking-widest uppercase mb-2 alert-glow">
          ★ CHEAT CODE ACTIVATED ★
        </p>
        <p className="font-pixel text-base sm:text-xl text-phosphor phosphor-glow mb-2">
          TAKE OFF EVERY &apos;ZIG&apos; !!
        </p>
        <p className="font-mono text-xs sm:text-sm text-zinc-300">
          YOU KNOW WHAT YOU DOING. MOVE &apos;ZIG&apos; — FOR GREAT JUSTICE.
        </p>
      </div>
    </div>
  )
}
