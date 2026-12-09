import { useNavigate } from 'react-router-dom'
import { Activity, BookOpen, Clock, Gamepad2, MonitorPlay, Orbit, Radar, Satellite, Sparkles, Speaker } from 'lucide-react'
import { retroSfx } from '../lib/retro/sfx'

const projects = [
  {
    title: 'Earthquake Monitor',
    description: 'Explore M5.0+ seismic events worldwide. Monthly reports with magnitude breakdowns, regional summaries, and individual event data sourced from the USGS.',
    icon: Activity,
    accent: 'text-rose-500',
    href: '/projects/earthquakes',
  },
  {
    title: 'ISS Tracker',
    description: 'Live position of the International Space Station on a world map, updating every 5 seconds.',
    icon: Satellite,
    accent: 'text-rose-500',
    href: '/projects/iss',
  },
  {
    title: 'Planetary Orrery',
    description: 'Current positions of the planets around the Sun, drawn from NASA JPL Horizons ephemeris data, with an alignment readout.',
    icon: Orbit,
    accent: 'text-rose-500',
    href: '/projects/planets',
  },
  {
    title: 'Arkanoid',
    description: 'A block breaker after the 1986 Taito original. Vaus paddle, angled ball physics, silver and gold bricks, and falling power-up capsules.',
    icon: Gamepad2,
    accent: 'text-rose-500',
    href: '/projects/arkanoid',
  },
  {
    title: 'Speaker Box Designer',
    description: 'Size a loudspeaker enclosure: interior volume from outside dimensions and panel thickness, port tuning, a driver match check against Thiele-Small parameters, and a cut list.',
    icon: Speaker,
    accent: 'text-rose-500',
    href: '/projects/speaker-box',
  },
  {
    title: 'Time Dilation Explorer',
    description: 'Special relativity lab: dial velocity up to 0.99999c, compare stationary Earth and moving ship clocks live, watch a split-frame photon light clock, and calculate cosmic journeys.',
    icon: Clock,
    accent: 'text-rose-500',
    href: '/projects/time-dilation',
  },
  {
    title: 'ScreenRipper',
    description: 'A browser screensaver: ten animated patterns from tumbling wireframe solids to GPU fractal zooms. Number keys pick a pattern, F goes fullscreen, and it moves on by itself every minute.',
    icon: MonitorPlay,
    accent: 'text-rose-500',
    href: '/projects/screenripper',
  },
  {
    title: 'Aurora Watch',
    description: 'A live aurora on a 3D Earth, driven by NOAA forecasts. Check whether you could see it from anywhere tonight, stand on the ground and look up, and follow the solar wind from Sun to Earth.',
    icon: Sparkles,
    accent: 'text-rose-500',
    href: '/projects/aurora',
  },
  {
    title: 'Near Earth',
    description: 'Everything that has hit Earth, is passing it now, or might hit it one day. Replay 38 years of fireballs on a 3D globe, follow real asteroid flybys, and explore the list of objects NASA is watching.',
    icon: Radar,
    accent: 'text-rose-500',
    href: '/projects/near-earth',
  },
  {
    title: 'Blog',
    description: 'Thoughts, notes, and writing on things I find interesting.',
    icon: BookOpen,
    accent: 'text-rose-500',
    href: '/blog',
  },
]

export default function ProjectsPage() {
  const navigate = useNavigate()

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-10 border-b-2 border-zinc-800 pb-5">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-zinc-500 mb-2">
          STAGE SELECT // A.D. 2101
        </p>
        <h1 className="font-pixel text-xl sm:text-2xl text-phosphor phosphor-glow mb-3">
          PROJECTS
        </h1>
        <p className="font-mono text-sm text-zinc-400">
          A collection of tools and experiments. All your projects are belong to us.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {projects.map((project, index) => {
          const Icon = project.icon
          const stage = String(index + 1).padStart(2, '0')
          return (
            <button
              key={project.href}
              type="button"
              onClick={() => {
                retroSfx.play('confirm')
                navigate(project.href)
              }}
              className="text-left p-5 border-2 border-zinc-800 bg-zinc-900 shadow-pixel hover:border-phosphor hover:bg-zinc-900/90 hover:shadow-pixel-glow active:translate-x-[2px] active:translate-y-[2px] active:shadow-pixel-sm transition-all group flex flex-col"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Icon size={18} className={`${project.accent} shrink-0`} />
                  <span className="font-semibold text-zinc-100 group-hover:text-phosphor transition-colors text-sm truncate">
                    {project.title}
                  </span>
                </div>
                <span className="font-pixel text-[9px] text-zinc-500 group-hover:text-phosphor-dark shrink-0">
                  STG-{stage}
                </span>
              </div>

              <p className="text-zinc-400 text-sm leading-relaxed mb-4 flex-1">
                {project.description}
              </p>

              <span className="inline-flex items-center gap-1.5 font-pixel text-[10px] uppercase text-zinc-500 group-hover:text-phosphor transition-colors">
                <span aria-hidden="true" className="opacity-0 group-hover:opacity-100">▸</span>
                <span>Launch</span>
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
