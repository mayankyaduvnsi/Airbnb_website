import PreferencesCard from '../features/user/components/PreferencesCard'

export default function UserDashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">Dashboard</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Manage your profile and search preferences.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-900 dark:bg-slate-950">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">Profile</p>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Demo User (frontend-only)</p>
        </div>
        <PreferencesCard />
      </div>
    </div>
  )
}
