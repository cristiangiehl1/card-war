import { cardIconMap } from '../../@types/card-icon-map'
import { cn } from '../../lib/utils'

interface EmptyListProps {
  draws: number
}

function EmptyElList({ draws }: EmptyListProps) {
  return Array.from({ length: draws }).map((_, i) => (
    <div
      key={i}
      className='bg-card/50 border-border flex h-28 w-20 items-center justify-center rounded-xl border-2 border-dashed md:h-32 md:w-24'
    >
      <span className='text-muted-foreground text-xs'>Empty</span>
    </div>
  ))
}

export interface PlayerCardsProps {
  cards: string[]
  draws: number
  role: 'p1' | 'p2' | 'pc'
}

export function PlayerCards({ cards, draws, role }: PlayerCardsProps) {
  return (
    <div className='flex gap-3'>
      {cards.length > 0 ? (
        cards.map((card, index) => {
          const Icon = cardIconMap[card]
          return (
            <div
              key={`p2-${card}-${index}`}
              className='perspective relative h-28 w-20 md:h-32 md:w-24'
            >
              <div className='transform-style-preserve-3d absolute h-full w-full transition-transform duration-700 hover:scale-105 hover:rotate-y-180'>
                <div
                  className={cn(
                    'bg-card absolute flex h-full w-full items-center justify-center rounded-xl border-2 shadow-lg backface-hidden',
                    role === 'p2' || role === 'pc'
                      ? 'border-red-500/50 shadow-red-500/20'
                      : 'border-green-500/50 shadow-green-500/20'
                  )}
                >
                  <Icon className='size-full' />
                </div>
              </div>
            </div>
          )
        })
      ) : (
        <EmptyElList draws={draws} />
      )}
    </div>
  )
}
