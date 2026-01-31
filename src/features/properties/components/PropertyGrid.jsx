import PropertyCard from './PropertyCard'
import PropertyCardSkeleton from './PropertyCardSkeleton'

export default function PropertyGrid({ properties, isLoading, activePropertyId, setActivePropertyId }) {
  if (isLoading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        {Array.from({ length: 6 }).map((_, index) => (
          <PropertyCardSkeleton key={index} />
        ))}
      </div>
    )
  }

  if (!properties || properties.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-900 dark:bg-slate-950 dark:text-slate-300">
        No stays match your filters.
      </div>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {properties.map((property) => (
        <PropertyCard
          key={property.id}
          property={property}
          isActive={activePropertyId === property.id}
          onHoverStart={setActivePropertyId}
          onHoverEnd={() => setActivePropertyId(null)}
        />
      ))}
    </div>
  )
}
