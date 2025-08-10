import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'

// Types
export interface BlogPost {
  _id?: string
  id?: string
  title: string
  excerpt: string
  content: string
  author: string
  publishedAt: string
  tags: string[]
  image?: string
  readTime: string
}

export interface AboutData {
  _id?: string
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

export interface Publication {
  _id?: string
  id?: string
  title: string
  authors?: string[]
  venue: string
  year: string
  type: 'journal' | 'conference' | 'workshop' | 'preprint'
  doi?: string
  abstract?: string
  keywords?: string[]
  status: string
}

// API functions
const api = {
  // Blogs
  getBlogs: async (): Promise<BlogPost[]> => {
    const response = await fetch('/api/blogs')
    const data = await response.json()
    if (!data.success) throw new Error(data.error)
    return data.data
  },

  createBlog: async (blog: Omit<BlogPost, '_id' | 'id'>): Promise<BlogPost> => {
    const response = await fetch('/api/blogs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(blog)
    })
    const data = await response.json()
    if (!data.success) throw new Error(data.error)
    return data.data
  },

  updateBlog: async (blog: BlogPost): Promise<BlogPost> => {
    const id = blog._id || blog.id
    const response = await fetch(`/api/blogs/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(blog)
    })
    const data = await response.json()
    if (!data.success) throw new Error(data.error)
    return data.data
  },

  deleteBlog: async (id: string): Promise<void> => {
    const response = await fetch(`/api/blogs/${id}`, {
      method: 'DELETE'
    })
    const data = await response.json()
    if (!data.success) throw new Error(data.error)
  },

  // About
  getAbout: async (): Promise<AboutData> => {
    console.log('API: Fetching about data...')
    const response = await fetch('/api/about')
    const data = await response.json()
    if (!data.success) throw new Error(data.error)
    console.log('API: About data fetched successfully:', !!data.data)
    return data.data
  },

  updateAbout: async (aboutData: AboutData): Promise<AboutData> => {
    const response = await fetch('/api/about', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(aboutData)
    })
    const data = await response.json()
    if (!data.success) throw new Error(data.error)
    return data.data
  },

  // Publications
  getPublications: async (): Promise<Publication[]> => {
    console.log('API: Fetching publications...')
    const response = await fetch('/api/publications')
    const data = await response.json()
    if (!data.success) throw new Error(data.error)
    console.log('API: Publications fetched successfully:', data.data?.length || 0, 'items')
    return data.data
  },

  createPublication: async (publication: Omit<Publication, '_id' | 'id'>): Promise<Publication> => {
    const response = await fetch('/api/publications', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(publication)
    })
    const data = await response.json()
    if (!data.success) throw new Error(data.error)
    return data.data
  },

  updatePublication: async (publication: Publication): Promise<Publication> => {
    const id = publication._id || publication.id
    const response = await fetch(`/api/publications/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(publication)
    })
    const data = await response.json()
    if (!data.success) throw new Error(data.error)
    return data.data
  },

  deletePublication: async (id: string): Promise<void> => {
    const response = await fetch(`/api/publications/${id}`, {
      method: 'DELETE'
    })
    const data = await response.json()
    if (!data.success) throw new Error(data.error)
  }
}

// React Query hooks
export const useBlogs = () => {
  return useQuery({
    queryKey: ['blogs'],
    queryFn: api.getBlogs,
    staleTime: 1000 * 60 * 60, // 1 hour
    gcTime: 1000 * 60 * 60 * 2, // 2 hours (was cacheTime)
  })
}

export const useCreateBlog = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: api.createBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] })
    },
  })
}

export const useUpdateBlog = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: api.updateBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] })
    },
  })
}

export const useDeleteBlog = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: api.deleteBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] })
    },
  })
}

export const useAbout = () => {
  return useQuery({
    queryKey: ['about'],
    queryFn: api.getAbout,
    staleTime: 1000 * 60 * 60, // 1 hour
    gcTime: 1000 * 60 * 60 * 2, // 2 hours
    refetchOnMount: 'always',
    refetchOnWindowFocus: false,
    refetchOnReconnect: true,
    retry: 3,
    enabled: true,
  })
}

export const useUpdateAbout = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: api.updateAbout,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['about'] })
    },
  })
}

export const usePublications = () => {
  return useQuery({
    queryKey: ['publications'],
    queryFn: api.getPublications,
    staleTime: 1000 * 60 * 60, // 1 hour
    gcTime: 1000 * 60 * 60 * 2, // 2 hours
    refetchOnMount: 'always',
    refetchOnWindowFocus: false,
    refetchOnReconnect: true,
    retry: 3,
    enabled: true,
  })
}

export const useCreatePublication = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: api.createPublication,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['publications'] })
    },
  })
}

export const useUpdatePublication = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: api.updatePublication,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['publications'] })
    },
  })
}

export const useDeletePublication = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: api.deletePublication,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['publications'] })
    },
  })
}
