'use client'

import { useEffect, useState } from "react"
import { api } from "@/lib/api"
import { SentimentType } from '@/lib/types'
import { ChevronDown } from 'lucide-react'
import { useRouter } from "next/navigation"

const PRODUCTS = ['CardioSync™ Pro', 'DiagnoHealth®', 'OrthoFlow™', 'MobileDoc', 'PedCare Suite']
const INTERACTION_TYPES = ['call', 'meeting', 'email', 'presentation']
const SENTIMENTS: { value: SentimentType; label: string; color: string }[] = [
  { value: 'positive', label: 'Positive', color: 'bg-green-100 text-green-800' },
  { value: 'neutral', label: 'Neutral', color: 'bg-gray-100 text-gray-800' },
  { value: 'negative', label: 'Negative', color: 'bg-red-100 text-red-800' },
]


interface LogInteractionPanelProps {
  onHcpSelect?: (hcpId: string, hcpName: string) => void
  onSummaryGenerated?: (summary:string)=>void
}

export default function LogInteractionPanel({ onHcpSelect }: LogInteractionPanelProps) {
  const [selectedHcp, setSelectedHcp] = useState<string>('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [interactionType, setInteractionType] = useState<string>('')
  const [selectedProducts, setSelectedProducts] = useState<string[]>([])
  const [topics, setTopics] = useState('')
  const [feedback, setFeedback] = useState('')
  const [sentiment, setSentiment] = useState<SentimentType>('neutral')
  const [outcomes, setOutcomes] = useState('')
  const [followUp, setFollowUp] = useState('')
  const [aiSummary, setAiSummary] = useState("")
  const [showProductsDropdown, setShowProductsDropdown] = useState(false)
  const [showTypeDropdown, setShowTypeDropdown] = useState(false)
  const [hcps, setHcps] = useState<any[]>([])
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleHcpChange = (value: string) => {
    setSelectedHcp(value)
    const hcp = hcps.find((h:any) => h.id == value)

    if (hcp && onHcpSelect) {
    onHcpSelect(String(hcp.id), hcp.name)
    }
    
  }

  const handleProductToggle = (product: string) => {
    setSelectedProducts((prev) =>
      prev.includes(product) ? prev.filter((p) => p !== product) : [...prev, product]
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  if (!selectedHcp) {
  alert("Please select a Healthcare Professional")
  return
}

if (!interactionType) {
  alert("Please select Interaction Type")
  return
}

if (!topics.trim()) {
  alert("Please enter Topics")
  return
}

if (!outcomes.trim()) {
  alert("Please enter Outcomes")
  return
}

  try {
    setLoading(true)
    const response = await api.post("/interactions/", {
      hcp_id: Number(selectedHcp),
      interaction_type: interactionType,
      topics,
      sentiment,
      outcomes,
      follow_up: followUp,
      doctor_feedback: feedback,
      duration: 20,
      products_discussed: selectedProducts
    })

    alert("Interaction Saved Successfully")
    setLoading(false)
    router.push("/interaction-history")

    setSelectedHcp("")
    setDate("")
    setTime("")
    setInteractionType("")
    setSelectedProducts([])
    setTopics("")
    setFeedback("")
    setSentiment("neutral")
    setOutcomes("")
    setFollowUp("")
    setAiSummary(response.data.aiSummary)

  } catch (err) {
    setLoading(false)
    console.log(err)
  }
}

  useEffect(() => {
  const fetchHcps = async () => {
    try {
      const res = await api.get("/hcps/")
      setHcps(res.data)
    } catch (err) {
      console.log(err)
    }
  }

  fetchHcps()
}, [])

  return (
    <div className="glass-card p-8 rounded-xl h-full">
      <h2 className="text-2xl font-semibold text-foreground mb-6">Interaction Details</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* HCP Selection */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Healthcare Professional
          </label>
          <select
            value={selectedHcp}
            onChange={(e) => handleHcpChange(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">Select an HCP...</option>
            {hcps.map((hcp:any) => (
            <option key={hcp.id} value={hcp.id}>
            {hcp.name} - {hcp.specialty}
            </option>
            ))}
          </select>
        </div>

        {/* Date and Time */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Time</label>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        {/* Interaction Type */}
        <div className="relative">
          <label className="block text-sm font-medium text-foreground mb-2">Type</label>
          <button
            type="button"
            onClick={() => setShowTypeDropdown(!showTypeDropdown)}
            className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground flex items-center justify-between hover:bg-sidebar-accent transition-colors"
          >
            {interactionType || 'Select type...'}
            <ChevronDown className="w-4 h-4" />
          </button>
          {showTypeDropdown && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-background border border-border rounded-lg shadow-lg z-10">
              {INTERACTION_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => {
                    setInteractionType(type)
                    setShowTypeDropdown(false)
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-sidebar-accent transition-colors first:rounded-t-lg last:rounded-b-lg capitalize"
                >
                  {type}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Products Discussed */}
        <div className="relative">
          <label className="block text-sm font-medium text-foreground mb-2">
            Products Discussed
          </label>
          <button
            type="button"
            onClick={() => setShowProductsDropdown(!showProductsDropdown)}
            className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground flex items-center justify-between hover:bg-sidebar-accent transition-colors"
          >
            {selectedProducts.length > 0
              ? `${selectedProducts.length} selected`
              : 'Select products...'}
            <ChevronDown className="w-4 h-4" />
          </button>

          {showProductsDropdown && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-background border border-border rounded-lg shadow-lg z-10 p-3 space-y-2">
              {PRODUCTS.map((product) => (
                <label key={product} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedProducts.includes(product)}
                    onChange={() => handleProductToggle(product)}
                    className="w-4 h-4 rounded"
                  />
                  <span className="text-sm text-foreground">{product}</span>
                </label>
              ))}
            </div>
          )}

          {selectedProducts.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {selectedProducts.map((product) => (
                <span
                  key={product}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary text-sm"
                >
                  {product}
                  <button
                    type="button"
                    onClick={() => handleProductToggle(product)}
                    className="text-primary hover:text-primary/80"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Topics */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Topics</label>
          <textarea
            value={topics}
            onChange={(e) => setTopics(e.target.value)}
            placeholder="What topics were discussed?"
            rows={2}
            className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
          />
        </div>

        {/* Doctor Feedback */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Doctor Feedback</label>
          <textarea
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="Record the doctor&apos;s feedback..."
            rows={2}
            className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
          />
        </div>

        {/* Sentiment */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-3">Sentiment</label>
          <div className="flex gap-3">
            {SENTIMENTS.map(({ value, label, color }) => (
              <button
                key={value}
                type="button"
                onClick={() => setSentiment(value)}
                className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all ${
                  sentiment === value
                    ? `${color} ring-2 ring-primary`
                    : 'bg-sidebar-accent text-foreground hover:bg-sidebar-primary/20'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Outcomes */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Outcomes</label>
          <textarea
            value={outcomes}
            onChange={(e) => setOutcomes(e.target.value)}
            placeholder="What were the outcomes of this interaction?"
            rows={2}
            className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
          />
        </div>

        {/* Follow-up Action */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Follow-up Action
          </label>
          <textarea
            value={followUp}
            onChange={(e) => setFollowUp(e.target.value)}
            placeholder="What follow-up action is needed?"
            rows={2}
            className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
          />
        </div>

        {/* Submit Button */}
        <button
        type="submit"
        disabled={loading}
        className="w-full px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold"
        >
        {loading ? "Saving..." : "Save Interaction"}
        </button>

        {aiSummary && (
        <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
        <h3 className="font-semibold mb-2">
        AI Summary
        </h3>

        <p className="text-sm">
        {aiSummary}
        </p>
        </div>
        )}
      </form>
    </div>
  )
}
