import { NextRequest, NextResponse } from 'next/server'
import connectDB, { BlogPost } from '@/lib/models'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB()
    const blog = await BlogPost.findById(params.id)
    
    if (!blog) {
      return NextResponse.json(
        { success: false, error: 'Blog not found' },
        { status: 404 }
      )
    }
    
    return NextResponse.json({
      success: true,
      data: blog
    })
  } catch (error) {
    console.error('Error fetching blog:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch blog' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB()
    const body = await request.json()
    
    const blog = await BlogPost.findByIdAndUpdate(
      params.id,
      body,
      { new: true, runValidators: true }
    )
    
    if (!blog) {
      return NextResponse.json(
        { success: false, error: 'Blog not found' },
        { status: 404 }
      )
    }
    
    // Trigger revalidation
    await fetch(`${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/api/revalidate?secret=${process.env.REVALIDATION_TOKEN}&path=/`, {
      method: 'POST'
    })
    
    return NextResponse.json({
      success: true,
      data: blog
    })
  } catch (error) {
    console.error('Error updating blog:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update blog' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB()
    const blog = await BlogPost.findByIdAndDelete(params.id)
    
    if (!blog) {
      return NextResponse.json(
        { success: false, error: 'Blog not found' },
        { status: 404 }
      )
    }
    
    // Trigger revalidation
    await fetch(`${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/api/revalidate?secret=${process.env.REVALIDATION_TOKEN}&path=/`, {
      method: 'POST'
    })
    
    return NextResponse.json({
      success: true,
      message: 'Blog deleted successfully'
    })
  } catch (error) {
    console.error('Error deleting blog:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete blog' },
      { status: 500 }
    )
  }
}
