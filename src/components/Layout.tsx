import { useCallback, useEffect, useState } from 'react'
import { Outlet, NavLink } from 'react-router-dom'
import { Monitor, Volume2, VolumeX } from 'lucide-react'
import { retroSfx } from '../lib/retro/sfx'
import { useKonami } from '../lib/retro/useKonami'
import { ZigShip } from './retro/PixelSprites'
import ZigOverlay from './retro/ZigOverlay'

const CRT_KEY = 'land3r-crt'

const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/projects', label: 'Projects' },
  { to: '/blog', label: 'Blog' },
]

export default function Layout() {
  const [crtOn, setCrtOn] = useState(() => {
    try {
      return localStorage.getItem(CRT_KEY) !== 'off'
    } catch {
      return true
    }
  })

  const [sfxOn, setSfxOn] = useState(() => retroSfx.isEnabled())
  const [zigActive, setZigActive] = useState(false)

  useEffect(() => retroSfx.subscribe(setSfxOn), [])

  const toggleCrt = () => {
    setCrtOn((prev) => {
      const next = !prev
      try {
        localStorage.setItem(CRT_KEY, next ? 'on' : 'off')
      } catch {
        // ignore private browsing storage failures
      }
      retroSfx.play('blip')
      return next
    })
  }

  const toggleSfx = () => {
    retroSfx.toggle()
  }

  const triggerZig = useCallback(() => {
    retroSfx.play('zig')
    setZigActive(true)
  }, [])

  useKonami(triggerZig)

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      <header className="border-b-2 border-zinc-800 bg-zinc-950/90 backdrop-blur-sm sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <NavLink
            to="/"
            onClick={() => retroSfx.play('blip')}
            className="flex items-center gap-2.5 hover:opacity-90 transition-opacity shrink-0"
          >
            <ZigShip className="w-6 h-3.5 hidden sm:block drop-shadow-[0_0_6px_rgba(57,255,106,0.45)]" />
            <span className="font-pixel text-xs sm:text-sm tracking-tight phosphor-glow-sm">
              <span className="text-phosphor">LAND</span>
              <span className="text-rose-500 alert-glow">3</span>
              <span className="text-phosphor">R</span>
              <span className="text-phosphor-dark">.net</span>
            </span>
            <span className="hidden md:inline-block border border-zinc-700 bg-zinc-900 px-1.5 py-0.5 font-mono text-[10px] tracking-widest text-zinc-400">
              A.D. 2101
            </span>
          </NavLink>

          <div className="flex items-center gap-2 sm:gap-3">
            <nav className="flex items-center gap-1" aria-label="Primary navigation">
              {NAV.map(({ to, label, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  onClick={() => retroSfx.play('blip')}
                  className={({ isActive }) =>
                    `px-2.5 sm:px-3 py-1.5 border font-pixel text-[10px] sm:text-[11px] uppercase tracking-wider transition-colors ${
                      isActive
                        ? 'border-phosphor bg-phosphor/15 text-phosphor phosphor-glow-sm'
                        : 'border-transparent text-zinc-400 hover:text-phosphor hover:border-zinc-700 hover:bg-phosphor/5'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <span className="inline-flex items-center gap-1">
                      {isActive && (
                        <span aria-hidden="true" className="animate-crt-blink text-phosphor">
                          ▸
                        </span>
                      )}
                      {label}
                    </span>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="hidden sm:flex items-center gap-1 border-l border-zinc-800 pl-2.5">
              <button
                type="button"
                onClick={toggleCrt}
                aria-pressed={crtOn}
                title={crtOn ? 'Turn CRT scanlines off' : 'Turn CRT scanlines on'}
                className={`inline-flex items-center gap-1 px-2 py-1 border font-mono text-[11px] uppercase transition-colors ${
                  crtOn
                    ? 'border-zinc-700 bg-phosphor/10 text-phosphor hover:border-phosphor'
                    : 'border-zinc-800 text-zinc-500 hover:text-zinc-300 hover:border-zinc-700'
                }`}
              >
                <Monitor size={12} />
                <span>CRT</span>
              </button>

              <button
                type="button"
                onClick={toggleSfx}
                aria-pressed={sfxOn}
                title={sfxOn ? 'Mute 16-bit UI sound effects' : 'Enable 16-bit UI sound effects'}
                className={`inline-flex items-center gap-1 px-2 py-1 border font-mono text-[11px] uppercase transition-colors ${
                  sfxOn
                    ? 'border-zinc-700 bg-phosphor/10 text-phosphor hover:border-phosphor'
                    : 'border-zinc-800 text-zinc-500 hover:text-zinc-300 hover:border-zinc-700'
                }`}
              >
                {sfxOn ? <Volume2 size={12} /> : <VolumeX size={12} />}
                <span>SFX</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1">
        <Outlet />
      </div>

      <footer className="border-t-2 border-zinc-800 bg-zinc-950 py-5">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-zinc-500">
          <div className="flex items-center gap-2 tracking-[0.18em]">
            <span className="text-phosphor-dark">FOR GREAT JUSTICE</span>
            <span aria-hidden="true" className="text-zinc-700">//</span>
            <span>
              LAND<span className="text-rose-500">3</span>R.NET
            </span>
          </div>

          <div className="flex items-center gap-3 text-[11px] tracking-wider">
            <span className="text-zinc-600 hidden md:inline">CODE: ↑↑↓↓←→←→BA</span>
            <button
              type="button"
              onClick={triggerZig}
              className="text-zinc-500 hover:text-phosphor transition-colors uppercase"
            >
              [MOVE &apos;ZIG&apos;]
            </button>
            {/* Mobile-accessible CRT & SFX toggles */}
            <div className="flex sm:hidden items-center gap-2 border-l border-zinc-800 pl-2">
              <button
                type="button"
                onClick={toggleCrt}
                aria-pressed={crtOn}
                className={crtOn ? 'text-phosphor' : 'text-zinc-600'}
              >
                CRT:{crtOn ? 'ON' : 'OFF'}
              </button>
              <button
                type="button"
                onClick={toggleSfx}
                aria-pressed={sfxOn}
                className={sfxOn ? 'text-phosphor' : 'text-zinc-600'}
              >
                SFX:{sfxOn ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>
        </div>
      </footer>

      {crtOn && <div className="crt-scanlines" aria-hidden="true" />}
      <ZigOverlay active={zigActive} onDone={() => setZigActive(false)} />
    </div>
  )
}
