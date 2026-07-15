import React from 'react'
import { Zap, TrendingUp, Users, Calendar } from 'lucide-react'

interface Recommendation {
  id: string
  icon: React.ReactNode
  title: string
  description: string
  action: string
}

export default function AIRecommendationsCard() {
  const recommendations: Recommendation[] = [
    {
      id: '1',
      icon: <Users className="w-4 h-4" />,
      title: 'High-Value Contacts',
      description:
        'Dr. Chen and Dr. Thompson show highest engagement metrics. Schedule priority follow-ups.',
      action: 'Schedule',
    },
    {
      id: '2',
      icon: <Calendar className="w-4 h-4" />,
      title: 'Optimal Timing',
      description:
        'Best engagement windows are Tuesdays 2-4 PM. Adjust your outreach schedule accordingly.',
      action: 'Apply',
    },
    {
      id: '3',
      icon: <TrendingUp className="w-4 h-4" />,
      title: 'Growth Opportunity',
      description: 'Cardiology specialists show 28% higher conversion rates. Expand in this specialty.',
      action: 'Explore',
    },
  ]

  return (
    <div className="glass-card p-6 rounded-lg">
      <div className="flex items-center gap-2 mb-4">
        <Zap className="w-5 h-5 text-accent" />
        <h2 className="text-lg font-semibold text-foreground">AI Recommendations</h2>
      </div>

      <div className="space-y-3">
        {recommendations.map((rec) => (
          <div
            key={rec.id}
            className="p-3 rounded-lg bg-card/50 border border-border hover:bg-card transition-all duration-150 cursor-pointer group"
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-all duration-150">
                {rec.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm text-foreground">{rec.title}</p>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{rec.description}</p>
              </div>
              <button
                className="flex-shrink-0 text-xs font-semibold px-2 py-1 rounded-lg
                  bg-primary/20 text-primary hover:bg-primary/30
                  transition-all duration-150 whitespace-nowrap"
              >
                {rec.action}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div
        className="mt-4 p-3 rounded-lg bg-accent/10 border border-accent/20"
      >
        <p className="text-xs text-muted-foreground">
          <span className="font-semibold text-accent">💡 Pro Tip:</span> AI insights update hourly
          based on your interactions. More engagement = more accurate recommendations.
        </p>
      </div>
    </div>
  )
}
