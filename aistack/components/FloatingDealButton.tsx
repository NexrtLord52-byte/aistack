'use client'
import { useState } from 'react'
import type { Tool } from '@/lib/content'

export function FloatingDealButton({ tool }: { tool: Tool }) {
  const [dismissed, setDismissed] = useState(false)
  if (dismissed) return null

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      <button
        onClick={() => setDismissed(true)}
        className="flex h-5 w-5 items-center justify-center rounded-full border border-border bg-bg-card text-xs text-ink-muted hover:text-ink"
        aria-label="Dismiss"
      >
        ×
      </button>
      <a
        href={tool.affiliateUrl}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="animate-pulse-glow flex items-center gap-2.5 rounded-xl px-5 py-3 text-sm font-bold text-white"
        style={{
          background: `linear-gradient(135deg, ${tool.accentColor}, ${tool.accentColor}99)`,
        }}
      >
        🔥 Best Deal: {tool.name}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </a>
    </div>
  )
}
