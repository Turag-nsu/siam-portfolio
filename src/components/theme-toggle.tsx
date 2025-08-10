'use client'

import { useState, useEffect } from 'react'
import { useTheme } from 'next-themes'
import { Sun, Moon, Monitor } from 'lucide-react'
import { motion } from 'framer-motion'

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme, resolvedTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted && theme) {
      console.log(`🎨 Current theme/mood: ${theme} (resolved: ${resolvedTheme})`)
    }
  }, [theme, resolvedTheme, mounted])

  if (!mounted) {
    return (
      <div className="w-10 h-10 rounded-lg bg-gray-200 dark:bg-gray-700 animate-pulse" />
    )
  }

  const cycleTheme = () => {
    const oldTheme = theme
    let newTheme: string
    
    if (theme === 'light') {
      newTheme = 'dark'
      setTheme('dark')
    } else if (theme === 'dark') {
      newTheme = 'system'
      setTheme('system')
    } else {
      newTheme = 'light'
      setTheme('light')
    }
    
    console.log(`🎨 Theme/Mood changed: ${oldTheme} → ${newTheme}`)
  }

  const getIcon = () => {
    if (theme === 'system') {
      return <Monitor className="h-5 w-5 text-gray-600 dark:text-gray-400" />
    }
    return resolvedTheme === 'dark' ? (
      <Sun className="h-5 w-5 text-yellow-500 dark:text-yellow-400" />
    ) : (
      <Moon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
    )
  }

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={cycleTheme}
      className="p-2 rounded-lg glass-effect hover:bg-gray-100/50 dark:hover:bg-gray-800/50 border border-gray-200/20 dark:border-gray-700/20 transition-all duration-200"
      aria-label={`Switch to ${theme === 'light' ? 'dark' : theme === 'dark' ? 'system' : 'light'} theme`}
      title={`Current: ${theme} theme`}
    >
      {getIcon()}
    </motion.button>
  )
}
