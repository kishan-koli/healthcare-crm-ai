'use client'

import React from 'react'
import { KanbanCard as KanbanCardType, FollowUpStatus } from '@/lib/types'
import KanbanCardComponent from './KanbanCard'

interface KanbanColumnProps {
  title: string
  description: string
  cards: KanbanCardType[]
  status: FollowUpStatus
  onCardMove: (cardId: string, newStatus: FollowUpStatus) => void
}

export default function KanbanColumn({
  title,
  description,
  cards,
  status,
  onCardMove,
}: KanbanColumnProps) {
  return (
    <div className="w-80 flex-shrink-0 flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-2">
          <h3 className="text-lg font-semibold text-foreground">{title}</h3>
          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-muted text-xs font-medium text-muted-foreground">
            {cards.length}
          </span>
        </div>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>

      <div className="space-y-3 flex-1 overflow-y-auto max-h-[calc(100vh-280px)]">
        {cards.length === 0 ? (
          <div className="flex items-center justify-center h-32 rounded-lg border border-dashed border-border">
            <p className="text-sm text-muted-foreground">No tasks</p>
          </div>
        ) : (
          cards.map((card) => (
            <KanbanCardComponent
              key={card.id}
              card={card}
              status={status}
              onMove={onCardMove}
            />
          ))
        )}
      </div>
    </div>
  )
}
