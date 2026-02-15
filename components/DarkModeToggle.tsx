'use client'

import { useEffect, useState } from 'react'

export default function DarkModeToggle() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const isDarkMode = localStorage.getItem('theme') === 'dark'
    setIsDark(isDarkMode)
    applyTheme(isDarkMode)
  }, [])

  const applyTheme = (dark: boolean) => {
    const html = document.documentElement
    if (dark) {
      html.classList.add('dark')
    } else {
      html.classList.remove('dark')
    }
  }

  const toggleDarkMode = () => {
    const newState = !isDark
    setIsDark(newState)
    localStorage.setItem('theme', newState ? 'dark' : 'light')
    applyTheme(newState)
  }

  return (
    <button
      onClick={toggleDarkMode}
      className="text-2xl transition-transform hover:rotate-12"
      title="Toggle dark mode"
    >
      {isDark ? '🌙' : '☀️'}
    </button>
  )
}
