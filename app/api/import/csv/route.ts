import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db/prisma'
import { parseHuckleberryCSV } from '@/lib/csv/huckleberry-parser'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File
    const userId = formData.get('userId') as string

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    if (!userId) {
      return NextResponse.json({ error: 'User ID required' }, { status: 400 })
    }

    // Read file content
    const csvContent = await file.text()

    // Parse CSV
    const activities = parseHuckleberryCSV(csvContent)

    if (activities.length === 0) {
      return NextResponse.json({ error: 'No valid activities found in CSV' }, { status: 400 })
    }

    // Group activities by child name
    const childrenMap = new Map<string, typeof activities>()
    for (const activity of activities) {
      const existing = childrenMap.get(activity.childName) || []
      existing.push(activity)
      childrenMap.set(activity.childName, existing)
    }

    // Process each child
    const results = []
    for (const [childName, childActivities] of childrenMap.entries()) {
      // Find or create child
      let child = await prisma.child.findFirst({
        where: {
          userId,
          name: childName,
        },
      })

      if (!child) {
        // Infer birth date from activities (oldest activity should be close to birth)
        const oldestActivity = childActivities.reduce((oldest, current) =>
          current.startTime < oldest.startTime ? current : oldest
        )

        child = await prisma.child.create({
          data: {
            userId,
            name: childName,
            birthDate: oldestActivity.startTime, // Approximation
          },
        })
      }

      // Import activities for this child
      const importedActivities = await prisma.activity.createMany({
        data: childActivities.map((activity) => ({
          childId: child!.id,
          activityType: activity.activityType,
          startTime: activity.startTime,
          endTime: activity.endTime,
          duration: activity.duration,
          metadata: activity.metadata,
          notes: activity.notes,
        })),
        skipDuplicates: true,
      })

      results.push({
        childId: child.id,
        childName: child.name,
        activitiesImported: importedActivities.count,
      })
    }

    return NextResponse.json({
      success: true,
      message: `Imported ${activities.length} activities for ${childrenMap.size} child(ren)`,
      results,
    })
  } catch (error) {
    console.error('CSV import error:', error)
    return NextResponse.json(
      {
        error: 'Failed to import CSV',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}
