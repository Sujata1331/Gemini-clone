import { useState } from 'react'
import { Navigate, Link } from 'react-router-dom'
import { useAuthStore } from '../stores/auth'
import { useChatroomsStore } from '../stores/chatrooms'
import { toast } from 'sonner'

export default function DashboardPage() {
  const user = useAuthStore(s => s.user)
  const { chatrooms, createChatroom, deleteChatroom } = useChatroomsStore()
  const [newRoomName, setNewRoomName] = useState('')
  const [searchTerm, setSearchTerm] = useState('')

  if (!user) return <Navigate to="/" replace />

  const filteredRooms = chatrooms.filter(room => 
    room.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleCreateRoom = () => {
    if (!newRoomName.trim()) {
      toast.error('Room name cannot be empty')
      return
    }
    const roomId = createChatroom(newRoomName.trim())
    setNewRoomName('')
    toast.success('Chatroom created')
  }

  const handleDeleteRoom = (id: string, name: string) => {
    if (confirm(`Delete "${name}"?`)) {
      deleteChatroom(id)
      toast.success('Chatroom deleted')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-sm opacity-80">Signed in as {user.phoneE164}</p>
      </div>

      <div className="flex gap-3">
        <input
          type="text"
          placeholder="New chatroom name"
          value={newRoomName}
          onChange={(e) => setNewRoomName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleCreateRoom()}
          className="flex-1 border rounded px-3 py-2"
        />
        <button
          onClick={handleCreateRoom}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Create
        </button>
      </div>

      <div className="space-y-3">
        <input
          type="text"
          placeholder="Search chatrooms..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full border rounded px-3 py-2"
        />

        <div className="space-y-2">
          {filteredRooms.length === 0 ? (
            <p className="text-center text-gray-500 py-8">
              {searchTerm ? 'No chatrooms match your search' : 'No chatrooms yet. Create one above!'}
            </p>
          ) : (
            filteredRooms.map(room => (
              <div key={room.id} className="flex items-center justify-between p-3 border rounded">
                <Link 
                  to={`/chat/${room.id}`}
                  className="flex-1 hover:underline"
                >
                  <h3 className="font-medium">{room.name}</h3>
                  <p className="text-sm text-gray-500">
                    Created {new Date(room.createdAt).toLocaleDateString()}
                  </p>
                </Link>
                <button
                  onClick={() => handleDeleteRoom(room.id, room.name)}
                  className="ml-3 px-2 py-1 text-red-600 hover:bg-red-50 rounded"
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}


