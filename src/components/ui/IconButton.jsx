export default function IconButton({ label, onClick, isPressed, children }) {
  const baseClassName =
    'inline-flex h-10 w-10 items-center justify-center rounded-full border shadow-sm transition active:scale-[0.98]'
  const pressedClassName =
    'border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300 dark:hover:bg-rose-950/70'
  const defaultClassName =
    'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800'

  return (
    <button
      type="button"
      className={[baseClassName, isPressed ? pressedClassName : defaultClassName].join(' ')}
      aria-pressed={isPressed}
      aria-label={label}
      onClick={onClick}
    >
      {children}
    </button>
  )
}
