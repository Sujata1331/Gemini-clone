import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { nanoid } from 'nanoid'

export type Message = {
  id: string
  roomId: string
  content: string
  isUser: boolean
  timestamp: number
  isTyping?: boolean
}

type MessagesState = {
  messages: Record<string, Message[]>
  addMessage: (roomId: string, content: string, isUser: boolean) => string
  setTyping: (roomId: string, isTyping: boolean) => void
  getMessages: (roomId: string) => Message[]
  clearRoom: (roomId: string) => void
}

export const useMessagesStore = create<MessagesState>()(
  persist(
    (set, get) => ({
      messages: {},
      addMessage: (roomId, content, isUser) => {
        const id = nanoid()
        const message: Message = {
          id,
          roomId,
          content,
          isUser,
          timestamp: Date.now()
        }
        set(state => ({
          messages: {
            ...state.messages,
            [roomId]: [...(state.messages[roomId] || []), message]
          }
        }))
        return id
      },
      setTyping: (roomId, isTyping) => {
        set(state => {
          const roomMessages = state.messages[roomId] || []
          const lastMessage = roomMessages[roomMessages.length - 1]
          
          if (isTyping && (!lastMessage || !lastMessage.isTyping)) {
            const typingMessage: Message = {
              id: nanoid(),
              roomId,
              content: 'AI is typing...',
              isUser: false,
              timestamp: Date.now(),
              isTyping: true
            }
            return {
              messages: {
                ...state.messages,
                [roomId]: [...roomMessages, typingMessage]
              }
            }
          } else if (!isTyping && lastMessage?.isTyping) {
            return {
              messages: {
                ...state.messages,
                [roomId]: roomMessages.slice(0, -1)
              }
            }
          }
          return state
        })
      },
      getMessages: (roomId) => {
        return get().messages[roomId] || []
      },
      clearRoom: (roomId) => {
        set(state => ({
          messages: {
            ...state.messages,
            [roomId]: []
          }
        }))
      }
    }),
    { name: 'messages-store' }
  )
)
