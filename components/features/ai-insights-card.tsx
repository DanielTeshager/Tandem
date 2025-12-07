import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { AlertTriangle, CheckCircle, Info, TrendingUp } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import type { PediatricInsights, ParentalWellbeingIndicators } from '@/lib/types/ai-analysis'

interface AIInsightsCardProps {
  insights: PediatricInsights
  wellbeing?: ParentalWellbeingIndicators
  childName?: string
}

export function AIInsightsCard({ insights, wellbeing, childName }: AIInsightsCardProps) {
  const healthStatusColors = {
    excellent: 'bg-green-100 text-green-800 border-green-200',
    good: 'bg-blue-100 text-blue-800 border-blue-200',
    concerning: 'bg-orange-100 text-orange-800 border-orange-200',
    urgent: 'bg-red-100 text-red-800 border-red-200',
  }

  return (
    <div className="space-y-4">
      {/* Health Status Banner */}
      <Card
        className={cn(
          'border-2',
          healthStatusColors[insights.healthStatus || 'good']
        )}
      >
        <CardHeader>
          <div className="flex items-center gap-2">
            {insights.healthStatus === 'excellent' || insights.healthStatus === 'good' ? (
              <CheckCircle className="h-5 w-5" />
            ) : (
              <AlertTriangle className="h-5 w-5" />
            )}
            <CardTitle className="text-lg">
              Health Status: {insights.healthStatus?.toUpperCase()}
            </CardTitle>
          </div>
          {childName && <CardDescription>Analysis for {childName}</CardDescription>}
        </CardHeader>
      </Card>

      {/* Red Flags */}
      {insights.redFlags && insights.redFlags.length > 0 && (
        <Card className="border-red-200 bg-red-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-800">
              <AlertTriangle className="h-5 w-5" />
              Immediate Concerns
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {insights.redFlags.map((flag, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-red-700">
                  <span className="mt-1">•</span>
                  <span>{flag}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {/* Feeding Analysis */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Feeding</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-sm font-medium text-gray-600">24h Intake</p>
              <p className="text-2xl font-bold text-gray-900">
                {insights.feedingAnalysis?.totalIntake24h || 0} ml
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Pattern Quality</p>
              <p className="text-sm text-gray-700">{insights.feedingAnalysis?.patternQuality}</p>
            </div>
            {insights.feedingAnalysis?.recommendations &&
              insights.feedingAnalysis.recommendations.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Recommendations</p>
                  <ul className="space-y-1">
                    {insights.feedingAnalysis.recommendations.map((rec, idx) => (
                      <li key={idx} className="text-sm text-gray-600 flex items-start gap-2">
                        <Info className="h-4 w-4 mt-0.5 flex-shrink-0" />
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
          </CardContent>
        </Card>

        {/* Sleep Analysis */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Sleep</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Sleep (24h)</p>
              <p className="text-2xl font-bold text-gray-900">
                {insights.sleepQuality?.totalSleep24h || 0}h
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Age Appropriate</p>
              <p className="text-sm text-gray-700">
                {insights.sleepQuality?.ageAppropriate ? '✓ Yes' : '✗ Needs attention'}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Pattern</p>
              <p className="text-sm text-gray-700">{insights.sleepQuality?.patternAnalysis}</p>
            </div>
          </CardContent>
        </Card>

        {/* Hydration */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Hydration</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-sm font-medium text-gray-600">Diaper Frequency</p>
              <p className="text-lg font-semibold text-gray-900">
                {insights.hydrationStatus?.diaperFrequency?.toUpperCase()}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-700">{insights.hydrationStatus?.assessment}</p>
            </div>
          </CardContent>
        </Card>

        {/* Growth */}
        {insights.growthTrajectory && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Growth</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm font-medium text-gray-600">Trajectory</p>
                <p className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  {insights.growthTrajectory.status.replace('_', ' ').toUpperCase()}
                </p>
              </div>
              {insights.growthTrajectory.percentileEstimate && (
                <div>
                  <p className="text-sm font-medium text-gray-600">Percentile</p>
                  <p className="text-sm text-gray-700">
                    {insights.growthTrajectory.percentileEstimate}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>

      {/* Activity Recommendations */}
      {insights.activityRecommendations && insights.activityRecommendations.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recommended Activities</CardTitle>
            <CardDescription>Age-appropriate activities for development</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {insights.activityRecommendations.map((activity, idx) => (
                <div key={idx} className="border-l-4 border-blue-500 pl-4 py-2">
                  <div className="flex items-start justify-between">
                    <h4 className="font-semibold text-gray-900">{activity.activity}</h4>
                    <span className="text-sm text-gray-500">{activity.durationMinutes} min</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{activity.purpose}</p>
                  <p className="text-sm text-gray-500 mt-2">{activity.instructions}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Parental Wellbeing */}
      {wellbeing && (
        <Card className="border-purple-200 bg-purple-50">
          <CardHeader>
            <CardTitle className="text-lg text-purple-900">Parental Wellbeing Indicators</CardTitle>
            <CardDescription className="text-purple-700">
              Based on care patterns and sleep disruptions
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-sm font-medium text-purple-700">Sleep Disruption</p>
                <p className="text-2xl font-bold text-purple-900">
                  {wellbeing.sleepDisruptionScore}/10
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-purple-700">Feeding Burden</p>
                <p className="text-2xl font-bold text-purple-900">
                  {wellbeing.feedingBurdenScore}/10
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-purple-700">Schedule Predictability</p>
                <p className="text-2xl font-bold text-purple-900">
                  {wellbeing.schedulePredictabilityIndex}/10
                </p>
              </div>
            </div>

            {wellbeing.recommendations && wellbeing.recommendations.length > 0 && (
              <div>
                <p className="text-sm font-semibold text-purple-900 mb-2">Recommendations for You</p>
                <ul className="space-y-2">
                  {wellbeing.recommendations.map((rec, idx) => (
                    <li key={idx} className="text-sm text-purple-700 flex items-start gap-2">
                      <span className="mt-1">•</span>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
