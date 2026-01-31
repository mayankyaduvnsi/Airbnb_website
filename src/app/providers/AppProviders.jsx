import { ThemeProvider } from '../../state/theme/ThemeContext'
import { WishlistProvider } from '../../state/wishlist/WishlistContext'
import { SearchProvider } from '../../state/search/SearchContext'
import { UserPreferencesProvider } from '../../state/preferences/UserPreferencesContext'

export default function AppProviders({ children }) {
  return (
    <ThemeProvider>
      <WishlistProvider>
        <SearchProvider>
          <UserPreferencesProvider>{children}</UserPreferencesProvider>
        </SearchProvider>
      </WishlistProvider>
    </ThemeProvider>
  )
}
