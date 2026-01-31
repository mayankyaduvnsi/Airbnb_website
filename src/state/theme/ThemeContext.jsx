import { createContext, useCallback, useEffect, useMemo, useState } from 'react'
import { getJson, setJson } from '../../lib/storage'

const ThemeContext = createContext(null)

const THEME_STORAGE_KEY = 'airbnb_clone_v1.theme'

function applyThemeToDocument(theme) {
  const rootElement = document.documentElement
  if (theme === 'dark') {
    rootElement.classList.add('dark')
  } else {
    rootElement.classList.remove('dark')
  }
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => getJson(THEME_STORAGE_KEY, 'light'))

  useEffect(() => {
    applyThemeToDocument(theme)
    setJson(THEME_STORAGE_KEY, theme)
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))
  }, [])

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      toggleTheme,
    }),
    [theme, toggleTheme]
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export default ThemeContext
