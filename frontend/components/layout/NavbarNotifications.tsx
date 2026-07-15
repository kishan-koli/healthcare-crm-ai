'use client'

import React, { useState } from 'react'
import { Bell, X, CheckCircle, AlertCircle, InfoIcon } from 'lucide-react'
import { NotificationItem } from '@/lib/types'

export default function NavbarNotifications() {
  const [isOpen, setIsOpen] = useState(false)
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: '1',
      title: 'New Follow-up Scheduled',
      description: 'Follow-up with Dr. Sarah Johnson scheduled for tomorrow',
      timestamp: new Date(Date.now() - 3600000),
      read: false,
      type: 'success',
    },
    {
      id: '2',
      title: 'AI Interaction Summary Ready',
      description: 'AI summary of last interaction is ready for review',
      timestamp: new Date(Date.now() - 7200000),
      read: false,
      type: 'info',
    },
    {
      id: '3',
      title: 'Medication Alert',
      description: 'Check potential drug interaction for patient #4521',
      timestamp: new Date(Date.now() - 86400000),
      read: true,
      type: 'warning',
    },
  ])

  const unreadCount = notifications.filter((n) => !n.read).length

  const getIcon = (type: NotificationItem['type']) => {
    const iconClass = 'w-5 h-5'
    switch (type) {
      case 'success':
        return <CheckCircle className={`${iconClass} text-green-500`} />
      case 'warning':
        return <AlertCircle className={`${iconClass} text-yellow-500`} />
      case 'error':
        return <AlertCircle className={`${iconClass} text-red-500`} />
      case 'info':
        return <InfoIcon className={`${iconClass} text-blue-500`} />
    }
  }

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    )
  }

  const clearNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  const formatTime = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const hours = Math.floor(diff / 3600000)

    if (hours < 1) return 'Just now'
    if (hours < 24) return `${hours}h ago`
    return Math.floor(hours / 24) + 'd ago'
  }

  return (
    <div className="relative">
      {/* Bell Icon Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`
          relative p-2 rounded-lg
          transition-all duration-200
          hover:bg-card
          focus:outline-none focus:ring-2 focus:ring-ring
          text-foreground
        `}
        aria-label="Notifications"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span
            className={`
              absolute top-1 right-1
              w-5 h-5 rounded-full
              bg-destructive text-destructive-foreground
              text-xs font-bold
              flex items-center justify-center
              animate-pulse
            `}
          >
            {unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div
          className={`
            absolute right-0 top-12 mt-2
            w-96
            glass-effect
            rounded-lg
            shadow-xl
            border border-glass-border
            z-50
          `}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-glass-border">
            <h3 className="text-sm font-semibold text-foreground">Notifications</h3>
            {unreadCount > 0 && (
              <span className="px-2 py-1 rounded-full bg-ring/20 text-ring text-xs font-medium">
                {unreadCount} new
              </span>
            )}
          </div>

          {/* Notifications List */}
          <div className="max-h-96 overflow-y-auto">
            {notifications.length > 0 ? (
              notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`
                    px-4 py-3
                    border-b border-glass-border
                    hover:bg-card/50
                    transition-colors duration-200
                    cursor-pointer
                    flex gap-3
                    last:border-b-0
                  `}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className="flex-shrink-0 mt-0.5">{getIcon(notification.type)}</div>
                  <div className="flex-1 min-w-0">
                    <p
                      className={`
                        text-sm font-medium
                        ${notification.read ? 'text-muted-foreground' : 'text-foreground'}
                      `}
                    >
                      {notification.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                      {notification.description}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1.5">
                      {formatTime(notification.timestamp)}
                    </p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      clearNotification(notification.id)
                    }}
                    className="flex-shrink-0 text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="Dismiss notification"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))
            ) : (
              <div className="px-4 py-8 text-center text-sm text-muted-foreground">
                No notifications
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-4 py-3 border-t border-glass-border bg-card/30">
            <button
              className="text-sm text-ring hover:text-ring/80 font-medium transition-colors"
              onClick={() => setIsOpen(false)}
            >
              View all notifications
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
