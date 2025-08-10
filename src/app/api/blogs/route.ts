import { NextRequest, NextResponse } from 'next/server'
import connectDB, { BlogPost } from '@/lib/models'

export async function GET() {
  try {
    await connectDB()
    const blogs = await BlogPost.find({}).sort({ createdAt: -1 })
    
    return NextResponse.json({
      success: true,
      data: blogs
    })
  } catch (error) {
    console.error('Error fetching blogs:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch blogs' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB()
    const body = await request.json()
    
    const blog = new BlogPost(body)
    await blog.save()
    
    // Trigger revalidation
    await fetch(`${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/api/revalidate?secret=${process.env.REVALIDATION_TOKEN}&path=/`, {
      method: 'POST'
    })
    
    return NextResponse.json({
      success: true,
      data: blog
    })
  } catch (error) {
    console.error('Error creating blog:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create blog' },
      { status: 500 }
    )
  }
}
