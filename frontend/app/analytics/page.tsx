'use client'

import MainLayout from '@/components/layout/MainLayout'
import AnalyticsDashboard from '@/components/analytics/AnalyticsDashboard'
import { analyticsMetrics } from '@/lib/data/sample-data'

export default function AnalyticsPage() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Analytics & Insights
          </h1>
          <p className="mt-2 text-muted-foreground">
            Track performance metrics and AI-powered recommendations
          </p>
        </div>

        <AnalyticsDashboard metrics={analyticsMetrics} />
      </div>
    </MainLayout>
  )
}
