'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  ExternalLink,
  Github,
  Linkedin,
  MessageCircle,
  Globe,
  Award
} from 'lucide-react'
import { personalInfo, socialLinks } from '@/data/portfolio-data'

export function ContactSection() {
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

  const socialIcons: { [key: string]: React.ComponentType<{ className?: string }> } = {
    github: Github,
    linkedin: Linkedin,
    email: Mail,
    orcid: Award,
    'research lab': Globe,
  }

  return (
    <section id="contact" className="contact-section py-20">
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
              📬 Let&apos;s <span className="text-gradient">Connect</span> 🤝
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Ready to collaborate on exciting research projects or discuss opportunities in AI and ML? 🚀
            </p>
            <motion.div 
              className="mt-4 text-2xl"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              💻🧠🔬💡
            </motion.div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Contact Information */}
            <motion.div variants={itemVariants} className="space-y-8">
              <div className="glass-effect p-8 rounded-2xl">
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
                  🌟 Get in Touch
                </h3>
                
                <div className="space-y-6">
                  <motion.div 
                    className="flex items-center space-x-4 p-4 rounded-lg hover:bg-gray-50/50 dark:hover:bg-gray-800/20 transition-colors"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="p-3 bg-blue-500/10 rounded-lg">
                      <Mail className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
                      <a 
                        href={`mailto:${personalInfo.email}`}
                        className="text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                      >
                        📧 {personalInfo.email}
                      </a>
                    </div>
                  </motion.div>

                  <motion.div 
                    className="flex items-center space-x-4 p-4 rounded-lg hover:bg-gray-50/50 dark:hover:bg-gray-800/20 transition-colors"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="p-3 bg-green-500/10 rounded-lg">
                      <Phone className="h-6 w-6 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Phone</p>
                      <a 
                        href={`tel:${personalInfo.phone}`}
                        className="text-gray-900 dark:text-white hover:text-green-600 dark:hover:text-green-400 transition-colors"
                      >
                        📱 {personalInfo.phone}
                      </a>
                    </div>
                  </motion.div>

                  <motion.div 
                    className="flex items-center space-x-4 p-4 rounded-lg hover:bg-gray-50/50 dark:hover:bg-gray-800/20 transition-colors"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="p-3 bg-purple-500/10 rounded-lg">
                      <MapPin className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Location</p>
                      <p className="text-gray-900 dark:text-white">
                        📍 {personalInfo.location}
                      </p>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Social Links */}
              <motion.div variants={itemVariants} className="glass-effect p-8 rounded-2xl">
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
                  🌐 Connect Online
                </h3>
                <div className="grid grid-cols-1 gap-4">
                  {socialLinks.map((link) => {
                    const platformKey = (link.name || '').toLowerCase()
                    const Icon = socialIcons[platformKey] || ExternalLink
                    return (
                      <motion.a
                        key={link.name}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-4 p-4 rounded-lg hover:bg-gray-50/50 dark:hover:bg-gray-800/20 transition-colors group"
                        whileHover={{ scale: 1.02 }}
                      >
                        <div className={`p-3 rounded-lg ${
                          platformKey === 'github' 
                            ? 'bg-gray-500/10 text-gray-600 dark:text-gray-400'
                            : platformKey === 'linkedin'
                            ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400'
                            : 'bg-purple-500/10 text-purple-600 dark:text-purple-400'
                        }`}>
                          <Icon className="h-6 w-6" />
                        </div>
                        <div className="flex-1">
                          <p className="text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {link.name} {platformKey === 'github' ? '💻' : platformKey === 'linkedin' ? '🔗' : '🌐'}
                          </p>
                        </div>
                        <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
                      </motion.a>
                    )
                  })}
                </div>
              </motion.div>
            </motion.div>

            {/* Call to Action */}
            <motion.div variants={itemVariants} className="space-y-8">
              <div className="glass-effect p-8 rounded-2xl text-center">
                <motion.div
                  className="text-6xl mb-6"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  🚀
                </motion.div>
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  Ready to Collaborate? 🤝
                </h3>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
                  I&apos;m always excited to discuss new research opportunities, 
                  collaborate on innovative projects, or share insights about AI and healthcare technology! 💡
                </p>
                
                <div className="space-y-4">
                  <Link href="/contact">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="btn-primary w-full flex items-center justify-center px-8 py-4 font-semibold rounded-xl shadow-lg group"
                    >
                      <MessageCircle className="h-5 w-5 mr-2 group-hover:animate-bounce" />
                      💬 Let&apos;s Chat!
                    </motion.button>
                  </Link>
                  
                  <a href={personalInfo.resumeUrl || '#'} target="_blank" rel="noopener noreferrer">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="btn-secondary w-full flex items-center justify-center px-8 py-4 font-semibold rounded-xl group"
                      disabled={!personalInfo.resumeUrl}
                    >
                      <Send className="h-5 w-5 mr-2 group-hover:animate-pulse" />
                      📄 Download Resume
                    </motion.button>
                  </a>
                </div>
              </div>

              {/* Fun Stats */}
              <motion.div variants={itemVariants} className="glass-effect p-6 rounded-2xl">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 text-center">
                  ⚡ Quick Stats
                </h4>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">5+</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Projects 🚀</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">3+</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Publications 📚</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600 dark:text-green-400">24/7</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Available ⏰</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">∞</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Ideas 💡</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
