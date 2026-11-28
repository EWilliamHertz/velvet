import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, AlertTriangle, Sparkles, X } from 'lucide-react';

export interface ToastItem {
  id: string;
  message: string;
  tone?: 'gold' | 'crimson' | 'neutral';
}

interface ToastContainerProps {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-4 right-4 z-50 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2 sm:bottom-6 sm:right-6"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const tone = toast.tone ?? 'neutral';
          const borderClass =
            tone === 'gold'
              ? 'border-[#d4af37]/40 text-amber-100'
              : tone === 'crimson'
                ? 'border-[#9f1239]/50 text-rose-100'
                : 'border-zinc-700/70 text-zinc-100';

          const Icon =
            tone === 'gold' ? Sparkles : tone === 'crimson' ? AlertTriangle : CheckCircle2;

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className={`pointer-events-auto flex items-center gap-3 rounded-xl border bg-[#18181b]/90 px-4 py-3 text-sm shadow-2xl backdrop-blur-xl ${borderClass}`}
            >
              <Icon
                className={`h-4 w-4 shrink-0 ${
                  tone === 'gold'
                    ? 'text-[#d4af37]'
                    : tone === 'crimson'
                      ? 'text-[#e11d48]'
                      : 'text-zinc-400'
                }`}
              />
              <span className="flex-1 leading-snug">{toast.message}</span>
              <button
                type="button"
                onClick={() => onDismiss(toast.id)}
                className="rounded-md p-1 text-zinc-400 transition hover:bg-zinc-800 hover:text-zinc-100"
                aria-label="Dismiss notification"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
