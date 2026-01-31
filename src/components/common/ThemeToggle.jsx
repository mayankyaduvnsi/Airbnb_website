import { useContext } from 'react'
import ThemeContext from '../../state/theme/ThemeContext'

export default function ThemeToggle() {
  const themeState = useContext(ThemeContext)

  if (!themeState) return null

  const buttonLabel = themeState.theme === 'dark' ? 'Light mode' : 'Dark mode'

  return (
    <button
      type="button"
      onClick={themeState.toggleTheme}
      className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-800 shadow-sm transition hover:bg-slate-50 active:scale-[0.98] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
      aria-label={buttonLabel}
    >
      {buttonLabel}
    </button>
  )
}
