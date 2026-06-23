/**
 * Explicit async UX state handlers: Loading skeletons, Empty results, and
 * graceful network Error fallbacks. Used across feeds and dashboards.
 */

export function CardSkeleton() {
  return (
    <div className="animate-pulse bg-surface-container-low rounded-xl h-[450px] flex flex-col">
      <div className="h-64 bg-surface-container-high rounded-t-xl" />
      <div className="p-lg space-y-md flex-1">
        <div className="h-8 bg-surface-container-high rounded w-1/3" />
        <div className="h-4 bg-surface-container-high rounded w-3/4" />
        <div className="h-1 bg-surface-container-high rounded w-full mt-xl" />
        <div className="flex justify-between pt-md">
          <div className="h-4 bg-surface-container-high rounded w-1/4" />
          <div className="h-4 bg-surface-container-high rounded w-1/4" />
          <div className="h-4 bg-surface-container-high rounded w-1/4" />
        </div>
      </div>
    </div>
  );
}

export function LoadingGrid({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
      {Array.from({ length: count }).map((_, i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  );
}

export function Spinner({ label = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-on-surface-variant gap-md">
      <span className="material-symbols-outlined animate-spin text-4xl text-secondary">
        progress_activity
      </span>
      <p className="font-body text-body-md">{label}</p>
    </div>
  );
}

export function EmptyState({
  icon = 'search_off',
  title = 'No properties found',
  message = "We couldn't find any listings matching your criteria. Try adjusting your filters.",
  action,
}) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="w-24 h-24 bg-surface-container-high rounded-full flex items-center justify-center mb-lg text-on-tertiary-container">
        <span className="material-symbols-outlined text-5xl">{icon}</span>
      </div>
      <h3 className="font-heading text-headline-md text-primary mb-sm">{title}</h3>
      <p className="font-body text-body-md text-on-surface-variant mb-xl max-w-sm">{message}</p>
      {action}
    </div>
  );
}

export function ErrorState({ message = 'Something went wrong.', onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="w-24 h-24 bg-error-container rounded-full flex items-center justify-center mb-lg text-error">
        <span className="material-symbols-outlined text-5xl">cloud_off</span>
      </div>
      <h3 className="font-heading text-headline-md text-primary mb-sm">Unable to load</h3>
      <p className="font-body text-body-md text-on-surface-variant mb-xl max-w-sm">{message}</p>
      {onRetry && (
        <button
          className="border-2 border-secondary text-secondary px-lg py-sm rounded-lg font-body text-label-md hover:bg-secondary hover:text-on-secondary transition-all"
          onClick={onRetry}
        >
          Try Again
        </button>
      )}
    </div>
  );
}
