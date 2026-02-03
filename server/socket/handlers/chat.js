import { randomUUID } from 'node:crypto'

import {
  __GLOBAL_ROOM__,
  addMessage,
  getSocketRooms,
} from '../../rooms/index.js'
import { EVENTS } from '../events.js'

export function registerChatHandlers(io, socket) {
  socket.on(EVENTS.CHAT_MESSAGE, (data) => {
    const { username, roomName, content } = data

    console.log(`USUARIO ${username} MANDOU MENSAGEM PARA A SALA ${roomName}`)

    const newMessage = {
      id: randomUUID(),
      user: username,
      content,
      createdAt: new Date().toISOString(),
    }

    addMessage({ roomName, message: newMessage })
    const roomsNames = [...socket.rooms].filter((room) => room !== socket.id)
    const rooms = getSocketRooms(roomsNames)

    if (data.roomName === __GLOBAL_ROOM__) {
      io.emit(EVENTS.CHAT_MESSAGE, rooms)
    } else {
      io.to(roomName).emit(rooms)
    }
  })
}
