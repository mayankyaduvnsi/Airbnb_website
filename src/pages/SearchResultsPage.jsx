import { Link } from 'react-router-dom'
import SmartStayFinder from '../features/search/components/SmartStayFinder'
import AdvancedFiltersPanel from '../features/search/components/AdvancedFiltersPanel'
import MapPanel from '../features/properties/components/MapPanel'
import PropertyGrid from '../features/properties/components/PropertyGrid'
import usePropertySearch from '../features/properties/hooks/usePropertySearch'

export default function SearchResultsPage() {
  const { filteredProperties, isLoading, activePropertyId, setActivePropertyId } = usePropertySearch()

  const resultCountLabel = isLoading ? 'Loading stays…' : `${filteredProperties.length} stays`

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">Search</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{resultCountLabel}</p>
        </div>
        <Link
          to="/"
          className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-900 no-underline shadow-sm transition hover:bg-slate-50 active:scale-[0.98] dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
        >
          Back
        </Link>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="flex flex-col gap-4 lg:col-span-2">
          <SmartStayFinder />
          <AdvancedFiltersPanel />

          <PropertyGrid
            properties={filteredProperties}
            isLoading={isLoading}
            activePropertyId={activePropertyId}
            setActivePropertyId={setActivePropertyId}
          />
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <MapPanel
            properties={filteredProperties}
            isLoading={isLoading}
            activePropertyId={activePropertyId}
            setActivePropertyId={setActivePropertyId}
          />
        </div>
      </div>
    </div>
  )
}
