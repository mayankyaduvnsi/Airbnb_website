import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <div className="flex flex-col gap-8">
      <section className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-rose-50 p-6 shadow-soft dark:border-slate-900 dark:from-slate-950 dark:to-rose-950/30">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white md:text-4xl">
              Find a stay that matches your vibe
            </h1>
            <p className="mt-2 text-slate-600 dark:text-slate-300">
              Work-friendly lofts, family-ready homes, romantic escapes, and solo adventures—discover stays with smart
              filters and an interactive browsing experience.
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Link
              to="/search"
              className="inline-flex items-center justify-center rounded-full bg-rose-600 px-5 py-3 text-sm font-semibold text-white no-underline shadow-sm transition hover:bg-rose-500 active:scale-[0.98]"
            >
              Start searching
            </Link>
            <Link
              to="/wishlist"
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 no-underline shadow-sm transition hover:bg-slate-50 active:scale-[0.98] dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
            >
              View wishlist
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-900 dark:bg-slate-950">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">Smart Stay Finder</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Mood-based filtering for Work, Family, Couple, Solo.</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-900 dark:bg-slate-950">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">Interactive browsing</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Cards and map area stay in sync with hover & focus.</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-900 dark:bg-slate-950">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">Transparent pricing</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Animated price breakdown and availability timeline.</p>
        </div>
      </section>
    </div>
  )
}
