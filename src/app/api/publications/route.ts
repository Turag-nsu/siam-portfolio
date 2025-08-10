import { NextRequest, NextResponse } from 'next/server'
import connectDB, { Publication } from '@/lib/models'

export async function GET() {
  try {
    await connectDB()
    const publications = await Publication.find({}).sort({ year: -1, createdAt: -1 })
    
    return NextResponse.json({
      success: true,
      data: publications
    })
  } catch (error) {
    console.error('Error fetching publications:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch publications' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB()
    const body = await request.json()
    
    const publication = new Publication(body)
    await publication.save()
    
    // Trigger revalidation
    await fetch(`${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/api/revalidate?secret=${process.env.REVALIDATION_TOKEN}&path=/publications`, {
      method: 'POST'
    })
    
    return NextResponse.json({
      success: true,
      data: publication
    })
  } catch (error) {
    console.error('Error creating publication:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create publication' },
      { status: 500 }
    )
  }
}
