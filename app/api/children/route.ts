import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db/prisma'

// GET /api/children - List all children for a user
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')

    if (!userId) {
      return NextResponse.json({ error: 'User ID required' }, { status: 400 })
    }

    const children = await prisma.child.findMany({
      where: { userId },
      orderBy: { createdAt: 'asc' },
    })

    return NextResponse.json(children)
  } catch (error) {
    console.error('Error fetching children:', error)
    return NextResponse.json({ error: 'Failed to fetch children' }, { status: 500 })
  }
}

// POST /api/children - Create a new child
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, name, birthDate, gender } = body

    if (!userId || !name || !birthDate) {
      return NextResponse.json(
        { error: 'userId, name, and birthDate are required' },
        { status: 400 }
      )
    }

    const child = await prisma.child.create({
      data: {
        userId,
        name,
        birthDate: new Date(birthDate),
        gender,
      },
    })

    return NextResponse.json(child, { status: 201 })
  } catch (error) {
    console.error('Error creating child:', error)
    return NextResponse.json({ error: 'Failed to create child' }, { status: 500 })
  }
}
