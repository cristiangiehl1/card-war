const __GLOBAL_ROOM__ = 'global'
const __ROOMS__ = new Map()

__ROOMS__.set(__GLOBAL_ROOM__, {
  name: __GLOBAL_ROOM__,
  host: 'server',
  count: 0,
  messages: [],
})

function createRoom({ name, host, count }) {
  __ROOMS__.set(name, {
    name,
    host,
    count,
    messages: [],
  })

  return __ROOMS__
}

function updateRoom({ name, data }) {
  const roomFound = getRoom(name)

  if (data.host !== undefined) {
    roomFound.host = data.host
  }

  if (data.count !== undefined) {
    roomFound.count = data.count
  }

  if (data.name !== undefined) {
    roomFound.name = data.name
  }

  if (data.name && data.name !== name) {
    __ROOMS__.delete(name)
    __ROOMS__.set(data.name, roomFound)
  } else {
    __ROOMS__.set(name, roomFound)
  }

  return roomFound
}

function addMessage({ name, message }) {
  const roomFound = getRoom(name)

  roomFound.messages.push(message)

  if (roomFound.messages.length > 50) roomFound.messages.shift()

  return roomFound.messages
}

function deleteRoom(roomName) {
  getRoom(roomName)

  __ROOMS__.delete(roomName)
}

function getSocketRooms(roomsName) {
  return roomsName.map((name) => __ROOMS__.get(name)).filter(Boolean)
}

function getRooms() {
  return Array.from(__ROOMS__.values())
}

function getRoom(name) {
  const room = __ROOMS__.get(name)

  if (!room) {
    console.error(`Room ${name} not found`)
    return
  }

  return room
}

export {
  createRoom,
  updateRoom,
  addMessage,
  deleteRoom,
  getSocketRooms,
  getRoom,
  getRooms,
  __GLOBAL_ROOM__,
}
