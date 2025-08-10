'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { 
  Calendar, 
  Clock, 
  User, 
  ArrowLeft,
  Share2,
  Heart,
  MessageCircle
} from 'lucide-react'
import { defaultBlogs } from '@/data/portfolio-data'
import { formatDate } from '@/lib/utils'

interface BlogPostProps {
  params: {
    blogId: string
  }
}

export default function BlogPost({ params }: BlogPostProps) {
  const post = defaultBlogs.find(blog => blog.id === params.blogId)
  
  if (!post) {
    notFound()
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

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            {/* Back Button */}
            <motion.div variants={itemVariants} className="mb-8">
              <Link 
                href="/blog"
                className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Blog
              </Link>
            </motion.div>

            {/* Article Header */}
            <motion.article variants={itemVariants}>
              <div className="mb-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map((tag) => (
                    <span 
                      key={tag}
                      className="px-3 py-1 text-sm font-medium bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                  {post.title}
                </h1>
                
                <div className="flex flex-wrap items-center gap-6 text-gray-600 dark:text-gray-300">
                  <div className="flex items-center">
                    <User className="h-5 w-5 mr-2" />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-5 w-5 mr-2" />
                    <span>{formatDate(post.publishedAt)}</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-5 w-5 mr-2" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </div>

              {/* Featured Image */}
              <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden mb-8">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-8xl">🧠</div>
                </div>
              </div>
            </motion.article>
          </motion.div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Main Content */}
              <motion.div variants={itemVariants} className="lg:col-span-3">
                <div className="prose prose-lg dark:prose-invert max-w-none">
                  <div className="glass-effect p-8 rounded-2xl">
                    <div 
                      className="text-gray-700 dark:text-gray-300 leading-relaxed"
                      dangerouslySetInnerHTML={{ 
                        __html: post.content.replace(/\n/g, '<br />').replace(/## /g, '<h2 class="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">').replace(/# /g, '<h1 class="text-3xl font-bold text-gray-900 dark:text-white mt-8 mb-6">') 
                      }}
                    />
                  </div>
                </div>

                {/* Engagement Section */}
                <motion.div 
                  variants={itemVariants}
                  className="mt-12 glass-effect p-6 rounded-2xl"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-6">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 hover:text-red-500 dark:hover:text-red-400 transition-colors"
                      >
                        <Heart className="h-5 w-5" />
                        <span>Like</span>
                      </motion.button>
                      
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
                      >
                        <MessageCircle className="h-5 w-5" />
                        <span>Comment</span>
                      </motion.button>
                    </div>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 hover:text-green-500 dark:hover:text-green-400 transition-colors"
                    >
                      <Share2 className="h-5 w-5" />
                      <span>Share</span>
                    </motion.button>
                  </div>
                </motion.div>
              </motion.div>

              {/* Sidebar */}
              <motion.div variants={itemVariants} className="lg:col-span-1">
                <div className="sticky top-24 space-y-6">
                  {/* Author Card */}
                  <div className="glass-effect p-6 rounded-2xl">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      About the Author
                    </h3>
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg mr-4">
                        {post.author.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {post.author}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          Research Assistant
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Passionate about AI research and healthcare technology innovation.
                    </p>
                  </div>

                  {/* Related Posts */}
                  <div className="glass-effect p-6 rounded-2xl">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Related Posts
                    </h3>
                    <div className="space-y-4">
                      {defaultBlogs
                        .filter(blog => blog.id !== post.id)
                        .slice(0, 2)
                        .map((relatedPost) => (
                        <Link 
                          key={relatedPost.id}
                          href={`/blog/${relatedPost.id}`}
                          className="block p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                        >
                          <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2 line-clamp-2">
                            {relatedPost.title}
                          </h4>
                          <p className="text-xs text-gray-600 dark:text-gray-300">
                            {relatedPost.readTime}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="glass-effect p-6 rounded-2xl">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Tags
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {post.tags.map((tag) => (
                        <span 
                          key={tag}
                          className="px-3 py-1 text-xs font-medium bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400 rounded-full hover:bg-blue-200 dark:hover:bg-blue-900/40 transition-colors cursor-pointer"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Comments Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.h2 
              variants={itemVariants}
              className="text-2xl font-bold text-gray-900 dark:text-white mb-8"
            >
              Comments
            </motion.h2>
            
            <motion.div 
              variants={itemVariants}
              className="glass-effect p-8 rounded-2xl text-center"
            >
              <MessageCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Be the first to comment on this article
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-blue-600 dark:bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 dark:hover:bg-blue-700 transition-colors"
              >
                Start Discussion
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
