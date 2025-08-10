'use client'

import { motion } from 'framer-motion'
import { 
  Brain, 
  Microscope, 
  Users, 
  Clock, 
  ExternalLink,
  ChevronRight,
  Zap,
  Shield,
  Loader2
} from 'lucide-react'
import { usePublications, useAbout, Publication, AboutData } from '@/hooks/useApi'

interface ResearchSectionProps {
  publications?: Publication[]
  aboutData?: AboutData
  isLoading?: boolean
  error?: Error | null
}

export function ResearchSection({ 
  publications: propPublications, 
  aboutData: propAboutData, 
  isLoading: propIsLoading, 
  error: propError 
}: ResearchSectionProps = {}) {
  // Use props if provided, otherwise fetch data directly
  const { data: fetchedPublications = [], isLoading: publicationsLoading, error: publicationsError } = usePublications()
  const { data: fetchedAboutData, isLoading: aboutLoading, error: aboutError } = useAbout()

  // Use provided props or fallback to fetched data
  const publications = propPublications ?? fetchedPublications
  const aboutData = propAboutData ?? fetchedAboutData
  const isLoading = propIsLoading ?? (publicationsLoading || aboutLoading)
  const error = propError ?? (publicationsError || aboutError)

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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Under Review':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'In Progress':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'
      case 'Published':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  // Loading state
  if (isLoading) {
    return (
      <section id="research" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center min-h-[400px]">
            <div className="flex flex-col items-center">
              <Loader2 className="h-8 w-8 animate-spin text-blue-600 dark:text-blue-400 mb-4" />
              <p className="text-gray-600 dark:text-gray-300">Loading research data...</p>
            </div>
          </div>
        </div>
      </section>
    )
  }

  // Error state
  if (error) {
    console.error('Research page errors:', { error })
    return (
      <section id="research" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-red-600 dark:text-red-400">
              Error loading research data: {error?.message || 'Unknown error'}
            </p>
          </div>
        </div>
      </section>
    )
  }

  // Filter publications for ongoing research (In Progress or Under Review)
  const ongoingResearch = publications.filter(pub => 
    pub.status === 'In Progress' || pub.status === 'Under Review'
  )

  return (
    <section id="research" className="py-20">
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
              Research <span className="text-gradient">Focus</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Exploring the frontiers of AI and machine learning to solve real-world healthcare challenges
            </p>
          </motion.div>

          {/* Research Experience Overview */}
          {aboutData?.researchExperience && (
            <motion.div variants={itemVariants} className="mb-16">
              <div className="glass-effect p-8 rounded-2xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <div className="flex items-center mb-4">
                      <div className="p-3 bg-blue-500/10 rounded-lg mr-4">
                        <Microscope className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                          {aboutData.researchExperience.position}
                        </h3>
                        <p className="text-blue-600 dark:text-blue-400 font-medium">
                          {aboutData.researchExperience.lab}
                        </p>
                      </div>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Under the supervision of <span className="font-semibold">{aboutData.researchExperience.supervisor}</span>
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Focus Areas
                    </h4>
                    <div className="space-y-2">
                      {aboutData.researchExperience.focusAreas.map((area: string, index: number) => (
                        <div key={index} className="flex items-center">
                          <ChevronRight className="h-4 w-4 text-blue-500 mr-2" />
                          <span className="text-gray-600 dark:text-gray-300">{area}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Ongoing Research Projects */}
          <motion.div variants={itemVariants}>
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-12 text-center">
              Current Research Projects
            </h3>
            
            {ongoingResearch.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {ongoingResearch.map((project, index) => (
                  <motion.div
                    key={project._id || project.id}
                    variants={itemVariants}
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="glass-effect p-6 rounded-xl border border-gray-200/20 dark:border-gray-700/20 hover:border-blue-500/30 transition-all duration-300"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-3 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-lg">
                        {index % 3 === 0 && <Brain className="h-6 w-6 text-blue-600 dark:text-blue-400" />}
                        {index % 3 === 1 && <Zap className="h-6 w-6 text-purple-600 dark:text-purple-400" />}
                        {index % 3 === 2 && <Shield className="h-6 w-6 text-green-600 dark:text-green-400" />}
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                        {project.status}
                      </span>
                    </div>
                    
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 line-clamp-2">
                      {project.title}
                    </h4>
                    
                    <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3">
                      {project.abstract || 'Research project in progress...'}
                    </p>
                    
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-4">
                      <Clock className="h-4 w-4 mr-2" />
                      Target: {project.venue} ({project.year})
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                        {project.type.charAt(0).toUpperCase() + project.type.slice(1)}
                      </span>
                      {project.doi && (
                        <motion.a
                          href={`https://doi.org/${project.doi}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          className="p-2 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 transition-colors"
                        >
                          <ExternalLink className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                        </motion.a>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                  <Microscope className="h-8 w-8 text-gray-400" />
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                  No ongoing research projects found. Check back later for updates!
                </p>
              </div>
            )}
          </motion.div>

          {/* Research Impact */}
          <motion.div variants={itemVariants} className="mt-16">
            <div className="glass-effect p-8 rounded-2xl bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Research Impact & Vision
                </h3>
                <p className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                  My research aims to bridge the gap between cutting-edge AI technology and practical healthcare applications, 
                  focusing on making AI more accessible, explainable, and beneficial for both medical professionals and patients.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="p-4 bg-blue-500/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                    <Users className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    Healthcare Access
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    Developing AI solutions to improve healthcare accessibility in underserved communities
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="p-4 bg-purple-500/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                    <Shield className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    Explainable AI
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    Creating transparent AI models that medical professionals can trust and understand
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="p-4 bg-green-500/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                    <Zap className="h-8 w-8 text-green-600 dark:text-green-400" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    Innovation
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    Pushing the boundaries of medical imaging and diagnostic AI technologies
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
