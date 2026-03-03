'use client'
import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { getAllTools } from '@/lib/content'
import type { Tool } from '@/lib/content'

export function SearchBar() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Tool[]>([])
  const [allTools, setAllTools] = useState<Tool[]>([])
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    async function loadTools() {
      const tools = await getAllTools()
      setAllTools(tools)
    }
    loadTools()
  }, [])

  const search = useCallback(
    (q: string) => {
      if (q.trim().length === 0) {
        setResults([])
        return
      }

      const lowerQuery = q.toLowerCase()
      const filtered = allTools.filter(
        (tool) =>
          tool.name.toLowerCase().includes(lowerQuery) ||
          tool.tagline.toLowerCase().includes(lowerQuery) ||
          tool.description.toLowerCase().includes(lowerQuery) ||
          tool.category.toLowerCase().includes(lowerQuery)
      )

      setResults(filtered.slice(0, 6))
    },
    [allTools]
  )

  const handleQueryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setQuery(value)
    search(value)
    setIsOpen(true)
  }

  const handleClose = () => {
    setIsOpen(false)
  }

  return (
    <div className="relative">
      <div className="flex items-center rounded-lg border border-border bg-bg-card px-3 py-2">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-ink-muted"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
        <input
          type="text"
          placeholder="Search tools..."
          value={query}
          onChange={handleQueryChange}
          onFocus={() => setIsOpen(true)}
          className="ml-2 flex-1 bg-transparent text-sm outline-none placeholder:text-ink-muted"
        />
        {query && (
          <button
            onClick={() => {
              setQuery('')
              setResults([])
              setIsOpen(false)
            }}
            className="ml-2 text-ink-muted hover:text-ink"
          >
            ✕
          </button>
        )}
      </div>

      {isOpen && query && results.length > 0 && (
        <div className="absolute right-0 top-full z-50 mt-2 w-80 rounded-xl border border-border bg-bg-card shadow-lg">
          <div className="max-h-96 overflow-y-auto">
            {results.map((tool) => (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                onClick={handleClose}
                className="flex items-center gap-3 border-b border-border/50 p-3 transition hover:bg-accent/5"
              >
                <div
                  className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg text-sm"
                  style={{ background: `${tool.accentColor}20` }}
                >
                  {'🤖'}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-ink">{tool.name}</div>
                  <div className="truncate text-xs text-ink-dim">{tool.tagline}</div>
                </div>
              </Link>
            ))}
          </div>
          {results.length > 0 && (
            <Link
              href={`/tools?search=${encodeURIComponent(query)}`}
              onClick={handleClose}
              className="block border-t border-border/50 p-3 text-center text-xs font-semibold text-accent hover:bg-accent/5"
            >
              View all results
            </Link>
          )}
        </div>
      )}

      {isOpen && query && results.length === 0 && (
        <div className="absolute right-0 top-full z-50 mt-2 w-80 rounded-xl border border-border bg-bg-card p-4 text-center text-sm text-ink-muted">
          No tools found matching "{query}"
        </div>
      )}
    </div>
  )
}
