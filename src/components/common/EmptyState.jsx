import { Link } from 'react-router-dom'

export default function EmptyState({ title, description, actionLabel, actionTo }) {
  return (
    <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-8 shadow-soft dark:border-slate-900 dark:bg-slate-950">
      <div className="mx-auto flex max-w-md flex-col items-center gap-3 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-600 text-lg font-semibold text-white">
          A
        </div>
        <div>
          <p className="text-lg font-semibold text-slate-900 dark:text-white">{title}</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{description}</p>
        </div>
        {actionTo ? (
          <Link
            to={actionTo}
            className="mt-2 inline-flex items-center justify-center rounded-full bg-rose-600 px-5 py-3 text-sm font-semibold text-white no-underline shadow-sm transition hover:bg-rose-500 active:scale-[0.98]"
          >
            {actionLabel}
          </Link>
        ) : null}
      </div>
    </div>
  )
}
