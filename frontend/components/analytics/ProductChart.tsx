'use client'

import React from 'react'
import { ChartData } from '@/lib/types'
import { Package } from 'lucide-react'

interface ProductChartProps {
  data: ChartData[]
}

export default function ProductChart({ data }: ProductChartProps) {
  const maxValue = Math.max(...data.map((d) => d.value))
  const colors = [
    'from-blue-400 to-blue-600',
    'from-purple-400 to-purple-600',
    'from-pink-400 to-pink-600',
    'from-amber-400 to-amber-600',
    'from-emerald-400 to-emerald-600',
  ]

  return (
    <div className="glass-card p-6 rounded-lg">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Product Frequency</h3>
          <p className="text-sm text-muted-foreground">Most discussed solutions</p>
        </div>
        <Package className="w-5 h-5 text-muted-foreground" />
      </div>

      <div className="space-y-4">
        {data.map((item, idx) => (
          <div key={idx} className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-foreground truncate">
                {item.label}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-muted-foreground">
                  {item.value}
                </span>
                <span className="text-xs font-semibold text-primary">
                  {item.percentage}%
                </span>
              </div>
            </div>
            <div className="h-3 bg-muted rounded-full overflow-hidden">
              <div
                className={`h-full bg-gradient-to-r ${colors[idx % colors.length]} rounded-full transition-all duration-500`}
                style={{
                  width: `${(item.value / maxValue) * 100}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-border grid grid-cols-2 gap-4">
        <div>
          <p className="text-xs text-muted-foreground mb-1">Top Product</p>
          <p className="text-sm font-semibold text-foreground">{data[0]?.label}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Growth</p>
          <p className="text-sm font-semibold text-green-600 dark:text-green-400">
            +30%
          </p>
        </div>
      </div>
    </div>
  )
}
