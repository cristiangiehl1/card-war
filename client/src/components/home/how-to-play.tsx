'use client'

import { GameCard } from './game-card'

const steps = [
  {
    number: '01',
    title: 'Compre Cartas',
    description:
      'Cada jogador compra um número de cartas do baralho no início da rodada.',
  },
  {
    number: '02',
    title: 'Revele',
    description: 'Ambos os jogadores revelam suas cartas simultaneamente.',
  },
  {
    number: '03',
    title: 'Some os Pontos',
    description:
      'O valor de todas as cartas é somado para determinar a pontuação.',
  },
  {
    number: '04',
    title: 'Vença a Rodada',
    description:
      'O jogador com o maior somatório vence e ganha um ponto no placar.',
  },
]

export function HowToPlay() {
  return (
    <section className='bg-card py-20 md:py-32'>
      <div className='container mx-auto px-4'>
        {/* Section Header */}
        <div className='mb-16 text-center'>
          <span className='text-primary text-sm font-medium tracking-widest uppercase'>
            Aprenda
          </span>
          <h2 className='text-foreground mt-4 text-4xl font-bold text-balance md:text-5xl lg:text-6xl'>
            Como Jogar
          </h2>
        </div>

        {/* Steps Grid */}
        <div className='mb-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4'>
          {steps.map((step) => (
            <div
              key={step.number}
              className='bg-background border-border hover:border-primary/50 relative rounded-xl border p-6 transition-colors'
            >
              <span className='text-primary/20 absolute top-4 right-4 text-6xl font-bold'>
                {step.number}
              </span>
              <h3 className='text-foreground relative z-10 mb-3 text-xl font-bold'>
                {step.title}
              </h3>
              <p className='text-muted-foreground relative z-10 leading-relaxed'>
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Demo Cards */}
        <div className='flex flex-wrap items-center justify-center gap-4'>
          <div className='text-center'>
            <p className='text-muted-foreground mb-4 text-sm'>Jogador 1</p>
            <div className='flex gap-2'>
              <GameCard value={8} isRevealed />
              <GameCard value={6} isRevealed />
              <GameCard value={9} isRevealed />
            </div>
            <p className='text-foreground mt-4 text-lg font-bold'>Total: 23</p>
          </div>

          <div className='text-primary mx-4 text-4xl font-bold md:mx-8'>VS</div>

          <div className='text-center'>
            <p className='text-muted-foreground mb-4 text-sm'>Jogador 2</p>
            <div className='flex gap-2'>
              <GameCard value={5} isRevealed />
              <GameCard value={7} isRevealed />
              <GameCard value={4} isRevealed />
            </div>
            <p className='text-foreground mt-4 text-lg font-bold'>Total: 16</p>
          </div>
        </div>

        <p className='text-primary mt-8 text-center text-xl font-semibold'>
          Jogador 1 vence a rodada!
        </p>
      </div>
    </section>
  )
}
