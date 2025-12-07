/**
 * Test Script: Prototype Analysis
 *
 * This script demonstrates how to:
 * 1. Parse a Huckleberry CSV file
 * 2. Generate AI pediatric health analysis
 * 3. Generate parental wellbeing indicators
 *
 * Usage:
 *   npx tsx scripts/test-analysis.ts <path-to-csv-file>
 */

import { readFileSync } from 'fs'
import { parseHuckleberryCSV } from '../lib/csv/huckleberry-parser'
import { analyzePediatricHealth } from '../lib/ai/pediatric-analysis'
import { analyzeParentalWellbeing } from '../lib/ai/parental-wellbeing'
import { getDateRange } from '../lib/utils/date'

async function runPrototypeAnalysis(csvPath: string) {
  console.log('🚀 Twin Care Analytics - Prototype Analysis\n')
  console.log('=' .repeat(60))

  // Step 1: Parse CSV
  console.log('\n📄 Step 1: Parsing CSV file...')
  const csvContent = readFileSync(csvPath, 'utf-8')
  const activities = parseHuckleberryCSV(csvContent)
  console.log(`✓ Parsed ${activities.length} activities`)

  // Group by child
  const childrenMap = new Map<string, typeof activities>()
  for (const activity of activities) {
    const existing = childrenMap.get(activity.childName) || []
    existing.push(activity)
    childrenMap.set(activity.childName, existing)
  }

  console.log(`✓ Found ${childrenMap.size} child(ren):`)
  for (const [name, acts] of childrenMap.entries()) {
    console.log(`  - ${name}: ${acts.length} activities`)
  }

  // Step 2: Analyze first child
  const [firstChildName, firstChildActivities] = Array.from(childrenMap.entries())[0]
  console.log(`\n🔍 Step 2: Analyzing ${firstChildName}...`)

  // Create mock child object
  const mockChild = {
    id: 'test-child-1',
    name: firstChildName,
    birthDate: new Date(firstChildActivities[0].startTime),
    gender: null,
    userId: 'test-user',
    createdAt: new Date(),
    updatedAt: new Date(),
  }

  // Convert to Activity objects (mock)
  const mockActivities = firstChildActivities.map((a) => ({
    id: `activity-${Math.random()}`,
    childId: mockChild.id,
    activityType: a.activityType,
    startTime: a.startTime,
    endTime: a.endTime || null,
    duration: a.duration || null,
    metadata: a.metadata as any,
    notes: a.notes || null,
    createdAt: new Date(),
    updatedAt: new Date(),
  }))

  const dateRange = getDateRange(7)

  try {
    console.log('🤖 Generating AI pediatric health analysis...')
    const pediatricInsights = await analyzePediatricHealth(
      mockChild,
      mockActivities,
      dateRange
    )

    console.log('\n' + '='.repeat(60))
    console.log('📊 PEDIATRIC HEALTH ANALYSIS')
    console.log('='.repeat(60))
    console.log(JSON.stringify(pediatricInsights, null, 2))

    // Step 3: Parental Wellbeing
    console.log('\n🤖 Generating parental wellbeing analysis...')
    const wellbeingIndicators = await analyzeParentalWellbeing(mockActivities, dateRange)

    console.log('\n' + '='.repeat(60))
    console.log('💚 PARENTAL WELLBEING INDICATORS')
    console.log('='.repeat(60))
    console.log(JSON.stringify(wellbeingIndicators, null, 2))

    console.log('\n✨ Analysis complete!\n')
  } catch (error) {
    console.error('\n❌ Analysis failed:', error)
    console.error('\nMake sure you have set ANTHROPIC_API_KEY in your .env file\n')
    process.exit(1)
  }
}

// Main execution
const csvPath = process.argv[2]

if (!csvPath) {
  console.error('Usage: npx tsx scripts/test-analysis.ts <path-to-csv-file>')
  process.exit(1)
}

runPrototypeAnalysis(csvPath)
  .then(() => process.exit(0))
  .catch((error) => {
    console.error('Fatal error:', error)
    process.exit(1)
  })
