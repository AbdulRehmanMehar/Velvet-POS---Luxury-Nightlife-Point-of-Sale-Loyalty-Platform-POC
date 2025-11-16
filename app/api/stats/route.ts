import { NextResponse } from 'next/server'
import { mockStats } from '@/lib/mock-data'

export async function GET() {
  // In production, this would calculate real-time stats from database
  return NextResponse.json(mockStats)
}
