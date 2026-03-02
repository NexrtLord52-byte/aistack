import Link from 'next/link'
import { Stars } from './Stars'
import { Badge } from './Badge'
import { AffiliateButton } from './AffiliateButton'
import type { Tool } from '@/lib/content'

const EMOJI: Record<string, string> = {
  Writing: '✍️',
  'Image Generation': '🎨',
  Productivity: '⚡',
  Automation: '🤖',
  Video: '🎬',
  SEO: '📈',
}

export function ToolRankCard({ tool, rank }: { tool: Tool; rank: number }) {
  const badgeColor =
    tool.badge === 'Best Pick'
      ? 'gold'
      : tool.badge === "Editor's Choice"
      ? '#A78BFA'
      : tool.badge === 'Best Value'
      ? 'teal'
      : 'accent'

  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="group grid grid-cols-[52px_1fr_auto_auto] items-center gap-5 rounded-xl border border-border bg-bg-card p-5 transition hover:border-border-light hover:bg-bg-card2"
    >
      {/* Rank bubble */}
      <div
        className="flex h-12 w-12 items-center justify-center rounded-xl font-serif text-xl"
        style={{ background: `${tool.accentColor}15`, color: tool.accentColor }}
      >
        {rank}
      </div>

      {/* Info */}
      <div>
        <div className="mb-1 flex flex-wrap items-center gap-2">
          <span className="font-sora text-base font-semibold text-ink group-hover:text-accent">
            {tool.name}
          </span>
          <Badge color={badgeColor} small>{tool.badge}</Badge>
          <Badge color="muted" small>{tool.category}</Badge>
        </div>
        <p className="text-xs text-ink-dim">{tool.tagline}</p>
        <div className="mt-2">
          <Stars rating={tool.rating} size={12} />
        </div>
      </div>

      {/* Price */}
      <div className="hidden text-center sm:block">
        <p className="font-mono text-sm font-semibold text-ink">{tool.price}</p>
        <p className="mt-0.5 text-xs text-ink-muted">{tool.tier}</p>
      </div>

      {/* CTA */}
      <AffiliateButton href={tool.affiliateUrl} primary small>
        Try Free
      </AffiliateButton>
    </Link>
  )
}
