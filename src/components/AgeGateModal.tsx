import { AnimatePresence, motion } from 'framer-motion';
import { ShieldAlert } from 'lucide-react';

interface AgeGateModalProps {
  open: boolean;
  onAccept: () => void;
  onDecline?: () => void;
}

export function AgeGateModal({ open, onAccept, onDecline }: AgeGateModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            className="w-full max-w-md rounded-2xl border border-[#d4af37]/30 bg-[#18181b]/95 p-6 shadow-2xl sm:p-8"
          >
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#9f1239]/40 bg-[#9f1239]/20 text-[#e11d48]">
                <ShieldAlert className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-[0.22em] text-[#d4af37] uppercase">
                  Content &amp; Age Advisory
                </p>
                <h2 className="font-serif text-2xl font-semibold text-zinc-100">
                  Velvet &amp; Alibis (18+)
                </h2>
              </div>
            </div>

            <p className="mb-4 text-sm leading-relaxed text-zinc-300">
              This interactive visual novel explores mature themes including emotional infidelity,
              moral ambiguity, suggestive late-night encounters, and high-stakes secrecy.
            </p>
            <p className="mb-6 rounded-xl border border-zinc-800 bg-[#09090b]/80 px-4 py-3 text-xs leading-relaxed text-zinc-400">
              All characters are consenting adults (21+). Progress is saved locally in your browser
              and never leaves your device.
            </p>

            <div className="flex flex-col gap-2.5 sm:flex-row sm:justify-end">
              {onDecline && (
                <button
                  type="button"
                  onClick={onDecline}
                  className="rounded-xl border border-zinc-700 px-4 py-2.5 text-sm font-medium text-zinc-300 transition hover:bg-zinc-800"
                >
                  Close
                </button>
              )}
              <button
                type="button"
                onClick={onAccept}
                className="rounded-xl bg-gradient-to-r from-[#9f1239] to-[#be123c] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#9f1239]/25 transition hover:brightness-110"
              >
                I am 18+ · Enter
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
