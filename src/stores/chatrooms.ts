import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { nanoid } from 'nanoid'

export type Chatroom = {
  id: string
  name: string
  createdAt: number
  lastMessageAt: number
}

type ChatroomsState = {
  chatrooms: Chatroom[]
  createChatroom: (name: string) => string
  deleteChatroom: (id: string) => void
  updateLastMessage: (roomId: string) => void
}

export const useChatroomsStore = create<ChatroomsState>()(
  persist(
    (set, get) => ({
      chatrooms: [],
      createChatroom: (name) => {
        const id = nanoid()
        const now = Date.now()
        const newRoom: Chatroom = { id, name, createdAt: now, lastMessageAt: now }
        set(state => ({ chatrooms: [...state.chatrooms, newRoom] }))
        return id
      },
      deleteChatroom: (id) => {
        set(state => ({ chatrooms: state.chatrooms.filter(r => r.id !== id) }))
      },
      updateLastMessage: (roomId) => {
        set(state => ({
          chatrooms: state.chatrooms.map(r => 
            r.id === roomId ? { ...r, lastMessageAt: Date.now() } : r
          )
        }))
      }
    }),
    { name: 'chatrooms-store' }
  )
)
