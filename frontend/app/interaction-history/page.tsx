'use client'

import MainLayout from '@/components/layout/MainLayout'
import InteractionTimeline from '@/components/interaction-history/InteractionTimeline'
import { useState, useEffect } from 'react'
import { api } from '@/lib/api'
import { Search } from 'lucide-react'

export default function InteractionHistoryPage() {
  const [searchTerm, setSearchTerm] = useState('')

  const [logs, setLogs] = useState<any[]>([])

  const filteredLogs = logs.filter(
  (log) =>
    log.hcpName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.topics.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.outcomes.toLowerCase().includes(searchTerm.toLowerCase())
)

useEffect(() => {
  const fetchInteractions = async () => {
    try {
      const response = await api.get("/interactions/")

      const formattedLogs = response.data.map((item: any) => ({
  id: item.id,
  hcp_id: item.hcp_id,

  hcpName: item.hcpName,

  date: item.date,
  time: item.time,

  type: item.type,

  productsDiscussed: item.productsDiscussed,

  topics: item.topics,

  doctorFeedback: item.doctorFeedback,

  sentiment: item.sentiment,

  outcomes: item.outcomes,

  followUpAction: item.followUpAction,

  aiSummary: item.aiSummary,
}))

      setLogs(formattedLogs)
    } catch (error) {
      console.error(error)
    }
  }

  fetchInteractions()
}, [])

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Interaction History</h1>
          <p className="text-muted-foreground">
            View and manage past interactions with healthcare professionals
          </p>
        </div>

        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by HCP, topics, or outcomes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        <InteractionTimeline logs={filteredLogs} />
      </div>
    </MainLayout>
  )
}
