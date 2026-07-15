'use client'

import MainLayout from '@/components/layout/MainLayout'
import KanbanBoard from '@/components/follow-ups/KanbanBoard'
import { sampleKanbanCards } from '@/lib/data/sample-data'

export default function FollowUpsPage() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Follow-ups
          </h1>
          <p className="mt-2 text-muted-foreground">
            Manage pending follow-up actions organized by urgency
          </p>
        </div>

        <KanbanBoard cards={sampleKanbanCards} />
      </div>
    </MainLayout>
  )
}
