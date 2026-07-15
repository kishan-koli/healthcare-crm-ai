import React from 'react'
import { HealthcareProfessional } from '@/lib/types'
import { Phone, Mail, MapPin, } from 'lucide-react'

interface HCPDirectoryTableProps {
  hcps: HealthcareProfessional[]
}

const StatusBadge: Record<string, string> = {
  active: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200',
  inactive: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-200',
  pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-200',
}

function formatDate(date: Date): string {
  if (!date) return "--"
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function getDaysUntil(date: Date): number {
  const today = new Date()
  const diffTime = date.getTime() - today.getTime()
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
}

export default function HCPDirectoryTable({ hcps }: HCPDirectoryTableProps) {
  return (
    <div className="glass-card rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-card/50">
              <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Specialty
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Hospital
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Location
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Last Visit
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Next Follow-up
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {hcps.map((hcp) => {
              const daysUntilFollowUp = hcp.nextFollowUp
                ? getDaysUntil(hcp.nextFollowUp)
                  : 0;

              // const isOverdue = hcp.nextFollowUp && daysUntilFollowUp < 0;
              

              return (
                <tr
                  key={hcp.id}
                  className="border-b border-border hover:bg-card/50 transition-colors duration-150"
                >
                  <td className="px-6 py-4 text-sm font-semibold text-foreground">{hcp.name}</td>
                  <td className="px-6 py-4 text-sm text-foreground">{hcp.specialization}</td>
                  <td className="px-6 py-4 text-sm text-foreground">{hcp.hospital}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      {hcp.city}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">
                  {hcp.lastVisit ? formatDate(hcp.lastVisit) : "{formatDate(hcp.last_visit)}"}
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">
                  {hcp.nextFollowUp ? formatDate(hcp.nextFollowUp) : "{formatDate(hcp.next_followup)}"}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-block text-xs font-semibold px-3 py-1 rounded-full ${
                      StatusBadge[hcp.status] || StatusBadge.active
                      }`}
                    >
                      {hcp.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {hcp.phone && (
                        <button
                          className="p-1.5 rounded-lg hover:bg-card transition-all duration-150 text-muted-foreground hover:text-foreground"
                          title={hcp.phone}
                        >
                          <Phone className="w-4 h-4" />
                        </button>
                      )}
                      {hcp.email && (
                        <button
                          className="p-1.5 rounded-lg hover:bg-card transition-all duration-150 text-muted-foreground hover:text-foreground"
                          title={hcp.email}
                        >
                          <Mail className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
