import { createContext } from 'react'
import { Socket } from 'socket.io-client'

export interface Message {
  id: string
  user: string
  content: string
  createdAt: string
}

export interface Room {
  name: string
  host: string
  count: number
}

export interface JoinnedRoom extends Room {
  messages: Message[]
}

interface SocketContextType {
  socket: Socket | null
  joinnedRooms: JoinnedRoom[]
  availableRooms: Room[]
}

export const SocketContext = createContext<SocketContextType>({
  socket: null,
  joinnedRooms: [],
  availableRooms: [],
})
