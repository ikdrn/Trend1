'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

// サイドバーのナビゲーション項目
const navItems = [
  { href: '/', label: '📊 ダッシュボード', icon: '📊' },
  { href: '/favorites', label: '❤️ お気に入り', icon: '❤️' },
  { href: '/predictions', label: '🔮 予測', icon: '🔮' },
  { href: '/settings', label: '⚙️ 設定', icon: '⚙️' },
]

// サイドバーコンポーネント - 左側のナビゲーション（タブレット以上で表示）
export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-slate-50 dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 p-6 hidden md:block">
      <nav className="space-y-3">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`block px-4 py-3 rounded-lg transition-all ${
              pathname === item.href
                ? 'bg-blue-600 text-white'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  )
}
