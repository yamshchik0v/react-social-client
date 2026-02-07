import { createContext } from "react"

type ThemeContextType = {
    theme: 'dark' | 'light'
    toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextType>({
    theme: 'dark',
    toggleTheme: () => undefined,
  })

export default ThemeContext
