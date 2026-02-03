import { type ReactNode, useEffect, useState } from 'react'
import { io, Socket } from 'socket.io-client'

import { type JoinnedRoom, type Room, SocketContext } from '../context/socket'

export function Providers({ children }: { children: ReactNode }) {
  const [socket] = useState<Socket>(() =>
    io('http://localhost:3001', { autoConnect: true })
  )
  const [joinnedRooms, setJoinnedRooms] = useState<JoinnedRoom[]>([])
  const [availableRooms, setAvailableRooms] = useState<Room[]>([])

  console.log({ joinnedRooms, availableRooms })

  // handles
  const handleUpdateAvailableRoom = (room: Room) => {
    setAvailableRooms((prev) => {
      const roomIndex = prev.findIndex(
        (storedRoom) => storedRoom.name === room.name
      )

      if (roomIndex === -1) {
        return [...prev, room]
      }

      return prev.map((storedRoom, index) =>
        index === roomIndex ? room : storedRoom
      )
    })
  }

  const handleUpdateJoinnedRoom = (room: JoinnedRoom) => {
    setJoinnedRooms((prev) => {
      const roomIndex = prev.findIndex(
        (storedRoom) => storedRoom.name === room.name
      )

      if (roomIndex === -1) {
        return [...prev, room]
      }

      return prev.map((storedRoom, index) =>
        index === roomIndex ? room : storedRoom
      )
    })
  }

  const handleDeleteRoom = (name: string) => {
    setJoinnedRooms((prev) => prev.filter((room) => room.name !== name))
    setAvailableRooms((prev) => prev.filter((room) => room.name !== name))
  }

  const handleUpdateAvailableRooms = (rooms: Room[]) => {
    setAvailableRooms(rooms)
  }

  useEffect(() => {
    if (!socket) return

    socket.on('update-joinned-room', handleUpdateJoinnedRoom)
    socket.on('update-available-room', handleUpdateAvailableRoom)
    socket.on('available-rooms', handleUpdateAvailableRooms)
    socket.on('delete-room', handleDeleteRoom)
    socket.on('chat-message', (rooms) => setJoinnedRooms(rooms))
    socket.on('room-error', (data) => console.error({ data }))

    return () => {
      socket.disconnect()
      socket.off('update-rooms')
      socket.off('room-error')
    }
  }, [socket])

  return (
    <SocketContext.Provider value={{ socket, joinnedRooms, availableRooms }}>
      {children}
    </SocketContext.Provider>
  )
}
