'use client'

import { useState, useEffect } from 'react'
import type { Trend } from '@/lib/types'

export default function SaveButton({ trend }: { trend: Trend }) {
  const [isSaved, setIsSaved] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('saved_trends')
    if (saved) {
      const trends = JSON.parse(saved)
      setIsSaved(trends.some((t: Trend) => t.id === trend.id))
    }
  }, [trend.id])

  const toggleSave = (e: React.MouseEvent) => {
    e.preventDefault()
    const saved = localStorage.getItem('saved_trends')
    let trends: Trend[] = saved ? JSON.parse(saved) : []

    if (isSaved) {
      trends = trends.filter((t) => t.id !== trend.id)
    } else {
      trends.push(trend)
    }

    localStorage.setItem('saved_trends', JSON.stringify(trends))
    setIsSaved(!isSaved)
  }

  return (
    <button
      onClick={toggleSave}
      className={`text-2xl transition-transform hover:scale-110 ${
        isSaved ? 'text-red-500' : 'text-slate-300 dark:text-slate-600'
      }`}
    >
      ❤️
    </button>
  )
}
