const VARIANTS = {
  primary:
    'bg-secondary text-on-secondary shadow-md hover:-translate-y-0.5 hover:shadow-card-hover',
  dark: 'bg-primary text-on-primary hover:bg-primary/90',
  outline:
    'border-[1.5px] border-primary text-primary hover:bg-primary hover:text-on-primary',
  danger: 'bg-error text-on-error hover:brightness-110',
  ghost: 'text-on-surface-variant hover:text-primary',
};

export default function Button({
  variant = 'primary',
  loading = false,
  icon,
  children,
  className = '',
  disabled,
  ...props
}) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-sm px-lg py-3 rounded-lg font-body text-label-md transition-all active:scale-95 disabled:opacity-60 disabled:pointer-events-none ${VARIANTS[variant]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span className="material-symbols-outlined animate-spin text-[20px]">progress_activity</span>
      ) : (
        icon && <span className="material-symbols-outlined text-[20px]">{icon}</span>
      )}
      {children}
    </button>
  );
}
