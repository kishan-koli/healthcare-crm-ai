'use client'

import React from 'react'
import { AnalyticsMetrics } from '@/lib/types'
import { Sparkles, TrendingUp, AlertCircle, Award } from 'lucide-react'

interface AIInsightsBoxProps {
  metrics: AnalyticsMetrics
}

export default function AIInsightsBox({ metrics }: AIInsightsBoxProps) {
  const insights = [
    {
      icon: TrendingUp,
      title: 'Momentum Growing',
      description: `Visits increased ${Math.round((metrics.totalVisits / 30) * 100)}% this period. Continue this pace.`,
      color: 'from-green-500/20 to-emerald-500/20 border-green-200/50 dark:border-green-900/50',
      textColor: 'text-green-700 dark:text-green-300',
    },
    {
      icon: Award,
      title: 'Positive Sentiment',
      description: `${metrics.sentimentDistribution.positive}% positive feedback indicates strong product-market fit.`,
      color: 'from-blue-500/20 to-cyan-500/20 border-blue-200/50 dark:border-blue-900/50',
      textColor: 'text-blue-700 dark:text-blue-300',
    },
    {
      icon: AlertCircle,
      title: 'Focus Areas',
      description: `Improve engagement with low-adoption products. Consider additional training or customization.`,
      color: 'from-amber-500/20 to-orange-500/20 border-amber-200/50 dark:border-amber-900/50',
      textColor: 'text-amber-700 dark:text-amber-300',
    },
  ]

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-semibold text-foreground">AI Insights</h3>
      </div>

      {insights.map((insight, idx) => {
        const Icon = insight.icon
        return (
          <div
            key={idx}
            className={`glass-card p-4 rounded-lg border bg-gradient-to-br ${insight.color}`}
          >
            <div className="flex gap-3">
              <div className={`flex-shrink-0 p-2 rounded-lg bg-white/50 dark:bg-black/30`}>
                <Icon className={`w-4 h-4 ${insight.textColor}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-semibold ${insight.textColor} mb-0.5`}>
                  {insight.title}
                </p>
                <p className="text-xs text-muted-foreground">
                  {insight.description}
                </p>
              </div>
            </div>
          </div>
        )
      })}

      <button className="w-full mt-4 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium text-sm hover:shadow-lg transition-all duration-200">
        View Detailed Report
      </button>
    </div>
  )
}
