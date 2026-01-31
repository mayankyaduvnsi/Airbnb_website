import { useContext, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import IconButton from '../components/ui/IconButton'
import WishlistContext from '../state/wishlist/WishlistContext'
import StoryImageViewer from '../features/properties/components/StoryImageViewer'
import AvailabilityTimeline from '../features/properties/components/AvailabilityTimeline'
import HostProfileCard from '../features/properties/components/HostProfileCard'
import PriceBreakdown from '../features/properties/components/PriceBreakdown'
import { calculatePriceBreakdown } from '../features/properties/utils/priceCalculator'
import { diffInNights } from '../lib/dates'
import usePropertyDetails from '../features/properties/hooks/usePropertyDetails'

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

export default function PropertyDetailsPage() {
  const { propertyId } = useParams()
  const wishlistState = useContext(WishlistContext)
  const { property, isLoading } = usePropertyDetails(propertyId)

  const [isStoryOpen, setIsStoryOpen] = useState(false)
  const [selectedDates, setSelectedDates] = useState({ start: null, end: null })

  const nights = useMemo(() => diffInNights(selectedDates.start, selectedDates.end), [
    selectedDates.end,
    selectedDates.start,
  ])

  const isWishlisted = property && wishlistState ? wishlistState.isWishlisted(property.id) : false

  const breakdown = useMemo(() => {
    if (!property) return null
    if (!nights) return null

    return calculatePriceBreakdown({
      nightly: property.pricing.nightly,
      nights,
      currency: property.pricing.currency,
    })
  }, [nights, property])

  const pageTitle = useMemo(() => {
    if (!property) return propertyId
    return property.title
  }, [property, propertyId])

  function handleWishlistClick() {
    if (!property) return
    wishlistState?.toggleWishlist(property.id)
  }

  function handleTimelineChange(nextRange) {
    setSelectedDates({ start: nextRange.start, end: nextRange.end })
  }

  if (!propertyId) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-900 dark:bg-slate-950 dark:text-slate-300">
        Property not found.
      </div>
    )
  }

  if (!property && !isLoading) {
    return (
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm text-slate-600 dark:text-slate-300">Property</p>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">{propertyId}</h1>
          </div>
          <Link
            to="/search"
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-900 no-underline shadow-sm transition hover:bg-slate-50 active:scale-[0.98] dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
          >
            Back to search
          </Link>
        </div>

        <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-900 dark:bg-slate-950 dark:text-slate-300">
          This property does not exist in the dummy dataset.
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-slate-600 dark:text-slate-300">Property</p>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">{pageTitle}</h1>
          {property ? (
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {property.location.neighborhood}, {property.location.city}
            </p>
          ) : null}
        </div>
        <div className="flex items-center gap-2">
          {property ? (
            <IconButton label="Toggle wishlist" onClick={handleWishlistClick} isPressed={isWishlisted}>
              <HeartIcon isFilled={isWishlisted} />
            </IconButton>
          ) : null}
          <Link
            to="/search"
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-900 no-underline shadow-sm transition hover:bg-slate-50 active:scale-[0.98] dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
          >
            Back
          </Link>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="flex flex-col gap-4 lg:col-span-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-900 dark:bg-slate-950">
            <div className="grid gap-3 md:grid-cols-3">
              <button
                type="button"
                onClick={() => setIsStoryOpen(true)}
                className="group relative overflow-hidden rounded-3xl bg-slate-100 shadow-sm transition hover:shadow-soft active:scale-[0.99] dark:bg-slate-900 md:col-span-2"
              >
                {property ? (
                  <img
                    src={property.images[0]}
                    alt={property.title}
                    className="h-64 w-full object-cover transition duration-300 group-hover:scale-[1.03] md:h-full"
                    loading="lazy"
                  />
                ) : (
                  <div className="h-64" />
                )}
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-4">
                  <span className="rounded-full bg-black/50 px-3 py-2 text-xs font-semibold text-white backdrop-blur">
                    Story preview
                  </span>
                  <span className="rounded-full bg-white/90 px-3 py-2 text-xs font-semibold text-slate-900 shadow-sm transition group-hover:bg-white">
                    View photos
                  </span>
                </div>
              </button>

              <div className="grid gap-3">
                {[1, 2].map((index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setIsStoryOpen(true)}
                    className="group relative overflow-hidden rounded-3xl bg-slate-100 shadow-sm transition hover:shadow-soft active:scale-[0.99] dark:bg-slate-900"
                  >
                    {property ? (
                      <img
                        src={property.images[index]}
                        alt={property.title}
                        className="h-32 w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                        loading="lazy"
                      />
                    ) : (
                      <div className="h-32" />
                    )}
                    <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/10" />
                  </button>
                ))}
              </div>
            </div>

            {property ? (
              <div className="mt-4 grid gap-3 md:grid-cols-3">
                <div className="rounded-2xl bg-slate-50 p-3 text-sm text-slate-700 dark:bg-slate-900/40 dark:text-slate-200">
                  <p className="font-semibold text-slate-900 dark:text-white">{property.maxGuests} guests</p>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">Max occupancy</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-3 text-sm text-slate-700 dark:bg-slate-900/40 dark:text-slate-200">
                  <p className="font-semibold text-slate-900 dark:text-white">★ {property.rating.toFixed(2)}</p>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{property.reviewCount} reviews</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-3 text-sm text-slate-700 dark:bg-slate-900/40 dark:text-slate-200">
                  <p className="font-semibold text-slate-900 dark:text-white">
                    {property.stayType === 'entire_place'
                      ? 'Entire place'
                      : property.stayType === 'private_room'
                        ? 'Private room'
                        : 'Shared room'}
                  </p>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">Stay type</p>
                </div>
              </div>
            ) : null}
          </div>

          {property ? <HostProfileCard host={property.host} /> : null}
        </div>

        <div className="flex flex-col gap-4 lg:sticky lg:top-24 lg:self-start">
          {property ? (
            <AvailabilityTimeline
              propertyId={property.id}
              selectedStart={selectedDates.start}
              selectedEnd={selectedDates.end}
              onChange={handleTimelineChange}
            />
          ) : null}

          {breakdown ? <PriceBreakdown breakdown={breakdown} /> : null}

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-900 dark:bg-slate-950">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">Reserve</p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {nights ? `Selected ${nights} nights.` : 'Select dates to see final pricing.'}
            </p>
            <button
              type="button"
              disabled={!nights}
              className={[
                'mt-4 w-full rounded-full px-4 py-3 text-sm font-semibold shadow-sm transition',
                nights
                  ? 'bg-rose-600 text-white hover:bg-rose-500 active:scale-[0.98]'
                  : 'cursor-not-allowed bg-slate-200 text-slate-500 dark:bg-slate-900 dark:text-slate-500',
              ].join(' ')}
            >
              {nights ? 'Reserve (demo)' : 'Select dates'}
            </button>
          </div>
        </div>
      </div>

      {property && isStoryOpen ? (
        <StoryImageViewer
          isOpen={isStoryOpen}
          onClose={() => setIsStoryOpen(false)}
          images={property.images}
          title={property.title}
        />
      ) : null}
    </div>
  )
}
