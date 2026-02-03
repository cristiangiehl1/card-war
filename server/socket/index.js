import { Server } from 'socket.io'

import { registerHandlers } from './handlers/index.js'

export function initSocket(server) {
  const io = new Server(server, {
    cors: {
      origin: 'http://localhost:5173',
      methods: ['GET', 'POST'],
    },
  })

  io.on('connection', (socket) => {
    console.log(`User connected: ${socket.id}`)
    registerHandlers(io, socket)
  })
}
