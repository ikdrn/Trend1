'use client'

import { useEffect, useState } from 'react'
import LoadingAnimation from '@/components/LoadingAnimation'

interface Prediction {
  trend: string
  confidence: number
  rationale: string
  timeline: string
}

// AI予測ページ - Claude による2週間先のトレンド予測を表示
export default function PredictionsPage() {
  const [predictions, setPredictions] = useState<Prediction[]>([])
  const [loading, setLoading] = useState(true)

  // コンポーネントマウント時に予測を取得
  useEffect(() => {
    fetchPredictions()
  }, [])

  // API から予測データを取得
  const fetchPredictions = async () => {
    try {
      const response = await fetch('/api/predictions')
      const data = await response.json()
      setPredictions(data.predictions)
    } catch (err) {
      console.error('予測の取得に失敗:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <LoadingAnimation />

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">🔮 AI 予測</h1>
      <p className="text-slate-600 dark:text-slate-400 mb-6">
        次の2週間の予想トレンド（Claude AI による予測）
      </p>

      <div className="grid gap-6">
        {predictions.map((pred, idx) => (
          <div key={idx} className="card">
            <div className="flex items-start justify-between mb-4">
              <h2 className="text-2xl font-bold">{pred.trend}</h2>
              <div className={`text-2xl font-bold ${
                pred.confidence >= 80 ? 'text-green-600' :
                pred.confidence >= 60 ? 'text-yellow-600' : 'text-orange-600'
              }`}>
                {pred.confidence}%
              </div>
            </div>
            <p className="text-slate-700 dark:text-slate-300 mb-3">{pred.rationale}</p>
            <div className="text-sm text-slate-500 dark:text-slate-400">
              📅 時期: {pred.timeline}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
