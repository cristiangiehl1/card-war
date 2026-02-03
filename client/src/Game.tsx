'use client'

import { useState } from 'react'
import { CiSettings } from 'react-icons/ci'
import { GiSwordSlice } from 'react-icons/gi'
import { MdRestartAlt } from 'react-icons/md'
import { Navigate, useParams } from 'react-router'

import type { GameMode } from './@types/mode'
import type { Settings } from './@types/settings'
import { ChatMessage } from './components/game/chat-message'
import { GameOverModal } from './components/game/game-over-modal'
import { PlayerCards } from './components/game/player-cards'
import { StartGame } from './components/game/start-game'
import { INITAL_GAME_STATE } from './constants/initial-game-status'
import { drawRandomCard } from './utils/draw-random-card'

export default function Game() {
  // path params
  const { mode } = useParams<{ mode: GameMode }>()

  // states
  const [gameStatus, setGameStatus] = useState(INITAL_GAME_STATE)
  const [settings, setSettings] = useState<Settings>({
    draws: 1,
    maxRounds: 10,
    drawType: 'one',
  })
  const [isStartGameOpen, setIsStartGameOpen] = useState(true)

  // derived
  const remainingCards = gameStatus.deck.length
  const isGameOver = gameStatus.round === settings.maxRounds

  const restartMatch = () => {
    setGameStatus(INITAL_GAME_STATE)
  }

  const drawCards = () => {
    setGameStatus((prev) => {
      let deck = [...prev.deck]
      const player1Draws = []
      const player2Draws = []
      let player1Points = 0
      let player2Points = 0

      for (let i = 0; i < settings.draws; i++) {
        if (deck.length === 0) deck = [...INITAL_GAME_STATE.deck]

        const p1 = drawRandomCard(deck)
        player1Draws.push(p1.card)
        player1Points += p1.value

        if (deck.length === 0) deck = [...INITAL_GAME_STATE.deck]

        const p2 = drawRandomCard(deck)
        player2Draws.push(p2.card)
        player2Points += p2.value
      }

      const roundResult =
        player1Points > player2Points
          ? 'player1'
          : player1Points < player2Points
            ? 'player2'
            : 'tie'

      return {
        deck,
        round: prev.round + 1,
        roundResult,
        player1: {
          currentCards: player1Draws,
          previousDraws: [...prev.player1.previousDraws, ...player1Draws],
          score: prev.player1.score + (roundResult === 'player1' ? 1 : 0),
        },
        player2: {
          currentCards: player2Draws,
          previousDraws: [...prev.player2.previousDraws, ...player2Draws],
          score: prev.player2.score + (roundResult === 'player2' ? 1 : 0),
        },
      }
    })
  }

  if (!mode) {
    return <Navigate to={'/'} replace />
  }

  return (
    <div className='bg-background relative flex min-h-screen flex-col items-center justify-center overflow-hidden p-4'>
      {/** Modals */}
      <GameOverModal
        isGameOver={isGameOver}
        round={gameStatus.round}
        onRestart={restartMatch}
        player1Score={gameStatus.player1.score}
        player2Score={gameStatus.player2.score}
        mode={mode}
      />
      {/* <SettingsModal settings={settings} onClose={() => setIsStartGameOpen(false)} onChange={setSettings} isOpen={isStartGameOpen}/> */}
      <ChatMessage />
      <StartGame
        settings={settings}
        onClose={() => setIsStartGameOpen(false)}
        onChange={setSettings}
        isOpen={isStartGameOpen}
      />
      {/* Background glow effects */}
      <div className='bg-primary/10 absolute top-1/4 left-1/4 h-96 w-96 rounded-full blur-3xl' />
      <div className='bg-accent/10 absolute right-1/4 bottom-1/4 h-96 w-96 rounded-full blur-3xl' />

      {/* Header */}
      <header className='mt-4 mb-8 text-center'>
        <h1 className='text-foreground flex gap-2 text-4xl font-black tracking-tight md:text-5xl'>
          Card <span className='text-primary'>War</span>
          <GiSwordSlice className='text-primary' />
        </h1>
      </header>

      {/* Player 2 Score */}
      <div className='mb-4 flex items-center gap-4 rounded-xl border border-red-500/30 bg-red-500/20 px-6 py-3'>
        <span className='text-foreground font-semibold'>
          {mode === 'computer' ? 'Computer' : 'Player 2'}
        </span>
        <span className='text-3xl font-black text-red-400'>
          {gameStatus.player2.score}
        </span>
      </div>

      {/* Cards Area */}
      <div className='my-6 flex flex-col items-center gap-6'>
        {/* Player 2 | PC Cards */}
        <PlayerCards
          cards={gameStatus.player2.currentCards}
          draws={settings.draws}
          role='p2'
        />

        {/* VS */}
        <div className='relative grid grid-cols-3 place-content-center items-center gap-4'>
          <div className='bg-card/80 border-border rounded-full border px-6 py-2 backdrop-blur-sm'>
            <p className='text-muted-foreground text-sm'>
              Cards{' '}
              <span className='text-accent ml-1 font-bold'>
                {remainingCards}
              </span>
            </p>
          </div>
          <span className='text-accent text-center text-4xl font-black drop-shadow-lg'>
            VS
          </span>
          <div className='bg-card/80 border-border rounded-full border px-6 py-2 backdrop-blur-sm'>
            <p className='text-muted-foreground text-center text-sm'>
              Round{' '}
              <span className='text-accent ml-1 font-bold'>
                {gameStatus.round}
              </span>
            </p>
          </div>
        </div>

        {/* Player 1 Cards */}
        <PlayerCards
          cards={gameStatus.player1.currentCards}
          draws={settings.draws}
          role='p1'
        />
      </div>

      {/* Player 1 Score */}
      <div className='mt-4 flex items-center gap-4 rounded-xl border border-emerald-500/30 bg-emerald-500/20 px-6 py-3'>
        <span className='text-foreground font-semibold'>Player 1</span>
        <span className='text-3xl font-black text-emerald-400'>
          {gameStatus.player1.score}
        </span>
      </div>

      {/* Result Message */}
      <div className='mt-6 flex h-12 items-center justify-center'>
        {gameStatus.roundResult && !isGameOver && (
          <span
            className={`animate-pulse text-lg font-bold ${
              gameStatus.roundResult === 'player1'
                ? 'text-emerald-400'
                : gameStatus.roundResult === 'player2'
                  ? 'text-red-400'
                  : 'text-accent'
            }`}
          >
            {gameStatus.roundResult === 'player1' &&
              'Player 1 wins this round!'}
            {gameStatus.roundResult === 'player2' &&
              `${mode === 'computer' ? 'Computer' : 'Player 2'} wins this round!`}
            {gameStatus.roundResult === 'tie' && "It's a tie!"}
          </span>
        )}
      </div>

      {/* Draw Button */}
      <button
        onClick={drawCards}
        disabled={isGameOver}
        className='bg-primary text-primary-foreground shadow-primary/30 hover:bg-primary/90 rounded-xl px-10 py-4 text-lg font-bold shadow-lg transition-all hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100'
      >
        {isGameOver ? 'Game Over' : 'Draw Cards'}
      </button>

      <div className='fixed bottom-4 left-4 flex items-center justify-center gap-4 sm:left-8'>
        <button
          onClick={() => setIsStartGameOpen(true)}
          className='cursor-pointer'
          aria-label='Open settings'
        >
          <CiSettings size={24} />
        </button>

        <button
          onClick={restartMatch}
          className='cursor-pointer disabled:cursor-not-allowed disabled:text-white/50'
          aria-label='Restart game'
          disabled={gameStatus.round === 1}
        >
          <MdRestartAlt size={24} />
        </button>
      </div>
    </div>
  )
}
