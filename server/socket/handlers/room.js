import { randomUUID } from 'node:crypto'

import {
  __GLOBAL_ROOM__,
  addMessage,
  createRoom,
  deleteRoom,
  getRoom,
  getRooms,
  updateRoom,
} from '../../rooms/index.js'
import { EVENTS } from '../events.js'

export function registerRoomHandlers(io, socket) {
  socket.on('disconnecting', () => {
    for (const roomName of socket.rooms) {
      if (roomName === socket.id) continue

      console.log(
        `Usuário ${socket.data.username} desconectando da sala ${roomName}`
      )

      const socketRoomSet = io.sockets.adapter.rooms.get(roomName)
      const socketIds = Array.from(socketRoomSet)

      const serverMessage = {
        id: randomUUID(),
        user: 'server',
        content: `${socket.data.username} left room`,
        createdAt: new Date().toISOString(),
      }

      const updateRoomData = {
        count: socketIds.length - 1,
      }

      if (roomName === __GLOBAL_ROOM__) {
        console.log('SALA GLOBAL')

        io.emit(EVENTS.UPDATE_AVAILABLE_ROOM, {
          name: roomName,
          ...updateRoomData,
          host: 'server',
        })
        continue
      }

      if (socketIds.length <= 1) {
        console.log('DELETANDO A SALA ' + roomName)

        deleteRoom(roomName)
        io.emit(EVENTS.DELETE_ROOM, roomName)
        continue
      }

      const room = getRoom(roomName)
      const leavingSocketId = socket.id
      const leavingUsername = socket.data.username

      if (room.host === leavingUsername) {
        const nextHostSocket = socketIds.find((s) => s !== leavingSocketId)

        if (nextHostSocket) {
          const newSocket = io.sockets.sockets.get(nextHostSocket)
          updateRoomData.host = newSocket.data.username
        } else {
          updateRoomData.host = null
        }
      }

      addMessage({ name: roomName, message: serverMessage })
      const updatedRoom = updateRoom({ name: roomName, data: updateRoomData })

      console.log({ updateRoomData })

      io.to(roomName).emit(EVENTS.UPDATE_JOINNED_ROOM, updatedRoom)
      io.emit(EVENTS.UPDATE_AVAILABLE_ROOM, {
        name: roomName,
        ...updateRoomData,
      })
    }
  })

  socket.on(EVENTS.GET_AVAILABLE_ROOMS, () => {
    const rooms = getRooms()

    const availableRooms = rooms.map(({ host, name, count }) => ({
      host,
      name,
      count,
    }))

    socket.emit(EVENTS.AVAILABLE_ROOMS, availableRooms)
  })

  socket.on(EVENTS.CREATE_ROOM, (data) => {
    const { roomName, username } = data

    console.log(`USUARIO ${username} CRIOU A SALA ${roomName}`)

    if (!roomName) {
      socket.emit(EVENTS.ROOM_ERROR, {
        message: 'É necessário informar o nome da sala que deseja criar.',
      })
    }

    const roomExists = io.sockets.adapter.rooms.has(roomName)

    if (roomExists) {
      socket.emit(EVENTS.ROOM_ERROR, {
        message: 'Uma sala com esse nome já foi criada.',
      })
      return
    }

    socket.data.username = username
    socket.join(roomName)

    const serverMessage = {
      id: randomUUID(),
      user: 'server',
      content: `${username} created the room`,
      createdAt: new Date().toISOString(),
    }

    const newRoomObj = {
      name: roomName,
      host: username,
      count: 1,
    }

    createRoom(newRoomObj)
    addMessage({ name: roomName, message: serverMessage })
    const newRoom = getRoom(roomName)

    io.emit(EVENTS.UPDATE_AVAILABLE_ROOM, newRoomObj)
    io.to(roomName).emit(EVENTS.UPDATE_JOINNED_ROOM, newRoom)
  })

  socket.on(EVENTS.JOIN_ROOM, (data) => {
    const { roomName, username } = data

    console.log(`USUARIO ${username} DEU JOIN NA SALA ${roomName}`)

    const roomExists = io.sockets.adapter.rooms.has(roomName)

    let currentCount = 0

    if (roomExists) {
      currentCount = io.sockets.adapter.rooms.get(roomName)?.size || 0
    }

    if (roomName !== __GLOBAL_ROOM__ && currentCount >= 2) {
      socket.emit(EVENTS.ROOM_ERROR, {
        message: 'Essa sala já está cheia.',
      })
      return
    }

    socket.join(roomName)
    socket.data.username = username

    const newServerMessage = {
      id: randomUUID(),
      user: 'server',
      content: `${username} joinned room`,
      createdAt: new Date().toISOString(),
    }

    addMessage({ name: roomName, message: newServerMessage })
    const updatedRoom = updateRoom({
      name: roomName,
      data: { count: currentCount + 1 },
    })

    io.to(roomName).emit(EVENTS.UPDATE_JOINNED_ROOM, updatedRoom)
  })
}
