// トレンドオブジェクトの型定義
export interface Trend {
  id: string
  title: string
  description: string
  hotScore: number // 0-100 のホットスコア
  category: 'AI' | 'Web' | 'Mobile' | 'DevOps' | 'Other'
  sources: Array<{
    url: string
    title: string
    platform: string
  }>
  summary: string
  implementationDifficulty: 1 | 2 | 3 | 4 | 5 // 実装難度
  impactScore: 1 | 2 | 3 | 4 | 5 // インパクトスコア
  keyInsights: string[] // 主要洞察
  implementationTips: string[] // 実装のコツ
  relatedResources: Array<{
    url: string
    title: string
    type: string
  }>
  isSaved: boolean
  createdAt: Date
  updatedAt: Date
}

// AI予測オブジェクトの型定義
export interface Prediction {
  trend: string
  confidence: number // 信頼度（0-100）
  rationale: string // 根拠
  timeline: string // 予想時期
}
