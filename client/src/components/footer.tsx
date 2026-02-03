'use client'

import { LuSwords } from 'react-icons/lu'

export function Footer() {
  return (
    <footer className='bg-background border-border border-t py-8'>
      <div className='container mx-auto px-4'>
        <div className='flex flex-col items-center justify-between gap-4 md:flex-row'>
          <div className='flex items-center gap-2'>
            <LuSwords className='text-primary h-5 w-5' />
            <span className='text-foreground font-semibold'>Card Duel</span>
          </div>

          <p className='text-muted-foreground text-sm'>
            © 2026 Card Duel. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
