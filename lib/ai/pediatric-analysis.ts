import { Activity, Child } from '@prisma/client'
import { generateStructuredAnalysis } from './claude-client'
import type { PediatricInsights } from '@/lib/types/ai-analysis'
import { calculateAgeInWeeks } from '@/lib/utils/date'
import { format } from 'date-fns'

export async function analyzePediatricHealth(
  child: Child,
  activities: Activity[],
  dateRange: { start: Date; end: Date }
): Promise<PediatricInsights> {
  const ageInWeeks = calculateAgeInWeeks(child.birthDate)

  // Organize activities by type
  const feedingData = activities
    .filter((a) => a.activityType === 'FEED')
    .map((a) => ({
      time: format(a.startTime, 'yyyy-MM-dd HH:mm'),
      duration: a.duration,
      metadata: a.metadata,
    }))

  const diaperData = activities
    .filter((a) => a.activityType === 'DIAPER')
    .map((a) => ({
      time: format(a.startTime, 'yyyy-MM-dd HH:mm'),
      metadata: a.metadata,
    }))

  const sleepData = activities
    .filter((a) => a.activityType === 'SLEEP')
    .map((a) => ({
      startTime: format(a.startTime, 'yyyy-MM-dd HH:mm'),
      endTime: a.endTime ? format(a.endTime, 'yyyy-MM-dd HH:mm') : null,
      duration: a.duration,
      metadata: a.metadata,
    }))

  const growthData = activities
    .filter((a) => a.activityType === 'GROWTH')
    .map((a) => ({
      time: format(a.startTime, 'yyyy-MM-dd HH:mm'),
      metadata: a.metadata,
    }))

  const systemPrompt = `You are a pediatric health analyst specializing in infant care data analysis.
You analyze feeding, sleep, diaper, and growth data to provide evidence-based insights.
Always provide your response as valid JSON matching the exact structure requested.
Be precise, evidence-based, and include specific recommendations.`

  const prompt = `Analyze the following infant care data and provide a comprehensive health assessment.

Child Information:
- Name: ${child.name}
- Age: ${ageInWeeks} weeks old
- Date Range: ${format(dateRange.start, 'MMM d, yyyy')} to ${format(dateRange.end, 'MMM d, yyyy')}

FEEDING DATA (${feedingData.length} entries):
${JSON.stringify(feedingData, null, 2)}

DIAPER DATA (${diaperData.length} entries):
${JSON.stringify(diaperData, null, 2)}

SLEEP DATA (${sleepData.length} entries):
${JSON.stringify(sleepData, null, 2)}

GROWTH DATA (${growthData.length} entries):
${JSON.stringify(growthData, null, 2)}

Provide your analysis in the following JSON structure:
{
  "healthStatus": "excellent|good|concerning|urgent",
  "feedingAnalysis": {
    "totalIntake24h": <number in ml>,
    "patternQuality": "<brief assessment>",
    "concerns": ["<array of specific concerns>"],
    "recommendations": ["<array of actionable recommendations>"]
  },
  "hydrationStatus": {
    "assessment": "<brief assessment>",
    "diaperFrequency": "adequate|low|high",
    "concerns": ["<array of concerns>"]
  },
  "sleepQuality": {
    "totalSleep24h": <number in hours>,
    "ageAppropriate": true|false,
    "patternAnalysis": "<brief analysis>",
    "recommendations": ["<array of recommendations>"]
  },
  "growthTrajectory": {
    "status": "on_track|slow|rapid",
    "percentileEstimate": "<if available>",
    "concerns": ["<array of concerns>"]
  },
  "redFlags": ["<array of any immediate concerns requiring medical attention>"],
  "activityRecommendations": [
    {
      "activity": "<activity name>",
      "durationMinutes": <number>,
      "purpose": "<developmental benefit>",
      "instructions": "<how to do it>"
    }
  ]
}

Important notes:
- For ${ageInWeeks} week old infants, typical feeding is every 2-4 hours
- Adequate diaper output is 6+ wet diapers per day
- Sleep needs vary but typically 14-17 hours total for newborns
- Always consider age-appropriate milestones and development`

  return await generateStructuredAnalysis<PediatricInsights>(prompt, systemPrompt)
}
