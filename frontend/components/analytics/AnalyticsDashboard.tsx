'use client'

import React from 'react'
import { AnalyticsMetrics } from '@/lib/types'
import VisitsChart from './VisitsChart'
import SentimentChart from './SentimentChart'
import ProductChart from './ProductChart'
import AIInsightsBox from './AIInsightsBox'

interface AnalyticsDashboardProps {
  metrics: AnalyticsMetrics
}

export default function AnalyticsDashboard({ metrics }: AnalyticsDashboardProps) {
  return (
    <div className="space-y-6">
      {/* Top KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-card p-6 rounded-lg">
          <p className="text-sm font-medium text-muted-foreground mb-2">Total Visits</p>
          <p className="text-3xl font-bold text-foreground">{metrics.totalVisits}</p>
          <p className="text-xs text-muted-foreground mt-2">Last 6 weeks</p>
        </div>

        <div className="glass-card p-6 rounded-lg">
          <p className="text-sm font-medium text-muted-foreground mb-2">
            Avg Sentiment
          </p>
          <p className="text-3xl font-bold text-primary">
            {metrics.avgSentimentScore.toFixed(1)}/5
          </p>
          <p className="text-xs text-muted-foreground mt-2">Overall satisfaction</p>
        </div>

        <div className="glass-card p-6 rounded-lg">
          <p className="text-sm font-medium text-muted-foreground mb-2">Top Product</p>
          <p className="text-xl font-bold text-foreground truncate">
            {metrics.topProduct}
          </p>
          <p className="text-xs text-muted-foreground mt-2">Most discussed</p>
        </div>

        <div className="glass-card p-6 rounded-lg">
          <p className="text-sm font-medium text-muted-foreground mb-2">
            Positive Rate
          </p>
          <p className="text-3xl font-bold text-green-600 dark:text-green-400">
            {metrics.sentimentDistribution.positive}%
          </p>
          <p className="text-xs text-muted-foreground mt-2">Interactions</p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <VisitsChart data={metrics.visitsPerWeek} />
        <SentimentChart sentiment={metrics.sentimentDistribution} />
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ProductChart data={metrics.productFrequency} />
        </div>
        <AIInsightsBox metrics={metrics} />
      </div>
    </div>
  )
}
