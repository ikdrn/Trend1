'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import SaveButton from './SaveButton'
import ShareButton from './ShareButton'
import type { Trend } from '@/lib/types'

export default function TrendDetail({ trend }: { trend: Trend }) {
  const [showAnalysis, setShowAnalysis] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleAnalyze = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ trendData: trend }),
      })
      // In real app, would update state with response
      setShowAnalysis(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl"
    >
      <div className="card mb-6">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-4xl font-bold mb-2">{trend.title}</h1>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              {trend.description}
            </p>
          </div>
          <div className="flex gap-3">
            <SaveButton trend={trend} />
            <ShareButton trend={trend} />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6 p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-slate-800 dark:to-slate-700 rounded-lg">
          <div>
            <div className="text-sm text-slate-600 dark:text-slate-400 font-semibold mb-2">
              HOT SCORE
            </div>
            <div className="text-4xl font-bold text-blue-600 dark:text-blue-400">
              {trend.hotScore}/100
            </div>
          </div>
          <div>
            <div className="text-sm text-slate-600 dark:text-slate-400 font-semibold mb-2">
              IMPLEMENTATION
            </div>
            <div className="text-3xl">
              {'⬜'.repeat(5 - trend.implementationDifficulty)}
              {'🟦'.repeat(trend.implementationDifficulty)}
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-400 mt-2">
              Difficulty Level: {trend.implementationDifficulty}/5
            </div>
          </div>
          <div>
            <div className="text-sm text-slate-600 dark:text-slate-400 font-semibold mb-2">
              IMPACT
            </div>
            <div className="text-3xl">{'⭐'.repeat(trend.impactScore)}</div>
            <div className="text-xs text-slate-600 dark:text-slate-400 mt-2">
              Impact Level: {trend.impactScore}/5
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-3">📝 Summary</h2>
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
            {trend.summary}
          </p>
        </div>

        <button
          onClick={handleAnalyze}
          className="btn-primary mb-6"
          disabled={loading}
        >
          {loading ? 'Analyzing...' : '🤖 Get AI Analysis'}
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-xl font-bold mb-4">🎯 Key Insights</h3>
          <ul className="space-y-3">
            {trend.keyInsights.map((insight, i) => (
              <li key={i} className="flex gap-3">
                <span className="text-blue-600 dark:text-blue-400">•</span>
                <span className="text-slate-700 dark:text-slate-300">
                  {insight}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="card">
          <h3 className="text-xl font-bold mb-4">💡 Implementation Tips</h3>
          <ul className="space-y-3">
            {trend.implementationTips.map((tip, i) => (
              <li key={i} className="flex gap-3">
                <span className="text-green-600 dark:text-green-400">✓</span>
                <span className="text-slate-700 dark:text-slate-300">
                  {tip}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {trend.relatedResources.length > 0 && (
        <div className="card mt-6">
          <h3 className="text-xl font-bold mb-4">🔗 Related Resources</h3>
          <div className="space-y-2">
            {trend.relatedResources.map((resource, i) => (
              <a
                key={i}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-3 bg-slate-50 dark:bg-slate-800 rounded hover:bg-blue-50 dark:hover:bg-slate-700 transition-colors"
              >
                <div className="font-semibold text-blue-600 dark:text-blue-400 hover:underline">
                  {resource.title} ↗
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {resource.type}
                </div>
              </a>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  )
}
