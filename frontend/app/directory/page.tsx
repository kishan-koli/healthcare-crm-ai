'use client'

import React, { useState, useMemo, useEffect } from 'react'
import { Search } from 'lucide-react'
import { api } from '@/lib/api'
import HCPDirectoryTable from '@/components/directory/HCPDirectoryTable'
import DirectoryFilters from '@/components/directory/DirectoryFilters'

export default function DirectoryPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('all')
  const [selectedStatus, setSelectedStatus] = useState<string>('all')

  const [hcps, setHcps] = useState<any[]>([])

  useEffect(() => {
  const fetchHCPs = async () => {
    try {
      const response = await api.get("/hcps")

      const formattedData = response.data.map((hcp: any) => ({
        ...hcp,
        specialty: hcp.specialization,
        lastVisit: hcp.last_visit ? new Date(hcp.last_visit) : new Date(),
        nextFollowUp: hcp.next_followup ? new Date(hcp.next_followup) : new Date(),
        }))

        setHcps(formattedData)
        } catch (error) {
        console.error(error)
    }
  }

  fetchHCPs()
}, [])

  const filteredHCPs = useMemo(() => {
    return hcps.filter((hcp) => {
      const matchesSearch =
        hcp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        hcp.hospital.toLowerCase().includes(searchQuery.toLowerCase()) ||
        hcp.city.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesSpecialty = selectedSpecialty === 'all' || hcp.specialization === selectedSpecialty
      const matchesStatus = selectedStatus === 'all' || hcp.status === selectedStatus

      return matchesSearch && matchesSpecialty && matchesStatus
    })
  }, [hcps, searchQuery, selectedSpecialty, selectedStatus])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">HCP Directory</h1>
        <p className="text-muted-foreground mt-1">
          Browse and manage your healthcare professional network
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search by name, hospital, or city..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-card border border-border
            text-foreground placeholder:text-muted-foreground
            focus:outline-none focus:ring-2 focus:ring-primary/50
            transition-all duration-200"
        />
      </div>

      {/* Filters */}
      <DirectoryFilters
        selectedSpecialty={selectedSpecialty}
        selectedStatus={selectedStatus}
        onSpecialtyChange={setSelectedSpecialty}
        onStatusChange={setSelectedStatus}
      />

      {/* Results Count */}
      <div className="text-sm text-muted-foreground">
        Showing <span className="font-semibold text-foreground">{filteredHCPs.length}</span> of{' '}
        <span className="font-semibold text-foreground">{hcps.length}</span> healthcare
        professionals
      </div>

      {/* HCP Table */}
      {filteredHCPs.length > 0 ? (
        <HCPDirectoryTable hcps={filteredHCPs} />
      ) : (
        <div className="glass-card p-12 text-center rounded-lg">
          <p className="text-muted-foreground">No healthcare professionals found.</p>
          <button
            onClick={() => {
              setSearchQuery('')
              setSelectedSpecialty('all')
              setSelectedStatus('all')
            }}
            className="mt-4 px-4 py-2 rounded-lg bg-primary text-primary-foreground
              hover:bg-primary/90 transition-all duration-200"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  )
}
