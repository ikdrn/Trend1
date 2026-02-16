'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import SaveButton from './SaveButton'
import type { Trend } from '@/lib/types'

// トレンドカードコンポーネント - グリッドに表示される個別トレンドカード
export default function TrendCard({ trend }: { trend: Trend }) {
  // ホットスコアに基づいて色を決定
  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-red-600 dark:text-red-400'
    if (score >= 70) return 'text-orange-600 dark:text-orange-400'
    return 'text-yellow-600 dark:text-yellow-400'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Link href={`/trends/${trend.id}`}>
        <div className="card cursor-pointer group">
          <div className="flex justify-between items-start mb-4">
            <div className="flex-1">
              <h3 className="text-lg font-bold group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {trend.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                {trend.description}
              </p>
            </div>
            <SaveButton trend={trend} />
          </div>

          <div className="flex gap-6 mb-4">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400 uppercase font-semibold">
                ホットスコア
              </div>
              <div className={`text-3xl font-bold ${getScoreColor(trend.hotScore)}`}>
                {trend.hotScore}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400 uppercase font-semibold">
                インパクト
              </div>
              <div className="text-2xl">
                {'⭐'.repeat(trend.impactScore)}
              </div>
            </div>
          </div>

          <div className="flex gap-2 flex-wrap">
            <span className="badge">{trend.category}</span>
            {trend.sources.length > 0 && (
              <span className="text-xs bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-3 py-1 rounded-full">
                {trend.sources.length} 件のソース
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
