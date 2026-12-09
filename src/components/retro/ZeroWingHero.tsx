import { useEffect, useRef, useState } from 'react'
import { RotateCcw, SkipForward } from 'lucide-react'
import { retroSfx } from '../../lib/retro/sfx'
import { CatsPortrait } from './PixelSprites'

interface DialogueBeat {
  speaker: 'CATS' | 'CAPTAIN' | 'OPERATOR' | 'MECHANIC'
  tone: 'alert' | 'phosphor'
  text: string
}

const SCRIPT: DialogueBeat[] = [
  {
    speaker: 'CATS',
    tone: 'alert',
    text: 'HOW ARE YOU GENTLEMEN !! ALL YOUR BASE ARE BELONG TO US.',
  },
  {
    speaker: 'MECHANIC',
    tone: 'phosphor',
    text: 'SOMEBODY SET UP US THE SITE. IN A.D. 2101, BROWSING WAS BEGINNING.',
  },
  {
    speaker: 'OPERATOR',
    tone: 'phosphor',
    text: 'WE GET SIGNAL. MAIN SCREEN TURN ON.',
  },
  {
    speaker: 'CATS',
    tone: 'alert',
    text: 'YOU HAVE NO CHANCE TO SURVIVE MAKE YOUR TIME. HA HA HA HA ....',
  },
  {
    speaker: 'CAPTAIN',
    tone: 'phosphor',
    text: "TAKE OFF EVERY 'ZIG' !! YOU KNOW WHAT YOU DOING.",
  },
  {
    speaker: 'CAPTAIN',
    tone: 'phosphor',
    text: "MOVE 'ZIG' — FOR GREAT JUSTICE.",
  },
]

interface Star {
  x: number
  y: number
  speed: number
  size: number
  color: string
}

interface Ship {
  x: number
  y: number
  speed: number
  scale: number
}

interface Bolt {
  x: number
  y: number
  speed: number
}

/**
 * Procedural 16-bit parallax starfield + cruising ZIG squadron in CRT Green Phosphor.
 * Animation runs entirely outside React state on a Canvas 2D loop.
 */
function StarfieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let w = 0
    let h = 0
    let stars: Star[] = []
    let ships: Ship[] = []
    let bolts: Bolt[] = []

    const seedScene = () => {
      const count = Math.max(40, Math.min(110, Math.floor((w * h) / 6500)))
      const palette = ['#1a4824', '#1cc94a', '#39ff6a', '#8effa8']
      stars = Array.from({ length: count }, (_, i) => {
        const layer = i % 3
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          speed: layer === 0 ? 14 : layer === 1 ? 34 : 68,
          size: layer === 2 ? 2 : 1.5,
          color: palette[layer === 2 ? 3 : layer + 1] ?? '#39ff6a',
        }
      })

      ships = [
        { x: w * 0.16, y: h * 0.24, speed: 42, scale: 2 },
        { x: w * 0.62, y: h * 0.18, speed: 56, scale: 1.5 },
        { x: w * 0.38, y: h * 0.72, speed: 34, scale: 2 },
      ]
      bolts = []
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = Math.max(1, Math.floor(rect.width))
      h = Math.max(1, Math.floor(rect.height))
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.imageSmoothingEnabled = false
      seedScene()
    }

    const drawZig = (ship: Ship, t: number) => {
      const s = ship.scale
      const x = Math.round(ship.x)
      const y = Math.round(ship.y)
      const flicker = Math.floor(t * 18) % 2 === 0

      // Thruster flame
      ctx.fillStyle = flicker ? '#f43f5e' : '#fb7185'
      ctx.fillRect(x - (flicker ? 3 : 2) * s, y + 2 * s, (flicker ? 3 : 2) * s, s)

      // Wings
      ctx.fillStyle = '#1cc94a'
      ctx.fillRect(x + 2 * s, y, 3 * s, s)
      ctx.fillRect(x + 2 * s, y + 4 * s, 3 * s, s)

      // Hull
      ctx.fillStyle = '#39ff6a'
      ctx.fillRect(x, y + s, 7 * s, 3 * s)
      ctx.fillStyle = '#07140a'
      ctx.fillRect(x + s, y + 2 * s, 4 * s, s)

      // Canopy & nose
      ctx.fillStyle = '#e4fce9'
      ctx.fillRect(x + 4 * s, y + s, 2 * s, s)
      ctx.fillRect(x + 7 * s, y + 2 * s, 2 * s, s)
    }

    const drawGrid = (t: number) => {
      const horizon = h * 0.76
      ctx.strokeStyle = 'rgba(28, 201, 74, 0.14)'
      ctx.lineWidth = 1

      // Horizontal perspective lines
      for (let i = 0; i < 6; i++) {
        const frac = i / 5
        const y = Math.round(horizon + frac * frac * (h - horizon)) + 0.5
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(w, y)
        ctx.stroke()
      }

      // Scrolling vertical radar ticks
      const spacing = 48
      const offset = (t * 28) % spacing
      for (let x = -spacing; x < w + spacing; x += spacing) {
        const bx = x - offset
        ctx.beginPath()
        ctx.moveTo(bx + (w / 2 - bx) * 0.35, horizon)
        ctx.lineTo(bx, h)
        ctx.stroke()
      }
    }

    const renderFrame = (dt: number, nowSec: number) => {
      ctx.fillStyle = '#030904'
      ctx.fillRect(0, 0, w, h)

      drawGrid(nowSec)

      // Stars
      for (const star of stars) {
        if (!reducedMotion) {
          star.x -= star.speed * dt
          if (star.x < -4) {
            star.x = w + 4
            star.y = Math.random() * h
          }
        }
        ctx.fillStyle = star.color
        ctx.fillRect(Math.round(star.x), Math.round(star.y), star.size, star.size)
      }

      // Laser bolts
      for (let i = bolts.length - 1; i >= 0; i--) {
        const b = bolts[i]
        b.x += b.speed * dt
        ctx.fillStyle = '#8effa8'
        ctx.fillRect(Math.round(b.x), Math.round(b.y), 8, 2)
        if (b.x > w + 12) bolts.splice(i, 1)
      }

      // ZIG starfighters
      for (const ship of ships) {
        if (!reducedMotion) {
          ship.x += ship.speed * dt
          if (ship.x > w + 28) {
            ship.x = -28
            ship.y = h * (0.12 + Math.random() * 0.65)
          }
          if (Math.random() < dt * 0.45 && bolts.length < 6) {
            bolts.push({ x: ship.x + 9 * ship.scale, y: ship.y + 2 * ship.scale, speed: 240 })
          }
        }
        drawZig(ship, nowSec)
      }
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    if (reducedMotion) {
      renderFrame(0, 0)
      return () => ro.disconnect()
    }

    let raf = 0
    let last = performance.now()
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      renderFrame(dt, now / 1000)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  )
}

export default function ZeroWingHero() {
  const [beatIndex, setBeatIndex] = useState(0)
  const [charCount, setCharCount] = useState(0)
  const [powerKey, setPowerKey] = useState(0)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReducedMotion(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const beat = SCRIPT[beatIndex]
  const visibleText = reducedMotion ? beat.text : beat.text.slice(0, charCount)
  const isTyping = !reducedMotion && charCount < beat.text.length

  useEffect(() => {
    if (reducedMotion) return

    if (charCount < beat.text.length) {
      const id = window.setTimeout(() => {
        setCharCount((c) => {
          const next = c + 1
          if (next % 3 === 0 && beat.text[c] !== ' ') {
            retroSfx.play('type')
          }
          return next
        })
      }, 34)
      return () => window.clearTimeout(id)
    }

    const pauseId = window.setTimeout(() => {
      setBeatIndex((i) => (i + 1) % SCRIPT.length)
      setCharCount(0)
    }, 3200)
    return () => window.clearTimeout(pauseId)
  }, [beatIndex, charCount, beat.text, reducedMotion])

  const advance = () => {
    retroSfx.play('blip')
    if (isTyping) {
      setCharCount(beat.text.length)
    } else {
      setBeatIndex((i) => (i + 1) % SCRIPT.length)
      setCharCount(0)
    }
  }

  const replayMainScreen = () => {
    retroSfx.play('powerOn')
    setBeatIndex(0)
    setCharCount(0)
    setPowerKey((k) => k + 1)
  }

  return (
    <div
      key={powerKey}
      className="w-full max-w-3xl border-2 border-phosphor/70 bg-zinc-950 shadow-pixel-glow animate-crt-power-on overflow-hidden"
    >
      {/* Monitor top telemetry bezel */}
      <div className="flex items-center justify-between gap-2 border-b-2 border-zinc-800 bg-zinc-900 px-3 sm:px-4 py-2 font-mono text-[10px] sm:text-xs tracking-widest">
        <div className="flex items-center gap-2 text-phosphor">
          <span className="inline-block w-2 h-2 bg-rose-500 animate-crt-blink" aria-hidden="true" />
          <span>MAIN SCREEN: ON</span>
        </div>
        <div className="flex items-center gap-3 text-zinc-400">
          <span className="hidden sm:inline">CH-03 // CATS-COM</span>
          <span className="text-phosphor-dark">CREDIT 01</span>
        </div>
      </div>

      {/* Starfield + Title stage */}
      <div className="relative min-h-[210px] sm:min-h-[250px] flex flex-col items-center justify-center px-4 py-8 sm:py-10 overflow-hidden">
        <StarfieldCanvas />
        <div
          className="absolute inset-0 bg-gradient-to-b from-zinc-950/35 via-transparent to-zinc-950/85 pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col items-center text-center gap-4">
          <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.28em] text-zinc-400">
            IN A.D. 2101 // SIGNAL LOCKED
          </p>

          <h1 className="font-pixel text-2xl sm:text-4xl md:text-5xl tracking-wider phosphor-glow leading-tight">
            <span className="text-phosphor">LAND</span>
            <span className="text-rose-500 alert-glow">3</span>
            <span className="text-phosphor">R</span>
            <span className="text-phosphor-dark text-lg sm:text-2xl md:text-3xl">.net</span>
          </h1>

          <p className="font-mono text-xs sm:text-sm text-zinc-300 max-w-lg leading-relaxed">
            A personal corner of the internet. Tools, experiments, and projects built for curiosity.
          </p>
        </div>
      </div>

      {/* 16-bit Zero Wing Cutscene Dialogue Box */}
      <div className="border-t-2 border-zinc-800 bg-zinc-900/95 p-3 sm:p-4">
        <div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4">
          {/* Portrait frame */}
          <div
            className={`shrink-0 border-2 p-1 bg-zinc-950 ${
              beat.tone === 'alert' ? 'border-rose-500/80' : 'border-phosphor/70'
            }`}
          >
            <CatsPortrait className="w-14 h-14 sm:w-16 sm:h-16 block" />
          </div>

          {/* Dialogue text */}
          <div className="flex-1 min-w-0 w-full text-left">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span
                className={`font-pixel text-[10px] sm:text-xs tracking-wider ${
                  beat.tone === 'alert' ? 'text-rose-400 alert-glow' : 'text-phosphor phosphor-glow-sm'
                }`}
              >
                {beat.speaker}:
              </span>

              <div className="flex items-center gap-1.5">
                <span className="font-mono text-[10px] text-zinc-500 mr-1">
                  {String(beatIndex + 1).padStart(2, '0')}/{String(SCRIPT.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={advance}
                  title="Next transmission"
                  className="inline-flex items-center gap-1 border border-zinc-700 bg-zinc-950 px-2 py-0.5 font-mono text-[10px] uppercase text-zinc-300 hover:border-phosphor hover:text-phosphor transition-colors"
                >
                  <span>NEXT</span>
                  <SkipForward size={10} />
                </button>
                <button
                  type="button"
                  onClick={replayMainScreen}
                  title="Replay Main Screen Turn On"
                  className="inline-flex items-center gap-1 border border-zinc-700 bg-zinc-950 px-2 py-0.5 font-mono text-[10px] uppercase text-zinc-300 hover:border-phosphor hover:text-phosphor transition-colors"
                >
                  <RotateCcw size={10} />
                  <span className="hidden sm:inline">REPLAY</span>
                </button>
              </div>
            </div>

            <p
              className="font-pixel text-[11px] sm:text-xs leading-relaxed text-zinc-100 min-h-[3.2rem] sm:min-h-[2.8rem]"
              aria-live="polite"
            >
              {visibleText}
              <span
                aria-hidden="true"
                className="inline-block ml-1 text-phosphor animate-crt-blink"
              >
                █
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
