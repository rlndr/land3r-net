import { useNavigate } from 'react-router-dom'
import ZeroWingHero from '../components/retro/ZeroWingHero'
import { retroSfx } from '../lib/retro/sfx'

export default function LandingPage() {
  const navigate = useNavigate()

  const go = (path: string, sound: 'confirm' | 'blip') => {
    retroSfx.play(sound)
    navigate(path)
  }

  return (
    <div className="min-h-[calc(100vh-118px)] flex flex-col items-center justify-center px-4 py-8 sm:py-12">
      <div className="w-full max-w-3xl flex flex-col items-center gap-7">
        <ZeroWingHero />

        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => go('/projects', 'confirm')}
            className="arcade-btn"
          >
            <span aria-hidden="true" className="animate-crt-blink">▸</span>
            <span>Stage Select: Projects</span>
          </button>

          <button
            type="button"
            onClick={() => go('/blog', 'blip')}
            className="arcade-btn-secondary"
          >
            <span>Comms Log: Blog</span>
          </button>
        </div>

        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500 text-center">
          ALL YOUR PROJECTS ARE BELONG TO US · PRESS START
        </p>
      </div>
    </div>
  )
}
