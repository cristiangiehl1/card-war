'use client'

import { useState } from 'react'

import type { User } from '../../@types/user'
import { useSocket } from '../../hooks/use-socket'
import { getStoredUser } from '../../utils/local-storage'
import type { StartGameSteps } from './start-game'

interface PlayerRegisterModalProps {
  onNext: (nextStep: StartGameSteps) => void
}

export function PlayerRegisterModal({ onNext }: PlayerRegisterModalProps) {
  // hooks
  const { socket } = useSocket()

  // utils
  const storedUser = getStoredUser()

  const [username, setUsername] = useState<string>(storedUser?.name ?? '')

  function handleNext(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const name = username.trim()
    if (!name) return

    const user: User = {
      id: storedUser?.id ?? crypto.randomUUID(),
      name,
    }

    socket?.emit('join-room', { roomName: 'global', username: name })
    socket?.emit('get-available-rooms')

    localStorage.setItem('@card-wars-user', JSON.stringify(user))
    onNext('join-room')
  }

  return (
    <>
      <h2 className='text-center text-2xl font-extrabold tracking-wide text-red-400'>
        Digite seu nome
      </h2>

      {/* Name input */}
      <form className='flex flex-col gap-2' onSubmit={handleNext}>
        <label htmlFor='player-name' className='font-semibold text-gray-200'>
          Nome
        </label>
        <input
          id='player-name'
          type='text'
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder='Your name...'
          className='rounded-xl bg-gray-800 p-3 font-semibold text-white focus:ring-2 focus:ring-red-500 focus:outline-none'
        />
        <button
          // onClick={handleNext}
          disabled={!username.trim()}
          className='mt-4 self-end rounded-lg bg-red-500 px-6 py-2 font-bold transition-colors hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-40'
        >
          Confirmar
        </button>
      </form>
    </>
  )
}
