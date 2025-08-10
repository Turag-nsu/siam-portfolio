'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { 
  GraduationCap, 
  Briefcase, 
  Award, 
  Code, 
  Brain, 
  Wrench,
  MapPin,
  Calendar
} from 'lucide-react'
import { useAbout } from '@/hooks/useApi'
import { personalInfo } from '@/data/portfolio-data'

export default function AboutPage() {
  const { data: aboutData, isLoading, error } = useAbout()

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

  if (isLoading) {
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
          <h1 className="text-2xl font-bold text-red-600 mb-4">Error Loading Data</h1>
          <p className="text-gray-600 dark:text-gray-300">Please try again later.</p>
        </div>
      </div>
    )
  }

  if (!aboutData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-transparent">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">No Data Available</h1>
          <p className="text-gray-600 dark:text-gray-300">About information is not available.</p>
        </div>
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
            <motion.div variants={itemVariants} className="mb-8">
              <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-white dark:border-gray-800 shadow-2xl">
                <Image
                  src="/images/profile-placeholder.svg"
                  alt={personalInfo.name}
                  width={128}
                  height={128}
                  className="w-full h-full object-cover"
                />
              </div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                About <span className="text-gradient">{personalInfo.name}</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                {personalInfo.bio}
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="flex justify-center items-center text-gray-500 dark:text-gray-400 mb-6">
              <MapPin className="h-5 w-5 mr-2" />
              <span>{personalInfo.location}</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-20 bg-white dark:bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.h2 variants={itemVariants} className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
              🎓 Education
            </motion.h2>
            
            <motion.div variants={itemVariants} className="glass-effect p-8 rounded-2xl">
              <div className="flex items-start space-x-6">
                <div className="p-4 bg-blue-500/10 rounded-2xl">
                  <GraduationCap className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {aboutData.education.degree}
                  </h3>
                  <h4 className="text-xl text-blue-600 dark:text-blue-400 mb-3">
                    {aboutData.education.university}
                  </h4>
                  <div className="flex items-center text-gray-500 dark:text-gray-400 mb-4">
                    <Calendar className="h-4 w-4 mr-2" />
                    <span>{aboutData.education.period}</span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300">
                    {aboutData.education.details}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Research Experience Section */}
      <section className="py-20 bg-gray-50 dark:bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.h2 variants={itemVariants} className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
              🔬 Research Experience
            </motion.h2>
            
            <motion.div variants={itemVariants} className="glass-effect p-8 rounded-2xl">
              <div className="flex items-start space-x-6">
                <div className="p-4 bg-purple-500/10 rounded-2xl">
                  <Briefcase className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {aboutData.researchExperience.position}
                  </h3>
                  <h4 className="text-xl text-purple-600 dark:text-purple-400 mb-3">
                    {aboutData.researchExperience.lab}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    <span className="font-semibold">Supervisor:</span> {aboutData.researchExperience.supervisor}
                  </p>
                  
                  <h5 className="font-semibold text-gray-900 dark:text-white mb-3">Focus Areas:</h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {aboutData.researchExperience.focusAreas.map((area, index) => (
                      <div key={index} className="flex items-center text-gray-600 dark:text-gray-300">
                        <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                        {area}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 bg-white dark:bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.h2 variants={itemVariants} className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
              💻 Skills & Expertise
            </motion.h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Technical Skills */}
              <motion.div variants={itemVariants} className="glass-effect p-6 rounded-2xl">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-green-500/10 rounded-xl mr-4">
                    <Code className="h-6 w-6 text-green-600 dark:text-green-400" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    Technical Skills
                  </h3>
                </div>
                <div className="space-y-2">
                  {aboutData.skills.technical.map((skill, index) => (
                    <div key={index} className="px-3 py-2 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-lg text-sm">
                      {skill}
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Research Skills */}
              <motion.div variants={itemVariants} className="glass-effect p-6 rounded-2xl">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-blue-500/10 rounded-xl mr-4">
                    <Brain className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    Research Skills
                  </h3>
                </div>
                <div className="space-y-2">
                  {aboutData.skills.research.map((skill, index) => (
                    <div key={index} className="px-3 py-2 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 rounded-lg text-sm">
                      {skill}
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Tools */}
              <motion.div variants={itemVariants} className="glass-effect p-6 rounded-2xl">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-purple-500/10 rounded-xl mr-4">
                    <Wrench className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    Tools & Platforms
                  </h3>
                </div>
                <div className="space-y-2">
                  {aboutData.skills.tools.map((tool, index) => (
                    <div key={index} className="px-3 py-2 bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400 rounded-lg text-sm">
                      {tool}
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 bg-gray-50 dark:bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.h2 variants={itemVariants} className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
              🏆 Achievements
            </motion.h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {aboutData.achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="glass-effect p-6 rounded-2xl text-center"
                >
                  <div className="p-3 bg-yellow-500/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <Award className="h-8 w-8 text-yellow-600 dark:text-yellow-400" />
                  </div>
                  <p className="text-gray-900 dark:text-white font-semibold">
                    {achievement}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
