'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  BookOpen, 
  Calendar, 
  ExternalLink, 
  FileText,
  Award,
  TrendingUp,
  Filter,
  Search
} from 'lucide-react'
import { usePublications } from '@/hooks/useApi'
import { personalInfo } from '@/data/portfolio-data'

export default function PublicationsPage() {
  const { data: publications = [], isLoading: loading, error } = usePublications()
  const [filterType, setFilterType] = useState<string>('all')
  const [searchTerm, setSearchTerm] = useState<string>('')

  // Apply filters
  const filteredPublications = publications.filter(pub => {
    const matchesType = filterType === 'all' || pub.type.toLowerCase() === filterType.toLowerCase()
    const matchesSearch = !searchTerm || 
      pub.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pub.venue.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pub.year.includes(searchTerm)
    
    return matchesType && matchesSearch
  })

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-transparent">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-transparent">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Error Loading Publications</h1>
          <p className="text-gray-600 dark:text-gray-300">Please try again later.</p>
        </div>
      </div>
    )
  }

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
      case 'under review':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="w-full pt-16 min-h-screen bg-white dark:bg-transparent">
      {/* Hero Section */}
      <section className="py-20 bg-white dark:bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="text-center"
          >
            <motion.div variants={itemVariants}>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                📚 My <span className="text-gradient">Publications</span> 🎓
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
                Research contributions to the scientific community in AI, machine learning, and medical applications
              </p>
              
              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                <motion.div variants={itemVariants} className="glass-effect p-6 rounded-xl text-center">
                  <div className="p-3 bg-blue-500/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                    <BookOpen className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-1">
                    {publications.length}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">
                    Total Publications
                  </div>
                </motion.div>

                <motion.div variants={itemVariants} className="glass-effect p-6 rounded-xl text-center">
                  <div className="p-3 bg-green-500/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                    <Award className="h-8 w-8 text-green-600 dark:text-green-400" />
                  </div>
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400 mb-1">
                    {publications.filter(p => p.type.toLowerCase() === 'journal').length}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">
                    Journal Papers
                  </div>
                </motion.div>

                <motion.div variants={itemVariants} className="glass-effect p-6 rounded-xl text-center">
                  <div className="p-3 bg-purple-500/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                    <TrendingUp className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-1">
                    {publications.filter(p => p.type.toLowerCase() === 'conference').length}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">
                    Conference Papers
                  </div>
                </motion.div>

                <motion.div variants={itemVariants} className="glass-effect p-6 rounded-xl text-center">
                  <div className="p-3 bg-yellow-500/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                    <Calendar className="h-8 w-8 text-yellow-600 dark:text-yellow-400" />
                  </div>
                  <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400 mb-1">
                    {Math.max(...publications.map(p => parseInt(p.year)))}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">
                    Latest Year
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="py-8 bg-gray-50 dark:bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="flex flex-col md:flex-row gap-4 items-center justify-between"
          >
            {/* Search */}
            <motion.div variants={itemVariants} className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 h-5 w-5" />
              <input
                type="text"
                placeholder="Search publications..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="glass-effect w-full pl-10 pr-4 py-3 border-0 rounded-lg bg-white/75 dark:bg-black/40 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all duration-300"
              />
            </motion.div>

            {/* Filters */}
            <motion.div variants={itemVariants} className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-500 dark:text-gray-400 mr-2" />
              {['all', 'journal', 'conference'].map((type) => (
                <button
                  key={type}
                  onClick={() => setFilterType(type)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    filterType === type
                      ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/25'
                      : 'glass-effect bg-white/75 dark:bg-black/40 text-gray-700 dark:text-gray-300 hover:bg-white/90 dark:hover:bg-black/60 hover:shadow-lg hover:shadow-gray-500/20'
                  }`}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Publications List */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.h2 variants={itemVariants} className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
              Publications Timeline ({filteredPublications.length} found)
            </motion.h2>
            
            <div className="space-y-8">
              {filteredPublications.map((publication) => (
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
                        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-4">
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

                      {publication.abstract && (
                        <div className="mb-4">
                          <h5 className="font-medium text-gray-900 dark:text-white mb-2">Abstract:</h5>
                          <p className="text-gray-600 dark:text-gray-300 text-sm">
                            {publication.abstract}
                          </p>
                        </div>
                      )}

                      {publication.keywords && publication.keywords.length > 0 && (
                        <div className="mb-4">
                          <h5 className="font-medium text-gray-900 dark:text-white mb-2">Keywords:</h5>
                          <div className="flex flex-wrap gap-2">
                            {publication.keywords.map((keyword, index) => (
                              <span
                                key={index}
                                className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-xs"
                              >
                                {keyword}
                              </span>
                            ))}
                          </div>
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
                        onClick={() => {
                          const citation = `${publication.title}. ${publication.venue} (${publication.year}).`
                          navigator.clipboard.writeText(citation)
                          alert('Citation copied to clipboard!')
                        }}
                      >
                        <FileText className="h-4 w-4 mr-2" />
                        Cite
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {filteredPublications.length === 0 && (
              <motion.div variants={itemVariants} className="text-center py-12">
                <div className="text-gray-400 dark:text-gray-600 mb-4">
                  <BookOpen className="h-16 w-16 mx-auto" />
                </div>
                <p className="text-gray-500 dark:text-gray-400 text-lg">
                  No publications found matching your criteria.
                </p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Research Impact */}
      <section className="py-20 bg-white dark:bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.div 
              variants={itemVariants}
              className="glass-effect p-8 rounded-2xl bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 text-center hover:shadow-blue-500/20 hover:shadow-2xl transition-all duration-500 group"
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
        </div>
      </section>
    </div>
  )
}
