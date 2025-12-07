'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts'

interface ActivityChartProps {
  data: Array<{
    date: string
    [key: string]: any
  }>
  type?: 'bar' | 'line'
  title: string
  dataKeys: Array<{
    key: string
    label: string
    color: string
  }>
}

export function ActivityChart({ data, type = 'bar', title, dataKeys }: ActivityChartProps) {
  const ChartComponent = type === 'bar' ? BarChart : LineChart

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <ChartComponent data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            {dataKeys.map((dk) =>
              type === 'bar' ? (
                <Bar key={dk.key} dataKey={dk.key} name={dk.label} fill={dk.color} />
              ) : (
                <Line
                  key={dk.key}
                  type="monotone"
                  dataKey={dk.key}
                  name={dk.label}
                  stroke={dk.color}
                  strokeWidth={2}
                />
              )
            )}
          </ChartComponent>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
