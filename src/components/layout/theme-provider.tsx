
"use client"

import React, { createContext, useContext, useEffect, useState } from "react"

const PRIMARY_COLORS = [
  "red", "orange", "amber", "yellow", "lime", "green", "emerald", "teal", 
  "cyan", "sky", "blue", "indigo", "violet", "purple", "fuchsia", "pink", "rose"
] as const

type PrimaryColor = (typeof PRIMARY_COLORS)[number]

type Theme = "light" | "dark"

type ThemeProviderState = {
  theme: Theme
  setTheme: (theme: Theme) => void
  colorTheme: PrimaryColor
  setColorTheme: (color: PrimaryColor) => void
}

const initialState: ThemeProviderState = {
  theme: "light",
  setTheme: () => null,
  colorTheme: "green",
  setColorTheme: () => null,
}

const ThemeProviderContext = createContext<ThemeProviderState>(initialState)

export function ThemeProvider({
  children,
  defaultTheme = "light",
  defaultColorTheme = "green",
  storageKey = "vite-ui-theme",
  colorStorageKey = "vite-ui-color-theme",
}: {
  children: React.ReactNode
  defaultTheme?: Theme
  defaultColorTheme?: PrimaryColor
  storageKey?: string
  colorStorageKey?: string
}) {
  const [theme, setTheme] = useState<Theme>(defaultTheme)
  const [colorTheme, setColorTheme] = useState<PrimaryColor>(defaultColorTheme)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted) {
      const storedTheme = localStorage.getItem(storageKey) as Theme | null
      const storedColorTheme = localStorage.getItem(colorStorageKey) as PrimaryColor | null
      if (storedTheme) setTheme(storedTheme)
      if (storedColorTheme) setColorTheme(storedColorTheme)
    }
  }, [mounted, storageKey, colorStorageKey])
  
  useEffect(() => {
    if (mounted) {
      const root = window.document.documentElement
      root.classList.remove("light", "dark")
      root.classList.add(theme)
      localStorage.setItem(storageKey, theme)
    }
  }, [theme, mounted, storageKey])
  
  useEffect(() => {
    if (mounted) {
      const root = window.document.documentElement
      PRIMARY_COLORS.forEach(color => root.classList.remove(`theme-${color}`))
      root.classList.add(`theme-${colorTheme}`)
      localStorage.setItem(colorStorageKey, colorTheme)
    }
  }, [colorTheme, mounted, colorStorageKey])


  const value = {
    theme,
    setTheme: (newTheme: Theme) => {
      setTheme(newTheme)
    },
    colorTheme,
    setColorTheme: (newColor: PrimaryColor) => {
      setColorTheme(newColor)
    },
  }

  if (!mounted) {
    return null
  }

  return (
    <ThemeProviderContext.Provider value={value}>
      {children}
    </ThemeProviderContext.Provider>
  )
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext)
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider")
  }
  return context
}
