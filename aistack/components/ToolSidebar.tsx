import { Stars } from './Stars'
import { AffiliateButton } from './AffiliateButton'
import type { Tool } from '@/lib/content'

export function ToolSidebar({ tool }: { tool: Tool }) {
  const specs = [
    { label: 'Starting Price', value: tool.price },
    { label: 'Category', value: tool.category },
    { label: 'Tier', value: tool.tier },
    { label: 'Updated', value: tool.updatedLabel },
    { label: 'Team Collab', value: tool.features?.team ?? 'N/A' },
    { label: 'API Access', value: tool.features?.api ?? 'N/A' },
  ]

  return (
    <aside className="sticky top-24 hidden lg:block">
      <div className="rounded-2xl border border-border bg-bg-card p-6">
        {/* Tool identity */}
        <div className="mb-6 text-center">
          <div
            className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-xl text-2xl"
            style={{ background: `${tool.accentColor}20` }}
          >
            {({ Writing: '✍️', 'Image Generation': '🎨', Productivity: '⚡', Automation: '🤖' } as Record<string, string>)[tool.category] ?? '🤖'}
          </div>
          <h3 className="font-sora text-lg font-bold text-ink">{tool.name}</h3>
          <div className="mt-2">
            <Stars rating={tool.rating} size={14} />
          </div>
          <span
            className="mt-2 inline-block rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold uppercase"
            style={{ background: `${tool.accentColor}20`, color: tool.accentColor }}
          >
            {tool.badge}
          </span>
        </div>

        {/* Specs */}
        <div className="mb-6 divide-y divide-border">
          {specs.map((spec) => (
            <div key={spec.label} className="flex justify-between py-2.5 text-xs">
              <span className="text-ink-muted">{spec.label}</span>
              <span className="font-medium text-ink">{spec.value}</span>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div className="space-y-2.5">
          <a
            href={tool.affiliateUrl}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="block rounded-lg py-3 text-center text-sm font-bold text-white transition hover:-translate-y-px"
            style={{
              background: `linear-gradient(135deg, ${tool.accentColor}, ${tool.accentColor}88)`,
              boxShadow: `0 4px 16px ${tool.accentColor}33`,
            }}
          >
            Try Free →
          </a>
          <a
            href={tool.affiliateUrl}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="block rounded-lg border border-border py-2.5 text-center text-xs text-ink-dim transition hover:border-border-light hover:text-ink"
          >
            Check Current Price
          </a>
        </div>

        <p className="mt-4 text-center font-mono text-[10px] text-ink-muted">
          Affiliate link — commissions at no cost to you
        </p>
      </div>
    </aside>
  )
}
