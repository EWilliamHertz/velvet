import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  Save,
  Upload,
  Download,
  Trash2,
  Copy,
  CheckCircle2,
} from 'lucide-react';
import type { GameState, SaveSlot } from '../data/story';
import { SCENES } from '../data/story';
import {
  deleteManualSlot,
  exportSaveString,
  getManualSlots,
  importSaveString,
  saveManualSlot,
} from '../utils/storage';

interface SaveLoadDrawerProps {
  open: boolean;
  gameState: GameState;
  onClose: () => void;
  onLoadState: (state: GameState) => void;
  onNotify: (message: string, tone?: 'gold' | 'crimson' | 'neutral') => void;
}

export function SaveLoadDrawer({
  open,
  gameState,
  onClose,
  onLoadState,
  onNotify,
}: SaveLoadDrawerProps) {
  const [slots, setSlots] = useState<(SaveSlot | null)[]>(() => getManualSlots());
  const [importText, setImportText] = useState('');

  const refreshSlots = () => {
    setSlots(getManualSlots());
  };

  const handleSaveSlot = (slotId: number) => {
    saveManualSlot(slotId, gameState);
    refreshSlots();
    onNotify(`Saved progress to Slot ${slotId}.`, 'gold');
  };

  const handleLoadSlot = (slot: SaveSlot) => {
    onLoadState(slot.state);
    onClose();
    onNotify(`Loaded Slot ${slot.slotId}: ${slot.sceneTitle}`, 'gold');
  };

  const handleDeleteSlot = (slotId: number) => {
    deleteManualSlot(slotId);
    refreshSlots();
    onNotify(`Cleared Slot ${slotId}.`, 'neutral');
  };

  const handleCopyExport = async () => {
    try {
      const encoded = exportSaveString(gameState);
      await navigator.clipboard.writeText(encoded);
      onNotify('Save string copied to clipboard.', 'gold');
    } catch {
      onNotify('Could not copy automatically. Please check browser permissions.', 'crimson');
    }
  };

  const handleImport = () => {
    if (!importText.trim()) {
      onNotify('Paste a Velvet & Alibis save string first.', 'crimson');
      return;
    }
    try {
      const imported = importSaveString(importText);
      onLoadState(imported);
      setImportText('');
      onClose();
      onNotify('Save string imported successfully.', 'gold');
    } catch {
      onNotify('Invalid save string. Please verify and try again.', 'crimson');
    }
  };

  const currentScene = SCENES[gameState.currentSceneId];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 flex justify-end bg-black/70 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#121216]/95 p-5 shadow-2xl backdrop-blur-xl sm:p-6"
          >
            <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.22em] text-[#d4af37] uppercase">
                  Memory &amp; Persistence
                </p>
                <h2 className="font-serif text-2xl font-semibold text-zinc-100">
                  Save &amp; Load
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#18181b] text-zinc-400 transition hover:text-white"
                aria-label="Close Save Drawer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto pr-1">
              {/* Auto-Save Status */}
              <div className="rounded-xl border border-[#d4af37]/25 bg-[#18181b]/90 p-4">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#d4af37] uppercase">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Auto-Save Active
                  </span>
                  <span className="text-[11px] text-zinc-400">
                    Risk {gameState.alibiRisk}%
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-medium text-zinc-100">
                  {currentScene ? currentScene.title : 'Chapter I'}
                </p>
                <p className="text-xs text-zinc-400">
                  {currentScene ? currentScene.location : ''}
                </p>
              </div>

              {/* 3 Manual Save Slots */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-semibold tracking-[0.18em] text-zinc-400 uppercase">
                  Manual Save Slots
                </h3>
                {[1, 2, 3].map((slotId, idx) => {
                  const slot = slots[idx];
                  return (
                    <div
                      key={slotId}
                      className="rounded-xl border border-white/10 bg-[#18181b]/80 p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <p className="text-xs font-semibold text-[#d4af37]">
                            Slot 0{slotId}
                          </p>
                          {slot ? (
                            <>
                              <p className="text-sm font-medium text-zinc-100">
                                {slot.sceneTitle}
                              </p>
                              <p className="text-[11px] text-zinc-400">
                                Ch. {slot.chapter} · Risk {slot.alibiRisk}% ·{' '}
                                {new Date(slot.savedAt).toLocaleString()}
                              </p>
                            </>
                          ) : (
                            <p className="text-xs text-zinc-500">Empty Slot</p>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleSaveSlot(slotId)}
                            className="flex h-8 items-center gap-1 rounded-lg border border-white/10 bg-[#09090b] px-2.5 text-xs font-medium text-zinc-200 transition hover:border-[#d4af37]/50 hover:text-[#d4af37]"
                            title="Save to Slot"
                          >
                            <Save className="h-3.5 w-3.5" />
                            <span>Save</span>
                          </button>
                          {slot && (
                            <>
                              <button
                                type="button"
                                onClick={() => handleLoadSlot(slot)}
                                className="flex h-8 items-center gap-1 rounded-lg bg-[#9f1239] px-2.5 text-xs font-medium text-white transition hover:brightness-110"
                                title="Load Slot"
                              >
                                <Download className="h-3.5 w-3.5" />
                                <span>Load</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteSlot(slotId)}
                                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#09090b] text-zinc-400 transition hover:border-[#9f1239]/50 hover:text-[#e11d48]"
                                title="Delete Slot"
                                aria-label={`Delete Slot ${slotId}`}
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Export / Import Save String */}
              <div className="space-y-3 rounded-xl border border-white/10 bg-[#18181b]/70 p-4">
                <h3 className="text-xs font-semibold tracking-[0.18em] text-zinc-400 uppercase">
                  Export / Import Save String
                </h3>
                <button
                  type="button"
                  onClick={handleCopyExport}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#d4af37]/35 bg-[#09090b] px-4 py-2.5 text-xs font-semibold text-[#d4af37] transition hover:bg-[#d4af37]/10"
                >
                  <Copy className="h-3.5 w-3.5" />
                  Copy Current Save String
                </button>

                <div className="space-y-2 pt-1">
                  <textarea
                    value={importText}
                    onChange={(e) => setImportText(e.target.value)}
                    placeholder="Paste VA1:... save string here"
                    rows={3}
                    className="w-full rounded-xl border border-white/10 bg-[#09090b] p-3 text-xs text-zinc-200 placeholder:text-zinc-600 focus:border-[#d4af37]/50 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleImport}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-800 px-4 py-2.5 text-xs font-semibold text-zinc-100 transition hover:bg-zinc-700"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    Import Save String
                  </button>
                </div>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
