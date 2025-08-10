import { defaultBlogs, education, researchExperience, publications as defaultPublications } from '@/data/portfolio-data'

export interface BlogPost {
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

export interface AboutData {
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

// In a real application, you would use a database
// For this demo, we'll use localStorage for simplicity
export class DataManager {
  private static BLOG_KEY = 'portfolio_blogs'
  private static PORTFOLIO_KEY = 'portfolio_data'
  private static ABOUT_KEY = 'about_data'
  private static PUBLICATIONS_KEY = 'publications_data'

  static getBlogs(): BlogPost[] {
    if (typeof window === 'undefined') return defaultBlogs
    
    const stored = localStorage.getItem(this.BLOG_KEY)
    return stored ? JSON.parse(stored) : defaultBlogs
  }

  static saveBlog(blog: BlogPost) {
    if (typeof window === 'undefined') return
    
    const blogs = this.getBlogs()
    const existingIndex = blogs.findIndex((b: BlogPost) => b.id === blog.id)
    
    if (existingIndex >= 0) {
      blogs[existingIndex] = blog
    } else {
      blogs.push({ ...blog, id: Date.now().toString() })
    }
    
    localStorage.setItem(this.BLOG_KEY, JSON.stringify(blogs))
  }

  static deleteBlog(id: string) {
    if (typeof window === 'undefined') return
    
    const blogs = this.getBlogs().filter((b: BlogPost) => b.id !== id)
    localStorage.setItem(this.BLOG_KEY, JSON.stringify(blogs))
  }

  static getPortfolioData(): Record<string, unknown> | null {
    if (typeof window === 'undefined') return null
    
    const stored = localStorage.getItem(this.PORTFOLIO_KEY)
    return stored ? JSON.parse(stored) : null
  }

  static savePortfolioData(data: Record<string, unknown>) {
    if (typeof window === 'undefined') return
    
    localStorage.setItem(this.PORTFOLIO_KEY, JSON.stringify(data))
  }

  // About Data Methods
  static getAboutData(): AboutData {
    if (typeof window === 'undefined') {
      return {
        education,
        researchExperience,
        achievements: [
          "Dean's List - Fall 2023",
          "Research Excellence Award - 2024",
          "Best Paper Award - IEEE TENCON 2024"
        ],
        skills: {
          technical: ["Python", "TensorFlow", "PyTorch", "JavaScript", "React", "Next.js"],
          research: ["Machine Learning", "Deep Learning", "Computer Vision", "Data Analysis"],
          tools: ["Git", "Docker", "Jupyter", "MATLAB", "R"]
        }
      }
    }
    
    const stored = localStorage.getItem(this.ABOUT_KEY)
    if (stored) {
      return JSON.parse(stored)
    }
    
    // Return default data if nothing stored
    const defaultAbout = {
      education,
      researchExperience,
      achievements: [
        "Dean's List - Fall 2023",
        "Research Excellence Award - 2024",
        "Best Paper Award - IEEE TENCON 2024"
      ],
      skills: {
        technical: ["Python", "TensorFlow", "PyTorch", "JavaScript", "React", "Next.js"],
        research: ["Machine Learning", "Deep Learning", "Computer Vision", "Data Analysis"],
        tools: ["Git", "Docker", "Jupyter", "MATLAB", "R"]
      }
    }
    
    this.saveAboutData(defaultAbout)
    return defaultAbout
  }

  static saveAboutData(data: AboutData) {
    if (typeof window === 'undefined') return
    
    localStorage.setItem(this.ABOUT_KEY, JSON.stringify(data))
  }

  // Publications Data Methods
  static getPublications(): Publication[] {
    if (typeof window === 'undefined') return defaultPublications
    
    const stored = localStorage.getItem(this.PUBLICATIONS_KEY)
    return stored ? JSON.parse(stored) : defaultPublications
  }

  static savePublication(publication: Publication) {
    if (typeof window === 'undefined') return
    
    const publications = this.getPublications()
    const existingIndex = publications.findIndex((p: Publication) => p.id === publication.id)
    
    if (existingIndex >= 0) {
      publications[existingIndex] = publication
    } else {
      publications.push({ ...publication, id: Date.now().toString() })
    }
    
    localStorage.setItem(this.PUBLICATIONS_KEY, JSON.stringify(publications))
  }

  static deletePublication(id: string) {
    if (typeof window === 'undefined') return
    
    const publications = this.getPublications().filter((p: Publication) => p.id !== id)
    localStorage.setItem(this.PUBLICATIONS_KEY, JSON.stringify(publications))
  }
}
