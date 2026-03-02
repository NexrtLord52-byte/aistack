import Link from 'next/link'

export function DisclosureBanner() {
  return (
    <div className="border-b border-border bg-bg-card/80 py-2 text-center">
      <p className="font-mono text-[11px] text-ink-muted">
        <svg
          className="mr-1.5 inline h-3 w-3 align-middle"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
        This site uses affiliate links — we may earn commissions at no extra cost to you.{' '}
        <Link href="/affiliate-disclosure" className="text-accent underline-offset-2 hover:underline">
          Full disclosure →
        </Link>
      </p>
    </div>
  )
}
