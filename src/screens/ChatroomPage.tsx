import { useState, useEffect, useRef } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { useAuthStore } from '../stores/auth'
import { useChatroomsStore } from '../stores/chatrooms'
import { useMessagesStore } from '../stores/messages'
import MessageBubble from '../ui/MessageBubble'
import { toast } from 'sonner'

export default function ChatroomPage() {
  const { roomId } = useParams()
  const user = useAuthStore(s => s.user)
  const { chatrooms, updateLastMessage } = useChatroomsStore()
  const { getMessages, addMessage, setTyping } = useMessagesStore()
  
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  
  if (!user) return <Navigate to="/" replace />
  
  const room = chatrooms.find(r => r.id === roomId)
  if (!room) return <Navigate to="/dashboard" replace />
  
  const messages = getMessages(roomId!)
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }
  
  useEffect(() => {
    scrollToBottom()
  }, [messages])
  
  const generateAIResponse = async (userMessage: string) => {
    setIsLoading(true)
    setTyping(roomId!, true)
    
    // Simulate AI thinking time
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000))
    
    setTyping(roomId!, false)
    
    // Mock AI responses
    const responses = [
      "I’m doing great! 😊How are you feeling today? What’s going on?",
      "Glad to hear that! 😊✨What are you working on now—job applications, frontend project, Fiverr/Kwork setup, or something else?",
      "That's an interesting question! Let me think about that...",
      "I understand what you're asking. Here's my perspective on that topic.",
      "Great point! I'd like to explore that idea further with you.",
      "I see where you're coming from. Let me share some thoughts on that.",
      "That's a fascinating topic. I have a few ideas we could discuss.",
      "I appreciate you bringing that up. Here's what I think about it...",
      "That's a complex question that deserves a thoughtful response.",
      "I'm glad you asked about that. Let me give you my take on it."
    ]
    
    const response = responses[Math.floor(Math.random() * responses.length)]
    addMessage(roomId!, response, false)
    updateLastMessage(roomId!)
    setIsLoading(false)
  }
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return
    
    const userMessage = input.trim()
    setInput('')
    
    addMessage(roomId!, userMessage, true)
    updateLastMessage(roomId!)
    
    // Generate AI response
    await generateAIResponse(userMessage)
  }
  
  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <div className="flex items-center justify-between p-4 border-b">
        <div>
          <Link to="/dashboard" className="text-blue-600 hover:underline">
            ← Back to Dashboard
          </Link>
          <h1 className="text-xl font-semibold mt-1">{room.name}</h1>
        </div>
        <p className="text-sm text-gray-500">
          {messages.length} messages
        </p>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {messages.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            <p>No messages yet. Start the conversation!</p>
          </div>
        ) : (
          messages.map(message => (
            <div key={message.id} className="group">
              <MessageBubble message={message} />
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>
      
      <form onSubmit={handleSubmit} className="p-4 border-t">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            disabled={isLoading}
            className="flex-1 border rounded px-3 py-2 disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {isLoading ? 'Sending...' : 'Send'}
          </button>
        </div>
      </form>
    </div>
  )
}


