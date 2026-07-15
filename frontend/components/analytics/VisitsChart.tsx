'use client'

import React from 'react'
import { ChartData } from '@/lib/types'
import { TrendingUp } from 'lucide-react'

interface VisitsChartProps {
  data: ChartData[]
}

export default function VisitsChart({ data }: VisitsChartProps) {
  const maxValue = Math.max(...data.map((d) => d.value))

  return (
    <div className="glass-card p-6 rounded-lg">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Visits per Week</h3>
          <p className="text-sm text-muted-foreground">Interaction frequency trend</p>
        </div>
        <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
          <TrendingUp className="w-5 h-5" />
          <span className="text-sm font-semibold">+25%</span>
        </div>
      </div>

      <div className="space-y-4">
        {data.map((item, idx) => (
          <div key={idx} className="flex items-center gap-4">
            <span className="text-sm font-medium text-muted-foreground w-14">
              {item.label}
            </span>
            <div className="flex-1">
              <div className="h-8 bg-muted rounded-lg overflow-hidden relative">
                <div
                  className="h-full bg-gradient-to-r from-primary to-accent rounded-lg transition-all duration-500"
                  style={{
                    width: `${(item.value / maxValue) * 100}%`,
                  }}
                />
              </div>
            </div>
            <span className="text-sm font-semibold text-foreground w-8 text-right">
              {item.value}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-border">
        <p className="text-xs text-muted-foreground">
          Total interactions trending upward week over week
        </p>
      </div>
    </div>
  )
}
