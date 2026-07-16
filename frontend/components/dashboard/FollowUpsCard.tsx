import React from 'react'
import { FollowUp } from '@/lib/types'
import { AlertCircle, CheckCircle2, Clock } from 'lucide-react'

interface FollowUpsCardProps {
  followUps: FollowUp[]
}

const StatusIcon: Record<string, React.ReactNode> = {
  pending: <Clock className="w-4 h-4" />,
  completed: <CheckCircle2 className="w-4 h-4" />,
  overdue: <AlertCircle className="w-4 h-4" />,
}

const StatusColor: Record<string, string> = {
  pending: 'text-yellow-600 dark:text-yellow-400',
  completed: 'text-green-600 dark:text-green-400',
  overdue: 'text-red-600 dark:text-red-400',
}

const PriorityBadge: Record<string, string> = {
  low: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200',
  medium: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-200',
  high: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200',
}

function formatDate(date?: string | Date) {
  if (!date) return "No Date";

  const d = new Date(date);

  if (isNaN(d.getTime())) return "No Date";

  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function FollowUpsCard({ followUps }: FollowUpsCardProps) {
  const overdueCount = followUps.filter((f) => f.status === 'overdue').length
  const pendingCount = followUps.filter((f) => f.status === 'pending').length

  return (
    <div className="glass-card p-6 rounded-lg">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-foreground mb-1">Upcoming Follow-ups</h2>
        <p className="text-xs text-muted-foreground">
          {pendingCount} pending, {overdueCount} overdue
        </p>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {followUps.slice(0, 6).map((followUp) => (
          <div
            key={followUp.id}
            className={`p-3 rounded-lg border transition-all duration-150 cursor-pointer hover:bg-card/50
              ${
                followUp.status === 'overdue'
                  ? 'border-red-200 dark:border-red-900 bg-red-50/50 dark:bg-red-900/10'
                  : 'border-border'
              }`}
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex-1">
                <p className="font-medium text-sm text-foreground truncate">{followUp.hcpName}</p>
                <p className="text-xs text-muted-foreground mt-1">{followUp.notes}</p>
              </div>
              <div className={`flex-shrink-0 ${StatusColor[followUp.status]}`}>
                {StatusIcon[followUp.status]}
              </div>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-muted-foreground">
                {formatDate(followUp.dueDate)}
              </span>
              <span className={`text-xs font-semibold px-2 py-1 rounded-full ${PriorityBadge[followUp.priority]}`}>
                {(followUp.priority ?? "medium").charAt(0).toUpperCase() +
                  (followUp.priority ?? "medium").slice(1)}
              </span>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-4 py-2 rounded-lg border border-border text-sm font-medium
        text-foreground hover:bg-card transition-all duration-200">
        View All Follow-ups
      </button>
    </div>
  )
}
