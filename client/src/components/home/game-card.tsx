'use client'

import { cn } from '../../lib/utils'

interface GameCardProps {
  value: number
  isRevealed?: boolean
  isSelected?: boolean
  onClick?: () => void
  className?: string
}

export function GameCard({
  value,
  isRevealed = false,
  isSelected = false,
  onClick,
  className,
}: GameCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'perspective-1000 relative h-28 w-20 transform cursor-pointer rounded-lg transition-all duration-300 md:h-32 md:w-24',
        isSelected && 'ring-primary scale-105 ring-2',
        onClick && 'hover:-translate-y-1 hover:scale-105',
        className
      )}
    >
      <div
        className={cn(
          'absolute inset-0 rounded-lg transition-transform duration-500 backface-hidden',
          isRevealed ? 'rotate-y-180' : ''
        )}
        style={{
          background:
            'linear-gradient(135deg, oklch(0.65 0.2 25) 0%, oklch(0.55 0.18 30) 100%)',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Card Back */}
        <div className='border-primary/30 absolute inset-0 flex items-center justify-center rounded-lg border'>
          <div className='border-primary-foreground/30 flex h-16 w-12 items-center justify-center rounded border-2 md:h-20 md:w-14'>
            <span className='text-primary-foreground/40 text-2xl font-bold md:text-3xl'>
              ?
            </span>
          </div>
        </div>
      </div>

      {/* Card Front */}
      <div
        className={cn(
          'bg-card border-border absolute inset-0 flex flex-col items-center justify-center rounded-lg border backface-hidden',
          isRevealed ? '' : 'rotate-y-180'
        )}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <span className='text-foreground text-3xl font-bold md:text-4xl'>
          {value}
        </span>
        <span className='text-muted-foreground mt-1 text-xs'>PONTOS</span>
      </div>
    </div>
  )
}
