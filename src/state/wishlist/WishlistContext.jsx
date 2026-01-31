import { createContext, useCallback, useEffect, useMemo, useState } from 'react'
import { getJson, setJson } from '../../lib/storage'

const WishlistContext = createContext(null)

const WISHLIST_STORAGE_KEY = 'airbnb_clone_v1.wishlist.propertyIds'

export function WishlistProvider({ children }) {
  const [wishlistPropertyIds, setWishlistPropertyIds] = useState(() =>
    getJson(WISHLIST_STORAGE_KEY, [])
  )

  useEffect(() => {
    setJson(WISHLIST_STORAGE_KEY, wishlistPropertyIds)
  }, [wishlistPropertyIds])

  const isWishlisted = useCallback(
    (propertyId) => wishlistPropertyIds.includes(propertyId),
    [wishlistPropertyIds]
  )

  const toggleWishlist = useCallback((propertyId) => {
    setWishlistPropertyIds((currentIds) => {
      const isAlreadySaved = currentIds.includes(propertyId)
      if (isAlreadySaved) {
        return currentIds.filter((id) => id !== propertyId)
      }
      return [...currentIds, propertyId]
    })
  }, [])

  const value = useMemo(
    () => ({
      wishlistPropertyIds,
      isWishlisted,
      toggleWishlist,
      setWishlistPropertyIds,
    }),
    [wishlistPropertyIds, isWishlisted, toggleWishlist]
  )

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

export default WishlistContext
