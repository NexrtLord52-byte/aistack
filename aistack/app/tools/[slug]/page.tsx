import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { getToolBySlug, getAllTools } from '@/lib/content'
import { AffiliateButton } from '@/components/AffiliateButton'
import { ProsCons } from '@/components/ProsCons'
import { ComparisonTable } from '@/components/ComparisonTable'
import { Stars } from '@/components/Stars'
import { Badge } from '@/components/Badge'
import { FloatingDealButton } from '@/components/FloatingDealButton'
import { ReviewSchema } from '@/components/JsonLd'
import { ToolSidebar } from '@/components/ToolSidebar'

// MDX components available inside posts
const mdxComponents = {
  AffiliateButton,
  ProsCons,
  ComparisonTable,
  Stars,
  Badge,
  // Callout box for mid-content CTAs
  Callout: ({ children, type = 'info' }: { children: React.ReactNode; type?: string }) => (
    <div
      className={`my-6 rounded-xl border p-5 ${
        type === 'deal'
          ? 'border-accent-gold/30 bg-accent-gold/5'
          : type === 'warning'
          ? 'border-yellow-500/30 bg-yellow-500/5'
          : 'border-accent/30 bg-accent/5'
      }`}
    >
      {children}
    </div>
  ),
}

export async function generateStaticParams() {
  const tools = await getAllTools()
  return tools.map((t) => ({ slug: t.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const tool = await getToolBySlug(slug)
  if (!tool) return {}

  return {
    title: `${tool.name} Review (2026): ${tool.tagline}`,
    description: tool.description,
    openGraph: {
      title: `${tool.name} Review 2026 — Is It Worth It?`,
      description: tool.description,
      type: 'article',
      publishedTime: tool.publishedAt,
      modifiedTime: tool.updatedAt,
      authors: ['Alex Chen'],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${tool.name} Review 2026`,
      description: tool.description,
    },
  }
}

export default async function ToolPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const tool = await getToolBySlug(slug)
  if (!tool) notFound()

  const allTools = await getAllTools()
  const related = allTools
    .filter((t) => t.slug !== slug && t.category === tool.category)
    .slice(0, 3)

  const badgeColor =
    tool.badge === 'Best Pick'
      ? '#F5C842'
      : tool.badge === "Editor's Choice"
      ? '#A78BFA'
      : '#2DD4BF'

  return (
    <>
      <ReviewSchema tool={tool} />
      <FloatingDealButton tool={tool} />

      <article className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_300px]">
          {/* ── Main content ───────────────────────── */}
          <div>
            {/* Badges row */}
            <div className="mb-5 flex flex-wrap gap-2">
              <Badge color={badgeColor}>{tool.badge}</Badge>
              <Badge color="#6B7A99">{tool.category}</Badge>
              <Badge color="#2DD4BF">Updated {tool.updatedLabel}</Badge>
              <Badge color="#4F8EF7">✓ Personally Tested</Badge>
            </div>

            {/* Title */}
            <h1 className="mb-4 font-serif text-4xl leading-[1.15] tracking-tight text-ink md:text-5xl">
              {tool.name} Review (2026):{' '}
              <span className="text-ink-dim">{tool.tagline}</span>
            </h1>

            {/* Meta row */}
            <div className="mb-6 flex flex-wrap items-center gap-4 text-sm text-ink-muted">
              <Stars rating={tool.rating} size={15} />
              <span>|</span>
              <span className="font-mono font-semibold text-ink">{tool.price}</span>
              <span>|</span>
              <span>By Alex Chen</span>
              <span>|</span>
              <span>{tool.readTime} min read</span>
            </div>

            {/* Intro paragraph */}
            <p className="mb-8 text-lg leading-relaxed text-ink-dim">{tool.description}</p>

            {/* Mid-content affiliate CTA */}
            <div
              className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border p-6"
              style={{
                borderColor: `${tool.accentColor}40`,
                background: `${tool.accentColor}10`,
              }}
            >
              <div>
                <p className="font-semibold text-ink">🔥 Best deal right now</p>
                <p className="mt-1 text-sm text-ink-dim">
                  Free trial available — no credit card required.
                </p>
              </div>
              <AffiliateButton href={tool.affiliateUrl} primary>
                Try {tool.name} Free →
              </AffiliateButton>
            </div>

            {/* Pros / Cons */}
            <ProsCons pros={tool.pros} cons={tool.cons} />

            {/* MDX body */}
            <div className="prose prose-invert mt-10 max-w-none">
              <MDXRemote source={tool.content} components={mdxComponents} />
            </div>

            {/* Bottom conversion CTA */}
            <div className="mt-16 rounded-2xl border border-border bg-bg-card p-10 text-center">
              <h3 className="mb-3 font-serif text-3xl text-ink">
                Ready to try {tool.name}?
              </h3>
              <p className="mb-6 text-sm text-ink-dim">
                Free trial available. Cancel anytime. No credit card required.
              </p>
              <AffiliateButton href={tool.affiliateUrl} primary>
                Get Started with {tool.name} →
              </AffiliateButton>
              <p className="mt-4 text-xs text-ink-muted">
                Affiliate link — we earn a small commission at no extra cost to you.{' '}
                <a href="/affiliate-disclosure" className="underline">
                  Full disclosure
                </a>
              </p>
            </div>

            {/* Related tools */}
            {related.length > 0 && (
              <div className="mt-16">
                <h3 className="mb-6 font-serif text-2xl text-ink">Also Consider</h3>
                <div className="grid gap-4 sm:grid-cols-3">
                  {related.map((r) => (
                    <a
                      key={r.slug}
                      href={`/tools/${r.slug}`}
                      className="group rounded-xl border border-border bg-bg-card p-5 transition hover:border-border-light"
                    >
                      <p className="font-semibold text-ink group-hover:text-accent">{r.name}</p>
                      <p className="mt-1 text-xs text-ink-muted">{r.tagline}</p>
                      <div className="mt-3">
                        <Stars rating={r.rating} size={11} />
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ── Sidebar ────────────────────────────── */}
          <ToolSidebar tool={tool} />
        </div>
      </article>
    </>
  )
}
