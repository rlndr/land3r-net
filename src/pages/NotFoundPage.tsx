import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { BrokenSignalIcon } from '../components/retro/PixelSprites'
import { retroSfx } from '../lib/retro/sfx'

export default function NotFoundPage() {
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    retroSfx.play('alert')
  }, [])

  return (
    <div className="min-h-[calc(100vh-118px)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl border-2 border-rose-500/80 bg-zinc-950 shadow-pixel-alert">
        {/* Alert strip */}
        <div className="flex items-center justify-between border-b-2 border-rose-500/50 bg-rose-500/15 px-4 py-2 font-mono text-xs tracking-widest text-rose-400">
          <span className="inline-flex items-center gap-2">
            <span className="inline-block w-2 h-2 bg-rose-500 animate-crt-blink" aria-hidden="true" />
            ERROR 404 // NO SIGNAL
          </span>
          <span>CH-NULL</span>
        </div>

        <div className="p-6 sm:p-8 flex flex-col items-center text-center gap-6">
          <BrokenSignalIcon className="w-20 h-16 drop-shadow-[0_0_10px_rgba(57,255,106,0.35)]" />

          <div>
            <h1 className="font-pixel text-2xl sm:text-4xl text-rose-400 alert-glow mb-3">
              WHAT YOU SAY !!
            </h1>
            <p className="font-mono text-xs sm:text-sm text-zinc-400 break-all">
              SIGNAL LOST AT: <span className="text-phosphor">{location.pathname}</span>
            </p>
          </div>

          <div className="w-full border-2 border-zinc-800 bg-zinc-900 p-4 text-left font-mono text-xs sm:text-sm space-y-2">
            <p>
              <span className="font-pixel text-[10px] text-phosphor mr-2">CAPTAIN:</span>
              <span className="text-zinc-200">WHAT HAPPEN ?</span>
            </p>
            <p>
              <span className="font-pixel text-[10px] text-phosphor mr-2">OPERATOR:</span>
              <span className="text-zinc-200">SOMEBODY SET UP US THE 404. ROUTE DOES NOT EXIST.</span>
            </p>
            <p>
              <span className="font-pixel text-[10px] text-rose-400 mr-2">CATS:</span>
              <span className="text-zinc-300">
                YOU HAVE NO CHANCE TO SURVIVE MAKE YOUR TIME. HA HA HA HA ....
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
            <button
              type="button"
              onClick={() => {
                retroSfx.play('confirm')
                navigate('/')
              }}
              className="arcade-btn"
            >
              <span aria-hidden="true" className="animate-crt-blink">▸</span>
              <span>Main Screen</span>
            </button>

            <button
              type="button"
              onClick={() => {
                retroSfx.play('blip')
                navigate('/projects')
              }}
              className="arcade-btn-secondary"
            >
              <span>Stage Select</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
