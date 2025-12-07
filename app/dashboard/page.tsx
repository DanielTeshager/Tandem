'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Baby, Milk, Moon, CloudRain, Activity, ArrowLeft, Sparkles } from 'lucide-react'
import { StatsCard } from '@/components/features/stats-card'
import { ActivityChart } from '@/components/features/activity-chart'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

// Mock data - in real app, this would come from API
const mockStats = {
  childA: {
    name: 'Twin A',
    feedings24h: 8,
    diapers24h: 10,
    sleep24h: 14.5,
    lastFeed: '2 hours ago',
  },
  childB: {
    name: 'Twin B',
    feedings24h: 7,
    diapers24h: 9,
    sleep24h: 13.8,
    lastFeed: '2.5 hours ago',
  },
}

const mockChartData = [
  { date: 'Mon', childA: 8, childB: 7 },
  { date: 'Tue', childA: 9, childB: 8 },
  { date: 'Wed', childA: 8, childB: 7 },
  { date: 'Thu', childA: 7, childB: 8 },
  { date: 'Fri', childA: 8, childB: 7 },
  { date: 'Sat', childA: 9, childB: 9 },
  { date: 'Sun', childA: 8, childB: 7 },
]

const mockSleepData = [
  { date: 'Mon', childA: 14.2, childB: 13.5 },
  { date: 'Tue', childA: 13.8, childB: 14.1 },
  { date: 'Wed', childA: 14.5, childB: 13.8 },
  { date: 'Thu', childA: 14.0, childB: 13.2 },
  { date: 'Fri', childA: 14.3, childB: 14.0 },
  { date: 'Sat', childA: 13.9, childB: 13.7 },
  { date: 'Sun', childA: 14.5, childB: 13.8 },
]

export default function DashboardPage() {
  const [selectedChild, setSelectedChild] = useState<'both' | 'A' | 'B'>('both')

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              </Link>
              <div className="flex items-center gap-2">
                <Baby className="h-6 w-6 text-blue-600" />
                <h1 className="text-2xl font-bold">Twin Care Dashboard</h1>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" asChild>
                <Link href="/import">Import Data</Link>
              </Button>
              <Button>
                <Sparkles className="h-4 w-4" />
                Generate AI Insights
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Child Selector */}
        <div className="mb-6 flex items-center gap-3">
          <span className="text-sm font-medium text-gray-700">View:</span>
          <div className="inline-flex rounded-lg border border-gray-200 p-1 bg-white">
            <button
              onClick={() => setSelectedChild('both')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                selectedChild === 'both'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              Both Twins
            </button>
            <button
              onClick={() => setSelectedChild('A')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                selectedChild === 'A'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              {mockStats.childA.name}
            </button>
            <button
              onClick={() => setSelectedChild('B')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                selectedChild === 'B'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              {mockStats.childB.name}
            </button>
          </div>
        </div>

        {/* Today's Stats - Twin A */}
        {(selectedChild === 'both' || selectedChild === 'A') && (
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">{mockStats.childA.name} - Today</h2>
            <div className="grid gap-4 md:grid-cols-4">
              <StatsCard
                title="Feedings"
                value={mockStats.childA.feedings24h}
                subtitle={`Last: ${mockStats.childA.lastFeed}`}
                icon={Milk}
                color="blue"
              />
              <StatsCard
                title="Diapers"
                value={mockStats.childA.diapers24h}
                subtitle="6+ is ideal"
                icon={CloudRain}
                color="green"
              />
              <StatsCard
                title="Sleep"
                value={`${mockStats.childA.sleep24h}h`}
                subtitle="Last 24 hours"
                icon={Moon}
                color="purple"
              />
              <StatsCard
                title="Activities"
                value="3"
                subtitle="Tummy time, reading"
                icon={Activity}
                color="orange"
              />
            </div>
          </div>
        )}

        {/* Today's Stats - Twin B */}
        {(selectedChild === 'both' || selectedChild === 'B') && (
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">{mockStats.childB.name} - Today</h2>
            <div className="grid gap-4 md:grid-cols-4">
              <StatsCard
                title="Feedings"
                value={mockStats.childB.feedings24h}
                subtitle={`Last: ${mockStats.childB.lastFeed}`}
                icon={Milk}
                color="blue"
              />
              <StatsCard
                title="Diapers"
                value={mockStats.childB.diapers24h}
                subtitle="6+ is ideal"
                icon={CloudRain}
                color="green"
              />
              <StatsCard
                title="Sleep"
                value={`${mockStats.childB.sleep24h}h`}
                subtitle="Last 24 hours"
                icon={Moon}
                color="purple"
              />
              <StatsCard
                title="Activities"
                value="2"
                subtitle="Tummy time"
                icon={Activity}
                color="orange"
              />
            </div>
          </div>
        )}

        {/* Charts */}
        <div className="grid gap-6 md:grid-cols-2 mb-8">
          <ActivityChart
            title="Weekly Feeding Pattern"
            data={mockChartData}
            dataKeys={[
              { key: 'childA', label: mockStats.childA.name, color: '#3b82f6' },
              { key: 'childB', label: mockStats.childB.name, color: '#8b5cf6' },
            ]}
          />
          <ActivityChart
            title="Daily Sleep (hours)"
            data={mockSleepData}
            type="line"
            dataKeys={[
              { key: 'childA', label: mockStats.childA.name, color: '#3b82f6' },
              { key: 'childB', label: mockStats.childB.name, color: '#8b5cf6' },
            ]}
          />
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
              <Button variant="outline" className="justify-start">
                <Milk className="h-4 w-4" />
                Log Feeding
              </Button>
              <Button variant="outline" className="justify-start">
                <CloudRain className="h-4 w-4" />
                Log Diaper
              </Button>
              <Button variant="outline" className="justify-start">
                <Moon className="h-4 w-4" />
                Log Sleep
              </Button>
              <Button variant="outline" className="justify-start">
                <Activity className="h-4 w-4" />
                Log Activity
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* AI Insights Placeholder */}
        <div className="mt-8">
          <Card className="border-2 border-dashed border-gray-300 bg-gray-50">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Sparkles className="h-12 w-12 text-gray-400 mb-4" />
              <h3 className="text-lg font-semibold text-gray-700 mb-2">
                No AI Analysis Yet
              </h3>
              <p className="text-gray-500 text-center max-w-md mb-4">
                Import your data and click "Generate AI Insights" to get personalized pediatric health analysis and parental wellbeing indicators
              </p>
              <Button asChild>
                <Link href="/import">Import Data First</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
