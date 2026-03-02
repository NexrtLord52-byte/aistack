import Link from 'next/link'

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-card py-16">
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid grid-cols-2 gap-12 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent-teal">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <span className="font-sora font-bold text-ink">
                AI<span className="text-accent">Stack</span>
              </span>
            </Link>
            <p className="mt-4 text-xs leading-relaxed text-ink-muted">
              Independent AI tool reviews for creators, marketers, and small businesses. We test
              so you don't have to.
            </p>
          </div>

          {[
            {
              title: 'Reviews',
              links: [
                { href: '/tools?category=Writing', label: 'Writing AI' },
                { href: '/tools?category=Image Generation', label: 'Image AI' },
                { href: '/tools?category=Productivity', label: 'Productivity' },
                { href: '/tools?category=Automation', label: 'Automation' },
              ],
            },
            {
              title: 'Company',
              links: [
                { href: '/about', label: 'About' },
                { href: '/affiliate-disclosure', label: 'Affiliate Disclosure' },
                { href: '/privacy', label: 'Privacy Policy' },
              ],
            },
            {
              title: 'Top Deals',
              links: [
                { href: '/tools/jasper-ai', label: 'Jasper AI' },
                { href: '/tools/copy-ai', label: 'Copy.ai' },
                { href: '/tools/midjourney-v7', label: 'Midjourney v7' },
                { href: '/tools/notion-ai', label: 'Notion AI' },
              ],
            },
          ].map((col) => (
            <div key={col.title}>
              <p className="mb-4 font-mono text-[10px] font-semibold uppercase tracking-widest text-ink-muted">
                {col.title}
              </p>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink-dim transition hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8">
          <p className="text-xs text-ink-muted">
            © 2026 AIStack. All rights reserved. This site contains affiliate links.
          </p>
          <p className="font-mono text-[11px] text-ink-muted">v2.4.0 — Updated Feb 2026</p>
        </div>
      </div>
    </footer>
  )
}
