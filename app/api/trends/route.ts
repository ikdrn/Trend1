import { NextResponse } from 'next/server'
import type { Trend } from '@/lib/types'

// Mock trending data - in production, this would fetch from real sources
const mockTrends: Trend[] = [
  {
    id: 'ai-agents',
    title: 'Multi-Agent AI Systems',
    description: 'Enterprise-grade orchestrated AI agent teams',
    hotScore: 95,
    category: 'AI',
    sources: [
      { url: 'https://cloud.google.com/resources/content/ai-agent-trends-2026', title: 'Google Cloud AI Trends', platform: 'News' },
      { url: 'https://www.quillcircuit.com/blog/february-2026-tech-surge-enterprise-ai-agents-billion-dollar-robotics-and-the-battle-for-autonomous-everything', title: 'February 2026 Tech Surge', platform: 'Blog' },
    ],
    summary: 'Multi-agent systems experiencing 1,445% inquiry surge. Transitioning from experimental to production. 40% of enterprise apps projected to embed AI agents by end of 2026.',
    implementationDifficulty: 4,
    impactScore: 5,
    keyInsights: [
      'From single agents → orchestrated specialist teams',
      'Governance frameworks as competitive advantage',
      'AI as digital colleague, not just tool',
    ],
    implementationTips: [
      'Design specialized agents for domain tasks',
      'Implement puppeteer orchestrator pattern',
      'Build governance and monitoring from day one',
    ],
    relatedResources: [
      { url: 'https://techcrunch.com/2026/01/26/anthropic-launches-interactive-claude-apps-including-slack-and-other-workplace-tools', title: 'Anthropic Claude Cowork', type: 'platform' },
      { url: 'https://cloud.google.com/resources/content/ai-agent-trends-2026', title: 'Google Cloud AI Agents', type: 'resource' },
    ],
    isSaved: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'video-generation',
    title: 'Advanced Video Generation AI',
    description: 'Multi-shot 4K video generation with audio synthesis',
    hotScore: 88,
    category: 'AI',
    sources: [
      { url: 'https://ltx.studio/blog/ai-video-trends', title: 'LTX Studio Trends', platform: 'Blog' },
      { url: 'https://techxplore.com/news/2026-02-ai-limits-generative-video.html', title: 'New AI System Generative Video', platform: 'News' },
    ],
    summary: 'ByteDance Seedance 2.0 (2/7/2026) and Kuaishou Kling 3.0 (2/4/2026) lead wave. Audio integration standard now. Creative direction over raw quality becoming differentiator.',
    implementationDifficulty: 5,
    impactScore: 4,
    keyInsights: [
      'Audio integration now table stakes',
      'Multi-shot consistency is new frontier',
      'Creative direction tools matter more than generation quality',
    ],
    implementationTips: [
      'Study latest models: Seedance 2.0, Kling 3.0',
      'Focus on storyboarding and prompt engineering',
      'Integrate with creative workflows',
    ],
    relatedResources: [
      { url: 'https://ltx.studio/blog/ai-video-trends', title: 'AI Video Trends 2026', type: 'guide' },
      { url: 'https://genra.ai/blog/top-6-ai-video-generators-2026', title: 'Top AI Video Generators', type: 'comparison' },
    ],
    isSaved: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'typescript-corsa',
    title: 'TypeScript Project Corsa',
    description: 'Go-based compiler offering 10x faster builds',
    hotScore: 75,
    category: 'Web',
    sources: [
      { url: 'https://www.devclass.com/development/2026/02/10/javascript-survey-reveals-gripes-against-date-handling-webpack-and-nextjs-and-that-typescript-has-won/', title: 'TypeScript Has Won', platform: 'News' },
    ],
    summary: 'Project Corsa: Native Go port of TypeScript compiler. VS Code compilation: 77.8s → 7.5s. Playwright: 11.1s → 1.1s. TypeScript 7.0 mid-2026.',
    implementationDifficulty: 3,
    impactScore: 4,
    keyInsights: [
      'TypeScript ecosystem standardization accelerating',
      'Performance dramatically improving',
      'Native type support in Node.js ≥22.18.0',
    ],
    implementationTips: [
      'Migrate to TypeScript for new projects',
      'Use Vite as build toolchain',
      'Adopt Vitest for testing',
    ],
    relatedResources: [
      { url: 'https://effectivetypescript.com/2025/12/19/ts-2025/', title: 'Effective TypeScript 2025', type: 'guide' },
      { url: 'https://blog.logrocket.com/8-trends-web-dev-2026/', title: '8 Web Dev Trends 2026', type: 'article' },
    ],
    isSaved: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'claude-mcp',
    title: 'Claude MCP Interactive Apps',
    description: 'Model Context Protocol for seamless Claude integration',
    hotScore: 82,
    category: 'AI',
    sources: [
      { url: 'https://www.theregister.com/2026/01/26/claude_mcp_apps_arrives', title: 'Claude Supports MCP Apps', platform: 'News' },
      { url: 'https://techcrunch.com/2026/01/26/anthropic-launches-interactive-claude-apps-including-slack-and-other-workplace-tools', title: 'Anthropic Launches Interactive Claude Apps', platform: 'TechCrunch' },
    ],
    summary: 'Claude now presents app UIs within chat (Slack, Canva, Figma, Box). MCP as open standard. Claude Cowork with plugins for specialized workflows.',
    implementationDifficulty: 4,
    impactScore: 4,
    keyInsights: [
      'MCP becoming open protocol standard',
      'Enterprise workflow automation accelerating',
      'Claude as central coordination point',
    ],
    implementationTips: [
      'Build MCP-compatible tools',
      'Design for Claude Cowork integration',
      'Focus on specialized domain workflows',
    ],
    relatedResources: [
      { url: 'https://techcrunch.com/2026/01/26/anthropic-launches-interactive-claude-apps-including-slack-and-other-workplace-tools', title: 'Claude App Launch', type: 'news' },
      { url: 'https://www.lawnext.com/2026/02/anthropics-legal-plugin-for-claude-cowork-may-be-the-opening-salvo-in-a-competition-between-foundation-models-and-legal-tech-incumbents.html', title: 'Claude Cowork Legal Plugin', type: 'analysis' },
    ],
    isSaved: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]

export async function GET() {
  try {
    return NextResponse.json({
      trends: mockTrends,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch trends' },
      { status: 500 }
    )
  }
}
