import { NextResponse } from 'next/server'
import { mockOrders } from '@/lib/mock-data'

export async function GET() {
  return NextResponse.json(mockOrders)
}

export async function POST(request: Request) {
  const order = await request.json()
  
  // In production, this would save to database
  const newOrder = {
    ...order,
    id: `ord${Date.now()}`,
    timestamp: new Date(),
    status: 'completed' as const,
  }
  
  return NextResponse.json(newOrder, { status: 201 })
}
