import {
  Smartphone,
  Bookmark,
  Volume2,
  VolumeX,
  Home,
  Eye,
} from 'lucide-react';

interface TopHudProps {
  alibiRisk: number;
  unreadCount: number;
  audioEnabled: boolean;
  onOpenPhone: () => void;
  onOpenSaveLoad: () => void;
  onToggleAudio: () => void;
  onReturnTitle: () => void;
}

export function TopHud({
  alibiRisk,
  unreadCount,
  audioEnabled,
  onOpenPhone,
  onOpenSaveLoad,
  onToggleAudio,
  onReturnTitle,
}: TopHudProps) {
  const riskColor =
    alibiRisk >= 60
      ? 'text-[#e11d48]'
      : alibiRisk >= 35
        ? 'text-amber-400'
        : 'text-[#d4af37]';

  const barColor =
    alibiRisk >= 60
      ? 'bg-[#e11d48]'
      : alibiRisk >= 35
        ? 'bg-amber-400'
        : 'bg-[#d4af37]';

  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b border-white/8 bg-[#09090b]/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6">
        {/* Left: Title + Return */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onReturnTitle}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#18181b]/80 text-zinc-300 transition hover:border-[#d4af37]/40 hover:text-[#d4af37]"
            title="Return to Title Screen"
            aria-label="Return to Title Screen"
          >
            <Home className="h-4 w-4" />
          </button>
          <div className="hidden sm:block">
            <p className="font-serif text-base font-semibold tracking-wide text-zinc-100">
              Velvet &amp; Alibis
            </p>
            <p className="text-[10px] tracking-[0.2em] text-zinc-400 uppercase">
              Chapter I · Glass &amp; Rain
            </p>
          </div>
        </div>

        {/* Center: Subtle Alibi Risk Meter */}
        <div
          className="flex items-center gap-2.5 rounded-full border border-white/10 bg-[#18181b]/85 px-3 py-1.5"
          title="Alibi Risk: How suspicious David is of your whereabouts"
        >
          <Eye className={`h-3.5 w-3.5 ${riskColor}`} />
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-medium tracking-wider text-zinc-400 uppercase">
              Alibi Risk
            </span>
            <div className="h-1.5 w-14 overflow-hidden rounded-full bg-zinc-800 sm:w-20">
              <div
                className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                style={{ width: `${Math.min(100, Math.max(0, alibiRisk))}%` }}
              />
            </div>
            <span className={`text-xs font-semibold tabular-nums ${riskColor}`}>
              {alibiRisk}%
            </span>
          </div>
        </div>

        {/* Right: Phone, Save/Load, Audio */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onOpenPhone}
            className="relative flex h-9 items-center gap-1.5 rounded-xl border border-white/10 bg-[#18181b]/85 px-2.5 text-xs font-medium text-zinc-200 transition hover:border-[#d4af37]/50 hover:text-[#d4af37] sm:px-3"
            aria-label="Open Late-Night Texts"
          >
            <Smartphone className="h-4 w-4" />
            <span className="hidden md:inline">Phone</span>
            {unreadCount > 0 && (
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#9f1239] px-1 text-[10px] font-bold text-white shadow-sm">
                {unreadCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenSaveLoad}
            className="flex h-9 items-center gap-1.5 rounded-xl border border-white/10 bg-[#18181b]/85 px-2.5 text-xs font-medium text-zinc-200 transition hover:border-[#d4af37]/50 hover:text-[#d4af37] sm:px-3"
            aria-label="Save or Load Game"
          >
            <Bookmark className="h-4 w-4" />
            <span className="hidden md:inline">Saves</span>
          </button>

          <button
            type="button"
            onClick={onToggleAudio}
            className={`flex h-9 w-9 items-center justify-center rounded-xl border transition ${
              audioEnabled
                ? 'border-[#d4af37]/50 bg-[#d4af37]/15 text-[#d4af37]'
                : 'border-white/10 bg-[#18181b]/85 text-zinc-400 hover:text-zinc-200'
            }`}
            title={audioEnabled ? 'Mute Ambient Audio' : 'Enable Ambient Audio'}
            aria-label="Toggle Ambient Audio"
          >
            {audioEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
