'use client'

import type { Trend } from '@/lib/types'

export default function ShareButton({ trend }: { trend: Trend }) {
  const handleShare = async () => {
    const shareText = `Check out "${trend.title}" on TrendAgent - Hot Score: ${trend.hotScore}/100 🔥`
    const url = `${window.location.origin}/trends/${trend.id}`

    if (navigator.share) {
      navigator.share({
        title: trend.title,
        text: shareText,
        url,
      })
    } else {
      // Fallback: copy to clipboard
      await navigator.clipboard.writeText(
        `${shareText}\n${url}`
      )
      alert('Copied to clipboard!')
    }
  }

  return (
    <button
      onClick={handleShare}
      className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
    >
      📤 Share
    </button>
  )
}
