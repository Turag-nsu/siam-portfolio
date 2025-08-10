'use client'

import { motion } from 'framer-motion'
import { 
  BookOpen, 
  ExternalLink, 
  Calendar, 
  Award,
  TrendingUp,
  FileText
} from 'lucide-react'
import { usePublications } from '@/hooks/useApi'
import { personalInfo } from '@/data/portfolio-data'

export function PublicationsSection() {
  const { data: publications = [] } = usePublications()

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

  const getTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case 'journal':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'
      case 'conference':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400'
      case 'workshop':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
      case 'preprint':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'published':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
      case 'accepted':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'in review':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  return (
    <section id="publications" className="py-20">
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
              📚 My <span className="text-gradient hover:drop-shadow-lg hover:drop-shadow-blue-500/30 transition-all duration-300">Publications</span> 🎓
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Research contributions to the scientific community in AI, machine learning, and medical applications 🔬📊
            </p>
            <motion.div 
              className="mt-4 text-2xl filter hover:drop-shadow-lg transition-all duration-300"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              whileHover={{ scale: 1.1 }}
            >
              📖✨🧠💡
            </motion.div>
          </motion.div>

          {/* Publications Stats */}
          <motion.div variants={itemVariants} className="mb-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <motion.div 
                className="glass-effect p-6 rounded-xl text-center group hover:shadow-blue-500/25 hover:shadow-2xl transition-all duration-500"
                whileHover={{ y: -5 }}
              >
                <div className="p-3 bg-blue-500/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3 group-hover:shadow-blue-500/50 group-hover:shadow-lg transition-all duration-300">
                  <BookOpen className="h-8 w-8 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-1 group-hover:text-blue-500 dark:group-hover:text-blue-300 transition-colors duration-300">
                  {publications.length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Total Publications
                </div>
              </motion.div>

              <motion.div 
                className="glass-effect p-6 rounded-xl text-center group hover:shadow-green-500/25 hover:shadow-2xl transition-all duration-500"
                whileHover={{ y: -5 }}
              >
                <div className="p-3 bg-green-500/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3 group-hover:shadow-green-500/50 group-hover:shadow-lg transition-all duration-300">
                  <Award className="h-8 w-8 text-green-600 dark:text-green-400 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="text-2xl font-bold text-green-600 dark:text-green-400 mb-1 group-hover:text-green-500 dark:group-hover:text-green-300 transition-colors duration-300">
                  {publications.filter(p => p.type === 'journal').length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Journal Papers
                </div>
              </motion.div>

              <motion.div 
                className="glass-effect p-6 rounded-xl text-center group hover:shadow-purple-500/25 hover:shadow-2xl transition-all duration-500"
                whileHover={{ y: -5 }}
              >
                <div className="p-3 bg-purple-500/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3 group-hover:shadow-purple-500/50 group-hover:shadow-lg transition-all duration-300">
                  <TrendingUp className="h-8 w-8 text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-1 group-hover:text-purple-500 dark:group-hover:text-purple-300 transition-colors duration-300">
                  {publications.filter(p => p.type === 'conference').length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Conference Papers
                </div>
              </motion.div>

              <motion.div 
                className="glass-effect p-6 rounded-xl text-center group hover:shadow-yellow-500/25 hover:shadow-2xl transition-all duration-500"
                whileHover={{ y: -5 }}
              >
                <div className="p-3 bg-yellow-500/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3 group-hover:shadow-yellow-500/50 group-hover:shadow-lg transition-all duration-300">
                  <Calendar className="h-8 w-8 text-yellow-600 dark:text-yellow-400 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400 mb-1 group-hover:text-yellow-500 dark:group-hover:text-yellow-300 transition-colors duration-300">
                  2024
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Latest Year
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Publications Timeline */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
              Publications Timeline
            </h3>
            
            <div className="space-y-8">
              {publications.map((publication) => (
                <motion.div
                  key={publication.id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="glass-effect p-8 rounded-2xl border border-gray-200/20 dark:border-gray-700/20 hover:border-blue-500/30 hover:shadow-blue-500/20 hover:shadow-2xl transition-all duration-500 group"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-4">
                        <div className="p-3 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-lg mr-4 group-hover:shadow-blue-500/30 group-hover:shadow-lg transition-all duration-300">
                          <FileText className="h-6 w-6 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-300" />
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl font-bold text-blue-600 dark:text-blue-400 group-hover:text-blue-500 dark:group-hover:text-blue-300 transition-colors duration-300">
                            {publication.year}
                          </span>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getTypeColor(publication.type)}`}>
                            {publication.type}
                          </span>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(publication.status)}`}>
                            {publication.status}
                          </span>
                        </div>
                      </div>
                      
                      <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                        {publication.title}
                      </h4>
                      
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        <span className="font-medium">Published in:</span> {publication.venue}
                      </p>
                      
                      {publication.doi && (
                        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                          <span className="mr-2">DOI:</span>
                          <a
                            href={`https://doi.org/${publication.doi}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 dark:text-blue-400 hover:underline"
                          >
                            {publication.doi}
                          </a>
                        </div>
                      )}
                    </div>
                    
                    <div className="mt-6 lg:mt-0 lg:ml-8 flex space-x-4">
                      {publication.doi && (
                        <motion.a
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          href={`https://doi.org/${publication.doi}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary inline-flex items-center px-4 py-2 rounded-lg hover:shadow-blue-500/50 hover:shadow-lg transition-all duration-300"
                        >
                          <ExternalLink className="h-4 w-4 mr-2" />
                          View Paper
                        </motion.a>
                      )}
                      
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="btn-secondary inline-flex items-center px-4 py-2 rounded-lg hover:shadow-gray-500/30 hover:shadow-lg transition-all duration-300"
                      >
                        <FileText className="h-4 w-4 mr-2" />
                        Cite
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Research Impact */}
          <motion.div variants={itemVariants} className="mt-16">
            <motion.div 
              className="glass-effect p-8 rounded-2xl bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 text-center hover:shadow-blue-500/20 hover:shadow-2xl transition-all duration-500 group"
              whileHover={{ y: -3 }}
            >
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                Research Impact
              </h3>
              <p className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-6">
                My publications focus on advancing machine learning applications in healthcare, 
                particularly in medical imaging and diagnostic AI. Each work contributes to making 
                AI more accessible and reliable for medical professionals.
              </p>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={`https://orcid.org/${personalInfo.orcidId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center px-6 py-3 rounded-xl hover:shadow-blue-500/50 hover:shadow-lg transition-all duration-300"
              >
                <ExternalLink className="h-5 w-5 mr-2" />
                View ORCID Profile
              </motion.a>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
