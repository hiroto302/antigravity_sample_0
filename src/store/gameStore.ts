import { create } from 'zustand'

interface GameState {
  status: 'idle' | 'playing' | 'game-over' | 'won'
  wetness: number
  maxWetness: number
  startGame: () => void
  endGame: (won: boolean) => void
  resetGame: () => void
  increaseWetness: (amount: number) => void
}

export const useGameStore = create<GameState>((set) => ({
  status: 'idle',
  wetness: 0,
  maxWetness: 100,

  startGame: () => set({ status: 'playing', wetness: 0 }),

  endGame: (won) => set({ status: won ? 'won' : 'game-over' }),

  resetGame: () => set({ status: 'idle', wetness: 0 }),

  increaseWetness: (amount) => set((state) => {
    if (state.status !== 'playing') return state

    const newWetness = state.wetness + amount
    if (newWetness >= state.maxWetness) {
      return { wetness: state.maxWetness, status: 'game-over' }
    }
    return { wetness: newWetness }
  }),
}))
