'use client'

import { useEffect } from 'react'
import { ResearchSection } from '@/components/sections/research-section'
import { usePublications, useAbout } from '@/hooks/useApi'

export default function ResearchPage() {
  // Fetch data automatically when component mounts
  const { data: publications, isLoading: publicationsLoading, error: publicationsError } = usePublications()
  const { data: aboutData, isLoading: aboutLoading, error: aboutError } = useAbout()

  const isLoading = publicationsLoading || aboutLoading
  const error = publicationsError || aboutError

  useEffect(() => {
    console.log('Research page mounted - hooks should trigger automatically')
  }, [])

  useEffect(() => {
    // Log data fetch status for debugging
    console.log('Research page data status:', {
      publications: publications?.length || 0,
      aboutData: !!aboutData,
      publicationsLoading,
      aboutLoading,
      publicationsError: publicationsError?.message,
      aboutError: aboutError?.message,
      isLoading,
      hasError: !!error
    })
  }, [publications, aboutData, publicationsLoading, aboutLoading, publicationsError, aboutError, isLoading, error])

  return (
    <div className="w-full pt-8 min-h-screen bg-white dark:bg-transparent">
      {isLoading && (
        <div className="fixed top-4 right-4 z-50 bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg">
          <div className="flex items-center space-x-2">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            <span>Loading research data...</span>
          </div>
        </div>
      )}
      
      {error && (
        <div className="fixed top-4 right-4 z-50 bg-red-600 text-white px-4 py-2 rounded-lg shadow-lg">
          <div className="flex items-center space-x-2">
            <span>⚠️ Error loading data</span>
          </div>
        </div>
      )}
      
      <ResearchSection 
        publications={publications}
        aboutData={aboutData}
        isLoading={isLoading}
        error={error}
      />
    </div>
  )
}
