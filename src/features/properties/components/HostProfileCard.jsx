export default function HostProfileCard({ host }) {
  if (!host) return null

  const badges = host.badges || []

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-900 dark:bg-slate-950">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-white">Hosted by {host.name}</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Response rate {Math.round((host.responseRate || 0) * 100)}% • Replies in ~{host.responseTimeHours}h
          </p>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-sm font-semibold text-slate-900 dark:bg-slate-900 dark:text-white">
          {host.name?.slice(0, 1) || 'H'}
        </div>
      </div>

      {badges.length > 0 ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {badges.map((badge) => (
            <span
              key={badge}
              className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
            >
              {badge === 'superhost' ? 'Superhost' : badge === 'fast_responder' ? 'Fast responder' : badge}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  )
}
