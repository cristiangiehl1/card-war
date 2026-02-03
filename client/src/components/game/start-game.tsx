'use client'

import { useState } from 'react'

import type { Settings } from '../../@types/settings'
import { cn } from '../../lib/utils'
import { JoinRoomModal } from './join-room-modal'
import { PlayerRegisterModal } from './player-register-modal'
import { SettingsModal } from './settings-modal'

export type StartGameSteps = 'register' | 'settings' | 'join-room'

export interface StartGameProps {
  onClose: () => void
  isOpen: boolean
  settings: Settings
  onChange: (settings: Settings) => void
}

export function StartGame({
  isOpen,
  onChange,
  onClose,
  settings,
}: StartGameProps) {
  const [step, setStep] = useState<StartGameSteps>('register')

  const handleNext = (nextStep: StartGameSteps) => {
    setStep(nextStep)
  }

  return (
    <div
      className={cn(
        'fixed inset-0 z-50 items-center justify-center',
        isOpen ? 'flex' : 'hidden'
      )}
    >
      {/* Overlay */}
      <div
        className={'absolute inset-0 bg-black/50 backdrop-blur-sm'}
        // onClick={onClose}
      />

      <div className='relative z-20 flex w-80 flex-col gap-6 rounded-2xl border-2 border-red-500 bg-linear-to-br from-gray-900 via-gray-800 to-gray-900 p-6 text-white shadow-2xl md:w-96'>
        {step === 'register' && <PlayerRegisterModal onNext={handleNext} />}
        {step === 'join-room' && (
          <JoinRoomModal onNext={handleNext} onClose={onClose} />
        )}
        {step === 'settings' && (
          <SettingsModal
            onChange={onChange}
            onClose={onClose}
            settings={settings}
          />
        )}
      </div>
    </div>
  )
}
