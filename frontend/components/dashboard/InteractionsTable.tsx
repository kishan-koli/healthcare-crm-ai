import React from 'react'
import { Interaction } from '@/lib/types'
import { Phone, Calendar, Mail, Presentation } from 'lucide-react'

interface InteractionsTableProps {
  interactions: Interaction[]
}

const InteractionTypeIcon: Record<string, React.ReactNode> = {
  call: <Phone className="w-4 h-4" />,
  meeting: <Calendar className="w-4 h-4" />,
  email: <Mail className="w-4 h-4" />,
  presentation: <Presentation className="w-4 h-4" />,
  "doctor visit": <Calendar className="w-4 h-4" />,
  "in-person visit": <Calendar className="w-4 h-4" />,
}

const InteractionTypeBadge: Record<string, string> = {
  call: "bg-blue-100 text-blue-700",
  meeting: "bg-purple-100 text-purple-700",
  email: "bg-gray-100 text-gray-700",
  presentation: "bg-amber-100 text-amber-700",
  "doctor visit": "bg-green-100 text-green-700",
  "in-person visit": "bg-green-100 text-green-700",
}

// function formatDate(date: Date): string {
//   return date.toLocaleDateString('en-US', {
//     month: 'short',
//     day: 'numeric',
//     year: 'numeric',
//   })
// }

export default function InteractionsTable({ interactions }: InteractionsTableProps) {
  return (
    <div className="glass-card rounded-lg overflow-hidden">
      <div className="p-6 border-b border-border">
        <h2 className="text-lg font-semibold text-foreground">Recent Interactions</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-card/50">
              <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                HCP Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Type
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Duration
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Notes
              </th>
            </tr>
          </thead>
          <tbody>
            {interactions.map((interaction, index) => (
              <tr
                key={interaction.id}
                className="border-b border-border hover:bg-card/50 transition-colors duration-150"
              >
                <td className="px-6 py-4 text-sm font-medium text-foreground">
                  {interaction.hcpName}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${
                      InteractionTypeBadge[interaction.type] ?? "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {InteractionTypeIcon[interaction.type] ?? <Calendar className="w-4 h-4" />}
                    {interaction.type.charAt(0).toUpperCase() + interaction.type.slice(1)}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-foreground">
                  {new Date(interaction.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </td>
                <td className="px-6 py-4 text-sm text-muted-foreground">
                  {interaction.duration} min
                </td>
                <td className="px-6 py-4 text-sm text-muted-foreground max-w-xs truncate">
                  {interaction.notes}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="px-6 py-4 border-t border-border text-center">
        <button className="text-sm font-medium text-primary hover:text-primary/80 transition-colors">
          View All Interactions →
        </button>
      </div>
    </div>
  )
}
