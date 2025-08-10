'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Settings, 
  User, 
  BookOpen, 
  Eye, 
  EyeOff, 
  LogIn,
  Edit,
  Trash2,
  Plus,
  Save,
  X,
  GraduationCap,
  Award
} from 'lucide-react'
import { DataManager } from '@/lib/data-manager'
import { personalInfo } from '@/data/portfolio-data'

interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  author: string
  publishedAt: string
  tags: string[]
  image?: string
  readTime: string
}

interface AboutData {
  education: {
    degree: string
    university: string
    period: string
    details: string
  }
  researchExperience: {
    position: string
    lab: string
    supervisor: string
    focusAreas: string[]
  }
  achievements: string[]
  skills: {
    technical: string[]
    research: string[]
    tools: string[]
  }
}

interface Publication {
  id: string
  year: string
  title: string
  venue: string
  status: string
  doi?: string
  type: string
  abstract?: string
  keywords?: string[]
  authors?: string[]
}

export default function AdminPanel() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [credentials, setCredentials] = useState({ username: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [activeTab, setActiveTab] = useState('portfolio')
  const [blogs, setBlogs] = useState<BlogPost[]>([])
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null)
  const [portfolioData, setPortfolioData] = useState<Record<string, unknown>>(personalInfo)
  const [aboutData, setAboutData] = useState<AboutData | null>(null)
  const [publications, setPublications] = useState<Publication[]>([])
  const [editingPublication, setEditingPublication] = useState<Publication | null>(null)

  useEffect(() => {
    // Check if already authenticated
    const token = localStorage.getItem('admin_token')
    if (token) {
      setIsAuthenticated(true)
      loadData()
    }
  }, [])

  const loadData = () => {
    setBlogs(DataManager.getBlogs())
    const savedData = DataManager.getPortfolioData()
    if (savedData) {
      setPortfolioData(savedData)
    }
    setAboutData(DataManager.getAboutData())
    setPublications(DataManager.getPublications())
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Simple authentication for demo purposes
    if (credentials.username === 'admin' && credentials.password === 'admin123') {
      localStorage.setItem('admin_token', 'demo_token')
      setIsAuthenticated(true)
      loadData()
    } else {
      alert('Invalid credentials')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('admin_token')
    setIsAuthenticated(false)
    setCredentials({ username: '', password: '' })
  }

  const handleSaveBlog = (blog: BlogPost) => {
    DataManager.saveBlog(blog)
    setBlogs(DataManager.getBlogs())
    setEditingBlog(null)
  }

  const handleDeleteBlog = (id: string) => {
    if (confirm('Are you sure you want to delete this blog?')) {
      DataManager.deleteBlog(id)
      setBlogs(DataManager.getBlogs())
    }
  }

  const handleSavePortfolio = () => {
    DataManager.savePortfolioData(portfolioData)
    alert('Portfolio data saved successfully!')
  }

  const handleSaveAbout = () => {
    if (aboutData) {
      DataManager.saveAboutData(aboutData)
      alert('About data saved successfully!')
    }
  }

  const handleSavePublication = (publication: Publication) => {
    DataManager.savePublication(publication)
    setPublications(DataManager.getPublications())
    setEditingPublication(null)
    alert('Publication saved successfully!')
  }

  const handleDeletePublication = (id: string) => {
    if (confirm('Are you sure you want to delete this publication?')) {
      DataManager.deletePublication(id)
      setPublications(DataManager.getPublications())
      alert('Publication deleted successfully!')
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-2xl w-full max-w-md"
        >
          <div className="text-center mb-8">
            <div className="p-4 bg-blue-500/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
              <Settings className="h-10 w-10 text-blue-500" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Admin Panel
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              Please sign in to access the control panel
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Username
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  value={credentials.username}
                  onChange={(e) => setCredentials(prev => ({ ...prev, username: e.target.value }))}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter username"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={credentials.password}
                  onChange={(e) => setCredentials(prev => ({ ...prev, password: e.target.value }))}
                  className="w-full pl-4 pr-12 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full flex items-center justify-center px-4 py-3 bg-blue-600 dark:bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 dark:hover:bg-blue-700 transition-colors"
            >
              <LogIn className="h-5 w-5 mr-2" />
              Sign In
            </motion.button>
          </form>

          <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
            <p className="text-sm text-yellow-800 dark:text-yellow-400">
              Demo credentials: admin / admin123
            </p>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Settings className="h-8 w-8 text-blue-600 mr-3" />
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                Admin Panel
              </h1>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLogout}
              className="px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 transition-colors"
            >
              Logout
            </motion.button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: 'portfolio', name: 'Portfolio Data', icon: User },
                { id: 'about', name: 'About Page', icon: GraduationCap },
                { id: 'publications', name: 'Publications', icon: BookOpen },
                { id: 'blogs', name: 'Blog Management', icon: Award },
              ].map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                        : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300'
                    }`}
                  >
                    <Icon className="h-5 w-5 mr-2" />
                    {tab.name}
                  </button>
                )
              })}
            </nav>
          </div>
        </div>

        {/* Portfolio Data Tab */}
        {activeTab === 'portfolio' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                Edit Portfolio Information
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="portfolio-name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="portfolio-name"
                    placeholder="Enter your name"
                    value={String(portfolioData.name || '')}
                    onChange={(e) => setPortfolioData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label htmlFor="portfolio-title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Title
                  </label>
                  <input
                    type="text"
                    id="portfolio-title"
                    placeholder="Enter your professional title"
                    value={String(portfolioData.title || '')}
                    onChange={(e) => setPortfolioData(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label htmlFor="portfolio-bio" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Bio
                  </label>
                  <textarea
                    id="portfolio-bio"
                    placeholder="Write a brief bio about yourself"
                    value={String(portfolioData.bio || '')}
                    onChange={(e) => setPortfolioData(prev => ({ ...prev, bio: e.target.value }))}
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              
              <div className="mt-6">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSavePortfolio}
                  className="flex items-center px-6 py-3 bg-blue-600 dark:bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 dark:hover:bg-blue-700 transition-colors"
                >
                  <Save className="h-5 w-5 mr-2" />
                  Save Changes
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Blog Management Tab */}
        {activeTab === 'blogs' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Blog Posts
              </h2>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setEditingBlog({
                  id: '',
                  title: '',
                  excerpt: '',
                  content: '',
                  author: 'Neazmul Mowla',
                  publishedAt: new Date().toISOString().split('T')[0],
                  tags: [],
                  readTime: '5 min read'
                })}
                className="flex items-center px-4 py-2 bg-blue-600 dark:bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 dark:hover:bg-blue-700 transition-colors"
              >
                <Plus className="h-5 w-5 mr-2" />
                New Post
              </motion.button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogs.map((blog) => (
                <div key={blog.id} className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                    {blog.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3">
                    {blog.excerpt}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {blog.publishedAt}
                    </span>
                    <div className="flex space-x-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setEditingBlog(blog)}
                        className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                      >
                        <Edit className="h-4 w-4" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleDeleteBlog(blog.id)}
                        className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </motion.button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* About Page Management */}
        {activeTab === 'about' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                About Page Content
              </h2>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleSaveAbout()}
                className="flex items-center px-4 py-2 bg-green-600 dark:bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 dark:hover:bg-green-700 transition-colors"
              >
                <Save className="h-5 w-5 mr-2" />
                Save Changes
              </motion.button>
            </div>

            {aboutData && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Column */}
                <div className="space-y-6">
                  {/* Education */}
                  <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Education</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Degree
                        </label>
                        <input
                          type="text"
                          value={aboutData.education.degree}
                          onChange={(e) => setAboutData(prev => prev ? ({ 
                            ...prev, 
                            education: { ...prev.education, degree: e.target.value }
                          }) : null)}
                          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          University
                        </label>
                        <input
                          type="text"
                          value={aboutData.education.university}
                          onChange={(e) => setAboutData(prev => prev ? ({ 
                            ...prev, 
                            education: { ...prev.education, university: e.target.value }
                          }) : null)}
                          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Period
                        </label>
                        <input
                          type="text"
                          value={aboutData.education.period}
                          onChange={(e) => setAboutData(prev => prev ? ({ 
                            ...prev, 
                            education: { ...prev.education, period: e.target.value }
                          }) : null)}
                          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Details
                        </label>
                        <textarea
                          rows={4}
                          value={aboutData.education.details}
                          onChange={(e) => setAboutData(prev => prev ? ({ 
                            ...prev, 
                            education: { ...prev.education, details: e.target.value }
                          }) : null)}
                          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Skills</h3>
                    <div className="space-y-4">
                      {Object.entries(aboutData.skills).map(([category, skills]) => (
                        <div key={category}>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            {category.charAt(0).toUpperCase() + category.slice(1)} (comma-separated)
                          </label>
                          <input
                            type="text"
                            value={skills.join(', ')}
                            onChange={(e) => setAboutData(prev => prev ? ({
                              ...prev,
                              skills: {
                                ...prev.skills,
                                [category]: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                              }
                            }) : null)}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  {/* Research Experience */}
                  <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Research Experience</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Position
                        </label>
                        <input
                          type="text"
                          value={aboutData.researchExperience.position}
                          onChange={(e) => setAboutData(prev => prev ? ({ 
                            ...prev, 
                            researchExperience: { ...prev.researchExperience, position: e.target.value }
                          }) : null)}
                          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Lab
                        </label>
                        <input
                          type="text"
                          value={aboutData.researchExperience.lab}
                          onChange={(e) => setAboutData(prev => prev ? ({ 
                            ...prev, 
                            researchExperience: { ...prev.researchExperience, lab: e.target.value }
                          }) : null)}
                          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Supervisor
                        </label>
                        <input
                          type="text"
                          value={aboutData.researchExperience.supervisor}
                          onChange={(e) => setAboutData(prev => prev ? ({ 
                            ...prev, 
                            researchExperience: { ...prev.researchExperience, supervisor: e.target.value }
                          }) : null)}
                          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Focus Areas (comma-separated)
                        </label>
                        <input
                          type="text"
                          value={aboutData.researchExperience.focusAreas.join(', ')}
                          onChange={(e) => setAboutData(prev => prev ? ({ 
                            ...prev, 
                            researchExperience: { 
                              ...prev.researchExperience, 
                              focusAreas: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                            }
                          }) : null)}
                          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Achievements */}
                  <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Achievements</h3>
                    <div className="space-y-4">
                      {aboutData.achievements.map((achievement, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <input
                            type="text"
                            placeholder="Achievement"
                            value={achievement}
                            onChange={(e) => {
                              const newAchievements = [...aboutData.achievements];
                              newAchievements[index] = e.target.value;
                              setAboutData(prev => prev ? ({ ...prev, achievements: newAchievements }) : null);
                            }}
                            className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                          />
                          <button
                            onClick={() => {
                              const newAchievements = aboutData.achievements.filter((_, i) => i !== index);
                              setAboutData(prev => prev ? ({ ...prev, achievements: newAchievements }) : null);
                            }}
                            className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                            aria-label="Delete achievement"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                      <button
                        onClick={() => setAboutData(prev => prev ? ({
                          ...prev,
                          achievements: [...prev.achievements, '']
                        }) : null)}
                        className="w-full py-2 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg text-gray-500 dark:text-gray-400 hover:border-blue-500 hover:text-blue-500 transition-colors"
                      >
                        + Add Achievement
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* Publications Management */}
        {activeTab === 'publications' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Publications
              </h2>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setEditingPublication({
                  id: '',
                  title: '',
                  authors: [''],
                  venue: '',
                  year: new Date().getFullYear().toString(),
                  type: 'journal',
                  doi: '',
                  abstract: '',
                  keywords: [],
                  status: 'Published'
                })}
                className="flex items-center px-4 py-2 bg-blue-600 dark:bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 dark:hover:bg-blue-700 transition-colors"
              >
                <Plus className="h-5 w-5 mr-2" />
                New Publication
              </motion.button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {publications.map((publication) => (
                <div key={publication.id} className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                    {publication.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                    {publication.authors?.join(', ') || 'No authors listed'}
                  </p>
                  <p className="text-sm text-blue-600 dark:text-blue-400 mb-2">
                    {publication.venue} ({publication.year})
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
                    Status: {publication.status}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                      {publication.type}
                    </span>
                    <div className="flex space-x-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setEditingPublication(publication)}
                        className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                      >
                        <Edit className="h-4 w-4" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleDeletePublication(publication.id)}
                        className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </motion.button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Blog Editor Modal */}
      <AnimatePresence>
        {editingBlog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {editingBlog.id ? 'Edit Post' : 'New Post'}
                </h3>
                <button
                  onClick={() => setEditingBlog(null)}
                  className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                  aria-label="Close blog editor"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              <div className="p-6 space-y-6">
                <div>
                  <label htmlFor="blog-title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Title
                  </label>
                  <input
                    type="text"
                    id="blog-title"
                    placeholder="Enter blog title"
                    value={editingBlog?.title || ''}
                    onChange={(e) => setEditingBlog(prev => prev ? { ...prev, title: e.target.value } : null)}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label htmlFor="blog-excerpt" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Excerpt
                  </label>
                  <textarea
                    id="blog-excerpt"
                    placeholder="Brief description of the blog post"
                    value={editingBlog?.excerpt || ''}
                    onChange={(e) => setEditingBlog(prev => prev ? { ...prev, excerpt: e.target.value } : null)}
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label htmlFor="blog-content" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Content (Markdown supported)
                  </label>
                  <textarea
                    id="blog-content"
                    placeholder="Write your blog content here (Markdown supported)"
                    value={editingBlog?.content || ''}
                    onChange={(e) => setEditingBlog(prev => prev ? { ...prev, content: e.target.value } : null)}
                    rows={12}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="blog-tags" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Tags (comma-separated)
                    </label>
                    <input
                      type="text"
                      id="blog-tags"
                      placeholder="react, nextjs, web development"
                      value={editingBlog?.tags?.join(', ') || ''}
                      onChange={(e) => setEditingBlog(prev => prev ? { 
                        ...prev, 
                        tags: e.target.value.split(',').map(tag => tag.trim()).filter(Boolean)
                      } : null)}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="blog-readtime" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Read Time
                    </label>
                    <input
                      type="text"
                      id="blog-readtime"
                      placeholder="5 min read"
                      value={editingBlog?.readTime || ''}
                      onChange={(e) => setEditingBlog(prev => prev ? { ...prev, readTime: e.target.value } : null)}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
              
              <div className="p-6 border-t border-gray-200 dark:border-gray-700 flex justify-end space-x-4">
                <button
                  onClick={() => setEditingBlog(null)}
                  className="px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100 transition-colors"
                >
                  Cancel
                </button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => editingBlog && handleSaveBlog(editingBlog)}
                  disabled={!editingBlog}
                  className="flex items-center px-6 py-2 bg-blue-600 dark:bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 dark:hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Post
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Publications Editor Modal */}
      <AnimatePresence>
        {editingPublication && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {editingPublication.id ? 'Edit Publication' : 'New Publication'}
                </h3>
                <button
                  onClick={() => setEditingPublication(null)}
                  className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                  aria-label="Close publication editor"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              <div className="p-6 space-y-6">
                <div>
                  <label htmlFor="pub-title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Title
                  </label>
                  <input
                    type="text"
                    id="pub-title"
                    placeholder="Enter publication title"
                    value={editingPublication?.title || ''}
                    onChange={(e) => setEditingPublication(prev => prev ? { ...prev, title: e.target.value } : null)}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label htmlFor="pub-authors" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Authors (comma-separated)
                  </label>
                  <input
                    type="text"
                    id="pub-authors"
                    placeholder="Author 1, Author 2, Author 3"
                    value={editingPublication?.authors?.join(', ') || ''}
                    onChange={(e) => setEditingPublication(prev => prev ? { 
                      ...prev, 
                      authors: e.target.value.split(',').map(author => author.trim()).filter(Boolean)
                    } : null)}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label htmlFor="pub-venue" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Venue
                    </label>
                    <input
                      type="text"
                      id="pub-venue"
                      placeholder="Journal/Conference name"
                      value={editingPublication?.venue || ''}
                      onChange={(e) => setEditingPublication(prev => prev ? { ...prev, venue: e.target.value } : null)}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="pub-year" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Year
                    </label>
                    <input
                      type="text"
                      id="pub-year"
                      placeholder="2024"
                      value={editingPublication?.year || ''}
                      onChange={(e) => setEditingPublication(prev => prev ? { ...prev, year: e.target.value } : null)}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label htmlFor="pub-type" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Type
                    </label>
                    <select
                      id="pub-type"
                      value={editingPublication?.type || 'journal'}
                      onChange={(e) => setEditingPublication(prev => prev ? { ...prev, type: e.target.value as 'journal' | 'conference' | 'workshop' | 'preprint' } : null)}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="journal">Journal</option>
                      <option value="conference">Conference</option>
                      <option value="workshop">Workshop</option>
                      <option value="preprint">Preprint</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="pub-doi" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    DOI (optional)
                  </label>
                  <input
                    type="text"
                    id="pub-doi"
                    placeholder="10.1000/182"
                    value={editingPublication?.doi || ''}
                    onChange={(e) => setEditingPublication(prev => prev ? { ...prev, doi: e.target.value } : null)}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label htmlFor="pub-abstract" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Abstract
                  </label>
                  <textarea
                    id="pub-abstract"
                    placeholder="Brief description of the publication"
                    value={editingPublication?.abstract || ''}
                    onChange={(e) => setEditingPublication(prev => prev ? { ...prev, abstract: e.target.value } : null)}
                    rows={5}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="pub-keywords" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Keywords (comma-separated)
                    </label>
                    <input
                      type="text"
                      id="pub-keywords"
                      placeholder="machine learning, AI, research"
                      value={editingPublication?.keywords?.join(', ') || ''}
                      onChange={(e) => setEditingPublication(prev => prev ? { 
                        ...prev, 
                        keywords: e.target.value.split(',').map(keyword => keyword.trim()).filter(Boolean)
                      } : null)}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="pub-status" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Status
                    </label>
                    <input
                      type="text"
                      id="pub-status"
                      placeholder="Published, In Review, Accepted"
                      value={editingPublication?.status || ''}
                      onChange={(e) => setEditingPublication(prev => prev ? { ...prev, status: e.target.value } : null)}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
              
              <div className="p-6 border-t border-gray-200 dark:border-gray-700 flex justify-end space-x-4">
                <button
                  onClick={() => setEditingPublication(null)}
                  className="px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100 transition-colors"
                >
                  Cancel
                </button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => editingPublication && handleSavePublication(editingPublication)}
                  disabled={!editingPublication}
                  className="flex items-center px-6 py-2 bg-blue-600 dark:bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 dark:hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Publication
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
