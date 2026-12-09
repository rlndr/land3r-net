import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { marked } from 'marked'
import { getPostBySlug } from '../lib/blog'
import { BrokenSignalIcon } from '../components/retro/PixelSprites'
import { retroSfx } from '../lib/retro/sfx'

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const post = getPostBySlug(slug ?? '')

  if (!post) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-14">
        <div className="border-2 border-rose-500/80 bg-zinc-950 p-6 sm:p-8 text-center shadow-pixel-alert flex flex-col items-center gap-4">
          <BrokenSignalIcon className="w-16 h-14" />
          <p className="font-mono text-xs tracking-widest uppercase text-rose-400">
            ERROR 404 // TRANSMISSION NOT FOUND
          </p>
          <h1 className="font-pixel text-xl sm:text-2xl text-rose-400 alert-glow">
            WHAT YOU SAY !!
          </h1>
          <p className="font-mono text-sm text-zinc-400">
            OPERATOR: THIS COMMS LOG DOES NOT EXIST. SOMEBODY SET UP US THE 404.
          </p>
          <button
            type="button"
            onClick={() => {
              retroSfx.play('blip')
              navigate('/blog')
            }}
            className="arcade-btn mt-2"
          >
            <span>▸ Back to Comms Log</span>
          </button>
        </div>
      </div>
    )
  }

  const html = marked(post.content, { async: false })

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <button
        type="button"
        onClick={() => {
          retroSfx.play('blip')
          navigate('/blog')
        }}
        className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-zinc-400 hover:text-phosphor transition-colors mb-8"
      >
        <ArrowLeft size={14} />
        All transmissions
      </button>

      <header className="mb-8 border-b-2 border-zinc-800 pb-5">
        <h1 className="font-pixel text-lg sm:text-2xl leading-relaxed text-phosphor phosphor-glow mb-3">
          {post.title}
        </h1>
        {post.date && (
          <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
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
      </header>

      <div
        className="prose prose-invert prose-crt max-w-none"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  )
}
