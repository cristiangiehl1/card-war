import { registerChatHandlers } from './chat.js'
import { registerRoomHandlers } from './room.js'

export function registerHandlers(io, socket) {
  registerChatHandlers(io, socket)
  registerRoomHandlers(io, socket)
}
