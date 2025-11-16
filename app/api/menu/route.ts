import { NextResponse } from 'next/server'
import { mockMenuItems } from '@/lib/mock-data'

export async function GET() {
  return NextResponse.json(mockMenuItems)
}

export async function POST(request: Request) {
  const item = await request.json()
  
  // In production, this would save to database
  const newItem = {
    ...item,
    id: `item${Date.now()}`,
  }
  
  return NextResponse.json(newItem, { status: 201 })
}
