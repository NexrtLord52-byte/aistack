// AffiliateButton.tsx
import Link from 'next/link'

interface AffiliateButtonProps {
  href: string
  children: React.ReactNode
  primary?: boolean
  small?: boolean
  className?: string
}

export function AffiliateButton({
  href,
  children,
  primary = false,
  small = false,
  className = '',
}: AffiliateButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer sponsored"
      className={`inline-flex items-center gap-1.5 rounded-lg font-semibold transition hover:-translate-y-px ${
        small ? 'px-4 py-2 text-xs' : 'px-6 py-3 text-sm'
      } ${
        primary
          ? 'bg-gradient-to-r from-accent to-blue-600 text-white shadow-[0_4px_20px_#4F8EF744] hover:shadow-[0_8px_32px_#4F8EF766]'
          : 'border border-accent/50 text-accent hover:bg-accent/10'
      } ${className}`}
    >
      {children}
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    </a>
  )
}
