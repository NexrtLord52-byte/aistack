import type { Metadata } from 'next'
import { Badge } from '@/components/Badge'
import { ComparisonBuilder } from '@/components/ComparisonBuilder'

export const metadata: Metadata = {
  title: 'AI Tool Comparison Builder — AIStack',
  description:
    'Build custom side-by-side comparisons of AI tools. Compare up to 4 tools across pricing, features, ratings, and more.',
  openGraph: {
    title: 'AI Tool Comparison Builder — AIStack',
    description: 'Compare AI tools side-by-side to find the best fit for your needs.',
  },
}

export default function ComparePage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      {/* Header */}
      <Badge color="teal">Comparison Tool</Badge>
      <h1 className="mt-3 font-serif text-5xl tracking-tight text-ink">
        Compare AI Tools
      </h1>
      <p className="mt-3 max-w-2xl text-base text-ink-dim">
        Select 2-4 tools to build a custom comparison. Compare pricing, ratings, features, pros, and cons side-by-side.
      </p>

      {/* Builder */}
      <div className="mt-12">
        <ComparisonBuilder />
      </div>

      {/* Info Section */}
      <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl border border-border bg-bg-card p-6">
          <div className="mb-3 text-2xl">📊</div>
          <h3 className="mb-2 font-semibold text-ink">Easy Comparison</h3>
          <p className="text-sm text-ink-dim">
            Select up to 4 tools and see key features, pricing, and ratings in one table.
          </p>
        </div>

        <div className="rounded-xl border border-border bg-bg-card p-6">
          <div className="mb-3 text-2xl">🔗</div>
          <h3 className="mb-2 font-semibold text-ink">Shareable</h3>
          <p className="text-sm text-ink-dim">
            Each comparison can be copied and shared with teammates to help with tool selection.
          </p>
        </div>

        <div className="rounded-xl border border-border bg-bg-card p-6">
          <div className="mb-3 text-2xl">💚</div>
          <h3 className="mb-2 font-semibold text-ink">Honest Reviews</h3>
          <p className="text-sm text-ink-dim">
            All tools are personally tested and reviewed. We show pros and cons fairly.
          </p>
        </div>
      </div>
    </div>
  )
}
