'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { getAllTools } from '@/lib/content'
import { ToolCard } from '@/components/ToolCard'
import { Badge } from '@/components/Badge'
import { useFavorites } from '@/hooks/useFavorites'
import type { Tool } from '@/lib/content'

export default function FavoritesPage() {
  const { favorites, isLoaded } = useFavorites()
  const [tools, setTools] = useState<Tool[]>([])
  const [favoritedTools, setFavoritedTools] = useState<Tool[]>([])

  useEffect(() => {
    async function loadTools() {
      const allTools = await getAllTools()
      setTools(allTools)
    }
    loadTools()
  }, [])

  useEffect(() => {
    if (isLoaded && tools.length > 0) {
      const favorited = tools.filter((t) => favorites.includes(t.slug))
      setFavoritedTools(favorited)
    }
  }, [isLoaded, tools, favorites])

  if (!isLoaded) {
    return <div className="mx-auto max-w-5xl px-6 py-16 text-center">Loading...</div>
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      {/* Header */}
      <Badge color="accent">Your Collection</Badge>
      <h1 className="mt-3 font-serif text-5xl tracking-tight text-ink">
        Favorite Tools
      </h1>
      <p className="mt-3 max-w-lg text-base text-ink-dim">
        {favoritedTools.length === 0
          ? "You haven't added any favorites yet. Click the heart icon on any tool to save it here."
          : `You've saved ${favoritedTools.length} tool${favoritedTools.length !== 1 ? 's' : ''}.`}
      </p>

      {favoritedTools.length === 0 ? (
        <div className="mt-12 rounded-xl border border-border bg-bg-card p-8 text-center">
          <div className="mb-4 text-4xl">💔</div>
          <h2 className="mb-2 font-serif text-2xl text-ink">No favorites yet</h2>
          <p className="mb-6 text-ink-dim">Start exploring and save your favorite tools to this list.</p>
          <Link
            href="/tools"
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-accent to-blue-600 px-6 py-3 text-sm font-semibold text-white"
          >
            Browse All Tools
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {favoritedTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      )}
    </div>
  )
}
