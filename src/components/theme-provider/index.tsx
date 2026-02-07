import { type ReactNode, useState } from 'react'
import ThemeContext from './theme-context'

export const ThemeContextProvider = ({ children }: { children: ReactNode }) => {
  const storedTheme = localStorage.getItem('theme')
  const currentTheme = storedTheme ? (storedTheme as 'dark' | 'light') : 'dark'

  const [theme, setTheme] = useState<'light' | 'dark'>(currentTheme)

  const toggleTheme = () => {
    setTheme(prevTheme => {
      const newTheme = prevTheme === 'dark' ? 'light' : 'dark'
      localStorage.setItem('theme', newTheme)
      return newTheme
    })
  }

  return (
    <ThemeContext value={{ theme, toggleTheme }}>
      <main className={`${theme} text-foreground bg-background`}>
        {children}
      </main>
    </ThemeContext>
  )
}
