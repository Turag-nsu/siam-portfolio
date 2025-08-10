'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  Linkedin, 
  Mail, 
  MapPin, 
  Heart,
  ExternalLink,
  Globe,
  FlaskConical
} from 'lucide-react'
import { personalInfo, socialLinks } from '@/data/portfolio-data'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Research', href: '/research' },
    { name: 'Publications', href: '/publications' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ]

  const getSocialIcon = (iconName: string) => {
    switch (iconName) {
      case 'linkedin':
        return <Linkedin className="h-5 w-5" />
      case 'mail':
        return <Mail className="h-5 w-5" />
      case 'orcid':
        return <Globe className="h-5 w-5" />
      case 'lab':
        return <FlaskConical className="h-5 w-5" />
      default:
        return <ExternalLink className="h-5 w-5" />
    }
  }

  return (
    <footer className="py-16 border-t border-gray-200/20 dark:border-gray-800/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-12">
          {/* About Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="glass-effect p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-gradient mb-4">
                {personalInfo.name} 🚀
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                Passionate researcher bridging AI and healthcare through innovative machine learning solutions. 
                Let&apos;s build the future of medical technology together! 💡
              </p>
              <div className="flex items-center text-gray-500 dark:text-gray-400 mb-6">
                <MapPin className="h-4 w-4 mr-2" />
                <span>📍 {personalInfo.location}</span>
              </div>
              
              {/* Quick Contact */}
              <div className="space-y-3">
                <motion.a
                  href={`mailto:${personalInfo.email}`}
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center p-3 rounded-lg hover:bg-gray-50/50 dark:hover:bg-gray-800/20 transition-colors group"
                >
                  <div className="p-2 bg-blue-500/10 rounded-lg mr-3">
                    <Mail className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <span className="text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    📧 {personalInfo.email}
                  </span>
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* Navigation Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-1"
          >
            <div className="glass-effect p-8 rounded-2xl">
              <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                🧭 Quick Navigation
              </h4>
              <div className="grid grid-cols-2 gap-3">
                {quickLinks.map((link, index) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + (index * 0.05) }}
                  >
                    <Link
                      href={link.href}
                      className="flex items-center p-3 rounded-lg text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50/50 dark:hover:bg-blue-900/10 transition-all duration-300 group"
                    >
                      <span className="text-sm group-hover:translate-x-1 transition-transform">
                        {link.name}
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Social Links & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="glass-effect p-8 rounded-2xl">
              <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                🌐 Let&apos;s Connect
              </h4>
              
              {/* Social Links */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + (index * 0.1) }}
                    className="flex items-center p-3 rounded-lg bg-gray-50/50 dark:bg-gray-800/20 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-300 group"
                  >
                    <div className="p-2 bg-blue-500/10 rounded-lg mr-3 group-hover:bg-blue-500/20 transition-colors">
                      {getSocialIcon(social.icon)}
                    </div>
                    <div className="flex-1">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {social.name}
                      </span>
                    </div>
                  </motion.a>
                ))}
              </div>

              {/* CTA Button */}
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-primary w-full flex items-center justify-center px-6 py-3 text-sm font-semibold rounded-xl group"
                >
                  <Mail className="h-4 w-4 mr-2 group-hover:animate-bounce" />
                  💬 Start a Conversation
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="pt-8 border-t border-gray-200/20 dark:border-gray-800/20"
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-4 md:mb-0">
              <span>© {currentYear} {personalInfo.name}. Crafted with</span>
              <Heart className="h-4 w-4 mx-2 text-red-500 animate-pulse" />
              <span>using Next.js, TypeScript & Tailwind CSS</span>
              <span className="ml-2">🚀✨</span>
            </div>
            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
              <span className="mr-2">🔄 Last updated: December 2024</span>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="text-blue-500"
              >
                ⚡
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
