import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface KPICardProps {
  title: string
  value: number
  icon: React.ReactNode
  trend?: {
    value: number
    direction: 'up' | 'down'
  }
  description: string
  highlight?: boolean
}

export default function KPICard({
  title,
  value,
  icon,
  trend,
  description,
  highlight,
}: KPICardProps) {
  const trendIcon = trend?.direction === 'up' ? TrendingUp : TrendingDown
  const TrendIcon = trendIcon
  const trendColor = trend?.direction === 'up' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
  const bgColor = highlight ? 'bg-accent/10' : ''

  return (
    <div className={`glass-card p-6 rounded-lg transition-all duration-200 hover:shadow-lg ${bgColor}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1">{title}</p>
          <h3 className="text-2xl font-bold text-foreground mb-2">{value}</h3>
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>
        <div className="p-3 rounded-lg bg-primary/10 text-primary">{icon}</div>
      </div>

      {trend && (
        <div className={`mt-4 flex items-center gap-1 ${trendColor}`}>
          <TrendIcon className="w-4 h-4" />
          <span className="text-sm font-semibold">{trend.value}%</span>
          <span className="text-xs text-muted-foreground ml-1">vs last period</span>
        </div>
      )}
    </div>
  )
}
