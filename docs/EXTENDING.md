# Extending the HealthCRM Layout

This guide demonstrates how to extend the CRM with additional features, pages, and components.

## Adding a New Navigation Item

### Step 1: Update MainLayout.tsx

```typescript
// components/layout/MainLayout.tsx

const navItems: NavItem[] = [
  // ... existing items ...
  {
    id: 'reports',
    label: 'Reports',
    icon: <FileText className="w-5 h-5" />,
    href: '/reports',
    badge: 0,
    tooltip: 'Generate and view reports',
  },
]
```

### Step 2: Create a New Page

```typescript
// app/reports/page.tsx

'use client'

import MainLayout from '@/components/layout/MainLayout'

export default function ReportsPage() {
  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Reports</h1>
        {/* Your content here */}
      </div>
    </MainLayout>
  )
}
```

## Creating a Modal Component

```typescript
// components/common/Modal.tsx

'use client'

import React from 'react'
import { X } from 'lucide-react'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
}

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="glass-card w-full max-w-md">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-glass-border">
            <h2 className="text-lg font-semibold">{title}</h2>
            <button
              onClick={onClose}
              className="p-1 rounded hover:bg-card transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="px-6 py-4">{children}</div>
        </div>
      </div>
    </>
  )
}
```

## Creating a Form Component

```typescript
// components/forms/HCPForm.tsx

'use client'

import React, { useState } from 'react'

interface HCPFormData {
  name: string
  specialization: string
  email: string
  phone: string
}

export function HCPForm({ onSubmit }: { onSubmit: (data: HCPFormData) => void }) {
  const [formData, setFormData] = useState<HCPFormData>({
    name: '',
    specialization: '',
    email: '',
    phone: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Name Input */}
      <div>
        <label className="block text-sm font-medium mb-2">Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Dr. Name"
          className={`
            w-full px-3 py-2
            rounded-lg
            bg-card border border-glass-border
            placeholder:text-muted-foreground
            focus:outline-none focus:ring-2 focus:ring-ring
          `}
          required
        />
      </div>

      {/* Specialization Input */}
      <div>
        <label className="block text-sm font-medium mb-2">Specialization</label>
        <input
          type="text"
          name="specialization"
          value={formData.specialization}
          onChange={handleChange}
          placeholder="e.g., Cardiology"
          className={`
            w-full px-3 py-2
            rounded-lg
            bg-card border border-glass-border
            placeholder:text-muted-foreground
            focus:outline-none focus:ring-2 focus:ring-ring
          `}
          required
        />
      </div>

      {/* Email Input */}
      <div>
        <label className="block text-sm font-medium mb-2">Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="email@example.com"
          className={`
            w-full px-3 py-2
            rounded-lg
            bg-card border border-glass-border
            placeholder:text-muted-foreground
            focus:outline-none focus:ring-2 focus:ring-ring
          `}
          required
        />
      </div>

      {/* Phone Input */}
      <div>
        <label className="block text-sm font-medium mb-2">Phone</label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="+1 (555) 123-4567"
          className={`
            w-full px-3 py-2
            rounded-lg
            bg-card border border-glass-border
            placeholder:text-muted-foreground
            focus:outline-none focus:ring-2 focus:ring-ring
          `}
          required
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className={`
          w-full px-4 py-2.5
          rounded-lg
          bg-primary text-primary-foreground
          font-medium
          hover:opacity-90
          transition-all duration-200
          focus:outline-none focus:ring-2 focus:ring-ring
        `}
      >
        Submit
      </button>
    </form>
  )
}
```

## Creating a Data Table Component

```typescript
// components/common/Table.tsx

'use client'

import React from 'react'

interface Column<T> {
  key: keyof T
  label: string
  render?: (value: any, item: T) => React.ReactNode
}

interface TableProps<T> {
  columns: Column<T>[]
  data: T[]
  keyExtractor: (item: T) => string | number
}

export function Table<T>({ columns, data, keyExtractor }: TableProps<T>) {
  return (
    <div className="glass-card rounded-lg overflow-hidden">
      <table className="w-full">
        <thead className="border-b border-glass-border bg-card/50">
          <tr>
            {columns.map((col) => (
              <th
                key={String(col.key)}
                className="px-6 py-3 text-left text-sm font-semibold text-foreground"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((item, idx) => (
            <tr
              key={keyExtractor(item)}
              className={`
                border-b border-glass-border
                ${idx % 2 === 0 ? 'bg-transparent' : 'bg-card/30'}
                hover:bg-card/50
                transition-colors duration-200
              `}
            >
              {columns.map((col) => (
                <td key={String(col.key)} className="px-6 py-4 text-sm">
                  {col.render ? col.render(item[col.key], item) : String(item[col.key])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {data.length === 0 && (
        <div className="px-6 py-12 text-center text-muted-foreground">
          No data available
        </div>
      )}
    </div>
  )
}
```

## Adding Toast Notifications

```typescript
// lib/hooks/useToast.ts

'use client'

import { useState } from 'react'
import { generateId } from '@/lib/utils/cn'

export interface Toast {
  id: string
  message: string
  type: 'success' | 'error' | 'info' | 'warning'
}

export function useToast() {
  const [toasts, setToasts] = useState<Toast[]>([])

  const addToast = (message: string, type: Toast['type'] = 'info') => {
    const id = generateId()
    const toast: Toast = { id, message, type }
    setToasts((prev) => [...prev, toast])

    // Auto-remove after 3 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 3000)

    return id
  }

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }

  return { toasts, addToast, removeToast }
}
```

## Creating a Custom Hook for API Calls

```typescript
// lib/hooks/useFetch.ts

'use client'

import { useState, useEffect } from 'react'

interface UseFetchOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  headers?: Record<string, string>
  body?: Record<string, any>
}

export function useFetch<T>(url: string, options?: UseFetchOptions) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const response = await fetch(url, {
          method: options?.method || 'GET',
          headers: options?.headers,
          body: options?.body ? JSON.stringify(options.body) : undefined,
        })

        if (!response.ok) {
          throw new Error(`API Error: ${response.status}`)
        }

        const result = (await response.json()) as T
        setData(result)
        setError(null)
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Unknown error'))
        setData(null)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [url, options])

  return { data, loading, error }
}
```

## Styling Custom Components

Always use the glass-effect and design tokens:

```typescript
// Custom component example
export function CustomCard() {
  return (
    <div
      className={`
        glass-effect
        p-6
        rounded-lg
        border border-glass-border
        shadow-lg
      `}
    >
      <h2 className="text-lg font-semibold text-foreground mb-4">
        Custom Card
      </h2>
      <p className="text-sm text-muted-foreground">
        Uses the glass-effect utility for consistent styling
      </p>
    </div>
  )
}
```

## Best Practices

1. **Always wrap pages with MainLayout** for consistent navigation
2. **Use semantic HTML** (section, article, nav, etc.)
3. **Follow the glass-effect pattern** for cards and modals
4. **Keep components small and focused** - one responsibility per file
5. **Use TypeScript** - define proper interfaces
6. **Add accessibility attributes** - aria-label, aria-expanded, etc.
7. **Test theme toggle** - verify dark/light mode compatibility
8. **Use the design tokens** - bg-primary, text-foreground, etc.

## Common Patterns

### Loading State
```typescript
if (loading) return <div>Loading...</div>
```

### Error State
```typescript
if (error) return <div className="text-destructive">{error.message}</div>
```

### Empty State
```typescript
if (!data) return <div className="text-muted-foreground">No data</div>
```

## Testing Your Extensions

1. Check theme toggle works in new components
2. Verify responsive layout on mobile
3. Test keyboard navigation
4. Check color contrast with accessibility tools
5. Verify form inputs with required fields

## Performance Tips

- Memoize components if they receive many props
- Use `useCallback` for event handlers in lists
- Lazy load images with `next/image`
- Split large pages into smaller components
- Use proper loading states for async operations
