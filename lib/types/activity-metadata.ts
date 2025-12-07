// Type definitions for Activity metadata based on activityType

export type FeedMetadata = {
  feedType: 'formula' | 'breast_milk' | 'solid'
  method?: 'bottle' | 'breast' | 'spoon'
  amountMl?: number
  breastSide?: 'left' | 'right' | 'both'
  foodItems?: string[]
}

export type DiaperMetadata = {
  type: 'pee' | 'poo' | 'both'
  consistency?: 'normal' | 'soft' | 'hard' | 'runny'
  color?: 'yellow' | 'brown' | 'green' | 'black'
  size?: 'small' | 'medium' | 'large'
  rash?: boolean
}

export type SleepMetadata = {
  location?: 'crib' | 'bassinet' | 'parent_bed' | 'carrier' | 'stroller'
  quality?: 'peaceful' | 'restless' | 'frequent_waking'
  wakeMood?: 'happy' | 'cranky' | 'crying'
  sleepType?: 'nap' | 'night_sleep'
}

export type GrowthMetadata = {
  weightKg?: number
  lengthCm?: number
  headCircumferenceCm?: number
}

export type MedicineMetadata = {
  medicationName: string
  dosage: string
  reason?: string
}

export type ActivityMetadata = {
  activityName: string
  durationMinutes?: number
  engagementLevel?: 'high' | 'medium' | 'low'
}

export type MilestoneMetadata = {
  milestoneType: 'physical' | 'cognitive' | 'social' | 'communication'
  description: string
  ageWeeks?: number
}

export type ActivityMetadataUnion =
  | FeedMetadata
  | DiaperMetadata
  | SleepMetadata
  | GrowthMetadata
  | MedicineMetadata
  | ActivityMetadata
  | MilestoneMetadata
