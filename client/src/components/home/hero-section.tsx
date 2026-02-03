'use client'

import { GiDuel, GiSwordSpin, GiSwordsPower } from 'react-icons/gi'
import { BiTrophy } from 'react-icons/bi'

export function HeroSection() {
  return (
    <section className='relative flex min-h-screen items-center justify-center overflow-hidden'>
      {/* Background gradient */}
      <div className='from-background via-background to-card absolute inset-0 bg-linear-to-b' />

      <div className='relative z-10 container mx-auto px-4 py-20 text-center'>
        {/* Logo / Brand */}
        <div className='mb-8 flex items-center justify-center gap-3'>
          <GiSwordSpin className='text-primary h-10 w-10 md:h-12 md:w-12' />
          <span className='text-muted-foreground text-sm font-medium tracking-widest uppercase md:text-base'>
            Card War
          </span>
        </div>

        {/* Main Title */}
        <h1 className='text-foreground mb-6 text-5xl font-bold tracking-tight text-balance md:text-7xl lg:text-8xl'>
          Duelo de
          <span className='text-primary block'>Cartas</span>
        </h1>

        {/* Subtitle */}
        <p className='text-muted-foreground mx-auto mb-12 max-w-2xl text-lg leading-relaxed text-pretty md:text-xl'>
          Compre suas cartas, some seus pontos e vença a rodada. Estratégia e
          sorte se encontram neste duelo épico.
        </p>

        {/* CTA Buttons */}
        <div className='mb-16 flex flex-col items-center justify-center gap-4 sm:flex-row'>
          <a
            href='/game/computer'
            className='bg-primary w-52 rounded-md border px-8 py-6 text-lg font-semibold'
          >
            vs. Computador
          </a>
          <a
            href='/game/player'
            className='border-primary w-52 rounded-md border bg-transparent px-8 py-6 text-lg font-semibold'
          >
            vs. Player
          </a>
        </div>

        {/* Stats */}
        <div className='flex flex-wrap items-center justify-center gap-8 md:gap-16'>
          <div className='flex items-center gap-3'>
            <GiDuel className='text-primary h-6 w-6' />
            <div className='text-left'>
              <p className='text-foreground text-2xl font-bold md:text-3xl'>
                1v1
              </p>
              <p className='text-muted-foreground text-sm'>Duelo</p>
            </div>
          </div>
          <div className='flex items-center gap-3'>
            <BiTrophy className='text-accent h-6 w-6' />
            <div className='text-left'>
              <p className='text-foreground text-2xl font-bold md:text-3xl'>
                5
              </p>
              <p className='text-muted-foreground text-sm'>Rounds</p>
            </div>
          </div>
          <div className='flex items-center gap-3'>
            <GiSwordsPower className='text-primary h-6 w-6' />
            <div className='text-left'>
              <p className='text-foreground text-2xl font-bold md:text-3xl'>
                Maior
              </p>
              <p className='text-muted-foreground text-sm'>Somatório Vence</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
