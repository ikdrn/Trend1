import { NextRequest, NextResponse } from 'next/server'
import { Anthropic } from '@anthropic-ai/sdk'
import type { Trend } from '@/lib/types'

// Anthropic Claude API クライアントの初期化
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

// トレンド分析用の POST エンドポイント - Claude マルチエージェント分析
export async function POST(request: NextRequest) {
  try {
    const { trendData } = await request.json()

    if (!trendData) {
      return NextResponse.json(
        { error: 'トレンドデータが不足しています' },
        { status: 400 }
      )
    }

    // Claude を用いたマルチエージェント分析
    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: `
You are a technology trend analysis expert. Analyze the following trend and provide structured insights:

Trend: ${trendData.title}
Description: ${trendData.description}
Current Sources: ${trendData.sources?.map((s: any) => s.title).join(', ') || 'N/A'}

Please provide:
1. Key insights (3-4 bullet points)
2. Implementation recommendations (3-4 actionable steps)
3. Predicted 2-week impact assessment

Format as JSON with keys: keyInsights, implementationTips, predictedImpact
          `,
        },
      ],
    })

    const responseText =
      message.content[0].type === 'text' ? message.content[0].text : ''

    // JSON レスポンスをパース
    const jsonMatch = responseText.match(/\{[\s\S]*\}/)
    const analysis = jsonMatch ? JSON.parse(jsonMatch[0]) : {
      keyInsights: ['トレンド分析が失敗しました'],
      implementationTips: ['トレンドデータを確認してください'],
      predictedImpact: '不明',
    }

    return NextResponse.json({
      analysis,
      rawResponse: responseText,
    })
  } catch (error) {
    console.error('分析エラー:', error)
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : '分析に失敗しました',
      },
      { status: 500 }
    )
  }
}
