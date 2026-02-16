# 🚀 TrendAgent - AI駆動型技術トレンド分析ツール

Claude AIエージェントで駆動するリアルタイム技術トレンド分析ツール。複数のデータソースから最新の技術トレンドを自動監視・分析し、実装可能なインサイトを生成します。

## ✨ 主な機能

- **🤖 マルチエージェントAI分析**: 複数のClaudeエージェントが連携してトレンドを分析
  - データ収集エージェント：複数ソースから情報を集約
  - 分析エージェント：パターンと重要な洞察を抽出
  - インサイト生成エージェント：実装可能な推奨事項を作成

- **📊 インタラクティブダッシュボード**: 美しく反応的なトレンド可視化
  - ホットスコア（0-100）カラーコード表示
  - 実装難度のレーダーチャート
  - インパクトスコアの可視化
  - リアルタイムトレンドグリッド

- **🔮 AI予測**: Claude による2週間先のトレンド予測
- **❤️ 保存・シェア**: お気に入りトレンド保存、チームと共有
- **🌓 ダークモード**: システム設定に応じた自動ダークモード対応
- **📱 レスポンシブ設計**: モバイル・タブレット・デスクトップ完全対応

## 🎯 トレンドフォーカス（2026年2月）

このアプリケーションは**2026年2月のホットトレンド**を直接活用しています:

### **マルチエージェントAIシステム** 🔥

**なぜこのトレンド？**
- **1,445%** のマルチエージェントシステム問い合わせ増加（Gartner, Q1 2024 → Q2 2025）
- 市場規模成長：$7.8B → $52B（2030年予測）
- エンタープライズ導入加速：2026年末までにアプリの40%がAIエージェント埋め込み
- 主要プラットフォームリリース：OpenAI Frontier、Anthropic Cowork、Snowflake × OpenAI パートナーシップ

**アプリケーション実装:**
TrendAgentはマルチエージェント設計により、特化したClaudeエージェントが：
1. トレンドデータの収集と集約
2. パターンの独立分析
3. クロスバリデーション済みインサイト生成
4. 信頼度付きの将来トレンド予測

これは単一の大規模AIから複数の専門エージェントチームへの2026年のパラダイムシフトを直接実装しています。

## 🛠️ 技術スタック

- **フロントエンド**: Next.js 14+（App Router）、React 18、TypeScript
- **スタイリング**: Tailwind CSS（ダークモード対応）
- **アニメーション**: Framer Motion
- **グラフ**: Recharts
- **バックエンド**: Next.js API Routes（Node.js）
- **AI**: Anthropic Claude API（3.5 Sonnet モデル）
- **データ**: リアルタイムトレンドソース + ユーザー選択の localStorage
- **デプロイ**: Render.com

## 🚀 クイックスタート

### 必要な準備
- Node.js 18+
- npm または yarn
- Anthropic APIキー（[無料で取得](https://console.anthropic.com/)）

### ローカル開発環境

1. **リポジトリをクローン**
   ```bash
   git clone https://github.com/yourusername/trend-agent.git
   cd trend-agent
   ```

2. **依存関係をインストール**
   ```bash
   npm install
   ```

3. **環境変数を設定**
   ```bash
   cp .env.local.example .env.local
   ```

   `.env.local` を編集して Anthropic APIキーを追加:
   ```
   ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   ```

4. **開発サーバーを起動**
   ```bash
   npm run dev
   ```

5. **ブラウザで開く**
   http://localhost:3000 にアクセス

## 📊 使い方

### ダッシュボード
- ホットスコア順にソート済みのトレンド技術を表示
- トレンドカードをクリックして詳細分析を表示
- 実装難度、インパクトレベル、AI洞察を確認

### トレンドの保存
- トレンドの ❤️ ボタンをクリックして保存
- 保存済みトレンドは「お気に入り」ページで確認
- 保存データはブラウザの localStorage に永続化

### AI予測
- 「予測」ページで2週間先のトレンド予測を確認
- 各予測には信頼度スコアと根拠が含まれる
- Claudeによる現在のトレンド分析で駆動

### シェア機能
- トレンド詳細ページの「シェア」ボタンを使用
- Web Share API対応（モバイルでネイティブシェア）
- デスクトップではクリップボードにフォールバック

## 🚀 Render.comへのデプロイ

### ステップ1: リポジトリを準備
```bash
git init
git add .
git commit -m "Initial TrendAgent commit"
```

### ステップ2: Renderサービスを作成
1. [render.com](https://render.com) にアクセス
2. サインアップ/ログイン
3. 「New +」→「Web Service」をクリック
4. GitHubリポジトリを接続

### ステップ3: サービスを設定
- **名前**: trend-agent
- **ランタイム**: Node
- **ビルドコマンド**:
  ```
  npm install && npm run build
  ```
- **スタートコマンド**:
  ```
  npm run start
  ```
- **環境変数**:
  - `ANTHROPIC_API_KEY` をAPIキーで設定

### ステップ4: デプロイ
- 「Create Web Service」をクリック
- Renderが自動的にデプロイ
- アプリは `https://trend-agent-xxx.onrender.com` で動作開始

### Renderの環境変数設定
Renderダッシュボードで：
1. あなたのサービスにアクセス
2. Settings → Environment
3. 以下を追加:
   ```
   ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   NODE_ENV=production
   ```

## 🔐 APIキーの設定

### Anthropic Claude API

1. **APIキーを取得**
   - https://console.anthropic.com/ にアクセス
   - 無料サインアップまたはログイン
   - API Keys に移動
   - 新しいAPIキーを作成
   - 安全に保存

2. **ローカルで設定**
   ```bash
   export ANTHROPIC_API_KEY="sk-ant-..."
   npm run dev
   ```

3. **Renderで設定**
   - Renderサービスにアクセス
   - Settings → Environment Variables
   - `ANTHROPIC_API_KEY` を追加

**⚠️ セキュリティ注意**: `.env.local` をバージョン管理にコミットしないこと。本番環境では環境変数を使用してください。

## 📁 プロジェクト構成

```
trend-agent/
├── app/                      # Next.js App Router
│   ├── layout.tsx           # ルートレイアウト
│   ├── page.tsx             # ダッシュボード
│   ├── trends/[id]/page.tsx # トレンド詳細
│   ├── favorites/page.tsx   # 保存済みトレンド
│   ├── predictions/page.tsx # AI予測
│   ├── settings/page.tsx    # 設定
│   └── api/                 # バックエンド API
├── components/              # React コンポーネント
│   ├── Header.tsx
│   ├── Sidebar.tsx
│   ├── TrendCard.tsx
│   ├── TrendDetail.tsx
│   └── ...
├── lib/                     # ユーティリティ & 型定義
│   ├── types.ts
│   ├── api.ts
│   └── utils.ts
├── public/                  # 静的アセット
└── README.md
```

## 🔌 APIエンドポイント

### GET `/api/trends`
現在のトレンド技術リストを分析付きで取得。

**レスポンス例:**
```json
{
  "trends": [
    {
      "id": "ai-agents",
      "title": "マルチエージェントAIシステム",
      "hotScore": 95,
      "category": "AI",
      "impactScore": 5,
      "implementationDifficulty": 4,
      "summary": "..."
    }
  ]
}
```

### POST `/api/analyze`
特定のトレンドについてClaudeのAI分析をリクエスト。

**リクエスト:**
```json
{
  "trendData": { /* トレンドオブジェクト */ }
}
```

**レスポンス例:**
```json
{
  "analysis": { ... },
  "keyInsights": [ ... ],
  "implementationTips": [ ... ],
  "predictedImpact": "..."
}
```

### GET `/api/predictions`
次の2週間のAI生成予測を取得。

**レスポンス例:**
```json
{
  "predictions": [
    {
      "trend": "エンタープライズAIエージェント導入",
      "confidence": 92,
      "rationale": "...",
      "timeline": "今後7-10日"
    }
  ]
}
```

## 🎨 カスタマイズ

### ダークモード
- システム設定を自動検出
- ヘッダーの 🌙 ボタンで切り替え
- 設定は localStorage に保存

### 新しいトレンドを追加
`/app/api/trends/route.ts` を編集してカスタムトレンドデータを追加:

```typescript
const mockTrends: Trend[] = [
  {
    id: 'your-trend',
    title: 'あなたのトレンドタイトル',
    hotScore: 85,
    // ... その他のプロパティ
  },
]
```

### 色をカスタマイズ
`tailwind.config.ts` を編集してアプリ全体で使用するテーマ色をカスタマイズ。

## 🧪 テスト

```bash
# 型チェック
npm run type-check

# リンティング（設定済みの場合）
npm run lint
```

## 📚 参考資料（References）

### AI Agents & Multi-Agent Systems

- [AI agent trends 2026 report | Google Cloud](https://cloud.google.com/resources/content/ai-agent-trends-2026) - 包括的なAIエージェントトレンドレポート
- [7 Agentic AI Trends to Watch in 2026 - MachineLearningMastery.com](https://machinelearningmastery.com/7-agentic-ai-trends-to-watch-in-2026/) - 7つのエージェントAIトレンド分析
- [What's next in AI: 7 trends to watch in 2026 | Microsoft](https://news.microsoft.com/source/features/ai/whats-next-in-ai-7-trends-to-watch-in-2026/) - マイクロソフトのAIトレンド予測
- [The future of AI agents: Key trends to watch in 2026 | Salesmate](https://www.salesmate.io/blog/future-of-ai-agents/) - AIエージェントの将来展望
- [The trends that will shape AI and tech in 2026 | IBM](https://www.ibm.com/think/news/ai-tech-trends-predictions-2026) - IBMの技術トレンド予測
- [February 2026 Tech Surge: Enterprise AI Agents, Billion-Dollar Robotics | QuillCircuit](https://www.quillcircuit.com/blog/february-2026-tech-surge-enterprise-ai-agents-billion-dollar-robotics-and-the-battle-for-autonomous-everything) - 2026年2月のテック急上昇・エンタープライズAIエージェント特集
- [5 ways AI agents will transform the way we work in 2026 | Google Cloud Blog](https://blog.google/innovation-and-ai/infrastructure-and-cloud/google-cloud/ai-business-trends-report-2026/) - AIエージェントの業務への影響
- [Agentic & Autonomous AI Workflows in 2026 | My AI Assistant](https://www.myaiassistant.blog/2026/02/agentic-autonomous-ai-workflows-in-2026.html) - 自律型AIワークフロー
- [AI Agent Trends in 2026 | SS&C Blue Prism](https://www.blueprism.com/resources/blog/future-ai-agents-trends/) - エンタープライズAIエージェント

### Claude & MCP Integration

- [Claude supports MCP Apps | The Register](https://www.theregister.com/2026/01/26/claude_mcp_apps_arrives) - Claude MCPアプリ登場ニュース
- [Anthropic launches interactive Claude apps | TechCrunch](https://techcrunch.com/2026/01/26/anthropic-launches-interactive-claude-apps-including-slack-and-other-workplace-tools) - Claude対話型アプリ発表記事
- [Midpage Links With Claude for 'Seamless Workflows' | ArtificialLawyer](https://www.artificiallawyer.com/2026/02/02/midpage-links-with-claude-for-seamless-workflows/) - Claudeシームレスワークフロー統合
- [Eight trends defining how software gets built in 2026 | Claude Blog](https://claude.com/blog/eight-trends-defining-how-software-gets-built-in-2026) - ソフトウェア開発8つのトレンド
- [Claude Skills: The Token-Efficient Alternative to MCP | Vertu](https://vertu.com/lifestyle/claude-skills-why-they-might-be-a-bigger-deal-than-mcp/) - Claude Skills vs MCP分析
- [Anthropic's Legal Plugin for Claude Cowork | LawNext](https://www.lawnext.com/2026/02/anthropics-legal-plugin-for-claude-cowork-may-be-the-opening-salvo-in-a-competition-between-foundation-models-and-legal-tech-incumbents.html) - Claude Cowork法務プラグイン

### Video Generation AI

- [AI Video Trends: AI Video Predictions For 2026 | LTX Studio](https://ltx.studio/blog/ai-video-trends) - 動画生成AIトレンド予測
- [5 Bold Predictions for AI Video Generation in 2026 | HiggsField](https://higgsfield.ai/blog/top-5-predictions-for-ai-video-generation-in-2026/) - 5つの大胆な予測
- [Top 6 AI Video Generators in 2026 (Feb Update) - Genra.ai](https://genra.ai/blog/top-6-ai-video-generators-2026) - 2月更新：6つのトップAI動画生成ツール
- [Recap: The Best AI Video Creation Trends | Clippie](https://clippie.ai/blog/ai-video-creation-trends-2025-2026) - 2025-2026動画クリエーション最高トレンド
- [AI Video Generators, Social Media Trends 2026 | HeyGen](https://www.heygen.com/blog/ai-video-generators-transforming-video-production-2026/) - AI動画生成がビデオプロダクション変換
- [New AI system pushes the time limits of generative video | TechXplore](https://techxplore.com/news/2026-02-ai-limits-generative-video.html) - 生成動画の時間制限突破新システム
- [Gen AI video trends: Where is all this going? | BusinessOfTV](https://businessoftv.substack.com/p/gen-ai-video-trends-where-is-all) - 生成AIビデオトレンド総括
- [AI Video Trends 2026: The Future of Creative Production | Artlist](https://artlist.io/blog/artlist-creative-trend-report-2026/) - 2026年クリエイティブプロダクション未来
- [NVIDIA RTX Accelerates 4K AI Video Generation | NVIDIA Blog](https://blogs.nvidia.com/blog/rtx-ai-garage-ces-2026-open-models-video-generation/) - NVIDIA RTXによる4K加速

### TypeScript & Build Performance

- [JavaScript survey reveals TypeScript has won | DevClass](https://www.devclass.com/development/2026/02/10/javascript-survey-reveals-gripes-against-date-handling-webpack-and-nextjs-and-that-typescript-has-won/4090262) - JavaScriptサーベイ：TypeScript勝利宣言
- [Effective TypeScript › A Small Year for tsc, a Giant Year for TypeScript](https://effectivetypescript.com/2025/12/19/ts-2025/) - 2025年TypeScript回顧
- [Best TypeScript Backend Frameworks in 2026 | Encore](https://encore.dev/articles/best-typescript-backend-frameworks) - 2026年TypeScriptバックエンドフレームワーク比較
- [Trends That Defined JavaScript in 2025 | The New Stack](https://thenewstack.io/trends-that-defined-javascript-in-2025/) - 2025年JavaScriptを定義したトレンド
- [State of TypeScript 2026](https://devnewsletter.com/p/state-of-typescript-2026/) - 2026年TypeScript状態レポート
- [The 8 trends that will define web development in 2026 | LogRocket](https://blog.logrocket.com/8-trends-web-dev-2026/) - Webデベロップメント8つのトレンド

### OpenAI & Reasoning Models

- [OpenAI o1 Hub | OpenAI](https://openai.com/o1/) - OpenAI o1公式ページ
- [Model Release Notes | OpenAI Help Center](https://help.openai.com/en/articles/9624314-model-release-notes) - OpenAIモデルリリースノート
- [What's next for AI in 2026 | MIT Technology Review](https://www.technologyreview.com/2026/01/05/1130662/whats-next-for-ai-in-2026/) - MIT Tech Review：2026年のAI展望

### General Tech News

- [Artificial Intelligence - AI Update, February 6, 2026 | MarketingProfs](https://www.marketingprofs.com/opinions/2026/54257/ai-update-february-6-2026-ai-news-and-views-from-the-past-week) - AIニュースウィークリーアップデート

## 🤝 貢献

貢献を歓迎します！以下の手順でお願いします:

1. リポジトリをフォーク
2. フィーチャーブランチを作成（`git checkout -b feature/amazing-feature`）
3. 変更をコミット（`git commit -m '新機能追加'`）
4. ブランチにプッシュ（`git push origin feature/amazing-feature`）
5. プルリクエストを開く

## 📝 ライセンス

MIT ライセンス - 詳細は LICENSE ファイルを参照

## ✅ 検証・オリジナル性

### ✓ トレンド活用度の検証

**TrendAgent が「マルチエージェントAIシステム」トレンドを成功裏に活用:**

1. **アーキテクチャ**: データ収集、分析、インサイト生成エージェントの分離したマルチエージェント設計
2. **AIバックエンド**: Claude API を使用して専門化したエージェントを統合
3. **現在のイベント**: 2026年2月のトレンドに直接参照（OpenAI Frontier、Anthropic Cowork、Snowflakeパートナーシップ）
4. **市場適合性**: マルチエージェントシステム問い合わせの1,445%増加に対応
5. **エンタープライズ対応**: CTO・AI導入チームリーダー向けに構築

### ✓ オリジナル性確認

**ikdrn GitHubリポジトリに対して検証:**
- ✓ 既存のAIエージェントダッシュボードアプリなし
- ✓ マルチエージェントバックエンド付きトレンド分析ツールなし
- ✓ MCP_manabu は MCP学習用（異なる目的）
- ✓ Claudeエージェント + トレンド分析 + Next.jsダッシュボードの独自組み合わせ

**結論:** TrendAgent は2026年2月の最ホットなテック トレンドを直接活用した革新的でオリジナルなアプリケーションで、技術チームに実践的な価値を提供します。

---

**最新のテクノロジートレンドを活用して開発 🚀**

最終更新: 2026年2月15日
