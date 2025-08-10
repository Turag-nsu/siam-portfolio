'use client'

import { motion } from 'framer-motion'
import { 
  GraduationCap, 
  User, 
  Target, 
  Award,
  Calendar,
  MapPin
} from 'lucide-react'
import { personalInfo, education } from '@/data/portfolio-data'

export function AboutSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <section id="about" className="py-20 ">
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
              👋 About <span className="text-gradient">Me</span> 🚀
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Passionate researcher bridging the gap between technology and healthcare through innovative AI solutions 🔬💡
            </p>
            <motion.div 
              className="mt-4 text-2xl"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🧬⚗️🤖
            </motion.div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Main Content */}
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="glass-effect p-8 rounded-2xl">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-blue-500/10 rounded-lg mr-4">
                    <User className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
                    👤 Who I Am
                  </h3>
                </div>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                  {personalInfo.bio}
                </p>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  Currently working as a Research Assistant at the prestigious Mahzabeen Lab, 
                  I&apos;m dedicated to advancing the field of medical imaging through cutting-edge 
                  machine learning techniques and explainable AI solutions.
                </p>
              </div>

              <div className="glass-effect p-8 rounded-2xl">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-purple-500/10 rounded-lg mr-4">
                    <Target className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
                    🎯 My Mission
                  </h3>
                </div>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  To democratize healthcare through accessible AI solutions that can assist medical 
                  professionals in making accurate diagnoses and improve patient outcomes worldwide. 
                  I believe technology should serve humanity, especially in critical areas like healthcare.
                </p>
              </div>
            </motion.div>

            {/* Right Column - Education & Stats */}
            <motion.div variants={itemVariants} className="space-y-6">
              {/* Education Card */}
              <div className="glass-effect p-8 rounded-2xl">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-green-500/10 rounded-lg mr-4">
                    <GraduationCap className="h-6 w-6 text-green-600 dark:text-green-400" />
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
                    Education
                  </h3>
                </div>
                <div className="space-y-4">
                  <div className="border-l-4 border-blue-500 pl-4">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {education.degree}
                    </h4>
                    <p className="text-blue-600 dark:text-blue-400 font-medium">
                      {education.university}
                    </p>
                    <div className="flex items-center text-gray-500 dark:text-gray-400 text-sm mt-2">
                      <Calendar className="h-4 w-4 mr-2" />
                      {education.period}
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 mt-2">
                      {education.details}
                    </p>
                  </div>
                </div>
              </div>

              {/* Current Position */}
              <div className="glass-effect p-8 rounded-2xl">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-yellow-500/10 rounded-lg mr-4">
                    <Award className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
                    Current Role
                  </h3>
                </div>
                <div className="space-y-4">
                  <div className="border-l-4 border-purple-500 pl-4">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {personalInfo.title}
                    </h4>
                    <p className="text-purple-600 dark:text-purple-400 font-medium">
                      {personalInfo.affiliation}
                    </p>
                    <div className="flex items-center text-gray-500 dark:text-gray-400 text-sm mt-2">
                      <MapPin className="h-4 w-4 mr-2" />
                      {personalInfo.location}
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4">
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="glass-effect p-6 rounded-xl text-center"
                >
                  <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                    5+
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">
                    Research Projects
                  </div>
                </motion.div>
                
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="glass-effect p-6 rounded-xl text-center"
                >
                  <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                    3+
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">
                    Publications
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
