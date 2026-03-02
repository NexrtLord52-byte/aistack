import Link from 'next/link'
import { Badge } from './Badge'
import type { Post } from '@/lib/content'

const CAT_COLOR: Record<string, 'accent' | 'teal' | 'gold' | string> = {
  Writing: 'accent',
  Comparison: '#A78BFA',
  Productivity: 'teal',
  'Image Generation': '#F97316',
}

const CAT_EMOJI: Record<string, string> = {
  Writing: '✍️',
  Comparison: '⚖️',
  Productivity: '⚡',
  'Image Generation': '🎨',
}

export function PostCard({ post }: { post: Post }) {
  const color = CAT_COLOR[post.category] ?? 'accent'
  const emoji = CAT_EMOJI[post.category] ?? '📄'

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col rounded-xl border border-border bg-bg transition hover:-translate-y-1 hover:border-border-light hover:shadow-lg"
    >
      {/* Thumbnail */}
      <div
        className="flex h-28 items-center justify-center rounded-t-xl text-4xl"
        style={{ background: `${typeof color === 'string' && color.startsWith('#') ? color : '#4F8EF7'}12` }}
      >
        {emoji}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <Badge color={color} small>{post.category}</Badge>
        <h3 className="mt-3 text-sm font-semibold leading-snug text-ink group-hover:text-accent">
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="mt-2 text-xs leading-relaxed text-ink-muted line-clamp-2">{post.excerpt}</p>
        )}
        <div className="mt-auto flex items-center gap-2 pt-4 font-mono text-[11px] text-ink-muted">
          <span>{post.date}</span>
          <span>·</span>
          <span>{post.readTime} min</span>
        </div>
      </div>
    </Link>
  )
}
