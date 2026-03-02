import { Stars } from './Stars'
import type { Tool } from '@/lib/content'

interface Props {
  tools: Tool[]
}

export function ComparisonTable({ tools }: Props) {
  const headers = ['Tool', 'Rating', 'Price', 'Category', 'Team', 'API', 'Try']

  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-bg-card2">
            {headers.map((h) => (
              <th
                key={h}
                className={`border-b border-border px-5 py-3.5 font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted ${
                  h === 'Tool' ? 'text-left' : 'text-center'
                }`}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tools.map((tool, i) => (
            <tr
              key={tool.slug}
              className={`border-b border-border transition hover:bg-bg-card ${
                i % 2 === 0 ? 'bg-bg-card' : 'bg-bg'
              }`}
            >
              <td className="px-5 py-4 text-left">
                <p className="font-semibold text-ink">{tool.name}</p>
                {tool.badge && (
                  <span
                    className="mt-1 inline-block rounded-full px-2 py-0.5 font-mono text-[9px] font-semibold uppercase"
                    style={{
                      background: `${tool.accentColor}20`,
                      color: tool.accentColor,
                    }}
                  >
                    {tool.badge}
                  </span>
                )}
              </td>
              <td className="px-4 py-4 text-center">
                <span className="font-mono font-bold text-accent-gold">{tool.rating}</span>
              </td>
              <td className="px-4 py-4 text-center font-mono text-xs text-ink">
                {tool.price}
              </td>
              <td className="px-4 py-4 text-center text-xs text-ink-dim">{tool.category}</td>
              <td className="px-4 py-4 text-center">
                <span className={tool.features?.team === 'Yes' ? 'text-accent-teal' : 'text-ink-muted'}>
                  {tool.features?.team === 'Yes' ? '✓' : '~'}
                </span>
              </td>
              <td className="px-4 py-4 text-center">
                <span className={tool.features?.api && tool.features.api !== 'N/A' ? 'text-accent-teal' : 'text-ink-muted'}>
                  {tool.features?.api && tool.features.api !== 'N/A' ? '✓' : '✗'}
                </span>
              </td>
              <td className="px-5 py-4 text-center">
                <a
                  href={tool.affiliateUrl}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="rounded-md border border-accent/40 px-3 py-1.5 text-xs font-semibold text-accent transition hover:bg-accent/10"
                >
                  Visit ↗
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
