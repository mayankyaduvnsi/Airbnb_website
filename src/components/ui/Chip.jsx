export default function Chip({ label, isSelected, onClick, disabled = false }) {
  const baseClassName = 'inline-flex items-center justify-center rounded-full border px-3 py-1.5 text-sm font-medium transition'
  const selectedClassName = 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900'
  const unselectedClassName = 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-900'
  const disabledClassName = 'cursor-not-allowed opacity-60'

  return (
    <button
      type="button"
      className={[
        baseClassName,
        isSelected ? selectedClassName : unselectedClassName,
        disabled ? disabledClassName : 'active:scale-[0.98]',
      ].join(' ')}
      onClick={onClick}
      disabled={disabled}
    >
      {label}
    </button>
  )
}
