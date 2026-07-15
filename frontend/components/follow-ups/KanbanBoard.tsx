'use client'

import React, { useState } from 'react'
import { KanbanCard as KanbanCardType, FollowUpStatus } from '@/lib/types'
import KanbanColumn from './KanbanColumn'

interface KanbanBoardProps {
  cards: KanbanCardType[]
}

export default function KanbanBoard({ cards }: KanbanBoardProps) {
  const [allCards, setAllCards] = useState(cards)

  const columns: { status: FollowUpStatus; title: string; description: string }[] = [
    {
      status: 'today',
      title: 'Today',
      description: 'Due today',
    },
    {
      status: 'tomorrow',
      title: 'Tomorrow',
      description: 'Due tomorrow',
    },
    {
      status: 'upcoming',
      title: 'Upcoming',
      description: 'Due later this week',
    },
    {
      status: 'completed',
      title: 'Completed',
      description: 'Finished actions',
    },
  ]

  const handleCardMove = (cardId: string, newStatus: FollowUpStatus) => {
    setAllCards(
      allCards.map((card) =>
        card.id === cardId ? { ...card, status: newStatus } : card
      )
    )
  }

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto pb-4">
        <div className="flex gap-6 min-w-max">
          {columns.map((column) => (
            <KanbanColumn
              key={column.status}
              title={column.title}
              description={column.description}
              cards={allCards.filter((card) => card.status === column.status)}
              status={column.status}
              onCardMove={handleCardMove}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
