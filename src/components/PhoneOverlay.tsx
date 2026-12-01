import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Wifi, Battery, Send, Sparkles } from 'lucide-react';
import type {
  GameState,
  LoveInterestId,
  PhoneReply,
} from '../data/story';
import { CHARACTERS, PHONE_THREADS } from '../data/story';

interface PhoneOverlayProps {
  open: boolean;
  gameState: GameState;
  onClose: () => void;
  onMarkRead: (interestId: LoveInterestId) => void;
  onSendReply: (interestId: LoveInterestId, reply: PhoneReply) => void;
}

const INTEREST_ORDER: LoveInterestId[] = ['julian', 'marcus', 'soren'];

export function PhoneOverlay({
  open,
  gameState,
  onClose,
  onMarkRead,
  onSendReply,
}: PhoneOverlayProps) {
  const unlockedInterests = INTEREST_ORDER.filter(
    (id) => gameState.phoneThreads[id]?.unlocked
  );
  const [activeInterest, setActiveInterest] = useState<LoveInterestId>(
    unlockedInterests[0] ?? 'julian'
  );
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const hasUnlocked = unlockedInterests.length > 0;
  const currentId = unlockedInterests.includes(activeInterest)
    ? activeInterest
    : unlockedInterests[0] ?? 'julian';

  const threadConfig = PHONE_THREADS[currentId];
  const threadState = gameState.phoneThreads[currentId];
  const activeNode =
    hasUnlocked && threadState.currentNodeId && !threadState.completed
      ? threadConfig.nodes[threadState.currentNodeId]
      : null;

  useEffect(() => {
    if (hasUnlocked && !unlockedInterests.includes(activeInterest)) {
      setActiveInterest(unlockedInterests[0]);
    }
  }, [hasUnlocked, unlockedInterests, activeInterest]);

  useEffect(() => {
    if (open && hasUnlocked && gameState.phoneThreads[currentId]?.unread) {
      onMarkRead(currentId);
    }
  }, [open, hasUnlocked, currentId, gameState.phoneThreads, onMarkRead]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [threadState?.history.length, isTyping, currentId, open]);

  const handleSelectThread = (id: LoveInterestId) => {
    setActiveInterest(id);
    if (gameState.phoneThreads[id].unread) {
      onMarkRead(id);
    }
  };

  const handleReplyClick = (reply: PhoneReply) => {
    if (isTyping) return;
    setIsTyping(true);
    window.setTimeout(() => {
      onSendReply(activeInterest, reply);
      setIsTyping(false);
    }, 900);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/75 p-3 backdrop-blur-md sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ type: 'spring', damping: 24, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-[86vh] max-h-[720px] w-full max-w-[400px] flex-col overflow-hidden rounded-[2.25rem] border border-zinc-700/80 bg-[#09090b] shadow-[0_25px_80px_rgba(0,0,0,0.9)]"
          >
            {/* Smartphone Status Bar */}
            <div className="flex items-center justify-between border-b border-white/8 bg-[#111114] px-6 py-2.5 text-[11px] font-medium text-zinc-300">
              <span>11:48 PM</span>
              <div className="h-3.5 w-20 rounded-full bg-black" />
              <div className="flex items-center gap-1.5">
                <Wifi className="h-3.5 w-3.5 text-zinc-300" />
                <Battery className="h-4 w-4 text-[#d4af37]" />
              </div>
            </div>

            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/8 bg-[#121216] px-4 py-3">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] text-[#d4af37] uppercase">
                  Encrypted · Late-Night Texts
                </p>
                <h3 className="font-serif text-lg font-semibold text-zinc-100">
                  {hasUnlocked ? threadConfig.contactName : 'No Contacts Yet'}
                </h3>
                <p className="text-[11px] text-zinc-400">
                  {hasUnlocked ? threadConfig.contactSubtitle : 'Your private inbox is empty'}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-[#18181b] text-zinc-400 transition hover:text-white"
                aria-label="Close Phone"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Contact Thread Tabs */}
            {hasUnlocked ? (
              <div className="grid grid-cols-3 gap-1.5 border-b border-white/8 bg-[#0e0e11] p-2">
                {unlockedInterests.map((id) => {
                  const cfg = PHONE_THREADS[id];
                  const st = gameState.phoneThreads[id];
                  const char = CHARACTERS[id];
                  const isActive = currentId === id;

                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleSelectThread(id)}
                      className={`relative flex items-center justify-center gap-1.5 rounded-xl px-2 py-2 text-xs font-medium transition ${
                        isActive
                          ? 'border border-[#d4af37]/40 bg-[#18181b] text-zinc-100'
                          : 'border border-transparent text-zinc-400 hover:bg-[#18181b]/50 hover:text-zinc-200'
                      }`}
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: char.accentColor }}
                      />
                      <span className="truncate">{cfg.contactName.split(' ')[0]}</span>
                      {st.unread && (
                        <span className="h-2 w-2 rounded-full bg-[#e11d48]" />
                      )}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <p className="font-serif text-base text-zinc-300">No encrypted threads yet</p>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">
                  Contacts will appear here once you cross paths with someone worth texting after midnight.
                </p>
              </div>
            )}

            {/* Messages Feed */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-3 overflow-y-auto bg-gradient-to-b from-[#09090b] to-[#111115] px-4 py-4"
            >
              {threadState.history.map((msg) => {
                const isElena = msg.sender === 'elena';
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex flex-col ${isElena ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-md sm:text-[13px] ${
                        isElena
                          ? 'rounded-br-sm bg-gradient-to-br from-[#9f1239] to-[#881337] text-white'
                          : 'rounded-bl-sm border border-white/10 bg-[#18181b] text-zinc-200'
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="mt-1 px-1 text-[10px] text-zinc-500">
                      {msg.timestamp}
                    </span>
                  </motion.div>
                );
              })}

              {isTyping && (
                <div className="flex items-start">
                  <div className="flex items-center gap-1 rounded-2xl rounded-bl-sm border border-white/10 bg-[#18181b] px-4 py-3">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400 [animation-delay:-0.3s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400 [animation-delay:-0.15s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400" />
                  </div>
                </div>
              )}
            </div>

            {/* Reply Choices */}
            <div className="border-t border-white/10 bg-[#121216] p-3">
              {activeNode && !isTyping ? (
                <div className="space-y-2">
                  <p className="flex items-center gap-1.5 px-1 text-[10px] font-semibold tracking-wider text-zinc-400 uppercase">
                    <Sparkles className="h-3 w-3 text-[#d4af37]" />
                    Choose Reply
                  </p>
                  {activeNode.replies.map((reply) => (
                    <button
                      key={reply.id}
                      type="button"
                      onClick={() => handleReplyClick(reply)}
                      className="flex w-full items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#18181b] px-3 py-2.5 text-left text-xs text-zinc-100 transition hover:border-[#d4af37]/50 hover:bg-[#1f1f25]"
                    >
                      <span className="flex-1 leading-snug">{reply.label}</span>
                      <Send className="h-3.5 w-3.5 shrink-0 text-[#d4af37]" />
                    </button>
                  ))}
                </div>
              ) : (
                <p className="py-2 text-center text-xs text-zinc-500">
                  {isTyping
                    ? `${threadConfig.contactName.split(' ')[0]} is typing…`
                    : 'No pending replies in this thread.'}
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
