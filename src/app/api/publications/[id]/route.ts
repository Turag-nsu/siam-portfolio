import { NextRequest, NextResponse } from 'next/server'
import connectDB, { Publication } from '@/lib/models'

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB()
    const body = await request.json()
    
    const publication = await Publication.findByIdAndUpdate(
      params.id,
      body,
      { new: true, runValidators: true }
    )
    
    if (!publication) {
      return NextResponse.json(
        { success: false, error: 'Publication not found' },
        { status: 404 }
      )
    }
    
    // Trigger revalidation
    await fetch(`${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/api/revalidate?secret=${process.env.REVALIDATION_TOKEN}&path=/publications`, {
      method: 'POST'
    })
    
    return NextResponse.json({
      success: true,
      data: publication
    })
  } catch (error) {
    console.error('Error updating publication:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update publication' },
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
    const publication = await Publication.findByIdAndDelete(params.id)
    
    if (!publication) {
      return NextResponse.json(
        { success: false, error: 'Publication not found' },
        { status: 404 }
      )
    }
    
    // Trigger revalidation
    await fetch(`${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/api/revalidate?secret=${process.env.REVALIDATION_TOKEN}&path=/publications`, {
      method: 'POST'
    })
    
    return NextResponse.json({
      success: true,
      message: 'Publication deleted successfully'
    })
  } catch (error) {
    console.error('Error deleting publication:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete publication' },
      { status: 500 }
    )
  }
}
