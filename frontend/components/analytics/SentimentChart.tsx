'use client'

import React from 'react'
import { Smile, Meh, Frown } from 'lucide-react'

interface SentimentChartProps {
  sentiment: {
    positive: number
    neutral: number
    negative: number
  }
}

export default function SentimentChart({ sentiment }: SentimentChartProps) {
  const total = sentiment.positive + sentiment.neutral + sentiment.negative

  const sentiments = [
    {
      label: 'Positive',
      value: sentiment.positive,
      color: 'from-green-400 to-green-600',
      bg: 'bg-green-100 dark:bg-green-900/30',
      text: 'text-green-700 dark:text-green-300',
      icon: Smile,
    },
    {
      label: 'Neutral',
      value: sentiment.neutral,
      color: 'from-blue-400 to-blue-600',
      bg: 'bg-blue-100 dark:bg-blue-900/30',
      text: 'text-blue-700 dark:text-blue-300',
      icon: Meh,
    },
    {
      label: 'Negative',
      value: sentiment.negative,
      color: 'from-red-400 to-red-600',
      bg: 'bg-red-100 dark:bg-red-900/30',
      text: 'text-red-700 dark:text-red-300',
      icon: Frown,
    },
  ]

  return (
    <div className="glass-card p-6 rounded-lg">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground">Sentiment Distribution</h3>
        <p className="text-sm text-muted-foreground">Interaction feedback analysis</p>
      </div>

      <div className="space-y-4">
        {/* Pie Chart Visualization */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <svg width="120" height="120" viewBox="0 0 120 120" className="transform">
            {sentiments.map((sentiment, idx) => {
              const percent = (sentiment.value / total) * 100
              const circumference = 2 * Math.PI * 45
              const strokeDashoffset =
                circumference - (percent / 100) * circumference
              const rotation = sentiments
                .slice(0, idx)
                .reduce((sum, s) => sum + (s.value / total) * 100, 0)

              const colors: Record<string, string> = {
                'from-green-400 to-green-600': '#10b981',
                'from-blue-400 to-blue-600': '#3b82f6',
                'from-red-400 to-red-600': '#ef4444',
              }

              return (
                <circle
                  key={idx}
                  cx="60"
                  cy="60"
                  r="45"
                  fill="none"
                  stroke={colors[sentiment.color]}
                  strokeWidth="12"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  style={{
                    transform: `rotate(${(rotation / 100) * 360}deg)`,
                    transformOrigin: '60px 60px',
                    transition: 'all 0.6s ease',
                  }}
                />
              )
            })}
          </svg>

          <div className="text-center">
            <p className="text-3xl font-bold text-foreground">{total}</p>
            <p className="text-xs text-muted-foreground">Total</p>
          </div>
        </div>

        {/* Legend */}
        <div className="space-y-2">
          {sentiments.map((item) => {
            const Icon = item.icon
            const percentage = ((item.value / total) * 100).toFixed(0)
            return (
              <div key={item.label} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${item.bg}`}>
                    <Icon className={`w-4 h-4 ${item.text}`} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {item.label}
                    </p>
                    <p className="text-xs text-muted-foreground">{item.value} interactions</p>
                  </div>
                </div>
                <span className="text-sm font-bold text-foreground">{percentage}%</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
