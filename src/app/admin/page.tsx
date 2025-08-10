'use client'

import { useState } from 'react'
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
  X
} from 'lucide-react'
import { 
  useBlogs, 
  useCreateBlog, 
  useUpdateBlog, 
  useDeleteBlog,
  useAbout,
  useUpdateAbout,
  usePublications,
  useCreatePublication,
  useUpdatePublication,
  useDeletePublication,
  type BlogPost,
  type Publication
} from '@/hooks/useApi'
import { personalInfo } from '@/data/portfolio-data'

export default function AdminPage() {
  const [password, setPassword] = useState('')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [activeTab, setActiveTab] = useState<'blogs' | 'about' | 'publications'>('blogs')
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null)
  const [editingPublication, setEditingPublication] = useState<Publication | null>(null)

  // React Query hooks
  const { data: blogs = [], isLoading: blogsLoading } = useBlogs()
  const { data: aboutData, isLoading: aboutLoading } = useAbout()
  const { data: publications = [], isLoading: publicationsLoading } = usePublications()

  // Mutations
  const createBlogMutation = useCreateBlog()
  const updateBlogMutation = useUpdateBlog()
  const deleteBlogMutation = useDeleteBlog()
  const updateAboutMutation = useUpdateAbout()
  const createPublicationMutation = useCreatePublication()
  const updatePublicationMutation = useUpdatePublication()
  const deletePublicationMutation = useDeletePublication()

  // Authentication
  const handleLogin = () => {
    if (password === 'admin123') {
      setIsAuthenticated(true)
      setPassword('')
    } else {
      alert('Invalid password')
    }
  }

  // Blog handlers
  const handleSaveBlog = async (blog: BlogPost) => {
    try {
      if (blog._id || blog.id) {
        await updateBlogMutation.mutateAsync(blog)
      } else {
        const newBlog = { ...blog, id: Date.now().toString() }
        await createBlogMutation.mutateAsync(newBlog)
      }
      setEditingBlog(null)
    } catch (error) {
      console.error('Error saving blog:', error)
      alert('Failed to save blog')
    }
  }

  const handleDeleteBlog = async (id: string) => {
    if (confirm('Are you sure you want to delete this blog?')) {
      try {
        await deleteBlogMutation.mutateAsync(id)
      } catch (error) {
        console.error('Error deleting blog:', error)
        alert('Failed to delete blog')
      }
    }
  }

  // About handlers
  const handleSaveAbout = async () => {
    if (!aboutData) return
    
    try {
      await updateAboutMutation.mutateAsync(aboutData)
      alert('About data saved successfully!')
    } catch (error) {
      console.error('Error saving about data:', error)
      alert('Failed to save about data')
    }
  }

  // Publication handlers
  const handleSavePublication = async (publication: Publication) => {
    try {
      if (publication._id || publication.id) {
        await updatePublicationMutation.mutateAsync(publication)
      } else {
        const newPublication = { ...publication, id: Date.now().toString() }
        await createPublicationMutation.mutateAsync(newPublication)
      }
      setEditingPublication(null)
    } catch (error) {
      console.error('Error saving publication:', error)
      alert('Failed to save publication')
    }
  }

  const handleDeletePublication = async (id: string) => {
    if (confirm('Are you sure you want to delete this publication?')) {
      try {
        await deletePublicationMutation.mutateAsync(id)
      } catch (error) {
        console.error('Error deleting publication:', error)
        alert('Failed to delete publication')
      }
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-2xl w-full max-w-md"
        >
          <div className="text-center mb-8">
            <Settings className="h-12 w-12 mx-auto text-blue-600 dark:text-blue-400 mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Admin Panel
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              Enter password to access admin features
            </p>
          </div>
          
          <div className="space-y-4">
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                placeholder="Enter admin password"
                className="w-full px-4 py-3 pr-12 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleLogin}
              className="w-full flex items-center justify-center px-4 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              <LogIn className="h-5 w-5 mr-2" />
              Login
            </motion.button>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-8">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">
                  Admin Dashboard
                </h1>
                <p className="text-blue-100">
                  Manage your portfolio content and settings
                </p>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsAuthenticated(false)}
                className="px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-colors"
              >
                Logout
              </motion.button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="flex space-x-8 px-6">
              {[
                { id: 'blogs', label: 'Blog Posts', icon: BookOpen },
                { id: 'about', label: 'About', icon: User },
                { id: 'publications', label: 'Publications', icon: BookOpen }
              ].map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as 'blogs' | 'about' | 'publications')}
                    className={`flex items-center py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                        : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                    }`}
                  >
                    <Icon className="h-5 w-5 mr-2" />
                    {tab.label}
                  </button>
                )
              })}
            </nav>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Blog Posts Tab */}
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
                      author: personalInfo.name,
                      publishedAt: new Date().toISOString().split('T')[0],
                      tags: [],
                      readTime: '5 min read'
                    })}
                    className="flex items-center px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Plus className="h-5 w-5 mr-2" />
                    New Post
                  </motion.button>
                </div>

                {blogsLoading ? (
                  <div className="flex justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {blogs.map((blog) => (
                      <div key={blog._id || blog.id} className="bg-gray-50 dark:bg-gray-700 p-6 rounded-xl">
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
                              onClick={() => handleDeleteBlog(blog._id || blog.id || '')}
                              className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                            >
                              <Trash2 className="h-4 w-4" />
                            </motion.button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {/* About Tab */}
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
                    onClick={handleSaveAbout}
                    disabled={updateAboutMutation.isPending}
                    className="flex items-center px-4 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
                  >
                    <Save className="h-5 w-5 mr-2" />
                    {updateAboutMutation.isPending ? 'Saving...' : 'Save Changes'}
                  </motion.button>
                </div>

                {aboutLoading ? (
                  <div className="flex justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                  </div>
                ) : aboutData ? (
                  <div className="text-center text-gray-500 dark:text-gray-400">
                    About data management interface would go here
                  </div>
                ) : (
                  <div className="text-center text-gray-500 dark:text-gray-400">
                    No about data available
                  </div>
                )}
              </motion.div>
            )}

            {/* Publications Tab */}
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
                    className="flex items-center px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Plus className="h-5 w-5 mr-2" />
                    New Publication
                  </motion.button>
                </div>

                {publicationsLoading ? (
                  <div className="flex justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                    {publications.map((publication) => (
                      <div key={publication._id || publication.id} className="bg-gray-50 dark:bg-gray-700 p-6 rounded-xl">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                          {publication.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                          {publication.authors?.join(', ') || 'No authors listed'}
                        </p>
                        <p className="text-sm text-blue-600 dark:text-blue-400 mb-2">
                          {publication.venue} ({publication.year})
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
                              onClick={() => handleDeletePublication(publication._id || publication.id || '')}
                              className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                            >
                              <Trash2 className="h-4 w-4" />
                            </motion.button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </div>
        </div>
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
                  {editingBlog._id || editingBlog.id ? 'Edit Post' : 'New Post'}
                </h3>
                <button
                  onClick={() => setEditingBlog(null)}
                  className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                  title="Close blog editor"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              <div className="p-6 space-y-6">
                <div>
                  <label htmlFor="edit-blog-title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Title
                  </label>
                  <input
                    id="edit-blog-title"
                    type="text"
                    value={editingBlog.title}
                    onChange={(e) => setEditingBlog(prev => prev ? { ...prev, title: e.target.value } : null)}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label htmlFor="edit-blog-excerpt" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Excerpt
                  </label>
                  <textarea
                    id="edit-blog-excerpt"
                    value={editingBlog.excerpt}
                    onChange={(e) => setEditingBlog(prev => prev ? { ...prev, excerpt: e.target.value } : null)}
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label htmlFor="edit-blog-content" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Content
                  </label>
                  <textarea
                    id="edit-blog-content"
                    value={editingBlog.content}
                    onChange={(e) => setEditingBlog(prev => prev ? { ...prev, content: e.target.value } : null)}
                    rows={12}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
                  />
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
                  disabled={createBlogMutation.isPending || updateBlogMutation.isPending}
                  className="flex items-center px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                >
                  <Save className="h-4 w-4 mr-2" />
                  {(createBlogMutation.isPending || updateBlogMutation.isPending) ? 'Saving...' : 'Save Post'}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Publication Editor Modal */}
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
                  {editingPublication._id || editingPublication.id ? 'Edit Publication' : 'New Publication'}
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
                  <label htmlFor="edit-publication-title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Title
                  </label>
                  <input
                    id="edit-publication-title"
                    type="text"
                    value={editingPublication.title}
                    onChange={(e) => setEditingPublication(prev => prev ? { ...prev, title: e.target.value } : null)}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label htmlFor="edit-publication-authors" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Authors (comma-separated)
                  </label>
                  <input
                    id="edit-publication-authors"
                    type="text"
                    value={editingPublication.authors?.join(', ') || ''}
                    onChange={(e) => setEditingPublication(prev => prev ? { 
                      ...prev, 
                      authors: e.target.value.split(',').map(author => author.trim()).filter(Boolean)
                    } : null)}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="edit-publication-venue" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Venue
                    </label>
                    <input
                      id="edit-publication-venue"
                      type="text"
                      value={editingPublication.venue}
                      onChange={(e) => setEditingPublication(prev => prev ? { ...prev, venue: e.target.value } : null)}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label htmlFor="edit-publication-year" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Year
                    </label>
                    <input
                      id="edit-publication-year"
                      type="text"
                      value={editingPublication.year}
                      onChange={(e) => setEditingPublication(prev => prev ? { ...prev, year: e.target.value } : null)}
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
                  disabled={createPublicationMutation.isPending || updatePublicationMutation.isPending}
                  className="flex items-center px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                >
                  <Save className="h-4 w-4 mr-2" />
                  {(createPublicationMutation.isPending || updatePublicationMutation.isPending) ? 'Saving...' : 'Save Publication'}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
