'use client'
import { useFavorites } from '@/hooks/useFavorites'

export function FavoriteButton({ slug }: { slug: string }) {
  const { isFavorite, toggleFavorite, isLoaded } = useFavorites()

  if (!isLoaded) return <div className="h-6 w-6" />

  const favorite = isFavorite(slug)

  return (
    <button
      onClick={() => toggleFavorite(slug)}
      className="rounded-lg p-2 transition hover:bg-accent/10"
      title={favorite ? 'Remove from favorites' : 'Add to favorites'}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill={favorite ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="2"
        className={`transition ${favorite ? 'text-accent' : 'text-ink-muted'}`}
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    </button>
  )
}
