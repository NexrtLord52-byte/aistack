'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function Nav() {
  const pathname = usePathname()

  const links = [
    { href: '/', label: 'Home' },
    { href: '/tools', label: 'All Tools' },
    { href: '/about', label: 'About' },
  ]

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent-teal">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <span className="font-sora text-[17px] font-bold tracking-tight text-ink">
            AI<span className="text-accent">Stack</span>
          </span>
          <span className="font-mono text-[10px] text-ink-muted border border-border rounded px-1.5 py-0.5">
            2026
          </span>
        </Link>

        {/* Links */}
        <div className="flex items-center gap-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-md px-3.5 py-1.5 text-sm transition ${
                pathname === link.href
                  ? 'bg-accent/10 font-semibold text-accent'
                  : 'text-ink-dim hover:text-ink'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="mx-2 h-5 w-px bg-border" />
          <a
            href="/tools"
            className="rounded-lg bg-gradient-to-r from-accent to-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:-translate-y-px"
          >
            Best Tools →
          </a>
        </div>
      </div>
    </nav>
  )
}
