"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export interface Player {
  name: string
  country?: string
  ranking?: number
}

interface FavoritesContextType {
  favorites: Player[]
  addFavorite: (player: Player) => void
  removeFavorite: (playerName: string) => void
  isFavorite: (playerName: string) => boolean
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined)

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<Player[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  // Load favorites from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("tennis-favorites")
    if (stored) {
      try {
        setFavorites(JSON.parse(stored))
      } catch {
        setFavorites([])
      }
    }
    setIsLoaded(true)
  }, [])

  // Save to localStorage when favorites change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("tennis-favorites", JSON.stringify(favorites))
    }
  }, [favorites, isLoaded])

  const addFavorite = (player: Player) => {
    setFavorites((prev) => {
      if (prev.some((p) => p.name === player.name)) return prev
      return [...prev, player]
    })
  }

  const removeFavorite = (playerName: string) => {
    setFavorites((prev) => prev.filter((p) => p.name !== playerName))
  }

  const isFavorite = (playerName: string) => {
    return favorites.some((p) => p.name === playerName)
  }

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const context = useContext(FavoritesContext)
  if (context === undefined) {
    throw new Error("useFavorites must be used within a FavoritesProvider")
  }
  return context
}
