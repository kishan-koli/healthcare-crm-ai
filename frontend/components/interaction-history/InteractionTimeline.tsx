'use client'

import { InteractionLog } from '@/lib/types'
import { Phone, Calendar, AlertCircle, CheckCircle, Clock, Tag } from 'lucide-react'
import { useRouter } from "next/navigation"

interface InteractionTimelineProps {
  logs: InteractionLog[]
}

const getSentimentColor = (sentiment: string) => {
  switch (sentiment) {
    case 'positive':
      return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
    case 'neutral':
      return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
    case 'negative':
      return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

const getTypeIcon = (type: string) => {
  switch (type) {
    case 'call':
      return <Phone className="w-4 h-4" />
    case 'meeting':
      return <Calendar className="w-4 h-4" />
    default:
      return <Clock className="w-4 h-4" />
  }
}

const getTypeColor = (type: string) => {
  switch (type) {
    case 'call':
      return 'bg-blue-500/20 text-blue-600 dark:text-blue-400'
    case 'meeting':
      return 'bg-purple-500/20 text-purple-600 dark:text-purple-400'
    case 'email':
      return 'bg-amber-500/20 text-amber-600 dark:text-amber-400'
    case 'presentation':
      return 'bg-pink-500/20 text-pink-600 dark:text-pink-400'
    default:
      return 'bg-gray-500/20 text-gray-600'
  }
}

export default function InteractionTimeline({ logs }: InteractionTimelineProps) {
  if (logs.length === 0) {
    return (
      <div className="glass-card p-12 rounded-lg text-center">
        <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
        <p className="text-muted-foreground">No interactions found</p>
      </div>
    )
  }

  return (
    <div className="relative space-y-6">
      {logs.map((log, index) => (
        <div key={log.id} className="relative">
          {/* Timeline line */}
          {index < logs.length - 1 && (
            <div className="absolute left-8 top-20 bottom-0 w-0.5 bg-gradient-to-b from-primary/50 to-primary/10" />
          )}

          {/* Timeline item */}
          <div className="glass-card p-6 rounded-lg hover:shadow-lg transition-all duration-200 relative z-10">
            <div className="flex gap-4">
              {/* Timeline dot */}
              <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground relative">
                {getTypeIcon(log.type)}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                {/* Header */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{log.hcpName}</h3>
                    <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      {log.date} at {log.time}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <span
                      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${getTypeColor(log.type)}`}
                    >
                      {getTypeIcon(log.type)}
                      {log.type.charAt(0).toUpperCase() + log.type.slice(1)}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${getSentimentColor(log.sentiment)}`}
                    >
                      {log.sentiment.charAt(0).toUpperCase() + log.sentiment.slice(1)}
                    </span>
                  </div>
                </div>

                {/* Products */}
                {log.productsDiscussed.length > 0 && (
                  <div className="mb-4 flex flex-wrap gap-2">
                    {log.productsDiscussed.map((product) => (
                      <div
                        key={product}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium"
                      >
                        <Tag className="w-3 h-3" />
                        {product}
                      </div>
                    ))}
                  </div>
                )}

                {/* Details */}
                <div className="space-y-3 mb-4">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                      Topics
                    </p>
                    <p className="text-sm text-foreground mt-1">{log.topics}</p>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                      Doctor Feedback
                    </p>
                    <p className="text-sm text-foreground mt-1">{log.doctorFeedback}</p>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                      Outcomes
                    </p>
                    <p className="text-sm text-foreground mt-1">{log.outcomes}</p>
                  </div>

                  {log.followUpAction && (
                    <div className="p-3 rounded-lg bg-accent/10 border border-accent/20">
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                        Follow-up Action
                      </p>
                      <p className="text-sm text-foreground flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                        {log.followUpAction}
                      </p>
                    </div>
                  )}

                  {log.aiSummary && (
                    <div className="p-3 rounded-lg bg-primary/5 border border-primary/20">
                      <p className="text-xs font-medium text-primary uppercase tracking-wide mb-1">
                        AI Summary
                      </p>
                      <p className="text-sm text-foreground">{log.aiSummary}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
