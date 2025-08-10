'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { 
  ArrowRight, 
  Download, 
  MapPin, 
  Mail, 
  ExternalLink,
  Sparkles,
  Brain,
  Microscope
} from 'lucide-react'
import { personalInfo, socialLinks } from '@/data/portfolio-data'

export function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  }

  const floatingIcons = [
    { icon: Brain, delay: 0, position: 'top-20 left-10', emoji: '🧠' },
    { icon: Microscope, delay: 2, position: 'top-32 right-20', emoji: '🔬' },
    { icon: Sparkles, delay: 4, position: 'bottom-20 left-20', emoji: '✨' },
  ]

  const techEmojis = ['⚡', '🚀', '💻', '🔥', '💡', '🎯']

  return (
    <section className="hero-section relative min-h-screen flex items-center justify-center overflow-hidden bg-white dark:bg-transparent">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden floating-bg">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-500/20 dark:from-blue-400/10 dark:to-purple-500/10 rounded-full mix-blend-normal filter blur-xl animate-blob floating-element"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-indigo-400/20 to-cyan-500/20 dark:from-indigo-400/10 dark:to-cyan-500/10 rounded-full mix-blend-normal filter blur-xl animate-blob animation-delay-2000 floating-element"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-gradient-to-br from-violet-400/20 to-blue-500/20 dark:from-violet-400/10 dark:to-blue-500/10 rounded-full mix-blend-normal filter blur-xl animate-blob animation-delay-4000 floating-element"></div>
      </div>

      {/* Blurred Glass Overlay */}
      <div className="absolute inset-0 glass-overlay"></div>

      {/* Floating Icons with Emojis and Glow */}
      {floatingIcons.map((item, index) => (
        <motion.div
          key={index}
          className={`absolute hidden lg:block ${item.position} text-blue-500/30 dark:text-blue-400/20 floating-element group`}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: item.delay,
            ease: "easeInOut"
          }}
        >
          <div className="relative">
            {/* Icon glow effect */}
            <motion.div
              className="absolute inset-0 text-blue-500/50 blur-lg"
              animate={{
                opacity: [0.3, 0.8, 0.3],
                scale: [0.9, 1.2, 0.9]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: index * 0.5
              }}
            >
              <item.icon className="w-12 h-12" />
            </motion.div>
            <item.icon className="w-12 h-12 relative z-10" />
            <motion.span 
              className="absolute -top-2 -right-2 text-2xl"
              animate={{
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: item.delay + 1
              }}
            >
              {item.emoji}
            </motion.span>
          </div>
        </motion.div>
      ))}

      {/* Enhanced Floating Tech Emojis with Glow */}
      {techEmojis.map((emoji, index) => (
        <motion.div
          key={index}
          className={`absolute hidden lg:block text-3xl floating-element filter drop-shadow-lg`}
          style={{
            top: `${20 + (index * 15)}%`,
            right: `${10 + (index % 3) * 25}%`,
          }}
          animate={{
            y: [0, -15, 0],
            opacity: [0.3, 0.8, 0.3],
            filter: [
              "drop-shadow(0 0 0px rgba(59, 130, 246, 0.3))",
              "drop-shadow(0 0 20px rgba(59, 130, 246, 0.6))",
              "drop-shadow(0 0 0px rgba(59, 130, 246, 0.3))"
            ]
          }}
          transition={{
            duration: 3 + index,
            repeat: Infinity,
            delay: index * 0.5,
            ease: "easeInOut"
          }}
        >
          {emoji}
        </motion.div>
      ))}

      <div className="relative content max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          {/* Left Column - Text Content */}
          <div className="text-center lg:text-left">
            <motion.div variants={itemVariants}>
              <p className="text-blue-600 dark:text-blue-400 font-medium mb-4 flex items-center justify-center lg:justify-start">
                <Sparkles className="w-4 h-4 mr-2 animate-pulse" />
                <span className="animate-pulse">✨ Welcome to my digital space 🚀</span>
              </p>
            </motion.div>

            <motion.h1 
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 relative"
            >
              <span className="block text-gray-900 dark:text-white">Hello, I&apos;m</span>
              <span className="block text-gradient animate-gradient relative">
                {personalInfo.name}
                {/* Animated glow effect behind text */}
                <motion.div
                  className="absolute inset-0 text-gradient blur-lg opacity-30 -z-10"
                  animate={{
                    opacity: [0.3, 0.6, 0.3],
                    scale: [1, 1.05, 1]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  {personalInfo.name}
                </motion.div>
              </span>
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl"
            >
              {personalInfo.title} passionate about advancing healthcare through 
              <span className="text-blue-600 dark:text-blue-400 font-semibold"> Machine Learning 🤖</span> and 
              <span className="text-purple-600 dark:text-purple-400 font-semibold"> AI innovation 🧠</span>
              <span className="inline-block animate-bounce ml-2">💡</span>
            </motion.p>

            <motion.div 
              variants={itemVariants}
              className="flex items-center justify-center lg:justify-start space-x-2 text-gray-500 dark:text-gray-400 mb-8"
            >
              <MapPin className="w-4 h-4" />
              <span>📍 {personalInfo.location}</span>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative group"
              >
                <Link 
                  href="/contact"
                  className="btn-primary inline-flex items-center px-8 py-4 font-semibold rounded-xl shadow-lg group relative overflow-hidden"
                >
                  {/* Animated glow effect */}
                  <motion.div
                    className="absolute inset-0 bg-blue-500/20 rounded-xl blur-lg opacity-0 group-hover:opacity-100 -z-10"
                    animate={{
                      opacity: [0, 0.5, 0],
                      scale: [0.8, 1.2, 0.8]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                  <Mail className="w-5 h-5 mr-2" />
                  Get In Touch
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative group"
              >
                <a 
                  href={personalInfo.resumeUrl || '#'}
                  download={personalInfo.resumeUrl ? true : false}
                  className={`btn-secondary inline-flex items-center px-8 py-4 font-semibold rounded-xl shadow-lg group relative overflow-hidden ${
                    !personalInfo.resumeUrl ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                  onClick={!personalInfo.resumeUrl ? (e) => e.preventDefault() : undefined}
                >
                  {/* Animated glow effect */}
                  <motion.div
                    className="absolute inset-0 bg-gray-500/20 rounded-xl blur-lg opacity-0 group-hover:opacity-100 -z-10"
                    animate={{
                      opacity: [0, 0.3, 0],
                      scale: [0.8, 1.2, 0.8]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 1
                    }}
                  />
                  <Download className="w-5 h-5 mr-2" />
                  Download CV
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </motion.div>
            </motion.div>

            {/* Social Links */}
            <motion.div 
              variants={itemVariants}
              className="flex justify-center lg:justify-start space-x-4"
            >
              {socialLinks.map((social, index) => (
                <motion.div
                  key={social.name}
                  className="relative group"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {/* Animated glow effect for social icons */}
                  <motion.div
                    className="absolute inset-0 bg-blue-500/20 rounded-xl blur-md opacity-0 group-hover:opacity-100"
                    animate={{
                      opacity: [0, 0.4, 0],
                      scale: [0.9, 1.3, 0.9]
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.5
                    }}
                  />
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative p-3 rounded-xl glass-effect hover:bg-blue-500/10 dark:hover:bg-blue-400/10 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 block"
                    aria-label={social.name}
                  >
                    {social.icon === 'linkedin' && <ExternalLink className="w-5 h-5" />}
                    {social.icon === 'mail' && <Mail className="w-5 h-5" />}
                    {social.icon === 'orcid' && <ExternalLink className="w-5 h-5" />}
                    {social.icon === 'lab' && <ExternalLink className="w-5 h-5" />}
                  </a>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Column - Profile Image */}
          <motion.div 
            variants={itemVariants}
            className="flex justify-center lg:justify-end"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative"
            >
              {/* Multiple Glow Effects */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur-2xl opacity-20"
                animate={{
                  opacity: [0.2, 0.4, 0.2],
                  scale: [1, 1.1, 1]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              
              {/* Secondary rotating glow */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-pink-500 rounded-full blur-xl opacity-15"
                animate={{
                  rotate: [0, 360],
                  scale: [0.9, 1.2, 0.9]
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
              
              {/* Profile Image Container */}
              <motion.div 
                className="relative w-80 h-80 rounded-full overflow-hidden border-4 border-white dark:border-gray-800 shadow-2xl"
                whileHover={{
                  boxShadow: "0 25px 50px -12px rgba(59, 130, 246, 0.4)"
                }}
                transition={{ duration: 0.3 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20"></div>
                <Image
                  src="/images/profile-placeholder.svg"
                  alt={personalInfo.name}
                  width={320}
                  height={320}
                  className="object-cover w-full h-full"
                  priority
                />
              </motion.div>

              {/* Enhanced Floating Badges with Glow */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -left-4 glass-effect px-4 py-2 rounded-full floating-badge group"
              >
                {/* Badge glow effect */}
                <motion.div
                  className="absolute inset-0 bg-blue-500/30 rounded-full blur-lg opacity-0 group-hover:opacity-100"
                  animate={{
                    opacity: [0, 0.6, 0],
                    scale: [0.8, 1.3, 0.8]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                <span className="relative text-sm font-semibold text-blue-600 dark:text-blue-400">
                  🧠 ML Researcher
                </span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                className="absolute -bottom-4 -right-4 glass-effect px-4 py-2 rounded-full floating-badge group"
              >
                {/* Badge glow effect */}
                <motion.div
                  className="absolute inset-0 bg-purple-500/30 rounded-full blur-lg opacity-0 group-hover:opacity-100"
                  animate={{
                    opacity: [0, 0.6, 0],
                    scale: [0.8, 1.3, 0.8]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1
                  }}
                />
                <span className="relative text-sm font-semibold text-purple-600 dark:text-purple-400">
                  🏥 Healthcare AI
                </span>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-10 border-2 border-gray-400 dark:border-gray-600 rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-1 h-3 bg-gray-400 dark:bg-gray-600 rounded-full mt-2"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
