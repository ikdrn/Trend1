'use client'

import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import TrendDetail from '@/components/TrendDetail'
import LoadingAnimation from '@/components/LoadingAnimation'
import type { Trend } from '@/lib/types'

export default function TrendPage() {
  const params = useParams()
  const id = params.id as string
  const [trend, setTrend] = useState<Trend | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (id) {
      // Simulated fetch - in production, this would hit an API endpoint
      const mockTrends: Record<string, Trend> = {
        'ai-agents': {
          id: 'ai-agents',
          title: 'Multi-Agent AI Systems',
          description: 'Enterprise-grade AI agents orchestrating specialized task teams',
          hotScore: 95,
          category: 'AI',
          sources: [
            { url: 'https://twitter.com/example', title: 'AI Agent Discussion', platform: 'X' },
          ],
          summary: 'Multi-agent systems are experiencing exponential growth with 1,445% increase in inquiries.',
          implementationDifficulty: 4,
          impactScore: 5,
          keyInsights: [
            'Multi-agent orchestration is replacing single monolithic agents',
            'Enterprise adoption accelerating: 40% of apps by end of 2026',
            'Governance frameworks becoming competitive advantage',
          ],
          implementationTips: [
            'Use specialized agents for specific domains',
            'Implement central orchestrator for coordination',
            'Build governance and monitoring layer',
          ],
          relatedResources: [
            { url: 'https://openai.com/frontier', title: 'OpenAI Frontier', type: 'platform' },
          ],
          isSaved: false,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      }
      setTrend(mockTrends[id] || null)
      setLoading(false)
    }
  }, [id])

  if (loading) return <LoadingAnimation />

  if (!trend) {
    return <div className="text-center py-12">Trend not found</div>
  }

  return <TrendDetail trend={trend} />
}
