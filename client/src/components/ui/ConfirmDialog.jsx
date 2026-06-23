import Button from './Button.jsx';

/**
 * Accessible-ish modal confirmation used for destructive actions (delete).
 */
export default function ConfirmDialog({
  open,
  title = 'Are you sure?',
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  loading = false,
  onConfirm,
  onCancel,
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-gutter bg-primary/40 backdrop-blur-sm"
      onClick={onCancel}
    >
      <div
        className="bg-surface-container-lowest rounded-xl shadow-card-hover border border-outline-variant max-w-md w-full p-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-md mb-lg">
          <span className="w-12 h-12 rounded-full bg-error-container text-error flex items-center justify-center flex-shrink-0">
            <span className="material-symbols-outlined">warning</span>
          </span>
          <div>
            <h3 className="font-heading text-headline-md text-primary mb-xs">{title}</h3>
            <p className="font-body text-body-md text-on-surface-variant">{message}</p>
          </div>
        </div>
        <div className="flex justify-end gap-sm">
          <Button variant="ghost" onClick={onCancel} disabled={loading}>{cancelLabel}</Button>
          <Button variant="danger" loading={loading} onClick={onConfirm}>{confirmLabel}</Button>
        </div>
      </div>
    </div>
  );
}
