import React from 'react'
import { Filter } from 'lucide-react'

interface DirectoryFiltersProps {
  selectedSpecialty: string
  selectedStatus: string
  onSpecialtyChange: (specialty: string) => void
  onStatusChange: (status: string) => void
}

const specialties = [
  'All Specialties',
  'Cardiology',
  'Pediatrics',
  'Orthopedics',
  'Neurology',
  'Oncology',
  'Psychiatry',
  'Dermatology',
  'General Practice',
]

const statuses = ['All Statuses', 'Active', 'Inactive', 'Pending']

export default function DirectoryFilters({
  selectedSpecialty,
  selectedStatus,
  onSpecialtyChange,
  onStatusChange,
}: DirectoryFiltersProps) {
  return (
    <div className="glass-card p-4 rounded-lg">
      <div className="flex items-center gap-3 mb-4">
        <Filter className="w-5 h-5 text-primary" />
        <h3 className="text-sm font-semibold text-foreground">Filters</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Specialty Filter */}
        <div>
          <label className="block text-xs font-medium text-muted-foreground mb-2">
            Specialty
          </label>
          <select
            value={selectedSpecialty}
            onChange={(e) =>
              onSpecialtyChange(e.target.value === 'All Specialties' ? 'all' : e.target.value)
            }
            className="w-full px-3 py-2 rounded-lg bg-card border border-border text-foreground
              text-sm focus:outline-none focus:ring-2 focus:ring-primary/50
              transition-all duration-200 cursor-pointer"
          >
            {specialties.map((specialty) => (
              <option
                key={specialty}
                value={specialty === 'All Specialties' ? 'all' : specialty}
              >
                {specialty}
              </option>
            ))}
          </select>
        </div>

        {/* Status Filter */}
        <div>
          <label className="block text-xs font-medium text-muted-foreground mb-2">Status</label>
          <select
            value={selectedStatus}
            onChange={(e) =>
              onStatusChange(e.target.value === 'All Statuses' ? 'all' : e.target.value.toLowerCase())
            }
            className="w-full px-3 py-2 rounded-lg bg-card border border-border text-foreground
              text-sm focus:outline-none focus:ring-2 focus:ring-primary/50
              transition-all duration-200 cursor-pointer"
          >
            {statuses.map((status) => (
              <option
                key={status}
                value={status === 'All Statuses' ? 'all' : status.toLowerCase()}
              >
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}
