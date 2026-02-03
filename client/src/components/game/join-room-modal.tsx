'use client'

import { useState } from 'react'

import { useSocket } from '../../hooks/use-socket'
import { getStoredUser } from '../../utils/local-storage'
import type { StartGameSteps } from './start-game'

export interface JoinRoomModalProps {
  onNext: (nextStep: StartGameSteps) => void
  onClose: () => void
}

export function JoinRoomModal({ onNext, onClose }: JoinRoomModalProps) {
  // states
  const [roomName, setRoomName] = useState('')

  // hooks
  const { socket, availableRooms } = useSocket()

  // utils
  const user = getStoredUser()

  const handleCreateRoom = () => {
    if (!socket) return

    socket.emit('create-room', { roomName, username: user?.name })
    onClose()
  }

  const handleJoinRoom = (roomName: string) => {
    if (!socket) return

    socket.emit('join-room', { roomName, username: user?.name })
    onClose()
  }

  return (
    <>
      <h2 className='text-center text-2xl font-extrabold tracking-wide text-red-400'>
        Escolha uma sala
      </h2>

      {/* Rooms list */}
      <div className='mt-4 flex max-h-60 flex-col gap-2 overflow-y-auto'>
        {availableRooms.length <= 1 && (
          <p className='text-center text-gray-400'>Nenhuma sala disponível</p>
        )}

        {availableRooms
          .filter((room) => room.name !== 'global')
          .map((room) => (
            <div
              key={room.name}
              className='flex items-center justify-between rounded-xl bg-gray-800 p-4 shadow-inner shadow-black/30'
            >
              <div className='flex flex-col gap-1'>
                <div className='flex items-center gap-2'>
                  <p className='font-semibold text-white'>{room.name}</p>

                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                      room.count >= 2
                        ? 'bg-red-500/20 text-red-400'
                        : 'bg-emerald-500/20 text-emerald-400'
                    } `}
                  >
                    {room.count} / 2
                  </span>
                </div>

                <p className='text-sm text-gray-400'>Host: {room.host}</p>
              </div>

              <button
                onClick={() => handleJoinRoom(room.name)}
                disabled={room.count >= 2}
                className='bg-primary/80 hover:bg-primary rounded-lg px-4 py-1.5 font-bold transition-colors disabled:cursor-not-allowed disabled:bg-gray-600 disabled:opacity-50'
              >
                {room.count >= 2 ? 'Cheia' : 'Entrar'}
              </button>
            </div>
          ))}
      </div>

      {/* Divider */}
      <div className='my-4 flex items-center gap-2'>
        <div className='h-px flex-1 bg-gray-700' />
        <span className='text-sm text-gray-400'>ou crie sua sala</span>
        <div className='h-px flex-1 bg-gray-700' />
      </div>

      {/* Create room */}
      <div className='flex flex-col gap-2'>
        <label htmlFor='room-name' className='font-semibold text-gray-200'>
          Nome da Sala
        </label>
        <input
          id='room-name'
          name='room-name'
          type='text'
          value={roomName}
          onChange={(e) => setRoomName(e.target.value)}
          placeholder='X1 Honesto'
          className='rounded-xl bg-gray-800 p-3 font-semibold text-white focus:ring-2 focus:ring-red-500 focus:outline-none'
        />
        <button
          onClick={handleCreateRoom}
          className='bg-primary/80 hover:bg-primary mt-4 w-full cursor-pointer rounded-xl px-6 py-3 font-bold transition-colors disabled:opacity-40'
        >
          Criar nova sala
        </button>
      </div>
    </>
  )
}
