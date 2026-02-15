export interface Trend {
  id: string
  title: string
  description: string
  hotScore: number // 0-100
  category: 'AI' | 'Web' | 'Mobile' | 'DevOps' | 'Other'
  sources: Array<{
    url: string
    title: string
    platform: string
  }>
  summary: string
  implementationDifficulty: 1 | 2 | 3 | 4 | 5
  impactScore: 1 | 2 | 3 | 4 | 5
  keyInsights: string[]
  implementationTips: string[]
  relatedResources: Array<{
    url: string
    title: string
    type: string
  }>
  isSaved: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Prediction {
  trend: string
  confidence: number
  rationale: string
  timeline: string
}
