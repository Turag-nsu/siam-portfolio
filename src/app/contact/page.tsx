'use client'

import { motion } from 'framer-motion'
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  User,
  MessageSquare,
  ExternalLink,
  Calendar
} from 'lucide-react'
import { personalInfo, socialLinks, referee } from '@/data/portfolio-data'

export default function ContactPage() {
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

  return (
    <div className="min-h-screen bg-white dark:bg-transparent">
      {/* Hero Section */}
      <section className="py-20 bg-white dark:bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="text-center mb-16"
          >
            <motion.h1 
              variants={itemVariants}
              className="text-5xl font-bold text-gray-900 dark:text-white mb-6"
            >
              📬 Get In <span className="text-gradient">Touch</span> 🤝
            </motion.h1>
            <motion.p 
              variants={itemVariants}
              className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
            >
              Let&apos;s collaborate on exciting research projects or discuss opportunities in AI and machine learning! 🚀💡
            </motion.p>
            <motion.div 
              className="mt-6 text-3xl"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              💻🧠🔬
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 bg-white dark:bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
              className="space-y-8"
            >
              <motion.div variants={itemVariants}>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
                  Contact Information
                </h2>
                
                <div className="space-y-6">
                  <div className="flex items-center p-4 glass-effect rounded-xl">
                    <div className="p-3 bg-blue-500/10 rounded-lg mr-4">
                      <Mail className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">Email</h3>
                      <a 
                        href={`mailto:${personalInfo.email}`}
                        className="text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        {personalInfo.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center p-4 glass-effect rounded-xl">
                    <div className="p-3 bg-green-500/10 rounded-lg mr-4">
                      <Phone className="h-6 w-6 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">Phone</h3>
                      <a 
                        href={`tel:${personalInfo.phone}`}
                        className="text-green-600 dark:text-green-400 hover:underline"
                      >
                        {personalInfo.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center p-4 glass-effect rounded-xl">
                    <div className="p-3 bg-purple-500/10 rounded-lg mr-4">
                      <MapPin className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">Location</h3>
                      <p className="text-gray-600 dark:text-gray-300">{personalInfo.location}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{personalInfo.affiliation}</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Social Links */}
              <motion.div variants={itemVariants}>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Connect With Me
                </h3>
                <div className="flex space-x-4">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-4 glass-effect rounded-xl hover:bg-blue-500/10 dark:hover:bg-blue-400/10 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 group"
                      title={social.name}
                    >
                      <ExternalLink className="h-6 w-6 group-hover:scale-110 transition-transform" />
                    </motion.a>
                  ))}
                </div>
              </motion.div>

              {/* Referee Information */}
              <motion.div variants={itemVariants}>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Academic Reference
                </h3>
                <div className="p-6 glass-effect rounded-xl">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                    {referee.name}
                  </h4>
                  <p className="text-blue-600 dark:text-blue-400 font-medium mb-1">
                    {referee.title}
                  </p>
                  <p className="text-gray-600 dark:text-gray-300 mb-2">
                    {referee.institution}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                    {referee.credentials}
                  </p>
                  <a 
                    href={`mailto:${referee.email}`}
                    className="text-blue-600 dark:text-blue-400 hover:underline text-sm"
                  >
                    {referee.email}
                  </a>
                </div>
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
            >
              <motion.div variants={itemVariants} className="glass-effect p-8 rounded-2xl">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
                  Send a Message
                </h2>
                
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Name *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 h-5 w-5" />
                        <input
                          type="text"
                          required
                          className="glass-effect w-full pl-10 pr-4 py-3 border-0 rounded-lg bg-white/75 dark:bg-black/40 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all duration-300"
                          placeholder="Your full name"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Email *
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 h-5 w-5" />
                        <input
                          type="email"
                          required
                          className="glass-effect w-full pl-10 pr-4 py-3 border-0 rounded-lg bg-white/75 dark:bg-black/40 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all duration-300"
                          placeholder="your.email@example.com"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      required
                      className="glass-effect w-full px-4 py-3 border-0 rounded-lg bg-white/75 dark:bg-black/40 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all duration-300"
                      placeholder="What would you like to discuss?"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Message *
                    </label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3 top-3 text-gray-400 dark:text-gray-500 h-5 w-5" />
                      <textarea
                        required
                        rows={6}
                        className="glass-effect w-full pl-10 pr-4 py-3 border-0 rounded-lg bg-white/75 dark:bg-black/40 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all duration-300 resize-none"
                        placeholder="Please share your message, research interests, or collaboration ideas..."
                      />
                    </div>
                  </div>
                  
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center px-8 py-4 btn-primary rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 group"
                  >
                    <Send className="h-5 w-5 mr-2 group-hover:translate-x-1 transition-transform" />
                    Send Message
                  </motion.button>
                </form>
                
                <div className="mt-6 p-4 glass-effect bg-blue-50/50 dark:bg-blue-900/20 rounded-lg">
                  <p className="text-sm text-blue-800 dark:text-blue-400">
                    <Calendar className="h-4 w-4 inline mr-2" />
                    I typically respond within 24-48 hours. For urgent matters, please call directly.
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-white dark:bg-transparent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.h2 
              variants={itemVariants}
              className="text-3xl font-bold text-gray-900 dark:text-white mb-4"
            >
              Let&apos;s Collaborate
            </motion.h2>
            <motion.p 
              variants={itemVariants}
              className="text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto"
            >
              Whether you&apos;re interested in research collaboration, have questions about my work, 
              or want to discuss the future of AI in healthcare, I&apos;d love to hear from you.
            </motion.p>
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.a
                href={`mailto:${personalInfo.email}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary inline-flex items-center px-8 py-4 rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300"
              >
                <Mail className="h-5 w-5 mr-2" />
                Email Me Directly
              </motion.a>
              
              <motion.a
                href={socialLinks.find(link => link.name === 'LinkedIn')?.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary inline-flex items-center px-8 py-4 rounded-xl shadow-lg shadow-gray-500/20 hover:shadow-gray-500/30 transition-all duration-300"
              >
                <ExternalLink className="h-5 w-5 mr-2" />
                Connect on LinkedIn
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
