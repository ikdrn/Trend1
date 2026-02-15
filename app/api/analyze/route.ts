import { NextRequest, NextResponse } from 'next/server'
import { Anthropic } from '@anthropic-ai/sdk'
import type { Trend } from '@/lib/types'

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

export async function POST(request: NextRequest) {
  try {
    const { trendData } = await request.json()

    if (!trendData) {
      return NextResponse.json(
        { error: 'Missing trend data' },
        { status: 400 }
      )
    }

    // Multi-agent analysis using Claude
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

    // Parse JSON response
    const jsonMatch = responseText.match(/\{[\s\S]*\}/)
    const analysis = jsonMatch ? JSON.parse(jsonMatch[0]) : {
      keyInsights: ['Unable to analyze trend'],
      implementationTips: ['Check trend data'],
      predictedImpact: 'Unknown',
    }

    return NextResponse.json({
      analysis,
      rawResponse: responseText,
    })
  } catch (error) {
    console.error('Analysis error:', error)
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : 'Analysis failed',
      },
      { status: 500 }
    )
  }
}
