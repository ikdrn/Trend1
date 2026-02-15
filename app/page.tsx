'use client'

import { useEffect, useState } from 'react'
import TrendGrid from '@/components/TrendGrid'
import LoadingAnimation from '@/components/LoadingAnimation'
import type { Trend } from '@/lib/types'

export default function Home() {
  const [trends, setTrends] = useState<Trend[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchTrends()
  }, [])

  const fetchTrends = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/trends')
      if (!response.ok) throw new Error('Failed to fetch trends')
      const data = await response.json()
      setTrends(data.trends)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <LoadingAnimation />

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">📊 Trend Dashboard</h1>
        <p className="text-slate-600 dark:text-slate-400">
          Real-time AI-powered technology trend analysis
        </p>
      </div>

      {error && (
        <div className="bg-red-100 dark:bg-red-900 text-red-900 dark:text-red-100 p-4 rounded-lg mb-6">
          Error: {error}
          <button
            onClick={fetchTrends}
            className="btn-primary ml-4"
          >
            Retry
          </button>
        </div>
      )}

      <TrendGrid trends={trends} />
    </div>
  )
}
