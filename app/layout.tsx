import type { Metadata } from 'next'
import React from 'react'
import './globals.css'
import Header from '@/components/Header'
import Sidebar from '@/components/Sidebar'

// アプリケーションのメタデータ
export const metadata: Metadata = {
  title: 'TrendAgent - AI駆動型技術トレンド分析ツール',
  description: 'Claude AI エージェント で駆動するリアルタイム技術トレンド分析',
}

// ルートレイアウト - アプリケーション全体の構造を定義
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body className="bg-white dark:bg-slate-950 text-slate-950 dark:text-white">
        <div className="flex h-screen">
          <Sidebar />
          <div className="flex-1 flex flex-col overflow-hidden">
            <Header />
            <main className="flex-1 overflow-auto p-6">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  )
}
