'use client'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { SearchBar } from './SearchBar'
import { useFavorites } from '@/hooks/useFavorites'

export function Nav() {
  const pathname = usePathname()
  const { favorites, isLoaded } = useFavorites()
  const [showSearch, setShowSearch] = useState(false)

  const links = [
    { href: '/', label: 'Home' },
    { href: '/tools', label: 'All Tools' },
    { href: '/compare', label: 'Compare' },
    { href: '/about', label: 'About' },
  ]

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-col px-6 py-3 sm:flex-row sm:items-center sm:justify-between sm:py-0">
        {/* Logo */}
        <div className="flex items-center justify-between">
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

          <button
            onClick={() => setShowSearch(!showSearch)}
            className="sm:hidden rounded-lg p-2 hover:bg-accent/10"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </button>
        </div>

        {/* Search and Links */}
        <div className={`flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:gap-4 sm:py-0 ${showSearch ? 'block' : 'hidden sm:flex'}`}>
          <div className="w-full sm:w-64">
            <SearchBar />
          </div>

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
            <Link
              href="/favorites"
              className="relative rounded-md px-3.5 py-1.5 text-sm transition text-ink-dim hover:text-ink"
              title="View favorites"
            >
              ♡
              {isLoaded && favorites.length > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-white">
                  {favorites.length}
                </span>
              )}
            </Link>
            <a
              href="/tools"
              className="rounded-lg bg-gradient-to-r from-accent to-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:-translate-y-px"
            >
              Best Tools →
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
