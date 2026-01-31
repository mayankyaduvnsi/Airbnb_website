import { useContext, useMemo } from 'react'
import WishlistContext from '../state/wishlist/WishlistContext'
import propertiesData from '../data/properties.json'
import EmptyState from '../components/common/EmptyState'
import WishlistGrid from '../features/wishlist/components/WishlistGrid'

const EMPTY_ARRAY = []

export default function WishlistPage() {
  const wishlistState = useContext(WishlistContext)

  const wishlistPropertyIds = wishlistState?.wishlistPropertyIds || EMPTY_ARRAY

  const savedProperties = useMemo(() => {
    if (!wishlistPropertyIds.length) return []

    const propertyById = new Map(propertiesData.map((property) => [property.id, property]))
    return wishlistPropertyIds.map((propertyId) => propertyById.get(propertyId)).filter(Boolean)
  }, [wishlistPropertyIds])

  const wishlistCount = savedProperties.length

  function handleClearAll() {
    wishlistState?.setWishlistPropertyIds([])
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">Wishlist</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{wishlistCount} saved stays</p>
        </div>

        {wishlistCount ? (
          <button
            type="button"
            onClick={handleClearAll}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50 active:scale-[0.98] dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
          >
            Clear all
          </button>
        ) : null}
      </div>

      {wishlistCount ? (
        <WishlistGrid savedProperties={savedProperties} />
      ) : (
        <EmptyState
          title="Your wishlist is empty"
          description="Save stays to compare later. Your wishlist is stored locally on this device."
          actionLabel="Explore stays"
          actionTo="/search"
        />
      )}
    </div>
  )
}
