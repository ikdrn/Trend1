'use client'

import { useEffect, useState } from 'react'
import DarkModeToggle from '@/components/DarkModeToggle'

export default function SettingsPage() {
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    const isDark = localStorage.getItem('theme') === 'dark'
    setDarkMode(isDark)
  }, [])

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">⚙️ Settings</h1>

      <div className="card max-w-2xl">
        <div className="flex items-center justify-between p-6 border-b dark:border-slate-700">
          <div>
            <h3 className="text-lg font-semibold">Dark Mode</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              Toggle dark mode appearance
            </p>
          </div>
          <DarkModeToggle />
        </div>

        <div className="p-6 border-b dark:border-slate-700">
          <h3 className="text-lg font-semibold mb-2">API Configuration</h3>
          <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">
            Ensure ANTHROPIC_API_KEY environment variable is set on server
          </p>
          <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded text-sm font-mono">
            ANTHROPIC_API_KEY=your_key_here
          </div>
        </div>

        <div className="p-6">
          <h3 className="text-lg font-semibold mb-2">About</h3>
          <p className="text-slate-600 dark:text-slate-400 text-sm">
            TrendAgent v1.0.0 - Powered by Claude AI Agents
          </p>
        </div>
      </div>
    </div>
  )
}
