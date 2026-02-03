import { valueOrder } from '../@types/card-value-order'

export const getCardValue = (card: string): number => {
  const face = card.slice(0, -1)
  return valueOrder[face]
}
