'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

interface Particle {
  id: number
  x: number
  y: number
  size: number
  emoji: string
  duration: number
}

export function FloatingParticles() {
  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    const emojis = ['✨', '💫', '⭐', '🌟', '💡', '🚀', '🔬', '🧠', '⚡', '💻', '🌸', '🦋', '🎯', '💎']
    
    const generateParticles = () => {
      const newParticles: Particle[] = []
      for (let i = 0; i < 15; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 20 + 10,
          emoji: emojis[Math.floor(Math.random() * emojis.length)],
          duration: Math.random() * 3 + 2
        })
      }
      setParticles(newParticles)
    }

    generateParticles()
  }, [])

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute opacity-60 dark:opacity-20 hover:opacity-90 dark:hover:opacity-60 transition-opacity text-blue-500 dark:text-blue-400 drop-shadow-sm dark:drop-shadow-none"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            fontSize: `${particle.size}px`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.random() * 20 - 10, 0],
            rotate: [0, 360],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 2,
          }}
        >
          {particle.emoji}
        </motion.div>
      ))}
    </div>
  )
}
