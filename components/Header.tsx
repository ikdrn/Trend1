'use client'

import DarkModeToggle from './DarkModeToggle'

// ヘッダーコンポーネント - アプリケーション上部のナビゲーションバー
export default function Header() {
  return (
    <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-4 flex justify-between items-center shadow-sm">
      <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400">
        🚀 TrendAgent
      </h1>
      <div className="flex items-center gap-4">
        <span className="text-sm text-slate-600 dark:text-slate-400">
          最終更新: {new Date().toLocaleTimeString()}
        </span>
        <DarkModeToggle />
      </div>
    </header>
  )
}
