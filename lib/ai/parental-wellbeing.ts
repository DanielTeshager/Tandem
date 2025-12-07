import { Activity } from '@prisma/client'
import { generateStructuredAnalysis } from './claude-client'
import type { ParentalWellbeingIndicators } from '@/lib/types/ai-analysis'
import { format, isAfter, isBefore, parseISO } from 'date-fns'

export async function analyzeParentalWellbeing(
  activities: Activity[],
  dateRange: { start: Date; end: Date }
): Promise<ParentalWellbeingIndicators> {
  // Calculate key metrics
  const nightFeeds = activities.filter((a) => {
    if (a.activityType !== 'FEED') return false
    const hour = a.startTime.getHours()
    return hour >= 22 || hour <= 6 // 10 PM to 6 AM
  })

  const allFeeds = activities.filter((a) => a.activityType === 'FEED')
  const sleepActivities = activities.filter((a) => a.activityType === 'SLEEP')

  // Calculate feeding intervals
  const feedingIntervals: number[] = []
  const sortedFeeds = [...allFeeds].sort((a, b) => a.startTime.getTime() - b.startTime.getTime())
  for (let i = 1; i < sortedFeeds.length; i++) {
    const intervalHours =
      (sortedFeeds[i].startTime.getTime() - sortedFeeds[i - 1].startTime.getTime()) / (1000 * 60 * 60)
    feedingIntervals.push(intervalHours)
  }

  // Check for pattern disruptions (large gaps in logging)
  const allActivities = [...activities].sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime())
  const loggingGaps: number[] = []
  for (let i = 1; i < allActivities.length; i++) {
    const gapHours =
      (allActivities[i].createdAt.getTime() - allActivities[i - 1].createdAt.getTime()) / (1000 * 60 * 60)
    if (gapHours > 8) {
      // More than 8 hours between logs
      loggingGaps.push(gapHours)
    }
  }

  const systemPrompt = `You are a parental wellbeing analyst. You analyze baby care patterns to infer parent stress, sleep deprivation, and support needs.
Your goal is to provide compassionate, evidence-based insights about parental wellbeing based on caregiving patterns.
Always provide your response as valid JSON.`

  const prompt = `Analyze the following caregiving patterns to assess parental wellbeing indicators.

Date Range: ${format(dateRange.start, 'MMM d, yyyy')} to ${format(dateRange.end, 'MMM d, yyyy')}

KEY METRICS:
- Total night feeds (10 PM - 6 AM): ${nightFeeds.length}
- Total feeds: ${allFeeds.length}
- Average feeding interval: ${feedingIntervals.length > 0 ? (feedingIntervals.reduce((a, b) => a + b, 0) / feedingIntervals.length).toFixed(1) : 'N/A'} hours
- Number of logging gaps > 8 hours: ${loggingGaps.length}
- Total sleep sessions logged: ${sleepActivities.length}

NIGHT FEEDING PATTERN:
${nightFeeds.map((f) => format(f.startTime, 'yyyy-MM-dd HH:mm')).join('\n')}

FEEDING INTERVALS (hours between feeds):
${feedingIntervals.map((i) => i.toFixed(1)).join(', ')}

LOGGING GAPS (hours):
${loggingGaps.map((g) => g.toFixed(1)).join(', ')}

Provide your analysis in the following JSON structure:
{
  "sleepDisruptionScore": <0-10, where 10 is severely disrupted>,
  "feedingBurdenScore": <0-10, where 10 is extremely high burden>,
  "schedulePredictabilityIndex": <0-10, where 10 is highly predictable>,
  "stressIndicators": [
    "<array of observed stress patterns, e.g., 'Frequent night wakings', 'Irregular feeding schedule'>"
  ],
  "recommendations": [
    "<array of specific, actionable recommendations for parental support>"
  ]
}

Scoring guidelines:
- Sleep Disruption: 0-3 = minimal, 4-6 = moderate, 7-10 = severe (based on night feed frequency)
- Feeding Burden: Consider frequency, duration, and nighttime feeds
- Predictability: Higher score for consistent intervals and patterns
- Stress Indicators: Look for irregular patterns, logging gaps, clustering of activities

Be empathetic and provide constructive recommendations that acknowledge the challenges of caring for infants.`

  return await generateStructuredAnalysis<ParentalWellbeingIndicators>(prompt, systemPrompt)
}
