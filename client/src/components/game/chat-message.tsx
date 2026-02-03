'use client'

import { formatDistanceToNow } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { useState } from 'react'
import { IoSend } from 'react-icons/io5'
import { LuMessageCircleMore } from 'react-icons/lu'

import type { Message, Room } from '../../context/socket'
import { useSocket } from '../../hooks/use-socket'
import { cn } from '../../lib/utils'
import { getStoredUser } from '../../utils/local-storage'

export function ChatMessage() {
  // hooks
  const { socket, joinnedRooms } = useSocket()
  const user = getStoredUser()

  // states
  const [isOpen, setIsOpen] = useState(false)
  const [tab, setTab] = useState<string>('global')

  // derived
  const currentRoom = joinnedRooms.find((room) => room.name === tab)

  // handles
  const handleSendMessage = (data: FormData) => {
    if (!socket) return

    const message = String(data.get('message'))

    if (!message || message.length === 0) return

    socket.emit('chat-message', {
      roomName: tab,
      content: message,
      username: user?.name,
    })
  }

  const handleRenderRoomMessages = (messages?: Message[]) => {
    return (
      <div className='h-[45vh] max-h-105 space-y-3 overflow-y-auto p-4 text-sm'>
        {messages ? (
          messages.map((message) => {
            const writer = message.user
            const formattedDate = formatDistanceToNow(
              new Date(message.createdAt),
              {
                locale: ptBR,
                addSuffix: true,
              }
            )
            return (
              <div
                key={message.id}
                className='flex gap-3 px-4 py-2 transition hover:bg-white/5'
              >
                {/* Avatar */}
                <div className='bg-muted flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold'>
                  {writer.charAt(0).toUpperCase()}
                </div>

                {/* Content */}
                <div className='flex flex-col gap-1'>
                  {/* Header */}
                  <div className='flex items-center gap-2'>
                    <span
                      className={cn(
                        'text-sm font-semibold',
                        writer === 'server' && 'text-yellow-400',
                        writer === user?.name && 'text-primary'
                      )}
                    >
                      {writer}
                    </span>

                    <span className='text-muted-foreground text-xs'>
                      {formattedDate}
                    </span>
                  </div>

                  {/* Message */}
                  <p className='text-foreground text-sm leading-relaxed'>
                    {message.content}
                  </p>
                </div>
              </div>
            )
          })
        ) : (
          <p className='px-4 py-2'>
            Ninguém comentou nada nessa sala, seja o primeiro!
          </p>
        )}
      </div>
    )
  }

  const renderTabs = (rooms: Room[]) => {
    return (
      <div className='border-border flex overflow-hidden rounded-t-xl border-b'>
        {rooms.map((room) => (
          <button
            key={room.name}
            onClick={() => setTab(room.name)}
            className={cn(
              'flex flex-1 items-center justify-center gap-2 px-4 py-3 text-sm font-medium transition-colors',
              tab === room.name
                ? 'bg-background text-foreground'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {room.name[0].toUpperCase() + room.name.slice(1)}
            <span className='bg-muted rounded-full px-2 py-0.5 text-xs'>
              {room.count}
            </span>
          </button>
        ))}
      </div>
    )
  }

  return (
    <div className='fixed right-4 bottom-4 z-40 sm:right-8'>
      {/* CHAT WINDOW */}
      <div
        className={cn(
          'border-border bg-card mb-4 w-[85vw] min-w-80 rounded-xl border shadow-lg transition-all duration-200 sm:w-90',
          isOpen
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-4 opacity-0'
        )}
      >
        {/* HEADER / TABS */}

        {renderTabs(joinnedRooms)}

        {/* MESSAGES */}
        {handleRenderRoomMessages(currentRoom?.messages)}

        {/* INPUT */}
        <form
          className='border-border flex gap-2 border-t p-3'
          action={handleSendMessage}
        >
          <input
            name='message'
            placeholder='Digite sua mensagem...'
            className='bg-input text-foreground placeholder:text-muted-foreground focus:ring-ring w-full rounded-lg px-3 py-2 text-sm focus:ring-2 focus:outline-none'
          />
          <button aria-label='Send chat message'>
            <IoSend size={20} />
          </button>
        </form>
      </div>

      {/* TRIGGER BUTTON */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className='bg-primary text-primary-foreground relative ml-auto flex size-14 items-center justify-center rounded-full shadow-lg transition hover:opacity-90'
      >
        <LuMessageCircleMore size={26} />

        <div className='bg-muted text-foreground ring-background absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full text-[11px] font-bold ring-2'>
          1
        </div>
      </button>
    </div>
  )
}
