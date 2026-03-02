// ProsCons.tsx
interface Props {
  pros: string[]
  cons: string[]
}

export function ProsCons({ pros, cons }: Props) {
  return (
    <div className="my-8 grid gap-4 sm:grid-cols-2">
      <div className="rounded-xl border border-accent-teal/20 bg-accent-teal/5 p-5">
        <h4 className="mb-4 flex items-center gap-2 font-sora text-sm font-bold text-accent-teal">
          <span className="text-base">✅</span> Pros
        </h4>
        <ul className="space-y-2.5">
          {pros.map((pro) => (
            <li key={pro} className="flex items-start gap-2 text-sm text-ink-dim">
              <span className="mt-0.5 shrink-0 text-accent-teal">✓</span>
              {pro}
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-xl border border-red-400/20 bg-red-400/5 p-5">
        <h4 className="mb-4 flex items-center gap-2 font-sora text-sm font-bold text-red-400">
          <span className="text-base">⚠️</span> Cons
        </h4>
        <ul className="space-y-2.5">
          {cons.map((con) => (
            <li key={con} className="flex items-start gap-2 text-sm text-ink-dim">
              <span className="mt-0.5 shrink-0 text-red-400">–</span>
              {con}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
