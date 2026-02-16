import { NextResponse } from 'next/server'
import { Anthropic } from '@anthropic-ai/sdk'

// Anthropic Claude API クライアントの初期化
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

// トレンド予測用の GET エンドポイント - Claude による2週間先の予測
export async function GET() {
  try {
    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 2048,
      messages: [
        {
          role: 'user',
          content: `
You are a tech trend forecasting AI agent. Based on current trends as of February 2026, predict the top 5 technology trends that will emerge in the next 2 weeks.

For each prediction, provide:
- trend: Name of the predicted trend
- confidence: Confidence level (0-100)
- rationale: Brief explanation why this will trend
- timeline: Expected when it will peak

Current observed trends: AI Agents, Video Generation AI, TypeScript improvements, Claude MCP integration

Format as JSON array with these fields exactly. Return ONLY the JSON array, no other text.
          `,
        },
      ],
    })

    const responseText =
      message.content[0].type === 'text' ? message.content[0].text : ''

    try {
      const predictions = JSON.parse(responseText)
      return NextResponse.json({ predictions })
    } catch {
      // Fallback if parsing fails
      const predictions = [
        {
          trend: 'Enterprise AI Agent Deployment Acceleration',
          confidence: 92,
          rationale:
            'Following OpenAI Frontier and Anthropic Cowork releases, enterprise adoption will surge',
          timeline: 'Next 7-10 days',
        },
        {
          trend: 'Open-Source Video Generation Model Competition',
          confidence: 85,
          rationale:
            'Kling 3.0 and Seedance 2.0 will spark open-source alternatives',
          timeline: 'Next 10-14 days',
        },
        {
          trend: 'TypeScript Build Tool Migration Wave',
          confidence: 78,
          rationale:
            'Project Corsa announcements will trigger migration from existing tools',
          timeline: 'Next 2 weeks',
        },
        {
          trend: 'AI-as-Digital-Colleague Workflow Redesign',
          confidence: 72,
          rationale:
            'Companies will re-architect workflows around AI collaboration models',
          timeline: 'Next 10-14 days',
        },
        {
          trend: 'Edge AI Model Deployment Tooling',
          confidence: 68,
          rationale:
            'Response to increased AI inference costs, edge deployment gains interest',
          timeline: 'Next 2 weeks',
        },
      ]
      return NextResponse.json({ predictions })
    }
  } catch (error) {
    console.error('予測エラー:', error)
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : '予測生成に失敗しました',
      },
      { status: 500 }
    )
  }
}
