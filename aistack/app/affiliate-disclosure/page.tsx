import type { Metadata } from 'next'
import { Badge } from '@/components/Badge'

export const metadata: Metadata = {
  title: 'Affiliate Disclosure — AIStack',
  description: 'Full disclosure of affiliate relationships and how AIStack earns revenue.',
}

export default function AffiliateDisclosurePage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-20">
      <Badge color="gold">Legal</Badge>
      <h1 className="mb-4 mt-4 font-serif text-4xl tracking-tight text-ink">
        Affiliate Disclosure
      </h1>
      <p className="mb-8 font-mono text-xs text-ink-muted">Last updated: February 1, 2026</p>

      <div className="space-y-8 text-sm leading-relaxed text-ink-dim">
        <p>
          AIStack (<strong className="text-ink">aistack.io</strong>) participates in affiliate
          marketing programs. This means that when you click certain links on this website and
          subsequently make a purchase, we may receive a commission. This commission comes from
          the vendor's marketing budget — <strong className="text-ink">you pay the same price
          whether you use our link or not.</strong>
        </p>

        <div>
          <h2 className="mb-3 font-sora text-base font-bold text-ink">
            FTC Compliance Statement
          </h2>
          <p>
            In accordance with the Federal Trade Commission's guidelines on endorsements and
            testimonials (16 CFR, Part 255), we disclose that AIStack has affiliate relationships
            with some of the companies whose products we review and recommend. These relationships
            do not influence our editorial ratings or recommendations. We only recommend products
            we have personally tested and believe provide genuine value.
          </p>
        </div>

        <div>
          <h2 className="mb-3 font-sora text-base font-bold text-ink">
            Our Affiliate Partners Include:
          </h2>
          <ul className="ml-4 list-disc space-y-1 text-ink-dim">
            <li>Jasper AI (via PartnerStack)</li>
            <li>Copy.ai (via their affiliate program)</li>
            <li>Midjourney (via their partner program)</li>
            <li>Notion (via Notion's affiliate program)</li>
            <li>Zapier (via Impact.com)</li>
            <li>And others as reviewed</li>
          </ul>
        </div>

        <div>
          <h2 className="mb-3 font-sora text-base font-bold text-ink">
            Identification of Affiliate Links
          </h2>
          <p>
            Affiliate links on AIStack are identified with a disclosure banner at the top of every
            page and individual disclosures near call-to-action buttons (e.g., "Affiliate link —
            we earn a small commission at no extra cost to you"). Links containing{' '}
            <code className="rounded bg-bg-card2 px-1.5 py-0.5 font-mono text-accent-teal">
              ?ref=
            </code>{' '}
            or{' '}
            <code className="rounded bg-bg-card2 px-1.5 py-0.5 font-mono text-accent-teal">
              /ref/
            </code>{' '}
            in the URL are typically affiliate links.
          </p>
        </div>

        <div>
          <h2 className="mb-3 font-sora text-base font-bold text-ink">Editorial Independence</h2>
          <p>
            Affiliate relationships do not influence our ratings, rankings, or review conclusions.
            We have given negative assessments to tools with whom we have affiliate relationships,
            and positive assessments to tools with no affiliate relationship. Our primary commitment
            is to reader accuracy, not commission revenue.
          </p>
        </div>

        <div>
          <h2 className="mb-3 font-sora text-base font-bold text-ink">Contact</h2>
          <p>
            Questions about this disclosure:{' '}
            <a href="mailto:legal@aistack.io" className="text-accent hover:underline">
              legal@aistack.io
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
