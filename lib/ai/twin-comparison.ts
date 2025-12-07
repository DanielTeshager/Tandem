import { Activity, Child } from '@prisma/client'
import { generateStructuredAnalysis } from './claude-client'
import type { TwinComparison } from '@/lib/types/ai-analysis'
import { format } from 'date-fns'

export async function compareTwins(
  childA: Child,
  childB: Child,
  activitiesA: Activity[],
  activitiesB: Activity[],
  dateRange: { start: Date; end: Date }
): Promise<TwinComparison> {
  // Organize data by type for each child
  const summarizeActivities = (activities: Activity[]) => {
    const byType: Record<string, any[]> = {}

    activities.forEach((a) => {
      if (!byType[a.activityType]) {
        byType[a.activityType] = []
      }

      byType[a.activityType].push({
        time: format(a.startTime, 'HH:mm'),
        duration: a.duration,
        metadata: a.metadata,
      })
    })

    return {
      feeding: {
        count: byType.FEED?.length || 0,
        samples: byType.FEED?.slice(0, 5) || [],
      },
      diaper: {
        count: byType.DIAPER?.length || 0,
        samples: byType.DIAPER?.slice(0, 5) || [],
      },
      sleep: {
        count: byType.SLEEP?.length || 0,
        totalMinutes: byType.SLEEP?.reduce((sum, s) => sum + (s.duration || 0), 0) || 0,
        samples: byType.SLEEP?.slice(0, 5) || [],
      },
    }
  }

  const summaryA = summarizeActivities(activitiesA)
  const summaryB = summarizeActivities(activitiesB)

  const systemPrompt = `You are a twin care specialist. You analyze care patterns for twins to identify:
1. How their needs differ
2. Opportunities to synchronize their schedules
3. Which twin needs more attention in specific areas
4. Similarities in development and patterns

Always provide your response as valid JSON.`

  const prompt = `Compare the care patterns for these twins and provide insights.

Date Range: ${format(dateRange.start, 'MMM d, yyyy')} to ${format(dateRange.end, 'MMM d, yyyy')}

CHILD A: ${childA.name}
Total activities: ${activitiesA.length}
- Feedings: ${summaryA.feeding.count}
- Diapers: ${summaryA.diaper.count}
- Sleep sessions: ${summaryA.sleep.count} (${Math.round(summaryA.sleep.totalMinutes / 60)} hours total)

Sample feeding times: ${summaryA.feeding.samples.map((f) => f.time).join(', ')}
Sample sleep durations: ${summaryA.sleep.samples.map((s) => `${s.duration}min`).join(', ')}

CHILD B: ${childB.name}
Total activities: ${activitiesB.length}
- Feedings: ${summaryB.feeding.count}
- Diapers: ${summaryB.diaper.count}
- Sleep sessions: ${summaryB.sleep.count} (${Math.round(summaryB.sleep.totalMinutes / 60)} hours total)

Sample feeding times: ${summaryB.feeding.samples.map((f) => f.time).join(', ')}
Sample sleep durations: ${summaryB.sleep.samples.map((s) => `${s.duration}min`).join(', ')}

Provide your analysis in the following JSON structure:
{
  "childAId": "${childA.id}",
  "childBId": "${childB.id}",
  "similarities": [
    "<array of similar patterns or behaviors>"
  ],
  "differences": [
    "<array of key differences in needs or patterns>"
  ],
  "attentionNeeds": [
    {
      "childId": "<child id who needs attention>",
      "areas": ["<array of specific areas needing focus, e.g., 'More frequent feeding', 'Sleep training'>"]
    }
  ],
  "synchronizationOpportunities": [
    "<array of suggestions for coordinating schedules, e.g., 'Wake both for 3 AM feed to sync schedules'>"
  ]
}

Focus on:
1. Feeding frequency and patterns
2. Sleep duration and quality
3. Overall care burden differences
4. Practical synchronization strategies
5. Which twin might need more support in which areas`

  return await generateStructuredAnalysis<TwinComparison>(prompt, systemPrompt)
}
