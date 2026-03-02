import type { Metadata } from 'next'
import { Badge } from '@/components/Badge'

export const metadata: Metadata = {
  title: 'About AIStack — Why I Test 50+ AI Tools Monthly',
  description:
    'AIStack is an independent AI tool review publication. Learn about our testing methodology, editorial standards, and how we make money.',
}

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-20">
      <Badge color="accent">The Story</Badge>

      <h1 className="mb-4 mt-4 font-serif text-5xl leading-tight tracking-tight text-ink">
        Why I Test 50+ AI Tools<br />
        <span className="italic text-ink-dim">Every Single Month</span>
      </h1>

      <div className="mb-12 flex items-start gap-5 rounded-2xl border border-border bg-bg-card p-6">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-teal/20 text-3xl">
          👨‍💻
        </div>
        <div>
          <p className="font-sora text-lg font-bold text-ink">Alex Chen</p>
          <p className="text-sm text-accent">Founder & Chief Tool Tester @ AIStack</p>
          <p className="mt-2 text-sm leading-relaxed text-ink-dim">
            Ex-SaaS marketer turned full-time AI researcher. I've worked deep in AI tools since
            GPT-3 and have built content workflows for 200+ companies across 6 industries.
          </p>
        </div>
      </div>

      {[
        {
          heading: 'What This Site Is',
          body: "AIStack is an independent review publication. I purchase access to every tool I review with my own money (or use the same free trials available to everyone). No tool gets a better rating because they pay more — that would make this site worthless. I've turned down sponsorship deals from tools I don't believe in.",
        },
        {
          heading: 'My Testing Methodology',
          body: "Every tool goes through a structured 2-week evaluation period: I run real writing tasks, real image generation prompts, real automation workflows — the same tasks my readers would actually use these tools for. I document time-to-output, output quality, learning curve, support responsiveness, and total cost of ownership. You get the unfiltered result.",
        },
        {
          heading: 'Update Cadence',
          body: "AI tools move fast. A tool that was mediocre in September might be excellent in February. I revisit every major review at least quarterly and update ratings when the tool meaningfully changes. The 'Updated' badge on every review shows when I last tested it.",
        },
        {
          heading: 'How This Site Makes Money',
          body: "AIStack uses affiliate links. When you click a link on this site and subsequently purchase a subscription, I earn a commission — typically 20–45% of the first payment, sometimes recurring. This commission comes from the software company's marketing budget, not from you — you pay the same price either way. This revenue covers server costs, tool subscriptions, and my time. I only recommend tools I'd use myself or recommend to a close colleague.",
        },
      ].map((section) => (
        <div key={section.heading} className="mb-10">
          <h2 className="mb-3 font-sora text-xl font-bold text-ink">{section.heading}</h2>
          <p className="leading-relaxed text-ink-dim">{section.body}</p>
        </div>
      ))}

      <div className="rounded-xl border border-accent-gold/30 bg-accent-gold/5 p-6">
        <h3 className="mb-3 flex items-center gap-2 font-sora font-bold text-accent-gold">
          <span>⚠️</span> Earnings Disclaimer
        </h3>
        <p className="text-sm leading-relaxed text-ink-dim">
          Results from using AI tools vary significantly depending on use case, skill level, and
          implementation. Any productivity numbers, income figures, or time savings mentioned on
          this site are illustrative examples from my personal testing or reported by users, not
          guarantees. This site contains affiliate links; we may be compensated when you click
          through and make a purchase. Our reviews remain editorially independent.
        </p>
      </div>

      <div className="mt-8 rounded-xl border border-border bg-bg-card p-6">
        <h3 className="mb-3 font-sora font-bold text-ink">Contact</h3>
        <p className="text-sm text-ink-dim">
          Tool recommendations, review requests, or corrections:{' '}
          <a href="mailto:hello@aistack.io" className="text-accent hover:underline">
            hello@aistack.io
          </a>
        </p>
      </div>
    </div>
  )
}
