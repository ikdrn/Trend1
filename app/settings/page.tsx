'use client'

import { useEffect, useState } from 'react'
import DarkModeToggle from '@/components/DarkModeToggle'

// 設定ページ - ダークモード、API設定などを管理
export default function SettingsPage() {
  const [darkMode, setDarkMode] = useState(false)

  // localStorage からテーマ設定を読み込む
  useEffect(() => {
    const isDark = localStorage.getItem('theme') === 'dark'
    setDarkMode(isDark)
  }, [])

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">⚙️ 設定</h1>

      <div className="card max-w-2xl">
        <div className="flex items-center justify-between p-6 border-b dark:border-slate-700">
          <div>
            <h3 className="text-lg font-semibold">ダークモード</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              ダークモード表示を切り替え
            </p>
          </div>
          <DarkModeToggle />
        </div>

        <div className="p-6 border-b dark:border-slate-700">
          <h3 className="text-lg font-semibold mb-2">API 設定</h3>
          <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">
            サーバー上で ANTHROPIC_API_KEY 環境変数が設定されていることを確認
          </p>
          <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded text-sm font-mono">
            ANTHROPIC_API_KEY=your_key_here
          </div>
        </div>

        <div className="p-6">
          <h3 className="text-lg font-semibold mb-2">について</h3>
          <p className="text-slate-600 dark:text-slate-400 text-sm">
            TrendAgent v1.0.0 - Claude AI エージェント で駆動
          </p>
        </div>
      </div>
    </div>
  )
}
