import { getCardValue } from './get-card-value'

export const drawRandomCard = (deck: string[]) => {
  const index = Math.floor(Math.random() * deck.length)
  const card = deck.splice(index, 1)[0]
  return {
    card,
    value: getCardValue(card),
  }
}
