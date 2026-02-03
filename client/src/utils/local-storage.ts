import type { User } from '../@types/user'

export function getStoredUser(): User | null {
  const raw = localStorage.getItem('@card-wars-user')
  if (!raw) return null

  try {
    return JSON.parse(raw) as User
  } catch {
    return null
  }
}
