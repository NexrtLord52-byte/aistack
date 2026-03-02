interface BadgeProps {
  children: React.ReactNode
  color?: 'accent' | 'teal' | 'gold' | string
  small?: boolean
}

const colorMap: Record<string, { bg: string; text: string; border: string }> = {
  accent: { bg: '#4F8EF715', text: '#4F8EF7', border: '#4F8EF740' },
  teal: { bg: '#2DD4BF15', text: '#2DD4BF', border: '#2DD4BF40' },
  gold: { bg: '#F5C84215', text: '#F5C842', border: '#F5C84240' },
  purple: { bg: '#A78BFA15', text: '#A78BFA', border: '#A78BFA40' },
  muted: { bg: '#6B7A9915', text: '#6B7A99', border: '#6B7A9940' },
}

export function Badge({ children, color = 'accent', small = false }: BadgeProps) {
  const c = colorMap[color] ?? { bg: `${color}15`, text: color, border: `${color}40` }

  return (
    <span
      style={{ background: c.bg, color: c.text, borderColor: c.border }}
      className={`inline-block rounded-full border font-mono font-semibold uppercase tracking-wider ${
        small ? 'px-2 py-0.5 text-[9px]' : 'px-3 py-1 text-[10px]'
      }`}
    >
      {children}
    </span>
  )
}
