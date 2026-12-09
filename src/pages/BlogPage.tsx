import { useNavigate } from 'react-router-dom'
import { getAllPosts } from '../lib/blog'
import { retroSfx } from '../lib/retro/sfx'

const posts = getAllPosts()

export default function BlogPage() {
  const navigate = useNavigate()

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-10 border-b-2 border-zinc-800 pb-5">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-zinc-500 mb-2">
          COMMS LOG // WE GET SIGNAL
        </p>
        <h1 className="font-pixel text-xl sm:text-2xl text-phosphor phosphor-glow mb-3">
          BLOG
        </h1>
        <p className="font-mono text-sm text-zinc-400">
          Incoming transmissions, thoughts, and engineering notes.
        </p>
      </div>

      {posts.length === 0 ? (
        <p className="font-mono text-zinc-500">NO SIGNAL. NO POSTS YET.</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {posts.map((post) => (
            <li key={post.slug}>
              <button
                type="button"
                onClick={() => {
                  retroSfx.play('blip')
                  navigate(`/blog/${post.slug}`)
                }}
                className="w-full text-left p-5 border-2 border-zinc-800 bg-zinc-900 shadow-pixel hover:border-phosphor hover:shadow-pixel-glow active:translate-x-[2px] active:translate-y-[2px] active:shadow-pixel-sm transition-all group"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-semibold text-zinc-100 group-hover:text-phosphor transition-colors text-base mb-1">
                      {post.title}
                    </h2>
                    {post.description && (
                      <p className="text-zinc-400 text-sm leading-relaxed">{post.description}</p>
                    )}
                  </div>
                  <span className="font-pixel text-[10px] text-zinc-500 group-hover:text-phosphor transition-colors mt-1 shrink-0">
                    ▸ READ
                  </span>
                </div>
                {post.date && (
                  <p className="font-mono text-xs text-zinc-500 mt-3 uppercase tracking-wider">
                    LOG //{' '}
                    {(([y, m, d]) =>
                      new Date(+y, +m - 1, +d).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })
                    )(post.date.split('-'))}
                  </p>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
