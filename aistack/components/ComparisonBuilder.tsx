'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { getAllTools } from '@/lib/content'
import { Stars } from './Stars'
import type { Tool } from '@/lib/content'

export function ComparisonBuilder() {
  const [allTools, setAllTools] = useState<Tool[]>([])
  const [selectedTools, setSelectedTools] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function loadTools() {
      const tools = await getAllTools()
      setAllTools(tools)
      setIsLoading(false)
    }
    loadTools()
  }, [])

  const addTool = (slug: string) => {
    if (selectedTools.length < 4 && !selectedTools.includes(slug)) {
      setSelectedTools([...selectedTools, slug])
    }
  }

  const removeTool = (slug: string) => {
    setSelectedTools(selectedTools.filter((s) => s !== slug))
  }

  const filteredTools = allTools.filter(
    (tool) =>
      !selectedTools.includes(tool.slug) &&
      (tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.category.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  const tools = selectedTools.map((slug) => allTools.find((t) => t.slug === slug)).filter(Boolean) as Tool[]

  return (
    <div className="space-y-8">
      {/* Tool Selector */}
      <div>
        <h3 className="mb-4 font-semibold text-ink">Add Tools to Compare (2-4 tools)</h3>
        <div className="mb-4 flex items-center gap-2 rounded-lg border border-border bg-bg-card px-3 py-2">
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
            placeholder="Search tools to add..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="ml-2 flex-1 bg-transparent text-sm outline-none"
          />
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          {filteredTools.slice(0, 8).map((tool) => (
            <button
              key={tool.slug}
              onClick={() => addTool(tool.slug)}
              disabled={selectedTools.length >= 4}
              className="flex items-center gap-3 rounded-lg border border-border p-3 text-left transition hover:border-accent hover:bg-accent/5 disabled:opacity-50 disabled:hover:border-border disabled:hover:bg-transparent"
            >
              <div
                className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded text-sm font-bold text-white"
                style={{ background: tool.accentColor }}
              >
                {tool.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-ink">{tool.name}</div>
                <div className="text-xs text-ink-dim">{tool.category}</div>
              </div>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          ))}
        </div>
      </div>

      {/* Selected Tools */}
      {selectedTools.length > 0 && (
        <div>
          <h3 className="mb-4 font-semibold text-ink">Selected Tools ({selectedTools.length})</h3>
          <div className="flex flex-wrap gap-2">
            {tools.map((tool) => (
              <div
                key={tool.slug}
                className="inline-flex items-center gap-2 rounded-full border border-accent bg-accent/10 px-3 py-1.5"
              >
                <span className="font-semibold text-accent">{tool.name}</span>
                <button
                  onClick={() => removeTool(tool.slug)}
                  className="text-accent hover:text-accent/80"
                  title="Remove from comparison"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Comparison Grid */}
      {tools.length >= 2 && (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="border border-border bg-bg-card p-4 text-left font-semibold text-ink">Feature</th>
                {tools.map((tool) => (
                  <th
                    key={tool.slug}
                    className="border border-border bg-bg-card p-4 text-center font-semibold text-ink"
                  >
                    {tool.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-border p-4 font-semibold text-ink">Rating</td>
                {tools.map((tool) => (
                  <td key={tool.slug} className="border border-border p-4 text-center">
                    <Stars rating={tool.rating} size={14} />
                  </td>
                ))}
              </tr>
              <tr>
                <td className="border border-border p-4 font-semibold text-ink">Price</td>
                {tools.map((tool) => (
                  <td key={tool.slug} className="border border-border p-4 text-center text-sm font-semibold text-ink-dim">
                    {tool.price}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="border border-border p-4 font-semibold text-ink">Category</td>
                {tools.map((tool) => (
                  <td key={tool.slug} className="border border-border p-4 text-center text-sm text-ink-dim">
                    {tool.category}
                  </td>
                ))}
              </tr>
              {tools[0]?.pros && (
                <tr>
                  <td className="border border-border p-4 font-semibold text-ink">Pros</td>
                  {tools.map((tool) => (
                    <td key={tool.slug} className="border border-border p-4">
                      <ul className="space-y-1 text-xs">
                        {tool.pros?.slice(0, 3).map((pro, i) => (
                          <li key={i} className="text-ink-dim">
                            ✓ {pro}
                          </li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>
              )}
              {tools[0]?.cons && (
                <tr>
                  <td className="border border-border p-4 font-semibold text-ink">Cons</td>
                  {tools.map((tool) => (
                    <td key={tool.slug} className="border border-border p-4">
                      <ul className="space-y-1 text-xs">
                        {tool.cons?.slice(0, 3).map((con, i) => (
                          <li key={i} className="text-ink-dim">
                            ✗ {con}
                          </li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
