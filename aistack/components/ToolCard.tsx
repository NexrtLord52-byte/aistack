import Link from 'next/link'
import { Stars } from './Stars'
import { Badge } from './Badge'
import { FavoriteButton } from './FavoriteButton'
import type { Tool } from '@/lib/content'

const EMOJI: Record<string, string> = {
  Writing: '✍️',
  'Image Generation': '🎨',
  Productivity: '⚡',
  Automation: '🤖',
}

export function ToolCard({ tool }: { tool: Tool }) {
  const badgeColor =
    tool.badge === 'Best Pick'
      ? 'gold'
      : tool.badge === "Editor's Choice"
      ? '#A78BFA'
      : tool.badge === 'Best Value'
      ? 'teal'
      : 'accent'

  return (
    <div
      className="group flex flex-col rounded-xl border border-border bg-bg-card transition hover:-translate-y-1"
      style={{ '--tw-shadow-color': `${tool.accentColor}20` } as React.CSSProperties}
    >
      <div className="p-6">
        {/* Header */}
        <div className="mb-4 flex items-start justify-between">
          <div
            className="flex h-11 w-11 items-center justify-center rounded-xl text-xl"
            style={{ background: `${tool.accentColor}20` }}
          >
            {EMOJI[tool.category] ?? '🤖'}
          </div>
          <div className="flex items-center gap-2">
            <FavoriteButton slug={tool.slug} />
            <Badge color={badgeColor} small>{tool.badge}</Badge>
          </div>
        </div>

        <h3 className="mb-1 font-sora text-base font-bold text-ink group-hover:text-accent">
          {tool.name}
        </h3>
        <p className="mb-4 text-xs leading-relaxed text-ink-dim">{tool.tagline}</p>

        <div className="mb-5 flex items-center justify-between">
          <Stars rating={tool.rating} size={12} />
          <span className="font-mono text-xs font-semibold text-ink">{tool.price}</span>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Link
            href={`/tools/${tool.slug}`}
            className="flex-1 rounded-lg py-2.5 text-center text-xs font-semibold transition hover:opacity-80"
            style={{
              background: `${tool.accentColor}15`,
              color: tool.accentColor,
              border: `1px solid ${tool.accentColor}30`,
            }}
          >
            Read Review
          </Link>
          <a
            href={tool.affiliateUrl}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="flex-1 rounded-lg py-2.5 text-center text-xs font-semibold text-white transition hover:opacity-90"
            style={{ background: `linear-gradient(135deg, ${tool.accentColor}, ${tool.accentColor}99)` }}
          >
            Try Free →
          </a>
        </div>
      </div>
    </div>
  )
}
