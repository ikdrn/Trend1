'use client'

import { useEffect, useState } from 'react'
import TrendGrid from '@/components/TrendGrid'
import LoadingAnimation from '@/components/LoadingAnimation'
import type { Trend } from '@/lib/types'

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<Trend[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadFavorites = () => {
      const saved = localStorage.getItem('saved_trends')
      if (saved) {
        setFavorites(JSON.parse(saved))
      }
      setLoading(false)
    }
    loadFavorites()
  }, [])

  if (loading) return <LoadingAnimation />

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">❤️ Saved Trends</h1>
      {favorites.length === 0 ? (
        <div className="text-center py-12 text-slate-500">
          No saved trends yet. Start saving your favorite trends!
        </div>
      ) : (
        <TrendGrid trends={favorites} />
      )}
    </div>
  )
}
