import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db/prisma'
import { analyzePediatricHealth } from '@/lib/ai/pediatric-analysis'
import { analyzeParentalWellbeing } from '@/lib/ai/parental-wellbeing'
import { compareTwins } from '@/lib/ai/twin-comparison'
import { getDateRange } from '@/lib/utils/date'

// POST /api/analysis - Generate AI analysis
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, childIds, analysisType = 'DAILY', days = 7 } = body

    if (!userId || !childIds || childIds.length === 0) {
      return NextResponse.json({ error: 'userId and childIds are required' }, { status: 400 })
    }

    const dateRange = getDateRange(days)

    // Fetch children
    const children = await prisma.child.findMany({
      where: {
        id: { in: childIds },
        userId,
      },
    })

    if (children.length === 0) {
      return NextResponse.json({ error: 'No children found' }, { status: 404 })
    }

    // Fetch activities for all children
    const allActivities = await prisma.activity.findMany({
      where: {
        childId: { in: childIds },
        startTime: {
          gte: dateRange.start,
          lte: dateRange.end,
        },
      },
      orderBy: { startTime: 'asc' },
    })

    let insights: any = {}
    let recommendations: string[] = []
    let parentalWellbeingIndicators: any = null

    // If single child analysis
    if (childIds.length === 1) {
      const child = children[0]
      const activities = allActivities.filter((a) => a.childId === child.id)

      // Pediatric health analysis
      insights = await analyzePediatricHealth(child, activities, dateRange)
      recommendations = insights.activityRecommendations || []

      // Parental wellbeing analysis
      parentalWellbeingIndicators = await analyzeParentalWellbeing(activities, dateRange)
    }
    // Twin comparison
    else if (childIds.length === 2) {
      const [childA, childB] = children
      const activitiesA = allActivities.filter((a) => a.childId === childA.id)
      const activitiesB = allActivities.filter((a) => a.childId === childB.id)

      insights = await compareTwins(childA, childB, activitiesA, activitiesB, dateRange)
      recommendations = insights.synchronizationOpportunities || []

      // Parental wellbeing for combined care
      parentalWellbeingIndicators = await analyzeParentalWellbeing(allActivities, dateRange)
    } else {
      return NextResponse.json(
        { error: 'Analysis supports 1 or 2 children only' },
        { status: 400 }
      )
    }

    // Save analysis to database
    const analysis = await prisma.analysis.create({
      data: {
        userId,
        analysisType,
        childIds,
        insights,
        recommendations,
        parentalWellbeingIndicators,
      },
    })

    return NextResponse.json(analysis, { status: 201 })
  } catch (error) {
    console.error('Analysis error:', error)
    return NextResponse.json(
      {
        error: 'Failed to generate analysis',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}

// GET /api/analysis - Get historical analyses
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')
    const limit = parseInt(searchParams.get('limit') || '10')

    if (!userId) {
      return NextResponse.json({ error: 'userId is required' }, { status: 400 })
    }

    const analyses = await prisma.analysis.findMany({
      where: { userId },
      orderBy: { analysisDate: 'desc' },
      take: limit,
    })

    return NextResponse.json(analyses)
  } catch (error) {
    console.error('Error fetching analyses:', error)
    return NextResponse.json({ error: 'Failed to fetch analyses' }, { status: 500 })
  }
}
