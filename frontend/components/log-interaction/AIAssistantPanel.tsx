'use client'

import { useState, useRef, useEffect } from 'react'
import { ConversationSession, ChatMessage } from '@/lib/types'
import { suggestedPrompts, sampleChatMessages } from '@/lib/data/sample-data'
import { Send, Loader } from 'lucide-react'

interface AIAssistantPanelProps {
  conversation: ConversationSession | null
  aiSummary:string
}

export default function AIAssistantPanel({ conversation }: AIAssistantPanelProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(sampleChatMessages)
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return

    const userMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date(),
      avatar: '/avatars/user.svg',
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue('')
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const assistantMessage: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        role: 'assistant',
        content:
          'That&apos;s an excellent question. Based on the interaction context, I recommend focusing on the key outcomes and follow-up actions. Would you like me to generate a summary of this interaction?',
        timestamp: new Date(),
        avatar: '/avatars/ai.svg',
      }
      setMessages((prev) => [...prev, assistantMessage])
      setIsTyping(false)
    }, 1000)
  }

  const handleSuggestedPrompt = (promptText: string) => {
    handleSendMessage(promptText)
  }

  return (
    <div className="glass-card p-6 rounded-xl h-full flex flex-col">
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-foreground">AI Assistant</h2>
        <p className="text-sm text-muted-foreground mt-1">Real-time insights & suggestions</p>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto mb-4 space-y-4 pr-2 min-h-0">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full text-center">
            <div>
              <p className="text-muted-foreground mb-2">Select an HCP to start chatting</p>
              <p className="text-xs text-muted-foreground">
                The AI will help you generate insights and summaries
              </p>
            </div>
          </div>
        ) : (
          <>
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {message.role === 'assistant' && (
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-semibold text-primary">AI</span>
                  </div>
                )}

                <div
                  className={`max-w-xs px-4 py-2.5 rounded-lg ${
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground rounded-br-none'
                      : 'bg-sidebar-accent text-foreground rounded-bl-none'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.content}</p>
                  <p className="text-xs mt-1 opacity-70">
                    {message.timestamp.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>

                {message.role === 'user' && (
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-semibold text-primary-foreground">You</span>
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-3 items-end">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-xs font-semibold text-primary">AI</span>
                </div>
                <div className="bg-sidebar-accent px-4 py-2.5 rounded-lg rounded-bl-none">
                  <div className="flex gap-1 items-center h-6">
                    <div className="w-2 h-2 rounded-full bg-muted-foreground animate-pulse" />
                    <div className="w-2 h-2 rounded-full bg-muted-foreground animate-pulse delay-100" />
                    <div className="w-2 h-2 rounded-full bg-muted-foreground animate-pulse delay-200" />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Suggested Prompts */}
      {messages.length > 0 && !isTyping && (
        <div className="mb-4 space-y-2">
          <p className="text-xs font-medium text-muted-foreground mb-2">Quick actions:</p>
          <div className="space-y-2">
            {suggestedPrompts.slice(0, 2).map((prompt) => (
              <button
                key={prompt.id}
                onClick={() => handleSuggestedPrompt(prompt.text)}
                className="w-full text-left px-3 py-2 rounded-lg bg-sidebar-accent hover:bg-primary/10 text-sm text-foreground transition-colors"
              >
                {prompt.text}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Message Input */}
      <div className="border-t border-border pt-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                handleSendMessage(inputValue)
              }
            }}
            placeholder="Ask anything..."
            disabled={isTyping}
            className="flex-1 px-3 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
          />
          <button
            onClick={() => handleSendMessage(inputValue)}
            disabled={isTyping || !inputValue.trim()}
            className="p-2 rounded-lg bg-primary text-primary-foreground hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center"
          >
            {isTyping ? <Loader className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </button>
        </div>
        <p className="text-xs text-muted-foreground mt-2">Press Enter to send</p>
      </div>
    </div>
  )
}
