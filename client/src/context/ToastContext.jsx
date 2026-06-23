import { createContext, useContext, useState, useCallback } from 'react';

const ToastContext = createContext(null);

let idSeq = 0;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback(
    (message, type = 'success') => {
      const id = ++idSeq;
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => dismiss(id), 4500);
    },
    [dismiss]
  );

  return (
    <ToastContext.Provider value={{ notify }}>
      {children}
      <div className="fixed top-gutter right-gutter z-[100] flex flex-col gap-sm pointer-events-none">
        {toasts.map((t) => {
          const success = t.type === 'success';
          return (
            <div
              key={t.id}
              className={`toast-entrance flex items-center gap-md p-md rounded-xl shadow-card-hover border border-outline-variant/20 min-w-[300px] pointer-events-auto ${
                success
                  ? 'bg-secondary-container text-on-secondary-container'
                  : 'bg-error-container text-on-error-container'
              }`}
            >
              <span className="material-symbols-outlined">{success ? 'check_circle' : 'error'}</span>
              <span className="font-body text-label-md flex-1">{t.message}</span>
              <button
                className="material-symbols-outlined text-lg opacity-60 hover:opacity-100"
                onClick={() => dismiss(t.id)}
              >
                close
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within a ToastProvider');
  return ctx;
}
