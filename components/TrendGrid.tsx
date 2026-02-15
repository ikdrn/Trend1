'use client'

import TrendCard from './TrendCard'
import type { Trend } from '@/lib/types'

export default function TrendGrid({ trends }: { trends: Trend[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {trends.map((trend) => (
        <TrendCard key={trend.id} trend={trend} />
      ))}
    </div>
  )
}
