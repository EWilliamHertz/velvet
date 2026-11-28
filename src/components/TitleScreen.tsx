import { motion } from 'framer-motion';
import { Play, RotateCcw, BookOpen, ShieldCheck, Sparkles } from 'lucide-react';

interface TitleScreenProps {
  hasContinue: boolean;
  onContinue: () => void;
  onNewGame: () => void;
  onOpenGallery: () => void;
  onOpenAgeGate: () => void;
}

export function TitleScreen({
  hasContinue,
  onContinue,
  onNewGame,
  onOpenGallery,
  onOpenAgeGate,
}: TitleScreenProps) {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#09090b] px-4 py-12">
      {/* Luxury Atmospheric Backdrop */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 22% 20%, rgba(159, 18, 57, 0.28), transparent 45%), radial-gradient(circle at 78% 75%, rgba(212, 175, 55, 0.16), transparent 50%), linear-gradient(180deg, #09090b 0%, #120f14 55%, #09090b 100%)',
        }}
      />
      <div className="velvet-grain pointer-events-none absolute inset-0 opacity-60" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 flex w-full max-w-lg flex-col items-center text-center"
      >
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/30 bg-[#18181b]/80 px-4 py-1.5 text-[11px] font-semibold tracking-[0.24em] text-[#d4af37] uppercase backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5" />
          Interactive Noir Romance · 18+
        </div>

        <h1 className="font-serif text-5xl font-semibold tracking-tight text-zinc-100 sm:text-7xl">
          Velvet <span className="text-[#9f1239]">&amp;</span> Alibis
        </h1>

        <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
          Three men in a rain-slicked city. One partner watching the clock. Every
          late-night text leaves a trace.
        </p>

        {/* Action Card */}
        <div className="mt-9 flex w-full max-w-xs flex-col gap-3 rounded-2xl border border-white/10 bg-[#18181b]/75 p-5 shadow-2xl backdrop-blur-xl">
          {hasContinue && (
            <button
              type="button"
              onClick={onContinue}
              className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#9f1239] to-[#be123c] px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#9f1239]/25 transition hover:brightness-110 active:scale-[0.99]"
            >
              <Play className="h-4 w-4 fill-current" />
              Continue Chapter I
            </button>
          )}

          <button
            type="button"
            onClick={onNewGame}
            className={`flex w-full items-center justify-center gap-2.5 rounded-xl px-5 py-3 text-sm font-semibold transition active:scale-[0.99] ${
              hasContinue
                ? 'border border-[#d4af37]/40 bg-[#09090b]/80 text-[#d4af37] hover:bg-[#d4af37]/10'
                : 'bg-gradient-to-r from-[#9f1239] to-[#be123c] text-white shadow-lg shadow-[#9f1239]/25 hover:brightness-110'
            }`}
          >
            <RotateCcw className="h-4 w-4" />
            {hasContinue ? 'New Game' : 'Begin Chapter I'}
          </button>

          <button
            type="button"
            onClick={onOpenGallery}
            className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-white/10 bg-[#09090b]/60 px-5 py-3 text-sm font-medium text-zinc-200 transition hover:border-white/25 hover:bg-zinc-800/70"
          >
            <BookOpen className="h-4 w-4 text-[#d4af37]" />
            Chapters &amp; Gallery
          </button>

          <button
            type="button"
            onClick={onOpenAgeGate}
            className="mt-1 flex w-full items-center justify-center gap-2 rounded-lg py-1.5 text-xs text-zinc-400 transition hover:text-zinc-200"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-zinc-500" />
            Content &amp; Age Advisory (18+)
          </button>
        </div>
      </motion.div>
    </div>
  );
}
