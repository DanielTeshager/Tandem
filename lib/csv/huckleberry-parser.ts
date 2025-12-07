import Papa from 'papaparse'
import { ActivityType } from '@prisma/client'
import type {
  FeedMetadata,
  DiaperMetadata,
  SleepMetadata,
  GrowthMetadata,
  MedicineMetadata,
  ActivityMetadata as ActivityMeta,
  MilestoneMetadata,
} from '@/lib/types/activity-metadata'

export type HuckleberryRow = {
  'Baby Name': string
  'Activity Type': string
  'Start Time': string
  'End Time': string
  'Duration': string
  'Quantity': string
  'Feed Type': string
  'Feed Method': string
  'Breast Side': string
  'Diaper Type': string
  'Notes': string
  // Add other possible fields
  [key: string]: string
}

export type ParsedActivity = {
  childName: string
  activityType: ActivityType
  startTime: Date
  endTime?: Date
  duration?: number // in minutes
  metadata: any
  notes?: string
}

export function parseHuckleberryCSV(csvContent: string): ParsedActivity[] {
  const result = Papa.parse<HuckleberryRow>(csvContent, {
    header: true,
    skipEmptyLines: true,
  })

  if (result.errors.length > 0) {
    throw new Error(`CSV parsing errors: ${JSON.stringify(result.errors)}`)
  }

  return result.data.map((row) => parseRow(row)).filter((activity) => activity !== null) as ParsedActivity[]
}

function parseRow(row: HuckleberryRow): ParsedActivity | null {
  const activityTypeStr = row['Activity Type']?.toLowerCase().trim()
  if (!activityTypeStr) return null

  const startTime = parseDateTime(row['Start Time'])
  if (!startTime) return null

  const endTime = parseDateTime(row['End Time'])
  const duration = parseDuration(row['Duration'])

  let activityType: ActivityType
  let metadata: any

  // Map Huckleberry activity types to our schema
  if (activityTypeStr.includes('feed') || activityTypeStr.includes('bottle') || activityTypeStr.includes('breast') || activityTypeStr.includes('nursing')) {
    activityType = ActivityType.FEED
    metadata = parseFeedMetadata(row)
  } else if (activityTypeStr.includes('diaper')) {
    activityType = ActivityType.DIAPER
    metadata = parseDiaperMetadata(row)
  } else if (activityTypeStr.includes('sleep') || activityTypeStr.includes('nap')) {
    activityType = ActivityType.SLEEP
    metadata = parseSleepMetadata(row)
  } else if (activityTypeStr.includes('growth') || activityTypeStr.includes('weight') || activityTypeStr.includes('measurement')) {
    activityType = ActivityType.GROWTH
    metadata = parseGrowthMetadata(row)
  } else if (activityTypeStr.includes('medicine') || activityTypeStr.includes('medication') || activityTypeStr.includes('vitamin')) {
    activityType = ActivityType.MEDICINE
    metadata = parseMedicineMetadata(row)
  } else if (activityTypeStr.includes('milestone')) {
    activityType = ActivityType.MILESTONE
    metadata = parseMilestoneMetadata(row)
  } else {
    activityType = ActivityType.ACTIVITY
    metadata = parseActivityMetadata(row, activityTypeStr)
  }

  return {
    childName: row['Baby Name']?.trim() || 'Unknown',
    activityType,
    startTime,
    endTime,
    duration,
    metadata,
    notes: row['Notes']?.trim() || undefined,
  }
}

function parseFeedMetadata(row: HuckleberryRow): FeedMetadata {
  const feedType = row['Feed Type']?.toLowerCase()
  const feedMethod = row['Feed Method']?.toLowerCase()
  const quantity = row['Quantity']?.trim()
  const breastSide = row['Breast Side']?.toLowerCase()

  let metadata: FeedMetadata = {
    feedType: 'formula', // default
  }

  // Determine feed type
  if (feedType?.includes('breast') || feedMethod?.includes('breast') || feedMethod?.includes('nursing')) {
    metadata.feedType = 'breast_milk'
    metadata.method = 'breast'
  } else if (feedType?.includes('formula')) {
    metadata.feedType = 'formula'
    metadata.method = 'bottle'
  } else if (feedType?.includes('solid') || feedType?.includes('food')) {
    metadata.feedType = 'solid'
    metadata.method = 'spoon'
  }

  // Parse quantity (e.g., "60 ml" or "2 oz")
  if (quantity) {
    const amountMatch = quantity.match(/(\d+\.?\d*)\s*(ml|oz)/i)
    if (amountMatch) {
      let amount = parseFloat(amountMatch[1])
      const unit = amountMatch[2].toLowerCase()
      // Convert oz to ml if needed
      if (unit === 'oz') {
        amount = amount * 29.5735
      }
      metadata.amountMl = Math.round(amount)
    }
  }

  // Breast side
  if (breastSide) {
    if (breastSide.includes('left')) metadata.breastSide = 'left'
    else if (breastSide.includes('right')) metadata.breastSide = 'right'
    else if (breastSide.includes('both')) metadata.breastSide = 'both'
  }

  return metadata
}

function parseDiaperMetadata(row: HuckleberryRow): DiaperMetadata {
  const diaperType = row['Diaper Type']?.toLowerCase() || row['Activity Type']?.toLowerCase() || ''

  let type: 'pee' | 'poo' | 'both' = 'pee'

  if (diaperType.includes('poo') || diaperType.includes('dirty') || diaperType.includes('bm')) {
    if (diaperType.includes('pee') || diaperType.includes('wet')) {
      type = 'both'
    } else {
      type = 'poo'
    }
  } else if (diaperType.includes('pee') || diaperType.includes('wet')) {
    type = 'pee'
  }

  return { type }
}

function parseSleepMetadata(row: HuckleberryRow): SleepMetadata {
  const activityType = row['Activity Type']?.toLowerCase() || ''

  return {
    sleepType: activityType.includes('nap') ? 'nap' : 'night_sleep',
  }
}

function parseGrowthMetadata(row: HuckleberryRow): GrowthMetadata {
  const notes = row['Notes']?.toLowerCase() || ''
  const quantity = row['Quantity']?.toLowerCase() || ''

  const metadata: GrowthMetadata = {}

  // Try to extract weight (e.g., "3.2 kg" or "7 lbs")
  const weightMatch = (notes + ' ' + quantity).match(/(\d+\.?\d*)\s*(kg|lbs|lb)/i)
  if (weightMatch) {
    let weight = parseFloat(weightMatch[1])
    const unit = weightMatch[2].toLowerCase()
    if (unit.includes('lb')) {
      weight = weight * 0.453592 // Convert lbs to kg
    }
    metadata.weightKg = weight
  }

  // Try to extract length (e.g., "52 cm" or "20 in")
  const lengthMatch = (notes + ' ' + quantity).match(/(\d+\.?\d*)\s*(cm|in|inch)/i)
  if (lengthMatch) {
    let length = parseFloat(lengthMatch[1])
    const unit = lengthMatch[2].toLowerCase()
    if (unit.includes('in')) {
      length = length * 2.54 // Convert inches to cm
    }
    metadata.lengthCm = length
  }

  return metadata
}

function parseMedicineMetadata(row: HuckleberryRow): MedicineMetadata {
  const activityType = row['Activity Type'] || ''
  const notes = row['Notes'] || ''
  const quantity = row['Quantity'] || ''

  return {
    medicationName: activityType.replace(/medicine|medication/i, '').trim() || 'Unknown',
    dosage: quantity || '1 dose',
    reason: notes,
  }
}

function parseMilestoneMetadata(row: HuckleberryRow): MilestoneMetadata {
  const activityType = row['Activity Type'] || ''
  const notes = row['Notes'] || ''

  return {
    milestoneType: 'physical', // Default, could be inferred from notes
    description: notes || activityType,
  }
}

function parseActivityMetadata(row: HuckleberryRow, activityType: string): ActivityMeta {
  return {
    activityName: activityType,
    durationMinutes: parseDuration(row['Duration']),
  }
}

function parseDateTime(dateStr: string): Date | undefined {
  if (!dateStr) return undefined

  try {
    // Try to parse ISO format or common date formats
    const date = new Date(dateStr)
    return isNaN(date.getTime()) ? undefined : date
  } catch {
    return undefined
  }
}

function parseDuration(durationStr: string): number | undefined {
  if (!durationStr) return undefined

  // Parse formats like "1h 30m", "45m", "1:30", etc.
  const hoursMatch = durationStr.match(/(\d+)\s*h/i)
  const minutesMatch = durationStr.match(/(\d+)\s*m/i)
  const colonMatch = durationStr.match(/(\d+):(\d+)/)

  let totalMinutes = 0

  if (hoursMatch) {
    totalMinutes += parseInt(hoursMatch[1]) * 60
  }
  if (minutesMatch) {
    totalMinutes += parseInt(minutesMatch[1])
  }
  if (colonMatch) {
    totalMinutes = parseInt(colonMatch[1]) * 60 + parseInt(colonMatch[2])
  }

  return totalMinutes > 0 ? totalMinutes : undefined
}
