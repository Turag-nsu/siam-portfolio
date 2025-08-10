import { NextRequest, NextResponse } from 'next/server'
import connectDB, { AboutData } from '@/lib/models'

export async function GET() {
  try {
    await connectDB()
    let aboutData = await AboutData.findOne()
    
    // If no data exists, create default data
    if (!aboutData) {
      aboutData = new AboutData({
        education: {
          degree: 'Master of Science in Computer Science',
          university: 'University of Technology',
          period: '2020-2022',
          details: 'Specialized in Machine Learning and Data Science with focus on deep learning algorithms.'
        },
        researchExperience: {
          position: 'Research Assistant',
          lab: 'AI Research Lab',
          supervisor: 'Dr. Jane Smith',
          focusAreas: ['Machine Learning', 'Natural Language Processing', 'Computer Vision']
        },
        achievements: [
          'Published 5 research papers in top-tier conferences',
          'Winner of Best Paper Award at ICML 2023',
          'Google Summer of Code Participant'
        ],
        skills: {
          technical: ['Python', 'JavaScript', 'React', 'Node.js', 'MongoDB'],
          research: ['Machine Learning', 'Deep Learning', 'Statistical Analysis'],
          tools: ['TensorFlow', 'PyTorch', 'Git', 'Docker', 'AWS']
        }
      })
      await aboutData.save()
    }
    
    return NextResponse.json({
      success: true,
      data: aboutData
    })
  } catch (error) {
    console.error('Error fetching about data:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch about data' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    await connectDB()
    const body = await request.json()
    
    let aboutData = await AboutData.findOne()
    
    if (!aboutData) {
      aboutData = new AboutData(body)
    } else {
      Object.assign(aboutData, body)
    }
    
    await aboutData.save()
    
    // Trigger revalidation
    await fetch(`${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/api/revalidate?secret=${process.env.REVALIDATION_TOKEN}&path=/about`, {
      method: 'POST'
    })
    
    return NextResponse.json({
      success: true,
      data: aboutData
    })
  } catch (error) {
    console.error('Error updating about data:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update about data' },
      { status: 500 }
    )
  }
}
