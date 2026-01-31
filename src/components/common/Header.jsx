import { Link } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur-lg dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <Link to="/" className="text-xl font-bold text-slate-900 dark:text-white">
              SmartStay
            </Link>
            <nav className="hidden gap-6 text-sm font-medium sm:flex sm:justify-center">
              <Link to="/search" className="text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white">
                Search
              </Link>
              <Link to="/wishlist" className="text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white">
                Wishlist
              </Link>
              <Link to="/dashboard" className="text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white">
                Dashboard
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  )
}
