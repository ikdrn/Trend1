'use client'

import { useEffect, useState } from 'react'
import TrendGrid from '@/components/TrendGrid'
import LoadingAnimation from '@/components/LoadingAnimation'
import type { Trend } from '@/lib/types'

// メインダッシュボードページ - トレンド一覧を表示
export default function Home() {
  const [trends, setTrends] = useState<Trend[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // コンポーネントマウント時にトレンドを取得
  useEffect(() => {
    fetchTrends()
  }, [])

  // API からトレンドデータを取得
  const fetchTrends = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/trends')
      if (!response.ok) throw new Error('トレンド取得に失敗しました')
      const data = await response.json()
      setTrends(data.trends)
    } catch (err) {
      setError(err instanceof Error ? err.message : '不明なエラー')
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <LoadingAnimation />

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">📊 TrendAgent ダッシュボード</h1>
        <p className="text-slate-600 dark:text-slate-400">
          Claude AI で駆動するリアルタイム技術トレンド分析
        </p>
      </div>

      {error && (
        <div className="bg-red-100 dark:bg-red-900 text-red-900 dark:text-red-100 p-4 rounded-lg mb-6">
          エラー: {error}
          <button
            onClick={fetchTrends}
            className="btn-primary ml-4"
          >
            再試行
          </button>
        </div>
      )}

      <TrendGrid trends={trends} />
    </div>
  )
}
