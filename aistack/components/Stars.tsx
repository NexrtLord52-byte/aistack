interface StarsProps {
  rating: number
  size?: number
  showNumber?: boolean
}

export function Stars({ rating, size = 14, showNumber = true }: StarsProps) {
  return (
    <span className="inline-flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((i) => {
        const filled = i <= Math.floor(rating)
        const half = !filled && i - 0.5 <= rating
        return (
          <svg key={i} width={size} height={size} viewBox="0 0 24 24">
            <defs>
              <linearGradient id={`half-${i}`}>
                <stop offset="50%" stopColor="#F5C842" />
                <stop offset="50%" stopColor="#2A3045" />
              </linearGradient>
            </defs>
            <polygon
              points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
              fill={filled ? '#F5C842' : half ? `url(#half-${i})` : '#2A3045'}
            />
          </svg>
        )
      })}
      {showNumber && (
        <span className="ml-1 font-mono text-xs text-ink-muted">{rating}/5</span>
      )}
    </span>
  )
}
