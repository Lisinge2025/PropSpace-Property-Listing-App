/**
 * Reusable labeled input with optional leading icon and inline error message.
 */
export default function InputField({
  label,
  icon,
  error,
  as = 'input',
  className = '',
  ...props
}) {
  const Tag = as;
  return (
    <div className="flex flex-col gap-xs">
      {label && (
        <label className="font-body text-label-md text-primary" htmlFor={props.id || props.name}>
          {label}
        </label>
      )}
      <div className="relative group">
        {icon && (
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-tertiary-container group-focus-within:text-secondary transition-colors">
            {icon}
          </span>
        )}
        <Tag
          className={`w-full ${icon ? 'pl-12' : 'px-md'} pr-4 py-3 bg-surface-container-lowest border-[1.5px] rounded-lg outline-none transition-all font-body text-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary ${
            error ? 'border-error' : 'border-outline-variant'
          } ${className}`}
          {...props}
        />
      </div>
      {error && <span className="text-error text-caption font-body">{error}</span>}
    </div>
  );
}
