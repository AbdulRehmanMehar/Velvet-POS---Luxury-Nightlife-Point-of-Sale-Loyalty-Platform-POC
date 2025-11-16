import { NextResponse } from 'next/server'
import { mockCustomers } from '@/lib/mock-data'

export async function GET() {
  return NextResponse.json(mockCustomers)
}

export async function POST(request: Request) {
  const customer = await request.json()
  
  // In production, this would save to database
  const newCustomer = {
    ...customer,
    id: `c${Date.now()}`,
    loyaltyPoints: 0,
    totalSpent: 0,
    visits: 0,
  }
  
  return NextResponse.json(newCustomer, { status: 201 })
}
