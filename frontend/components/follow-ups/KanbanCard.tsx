'use client'

import React from 'react'
import { KanbanCard as KanbanCardType, FollowUpStatus } from '@/lib/types'
import { GripVertical, Trash2, Flag } from 'lucide-react'

interface KanbanCardProps {
  card: KanbanCardType
  status: FollowUpStatus
  onMove: (cardId: string, newStatus: FollowUpStatus) => void
}

export default function KanbanCard({ card, status, onMove }: KanbanCardProps) {
  const priorityColors: Record<string, string> = {
    high: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
    medium: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
    low: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
  }

  const getPriorityIcon = () => {
    if (card.priority === 'high') return <Flag className="w-4 h-4" />
    return null
  }

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('cardId', card.id)
  }

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      className="glass-card p-4 rounded-lg cursor-move hover:shadow-md transition-all duration-200 group"
    >
      <div className="flex gap-2 items-start">
        <GripVertical className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-0.5" />
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-foreground text-sm leading-tight mb-1">
            {card.title}
          </h4>
          <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
            {card.description}
          </p>

          <div className="flex items-center justify-between mb-3 gap-2">
            <span className="text-xs font-medium text-muted-foreground">
              {card.hcpName}
            </span>
            {card.specialty && (
              <span className="text-xs text-muted-foreground truncate">
                {card.specialty}
              </span>
            )}
          </div>

          {card.tags && card.tags.length > 0 && (
            <div className="flex gap-1.5 flex-wrap mb-3">
              {card.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary dark:bg-primary/20"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between">
            <span
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${priorityColors[card.priority]}`}
            >
              {getPriorityIcon()}
              {card.priority.charAt(0).toUpperCase() + card.priority.slice(1)}
            </span>
            <button
              onClick={() => onMove(card.id, 'completed')}
              className="p-1.5 hover:bg-muted rounded-lg transition-colors opacity-0 group-hover:opacity-100"
              title="Mark as completed"
            >
              <Trash2 className="w-4 h-4 text-muted-foreground hover:text-foreground" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
