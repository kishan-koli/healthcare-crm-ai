'use client'

import React from 'react'
import {
  Users,
  Calendar,
  AlertCircle,
  Zap,
  TrendingUp,
  Clock,
  CheckCircle2,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { api } from "@/lib/api"
import {
  sampleFollowUps,
} from '@/lib/data/sample-data'
import KPICard from '@/components/dashboard/KPICard'
import InteractionsTable from '@/components/dashboard/InteractionsTable'
import FollowUpsCard from '@/components/dashboard/FollowUpsCard'
import AIRecommendationsCard from '@/components/dashboard/AIRecommendationsCard'

export default function DashboardPage() {

  const [followUps, setFollowUps] = useState([])
  const [interactions, setInteractions] = useState<any[]>([])

  const [stats, setStats] = useState({
  total_hcps: 0,
  today_visits: 0,
  pending_followups: 0,
  ai_insights: 0,
});

    useEffect(() => {
  const fetchStats = async () => {
    try {
      const response = await api.get("/dashboard/stats");
      setStats(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  fetchStats();
  fetchInteractions()
}, []);


useEffect(() => {
  const fetchFollowUps = async () => {
    const response = await api.get("/followups/")
    setFollowUps(response.data)
  }

  fetchFollowUps()
}, [])

const fetchInteractions = async () => {
  try {
    const response = await api.get("/interactions/")

    const formatted = response.data.map((item: any) => ({
      id: item.id,
      hcpName: item.hcpName,
      type: item.type,
      date: new Date(item.date),
      duration: item.duration ?? 0,
      notes: item.topics,
    }))

    setInteractions(formatted)
  } catch (error) {
    console.log(error)
  }
}




  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Overview of your healthcare professional interactions and metrics
        </p>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title="Total HCPs"
          value={stats.total_hcps}
          icon={<Users className="w-5 h-5" />}
          trend={{ value: 12, direction: 'up' }}
          description="Active healthcare professionals"
        />
        <KPICard
          title="Today&apos;s Visits"
          value={stats.today_visits}
          icon={<Calendar className="w-5 h-5" />}
          trend={{ value: 8, direction: 'up' }}
          description="Scheduled interactions"
        />
        <KPICard
          title="Pending Follow-ups"
          value={stats.pending_followups}
          icon={<AlertCircle className="w-5 h-5" />}
          trend={{ value: 2, direction: 'down' }}
          description="Awaiting action"
          highlight
        />
        <KPICard
          title="AI Insights"
          value={stats.ai_insights}
          icon={<Zap className="w-5 h-5" />}
          trend={{ value: 24, direction: 'up' }}
          description="Generated this week"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Interactions Table */}
        <div className="lg:col-span-2">
        <InteractionsTable interactions={interactions} />
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Follow-ups Card */}
          <FollowUpsCard followUps={followUps} />

          {/* AI Recommendations */}
          <AIRecommendationsCard />
        </div>
      </div>
    </div>
  )
}
