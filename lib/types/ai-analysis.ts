// Type definitions for AI Analysis results

export type HealthStatus = 'excellent' | 'good' | 'concerning' | 'urgent'

export type FeedingAnalysis = {
  totalIntake24h: number
  patternQuality: string
  concerns: string[]
  recommendations: string[]
}

export type HydrationStatus = {
  assessment: string
  diaperFrequency: 'adequate' | 'low' | 'high'
  concerns: string[]
}

export type SleepQuality = {
  totalSleep24h: number
  ageAppropriate: boolean
  patternAnalysis: string
  recommendations: string[]
}

export type GrowthTrajectory = {
  status: 'on_track' | 'slow' | 'rapid'
  percentileEstimate?: string
  concerns: string[]
}

export type ActivityRecommendation = {
  activity: string
  durationMinutes: number
  purpose: string
  instructions: string
}

export type PediatricInsights = {
  healthStatus: HealthStatus
  feedingAnalysis: FeedingAnalysis
  hydrationStatus: HydrationStatus
  sleepQuality: SleepQuality
  growthTrajectory?: GrowthTrajectory
  redFlags: string[]
  activityRecommendations: ActivityRecommendation[]
}

export type ParentalWellbeingIndicators = {
  sleepDisruptionScore: number // 0-10
  feedingBurdenScore: number // 0-10
  schedulePredictabilityIndex: number // 0-10
  stressIndicators: string[]
  recommendations: string[]
}

export type TwinComparison = {
  childAId: string
  childBId: string
  similarities: string[]
  differences: string[]
  attentionNeeds: {
    childId: string
    areas: string[]
  }[]
  synchronizationOpportunities: string[]
}

export type AnalysisResult = {
  insights: PediatricInsights | TwinComparison
  recommendations: string[]
  parentalWellbeingIndicators?: ParentalWellbeingIndicators
}
