import Skeleton from '../../../components/ui/Skeleton'

export default function PropertyCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-900 dark:bg-slate-950">
      <Skeleton className="aspect-[4/3] w-full rounded-none" />
      <div className="flex flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-2">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-3 w-20" />
          </div>
          <Skeleton className="h-7 w-24 rounded-full" />
        </div>
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
        <div className="mt-2 flex items-end justify-between gap-3">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-7 w-24 rounded-full" />
        </div>
      </div>
    </div>
  )
}
