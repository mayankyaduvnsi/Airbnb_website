import { useContext, useMemo } from 'react'
import { Link } from 'react-router-dom'
import WishlistContext from '../../../state/wishlist/WishlistContext'
import IconButton from '../../../components/ui/IconButton'
import { formatCompactNumber, formatCurrency } from '../../../lib/format'

function HeartIcon({ isFilled }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill={isFilled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20.8 4.6c-1.9-1.8-5-1.7-6.8.3L12 6.9l-2-2c-1.8-2-4.9-2.1-6.8-.3-2 1.9-2 5 0 6.9l2 2L12 21l6.8-7.2 2-2c2-1.9 2-5 0-6.9z" />
    </svg>
  )
}

export default function PropertyCard({ property, isActive, onHoverStart, onHoverEnd }) {
  const wishlistState = useContext(WishlistContext)

  const isWishlisted = wishlistState ? wishlistState.isWishlisted(property.id) : false

  const priceLabel = useMemo(() => {
    return formatCurrency(property.pricing.nightly, property.pricing.currency)
  }, [property.pricing.currency, property.pricing.nightly])

  function handleWishlistClick(event) {
    event.preventDefault()
    event.stopPropagation()
    wishlistState?.toggleWishlist(property.id)
  }

  return (
    <Link
      to={`/property/${property.id}`}
      className={[
        'group relative flex flex-col overflow-hidden rounded-3xl border bg-white shadow-sm transition',
        'focus:outline-none focus:ring-2 focus:ring-rose-500/40',
        isActive
          ? 'border-rose-200 shadow-soft dark:border-rose-900/50'
          : 'border-slate-200 hover:-translate-y-0.5 hover:shadow-soft dark:border-slate-900',
        'dark:bg-slate-950',
      ].join(' ')}
      onMouseEnter={() => onHoverStart(property.id)}
      onMouseLeave={onHoverEnd}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
        <img
          src={property.images[0]}
          alt={property.title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
          loading="lazy"
        />
        <div className="absolute right-3 top-3">
          <IconButton label="Toggle wishlist" onClick={handleWishlistClick} isPressed={isWishlisted}>
            <HeartIcon isFilled={isWishlisted} />
          </IconButton>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">{property.location.city}</p>
            <p className="text-sm text-slate-600 dark:text-slate-300">{property.location.neighborhood}</p>
          </div>
          <div className="flex items-center gap-1 rounded-full bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-900 dark:bg-slate-900 dark:text-white">
            <span aria-hidden="true">★</span>
            <span>{property.rating.toFixed(2)}</span>
            <span className="text-slate-500 dark:text-slate-400">({formatCompactNumber(property.reviewCount)})</span>
          </div>
        </div>

        <p className="max-h-10 overflow-hidden text-sm font-medium leading-5 text-slate-900 dark:text-white">
          {property.title}
        </p>

        <div className="mt-auto flex items-end justify-between gap-2">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            <span className="font-semibold text-slate-900 dark:text-white">{priceLabel}</span>
            <span className="ml-1">night</span>
          </p>
          <span className="rounded-full border border-slate-200 bg-white px-2 py-1 text-xs font-semibold text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
            {property.stayType === 'entire_place'
              ? 'Entire place'
              : property.stayType === 'private_room'
                ? 'Private room'
                : 'Shared room'}
          </span>
        </div>
      </div>
    </Link>
  )
}
