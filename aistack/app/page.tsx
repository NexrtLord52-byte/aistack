import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllTools, getAllPosts } from '@/lib/content'
import { AffiliateButton } from '@/components/AffiliateButton'
import { ToolRankCard } from '@/components/ToolRankCard'
import { PostCard } from '@/components/PostCard'
import { NewsletterForm } from '@/components/NewsletterForm'
import { ReviewSchema } from '@/components/JsonLd'
import { Badge } from '@/components/Badge'
import { Stars } from '@/components/Stars'

export const metadata: Metadata = {
  title: 'Best AI Tools Reviews 2026 — AIStack',
  description:
    'The definitive guide to AI tools in 2026. We personally test 50+ tools monthly and report back. No fluff, no paid placements — just what actually works.',
  openGraph: {
    title: 'Best AI Tools Reviews 2026 — AIStack',
    description: 'We test 50+ AI tools monthly so you don\'t have to.',
  },
}

export default async function HomePage() {
  const tools = await getAllTools()
  const posts = await getAllPosts()
  const topTools = tools.slice(0, 5)

  return (
    <>
      {/* JSON-LD for top tool */}
      {topTools[0] && <ReviewSchema tool={topTools[0]} />}

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden py-28 px-6 text-center">
        {/* Gradient backdrop */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 50% at 50% -10%, #4F8EF718 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 80% 80%, #2DD4BF0F 0%, transparent 50%)',
          }}
        />
        {/* Grid lines */}
        <div
          className="pointer-events-none absolute inset-0 grid-bg"
          style={{
            maskImage: 'radial-gradient(ellipse 90% 70% at 50% 0%, black 20%, transparent 80%)',
            WebkitMaskImage: 'radial-gradient(ellipse 90% 70% at 50% 0%, black 20%, transparent 80%)',
          }}
        />

        <div className="relative mx-auto max-w-3xl animate-fade-up">
          {/* Live badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-teal shadow-[0_0_8px_#2DD4BF]" />
            <span className="font-mono text-xs tracking-widest text-accent-teal">UPDATED FEBRUARY 2026</span>
          </div>

          <h1
            className="mb-6 font-serif text-5xl font-normal leading-[1.1] tracking-tight text-ink md:text-7xl"
          >
            The Best AI Tools to{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #4F8EF7, #2DD4BF)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              10× Your Output
            </span>{' '}
            in 2026
          </h1>

          <p className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-ink-dim">
            I test 50+ AI tools every month so you can skip the noise. Honest reviews, real
            comparisons, no fluff — just what actually works for creators and businesses.
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/tools"
              className="rounded-lg bg-gradient-to-r from-accent to-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_4px_20px_#4F8EF744] transition hover:-translate-y-0.5 hover:shadow-[0_8px_32px_#4F8EF766]"
            >
              Browse All Tools →
            </Link>
            <Link
              href="/tools#comparison"
              className="rounded-lg border border-border px-7 py-3.5 text-sm font-medium text-ink-dim transition hover:border-border-light hover:text-ink"
            >
              Compare Tools ↓
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="mt-14 flex flex-wrap justify-center gap-8">
            {[
              { icon: '🧪', text: '50+ tools tested monthly' },
              { icon: '📊', text: 'Side-by-side comparisons' },
              { icon: '🔄', text: 'Updated every week' },
              { icon: '💰', text: 'Free trials highlighted' },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-2 text-sm text-ink-muted">
                <span>{item.icon}</span>
                {item.text}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TOP 5 TOOLS ──────────────────────────────────── */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <Badge color="gold">Featured Roundup</Badge>
            <h2 className="mt-3 font-serif text-4xl tracking-tight text-ink">
              Top 5 AI Tools Right Now
            </h2>
            <p className="mt-2 text-sm text-ink-dim">
              Ranked by real-world performance, value, and affiliate tier.
            </p>
          </div>
          <Link href="/tools" className="hidden text-sm text-accent underline-offset-4 hover:underline sm:block">
            See all {tools.length} tools →
          </Link>
        </div>

        <div className="flex flex-col gap-4">
          {topTools.map((tool, i) => (
            <ToolRankCard key={tool.slug} tool={tool} rank={i + 1} />
          ))}
        </div>
      </section>

      {/* ── RECENT POSTS ─────────────────────────────────── */}
      <section className="border-y border-border bg-bg-card py-20">
        <div className="mx-auto max-w-5xl px-6">
          <Badge color="teal">Latest Research</Badge>
          <h2 className="mb-12 mt-3 font-serif text-4xl tracking-tight text-ink">
            Recent Deep-Dives
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {posts.slice(0, 6).map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ───────────────────────────────────── */}
      <section className="mx-auto max-w-2xl px-6 py-24 text-center">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-bg-card p-12">
          <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/10" />
          <div className="pointer-events-none absolute -bottom-8 -left-8 h-24 w-24 rounded-full bg-accent-teal/10" />
          <div className="relative">
            <span className="mb-4 block text-4xl">📬</span>
            <h3 className="mb-3 font-serif text-3xl text-ink">The AI Toolbox Newsletter</h3>
            <p className="mb-8 text-sm leading-relaxed text-ink-dim">
              Every Sunday: 3 AI tools worth knowing about, 1 workflow tip, and exclusive
              deals. Join 4,200+ readers.
            </p>
            <NewsletterForm />
            <p className="mt-4 text-xs text-ink-muted">No spam. Unsubscribe anytime.</p>
          </div>
        </div>
      </section>
    </>
  )
}
