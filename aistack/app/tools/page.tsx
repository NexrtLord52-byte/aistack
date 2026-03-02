import type { Metadata } from 'next'
import { getAllTools } from '@/lib/content'
import { ToolCard } from '@/components/ToolCard'
import { ComparisonTable } from '@/components/ComparisonTable'
import { Badge } from '@/components/Badge'

export const metadata: Metadata = {
  title: 'All AI Tools Ranked (2026) — AIStack',
  description:
    'Browse and compare 20+ AI tools for writing, image generation, productivity, and automation. Personally tested with honest ratings.',
  openGraph: {
    title: 'All AI Tools Ranked 2026 — AIStack',
    description: 'Browse 20+ AI tools — all personally tested.',
  },
}

const CATEGORIES = ['All', 'Writing', 'Image Generation', 'Productivity', 'Automation', 'Video', 'SEO']

export default async function ToolsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const { category = 'All' } = await searchParams
  const allTools = await getAllTools()
  const filtered = category === 'All' ? allTools : allTools.filter((t) => t.category === category)

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      {/* Header */}
      <Badge color="accent">Tool Directory</Badge>
      <h1 className="mt-3 font-serif text-5xl tracking-tight text-ink">
        All AI Tools, Ranked
      </h1>
      <p className="mt-3 max-w-lg text-base text-ink-dim">
        Every tool is personally tested for at least 2 weeks. Ratings updated monthly. Affiliate
        links marked with ↗.
      </p>

      {/* Category filter */}
      <div className="mt-10 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <a
            key={cat}
            href={`/tools${cat !== 'All' ? `?category=${cat}` : ''}`}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
              category === cat
                ? 'border-accent bg-accent/10 text-accent'
                : 'border-border text-ink-muted hover:border-border-light hover:text-ink-dim'
            }`}
          >
            {cat}
          </a>
        ))}
      </div>

      {/* Results count */}
      <p className="mt-6 font-mono text-xs text-ink-muted">
        {filtered.length} tools found
      </p>

      {/* Tool grid */}
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>

      {/* Comparison table */}
      <div id="comparison" className="mt-24 scroll-mt-24">
        <Badge color="teal">Quick Compare</Badge>
        <h2 className="mb-8 mt-3 font-serif text-4xl tracking-tight text-ink">
          Side-by-Side Comparison
        </h2>
        <ComparisonTable tools={allTools.slice(0, 6)} />
      </div>

      {/* Bottom CTA */}
      <div className="mt-16 rounded-xl border border-accent/20 bg-accent/5 p-8 text-center">
        <p className="mb-2 text-sm font-semibold text-accent">Not sure which to pick?</p>
        <h3 className="mb-4 font-serif text-2xl text-ink">Read the Jasper vs Copy.ai comparison →</h3>
        <a
          href="/tools/jasper-vs-copyai"
          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-accent to-blue-600 px-6 py-3 text-sm font-semibold text-white"
        >
          Read the Full Comparison
        </a>
      </div>
    </div>
  )
}
