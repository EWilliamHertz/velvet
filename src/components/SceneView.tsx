import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Clock, Sparkles, ChevronRight, Smartphone } from 'lucide-react';
import type { Choice, GameState, Scene } from '../data/story';
import { CHARACTERS } from '../data/story';

interface SceneViewProps {
  scene: Scene;
  gameState: GameState;
  onSelectChoice: (choice: Choice) => void;
}

export function SceneView({ scene, gameState, onSelectChoice }: SceneViewProps) {
  const [displayedCount, setDisplayedCount] = useState(0);
  const fullText = scene.text;
  const isTypingDone = displayedCount >= fullText.length;

  useEffect(() => {
    const interval = window.setInterval(() => {
      setDisplayedCount((prev) => {
        if (prev >= fullText.length) {
          window.clearInterval(interval);
          return prev;
        }
        return prev + 2;
      });
    }, 18);

    return () => window.clearInterval(interval);
  }, [scene.id, fullText]);

  const handleCompleteTypewriter = () => {
    if (!isTypingDone) {
      setDisplayedCount(fullText.length);
    }
  };

  const speaker = CHARACTERS[scene.speaker];
  const isLoveInterest = speaker.isLoveInterest;
  const liStats =
    scene.speaker === 'julian' || scene.speaker === 'marcus' || scene.speaker === 'soren'
      ? gameState.stats[scene.speaker]
      : null;

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#09090b] pt-16 pb-6">
      {/* Full-bleed atmospheric background (image layer behind CSS gradient overlay) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={scene.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="pointer-events-none fixed inset-0 z-0"
        >
          {scene.backgroundImageUrl && (
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${scene.backgroundImageUrl})` }}
            />
          )}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: scene.backgroundImageUrl
                ? `linear-gradient(to top, rgba(9,9,11,0.94) 8%, rgba(9,9,11,0.58) 55%, rgba(9,9,11,0.75) 100%), ${scene.backgroundGradient}`
                : scene.backgroundGradient,
            }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Subtle grain & vignette */}
      <div className="velvet-grain pointer-events-none fixed inset-0 z-0 opacity-50" />
      <div className="pointer-events-none fixed inset-0 z-0 bg-gradient-to-t from-[#09090b] via-transparent to-[#09090b]/60" />

      {/* Main Content Container */}
      <main className="relative z-10 mx-auto flex min-h-[calc(100vh-5.5rem)] max-w-4xl flex-col justify-between px-4 sm:px-6">
        {/* Scene Location & Time Pill */}
        <motion.div
          key={`meta-${scene.id}`}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 flex flex-wrap items-center justify-between gap-2"
        >
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-300">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#18181b]/75 px-3 py-1 backdrop-blur-md">
              <MapPin className="h-3 w-3 text-[#d4af37]" />
              {scene.location}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#18181b]/75 px-3 py-1 backdrop-blur-md">
              <Clock className="h-3 w-3 text-[#9f1239]" />
              {scene.timeLabel}
            </span>
          </div>

          {scene.ambientTag && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/25 bg-[#18181b]/70 px-3 py-1 text-[11px] text-amber-200/80 backdrop-blur-md">
              <Sparkles className="h-3 w-3 text-[#d4af37]" />
              {scene.ambientTag}
            </span>
          )}
        </motion.div>

        {/* Character Portrait Slot */}
        <div className="my-auto flex items-center justify-center py-4 sm:py-6">
          <AnimatePresence mode="wait">
            {scene.speaker !== 'narrator' && (
              <motion.div
                key={`portrait-${scene.speaker}-${scene.id}`}
                initial={{ opacity: 0, y: 16, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.35 }}
                className="relative flex w-full max-w-xs flex-col items-center sm:max-w-sm"
              >
                {speaker.portraitUrl ? (
                  <img
                    src={speaker.portraitUrl}
                    alt={speaker.name}
                    className="h-56 w-44 rounded-2xl border border-[#d4af37]/30 object-cover shadow-2xl sm:h-72 sm:w-56"
                  />
                ) : (
                  <div
                    className="relative flex h-44 w-40 flex-col items-center justify-end overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#18181b]/80 via-[#121216]/90 to-[#09090b] p-4 shadow-2xl backdrop-blur-xl sm:h-56 sm:w-48"
                    style={{
                      boxShadow: `0 20px 50px -12px ${speaker.accentColor}33`,
                    }}
                  >
                    {/* Stylized Luxury Silhouette / Monogram */}
                    <div
                      className="absolute -top-10 h-32 w-32 rounded-full opacity-25 blur-2xl"
                      style={{ backgroundColor: speaker.accentColor }}
                    />
                    <div className="relative mb-auto mt-3 flex h-16 w-16 items-center justify-center rounded-full border border-white/15 bg-[#09090b]/80 font-serif text-3xl font-semibold text-zinc-100 sm:h-20 sm:w-20 sm:text-4xl">
                      <span style={{ color: speaker.accentColor }}>{speaker.name[0]}</span>
                    </div>

                    <div className="w-full text-center">
                      <p className="font-serif text-lg font-semibold text-zinc-100">
                        {speaker.name}
                      </p>
                      <p className="truncate text-[10px] tracking-[0.16em] text-zinc-400 uppercase">
                        {scene.speakerMood ?? 'present'}
                      </p>

                      {isLoveInterest && liStats && (
                        <div className="mt-2.5 flex items-center justify-center gap-3 border-t border-white/10 pt-2 text-[10px] text-zinc-300">
                          <span>
                            Tension{' '}
                            <strong className="text-[#e11d48]">{liStats.tension}</strong>
                          </span>
                          <span className="text-zinc-600">·</span>
                          <span>
                            Trust{' '}
                            <strong className="text-[#d4af37]">{liStats.trust}</strong>
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Dialogue Box + Choices */}
        <div className="flex flex-col gap-3">
          {/* Typewriter Dialogue Card */}
          <motion.div
            key={`dialogue-${scene.id}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={handleCompleteTypewriter}
            className="cursor-pointer rounded-2xl border border-white/12 bg-[#18181b]/88 p-5 shadow-2xl backdrop-blur-xl sm:p-6"
          >
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span
                  className="inline-block h-2 w-2 rounded-full"
                  style={{ backgroundColor: speaker.accentColor }}
                />
                <span className="font-serif text-lg font-semibold tracking-wide text-zinc-100 sm:text-xl">
                  {speaker.name}
                </span>
                {speaker.title && (
                  <span className="hidden text-xs text-zinc-400 sm:inline">
                    · {speaker.title}
                  </span>
                )}
              </div>
              <span className="text-[11px] font-medium tracking-wider text-zinc-500 uppercase">
                {scene.title}
              </span>
            </div>

            <p className="min-h-[4.5rem] text-sm leading-relaxed text-zinc-200 sm:text-base sm:leading-relaxed">
              {fullText.slice(0, displayedCount)}
              {!isTypingDone && (
                <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-[#d4af37] align-middle" />
              )}
            </p>

            {!isTypingDone && (
              <p className="mt-2 text-right text-[10px] tracking-widest text-zinc-500 uppercase">
                Tap to reveal
              </p>
            )}
          </motion.div>

          {/* Choice Buttons */}
          <div className="flex flex-col gap-2">
            {scene.choices.map((choice, index) => (
              <motion.button
                key={choice.id}
                type="button"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 * index }}
                onClick={() => onSelectChoice(choice)}
                className="group flex w-full items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#18181b]/80 px-4 py-3 text-left transition hover:border-[#d4af37]/50 hover:bg-[#1f1f24] active:scale-[0.99]"
              >
                <div className="flex items-center gap-3">
                  {choice.triggerPhonePrompt ? (
                    <Smartphone className="h-4 w-4 shrink-0 text-[#d4af37]" />
                  ) : (
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-zinc-700 text-[11px] font-semibold text-zinc-400 transition group-hover:border-[#d4af37] group-hover:text-[#d4af37]">
                      {index + 1}
                    </span>
                  )}
                  <span className="text-sm font-medium text-zinc-100 group-hover:text-white">
                    {choice.label}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {choice.hint && (
                    <span className="hidden rounded-full border border-[#d4af37]/25 bg-[#09090b]/70 px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-[#d4af37]/90 sm:inline-block">
                      {choice.hint}
                    </span>
                  )}
                  <ChevronRight className="h-4 w-4 text-zinc-500 transition group-hover:translate-x-0.5 group-hover:text-[#d4af37]" />
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
