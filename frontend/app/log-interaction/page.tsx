'use client'

import MainLayout from '@/components/layout/MainLayout'
import LogInteractionPanel from '@/components/log-interaction/LogInteractionPanel'
import AIAssistantPanel from '@/components/log-interaction/AIAssistantPanel'
import { useState } from 'react'
import { createSampleConversation } from '@/lib/data/sample-data'

export default function LogInteractionPage() {
  const [selectedHcp, setSelectedHcp] = useState<string | null>(null)
  const [conversation, setConversation] = useState(
    selectedHcp ? createSampleConversation(selectedHcp, 'Dr. Sarah Chen') : null
  )
  const [aiSummary, setAiSummary] = useState("")

  const handleHcpSelect = (hcpId: string, hcpName: string) => {
    setSelectedHcp(hcpId)
    setConversation(createSampleConversation(hcpId, hcpName))
  }

  return (
    <MainLayout>
      <div className="h-full flex flex-col">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground">Log Interaction</h1>
          <p className="text-muted-foreground mt-1">
            Record and analyze healthcare professional interactions with AI assistance
          </p>
        </div>

        <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-0">
          <div className="lg:col-span-2">
            <LogInteractionPanel onHcpSelect={handleHcpSelect} />
          </div>

          <div className="lg:col-span-1">
            <AIAssistantPanel
              conversation={conversation}
              aiSummary={aiSummary}
            />
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
