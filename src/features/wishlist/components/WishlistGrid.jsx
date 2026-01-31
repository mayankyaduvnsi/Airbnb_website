import { useMemo, useState } from 'react'
import PropertyCard from '../../properties/components/PropertyCard'

export default function WishlistGrid({ savedProperties }) {
  const [activePropertyId, setActivePropertyId] = useState(null)

  const gridItems = useMemo(() => savedProperties || [], [savedProperties])

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {gridItems.map((property) => (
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
