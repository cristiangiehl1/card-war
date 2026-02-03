import type { GameMode } from '../../@types/mode'
import { cn } from '../../lib/utils'

export interface GameOverModalProps {
  isGameOver: boolean
  round: number
  player1Score: number
  player2Score: number
  onRestart: () => void
  mode: GameMode
}

export function GameOverModal({
  isGameOver,
  mode,
  round,
  player1Score,
  player2Score,
  onRestart,
}: GameOverModalProps) {
  const getWinner = () => {
    if (player1Score > player2Score) return 'player1'
    if (player1Score < player2Score) return 'player2'
  }

  const getWinnerText = () => {
    const winner = getWinner()

    if (winner === 'player1') return 'Victory! Player 1 wins the match 🏆'
    if (winner === 'player2')
      return `${mode === 'computer' ? 'Defeat! Computer' : 'Victory! Player 2'} wins the match 🏆`
    return 'Stalemate! No winner this time 🤝'
  }

  return (
    <div
      className={cn(
        'animate-in fade-in fixed inset-0 z-50 items-center justify-center bg-black/80 backdrop-blur-sm duration-300',
        isGameOver && round > 0 ? 'flex' : 'hidden'
      )}
    >
      <div className='bg-card border-border animate-in zoom-in-95 mx-4 w-full max-w-md rounded-2xl border p-8 text-center shadow-2xl duration-300'>
        <h2
          className={`mb-6 text-3xl font-black ${
            getWinner() === 'player1'
              ? 'text-emerald-400'
              : getWinner() === 'player2'
                ? 'text-red-400'
                : 'text-accent'
          }`}
        >
          {getWinnerText()}
        </h2>

        <h3 className='text-muted-foreground mb-4 text-lg'>Final Score</h3>

        <div className='mb-8 flex justify-center gap-8'>
          <div className='text-center'>
            <p className='text-muted-foreground mb-1 text-sm'>Player 1</p>
            <p className='text-4xl font-black text-emerald-400'>
              {player1Score}
            </p>
          </div>
          <div className='text-center'>
            <p className='text-muted-foreground mb-1 text-sm'>Player 2</p>
            <p className='text-4xl font-black text-red-400'>{player2Score}</p>
          </div>
        </div>

        <button
          onClick={onRestart}
          className='bg-primary text-primary-foreground shadow-primary/30 hover:bg-primary/90 w-full rounded-xl px-8 py-4 text-lg font-bold shadow-lg transition-all hover:scale-105'
        >
          Play Again
        </button>
      </div>
    </div>
  )
}
