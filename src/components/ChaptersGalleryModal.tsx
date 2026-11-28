import { AnimatePresence, motion } from 'framer-motion';
import { X, BookOpen, Heart, Lock } from 'lucide-react';
import type { GameState, LoveInterestId } from '../data/story';
import { CHARACTERS, SCENES } from '../data/story';

interface ChaptersGalleryModalProps {
  open: boolean;
  gameState: GameState;
  onClose: () => void;
  onJumpToStart?: () => void;
}

const INTERESTS: LoveInterestId[] = ['julian', 'marcus', 'soren'];

export function ChaptersGalleryModal({
  open,
  gameState,
  onClose,
  onJumpToStart,
}: ChaptersGalleryModalProps) {
  const totalScenes = Object.keys(SCENES).length;
  const visitedCount = gameState.visitedSceneIds.length;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#141418]/95 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.22em] text-[#d4af37] uppercase">
                  Dossiers &amp; Chapters
                </p>
                <h2 className="font-serif text-2xl font-semibold text-zinc-100">
                  Chapters &amp; Gallery
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#18181b] text-zinc-400 transition hover:text-white"
                aria-label="Close Gallery"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto p-6">
              {/* Chapters */}
              <div className="space-y-3">
                <h3 className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-zinc-400 uppercase">
                  <BookOpen className="h-3.5 w-3.5 text-[#d4af37]" />
                  Chapters
                </h3>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#d4af37]/35 bg-[#18181b]/90 p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold tracking-wider text-[#d4af37] uppercase">
                        Chapter I · Unlocked
                      </span>
                      <span className="text-xs text-zinc-400">
                        {visitedCount}/{totalScenes} scenes
                      </span>
                    </div>
                    <h4 className="mt-1 font-serif text-xl font-semibold text-zinc-100">
                      Glass &amp; Rain
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                      A rehearsed dinner, a hallway encounter at The Mercer, and three
                      late-night temptations.
                    </p>
                    {onJumpToStart && (
                      <button
                        type="button"
                        onClick={() => {
                          onJumpToStart();
                          onClose();
                        }}
                        className="mt-3 rounded-lg border border-[#d4af37]/40 bg-[#09090b] px-3 py-1.5 text-xs font-semibold text-[#d4af37] transition hover:bg-[#d4af37]/10"
                      >
                        Play Chapter I
                      </button>
                    )}
                  </div>

                  <div className="rounded-xl border border-white/8 bg-[#18181b]/45 p-4 opacity-70">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1 text-[11px] font-semibold tracking-wider text-zinc-500 uppercase">
                        <Lock className="h-3 w-3" />
                        Chapter II · Coming Soon
                      </span>
                    </div>
                    <h4 className="mt-1 font-serif text-xl font-semibold text-zinc-300">
                      Velvet &amp; Smoke
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                      Morning-after alibis on the 34th floor and a private viewing at The
                      Velvet Room.
                    </p>
                  </div>
                </div>
              </div>

              {/* Character Dossiers */}
              <div className="space-y-3">
                <h3 className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-zinc-400 uppercase">
                  <Heart className="h-3.5 w-3.5 text-[#9f1239]" />
                  Connections &amp; Stats
                </h3>

                <div className="space-y-3">
                  {INTERESTS.map((id) => {
                    const char = CHARACTERS[id];
                    const stats = gameState.stats[id];
                    return (
                      <div
                        key={id}
                        className="rounded-xl border border-white/10 bg-[#18181b]/80 p-4"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <h4 className="font-serif text-lg font-semibold text-zinc-100">
                              {char.name}
                            </h4>
                            <p className="text-xs text-[#d4af37]">{char.title}</p>
                          </div>
                          <div className="flex gap-4 text-xs">
                            <span className="text-zinc-300">
                              Tension{' '}
                              <strong className="text-[#e11d48]">{stats.tension}%</strong>
                            </span>
                            <span className="text-zinc-300">
                              Trust{' '}
                              <strong className="text-[#d4af37]">{stats.trust}%</strong>
                            </span>
                          </div>
                        </div>

                        <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                          {char.dossierBio}
                        </p>

                        <div className="mt-3 grid grid-cols-2 gap-3">
                          <div>
                            <div className="mb-1 flex justify-between text-[10px] text-zinc-400 uppercase">
                              <span>Tension</span>
                              <span>{stats.tension}%</span>
                            </div>
                            <div className="h-1.5 overflow-hidden rounded-full bg-zinc-800">
                              <div
                                className="h-full rounded-full bg-[#9f1239] transition-all duration-500"
                                style={{ width: `${stats.tension}%` }}
                              />
                            </div>
                          </div>
                          <div>
                            <div className="mb-1 flex justify-between text-[10px] text-zinc-400 uppercase">
                              <span>Trust</span>
                              <span>{stats.trust}%</span>
                            </div>
                            <div className="h-1.5 overflow-hidden rounded-full bg-zinc-800">
                              <div
                                className="h-full rounded-full bg-[#d4af37] transition-all duration-500"
                                style={{ width: `${stats.trust}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
