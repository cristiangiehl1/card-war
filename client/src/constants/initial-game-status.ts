import { cardIconMap } from '../@types/card-icon-map'
import type { Player } from '../@types/player'

export const INITAL_GAME_STATE: {
  deck: string[]
  round: number
  roundResult: 'player1' | 'player2' | 'tie' | null
  player1: Player
  player2: Player
} = {
  deck: Object.keys(cardIconMap),
  round: 1,
  roundResult: null,
  player1: {
    currentCards: [],
    previousDraws: [],
    score: 0,
  },
  player2: {
    currentCards: [],
    previousDraws: [],
    score: 0,
  },
}
