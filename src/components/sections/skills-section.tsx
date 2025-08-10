'use client'

import { motion } from 'framer-motion'
import { 
  Code, 
  Database, 
  Brain, 
  Palette,
  Cpu,
  Globe
} from 'lucide-react'
import { technicalSkills, researchInterests } from '@/data/portfolio-data'

export function SkillsSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  const skillCategories = [
    {
      title: '💻 Programming Languages',
      icon: Code,
      color: 'blue',
      emoji: '🐍',
      skills: technicalSkills.languages
    },
    {
      title: '📚 Libraries & Frameworks',
      icon: Database,
      color: 'purple',
      emoji: '⚛️',
      skills: technicalSkills.libraries
    },
    {
      title: '🛠️ Tools & Technologies',
      icon: Cpu,
      color: 'green',
      emoji: '🔧',
      skills: technicalSkills.tools
    },
    {
      title: '🎯 Domain Expertise',
      icon: Brain,
      color: 'yellow',
      emoji: '🧠',
      skills: technicalSkills.domains
    }
  ]

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800',
      purple: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-800',
      green: 'bg-green-500/10 text-green-600 dark:text-green-400 border-green-200 dark:border-green-800',
      yellow: 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800',
      red: 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-200 dark:border-red-800'
    }
    return colors[color as keyof typeof colors] || colors.blue
  }

  return (
    <section id="skills" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              🚀 Skills & <span className="text-gradient">Expertise</span> 💡
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              A comprehensive toolkit for modern AI research and development 🔧⚡
            </p>
            <motion.div 
              className="mt-4 flex justify-center space-x-4 text-2xl"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span>🤖</span>
              <span>📊</span>
              <span>🧪</span>
              <span>💻</span>
            </motion.div>
          </motion.div>

          {/* Technical Skills */}
          <motion.div variants={itemVariants} className="mb-16">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
              💻 Technical Skills ⚡
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {skillCategories.map((category) => {
                const Icon = category.icon
                return (
                  <motion.div
                    key={category.title}
                    variants={itemVariants}
                    whileHover={{ scale: 1.02 }}
                    className="glass-effect p-6 rounded-2xl border border-gray-200/20 dark:border-gray-700/20"
                  >
                    <div className="flex items-center mb-6">
                      <div className={`p-3 rounded-lg mr-4 ${getColorClasses(category.color)} relative`}>
                        <Icon className="h-6 w-6" />
                        <span className="absolute -top-1 -right-1 text-lg">{category.emoji}</span>
                      </div>
                      <h4 className="text-xl font-semibold text-gray-900 dark:text-white">
                        {category.title}
                      </h4>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, index) => (
                        <motion.span
                          key={skill}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1 }}
                          className={`px-3 py-2 rounded-lg text-sm font-medium border ${getColorClasses(category.color)}`}
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* Research Interests */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
              🔬 Research Interests 🧠
            </h3>
            
            <div className="glass-effect p-8 rounded-2xl">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {researchInterests.map((interest, index) => (
                  <motion.div
                    key={interest}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl"
                  >
                    <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg mr-4">
                      <Brain className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-gray-700 dark:text-gray-300 font-medium">
                      {interest}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Professional Qualities */}
          <motion.div variants={itemVariants} className="mt-16">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
              Professional Qualities
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.div
                whileHover={{ y: -5 }}
                className="text-center p-6 glass-effect rounded-2xl"
              >
                <div className="p-4 bg-blue-500/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                  <Brain className="h-10 w-10 text-blue-600 dark:text-blue-400" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Research Excellence
                </h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Committed to rigorous research methodologies and innovative problem-solving approaches
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -5 }}
                className="text-center p-6 glass-effect rounded-2xl"
              >
                <div className="p-4 bg-purple-500/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                  <Globe className="h-10 w-10 text-purple-600 dark:text-purple-400" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Collaborative Spirit
                </h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Strong team player with excellent communication skills and international perspective
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -5 }}
                className="text-center p-6 glass-effect rounded-2xl"
              >
                <div className="p-4 bg-green-500/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                  <Palette className="h-10 w-10 text-green-600 dark:text-green-400" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Creative Innovation
                </h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Passionate about finding creative solutions to complex healthcare challenges
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div variants={itemVariants} className="mt-16 text-center">
            <div className="glass-effect p-8 rounded-2xl bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Let&apos;s Collaborate
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
                I&apos;m always excited to discuss new research opportunities, collaborate on innovative projects, 
                or contribute to meaningful healthcare AI solutions.
              </p>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/contact"
                className="btn-primary inline-flex items-center px-8 py-4 font-semibold rounded-xl shadow-lg"
              >
                Start a Conversation
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
