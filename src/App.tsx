import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  SCENES,
  PHONE_THREADS,
  createInitialGameState,
  type Choice,
  type GameState,
  type LoveInterestId,
  type PhoneReply,
  type StatEffects,
} from './data/story';
import {
  hasAgeGateAccepted,
  loadAutoState,
  saveAutoState,
  setAgeGateAccepted,
} from './utils/storage';
import { audioEngine } from './utils/audio';
import { TitleScreen } from './components/TitleScreen';
import { TopHud } from './components/TopHud';
import { SceneView } from './components/SceneView';
import { PhoneOverlay } from './components/PhoneOverlay';
import { SaveLoadDrawer } from './components/SaveLoadDrawer';
import { ChaptersGalleryModal } from './components/ChaptersGalleryModal';
import { AgeGateModal } from './components/AgeGateModal';
import { ToastContainer, type ToastItem } from './components/ToastContainer';

function clampStat(value: number): number {
  return Math.max(0, Math.min(100, value));
}

function applyStatEffects(state: GameState, effects?: StatEffects): GameState {
  if (!effects) return state;
  const nextStats = {
    julian: { ...state.stats.julian },
    marcus: { ...state.stats.marcus },
    soren: { ...state.stats.soren },
  };

  (['julian', 'marcus', 'soren'] as LoveInterestId[]).forEach((id) => {
    const delta = effects[id];
    if (delta) {
      if (typeof delta.tension === 'number') {
        nextStats[id].tension = clampStat(nextStats[id].tension + delta.tension);
      }
      if (typeof delta.trust === 'number') {
        nextStats[id].trust = clampStat(nextStats[id].trust + delta.trust);
      }
    }
  });

  return {
    ...state,
    alibiRisk:
      typeof effects.alibiRisk === 'number'
        ? clampStat(state.alibiRisk + effects.alibiRisk)
        : state.alibiRisk,
    stats: nextStats,
  };
}

export function App() {
  const [screen, setScreen] = useState<'title' | 'game'>('title');
  const [gameState, setGameState] = useState<GameState>(
    () => loadAutoState() ?? createInitialGameState(),
  );
  const [hasSavedSession, setHasSavedSession] = useState<boolean>(() =>
    Boolean(loadAutoState()),
  );
  const [ageGateOpen, setAgeGateOpen] = useState<boolean>(
    () => !hasAgeGateAccepted(),
  );
  const [phoneOpen, setPhoneOpen] = useState(false);
  const [saveDrawerOpen, setSaveDrawerOpen] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const notify = useCallback(
    (message: string, tone: ToastItem['tone'] = 'neutral') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, message, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3600);
    },
    [],
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Auto-save whenever gameState updates while in game
  useEffect(() => {
    if (screen === 'game') {
      saveAutoState(gameState);
    }
  }, [gameState, screen]);

  const unreadCount = useMemo(() => {
    return (Object.keys(gameState.phoneThreads) as LoveInterestId[]).filter(
      (id) => gameState.phoneThreads[id].unread,
    ).length;
  }, [gameState.phoneThreads]);

  const handleAcceptAgeGate = () => {
    setAgeGateAccepted();
    setAgeGateOpen(false);
    notify('Welcome to Velvet & Alibis.', 'gold');
  };

  const handleStartNewGame = () => {
    const fresh = createInitialGameState();
    setGameState(fresh);
    saveAutoState(fresh);
    setHasSavedSession(true);
    setScreen('game');
    notify('Chapter I: Glass & Rain begun.', 'gold');
  };

  const handleContinueGame = () => {
    const saved = loadAutoState();
    if (saved) {
      setGameState(saved);
    }
    setScreen('game');
  };

  const handleSelectChoice = (choice: Choice) => {
    if (choice.triggerPhonePrompt) {
      setPhoneOpen(true);
      return;
    }

    setGameState((prev) => {
      let next = applyStatEffects(prev, choice.effects);

      if (choice.setFlags) {
        next = {
          ...next,
          flags: { ...next.flags, ...choice.setFlags },
        };
      }

      if (choice.unlockPhoneThread) {
        const threadId = choice.unlockPhoneThread;
        next = {
          ...next,
          phoneThreads: {
            ...next.phoneThreads,
            [threadId]: {
              ...next.phoneThreads[threadId],
              unread: true,
            },
          },
        };
      }

      const targetSceneId = SCENES[choice.nextSceneId]
        ? choice.nextSceneId
        : prev.currentSceneId;

      const visited = next.visitedSceneIds.includes(targetSceneId)
        ? next.visitedSceneIds
        : [...next.visitedSceneIds, targetSceneId];

      return {
        ...next,
        currentSceneId: targetSceneId,
        visitedSceneIds: visited,
        lastUpdated: Date.now(),
      };
    });

    if (choice.unlockPhoneThread) {
      audioEngine.playMessagePing();
      notify('New late-night message received.', 'gold');
    } else if (choice.effects?.alibiRisk && choice.effects.alibiRisk >= 6) {
      notify(`Alibi Risk increased (+${choice.effects.alibiRisk}%).`, 'crimson');
    }
  };

  const handleMarkThreadRead = useCallback((interestId: LoveInterestId) => {
    setGameState((prev) => {
      if (!prev.phoneThreads[interestId].unread) return prev;
      return {
        ...prev,
        phoneThreads: {
          ...prev.phoneThreads,
          [interestId]: {
            ...prev.phoneThreads[interestId],
            unread: false,
          },
        },
      };
    });
  }, []);

  const handleSendPhoneReply = useCallback(
    (interestId: LoveInterestId, reply: PhoneReply) => {
      audioEngine.playMessagePing();

      setGameState((prev) => {
        let next = applyStatEffects(prev, reply.effects);
        const currentThread = next.phoneThreads[interestId];
        const config = PHONE_THREADS[interestId];

        const elenaMsg = {
          id: `elena-${Date.now()}`,
          sender: 'elena' as const,
          text: reply.label,
          timestamp: '11:49 PM',
        };

        const nextNode = reply.nextNodeId ? config.nodes[reply.nextNodeId] : null;
        const incoming = nextNode ? nextNode.incomingMessages : [];

        next = {
          ...next,
          flags: reply.setFlags ? { ...next.flags, ...reply.setFlags } : next.flags,
          phoneThreads: {
            ...next.phoneThreads,
            [interestId]: {
              currentNodeId: reply.nextNodeId,
              history: [...currentThread.history, elenaMsg, ...incoming],
              unread: false,
              completed: reply.nextNodeId === null,
            },
          },
          lastUpdated: Date.now(),
        };

        if (reply.advanceToSceneId && SCENES[reply.advanceToSceneId]) {
          const visited = next.visitedSceneIds.includes(reply.advanceToSceneId)
            ? next.visitedSceneIds
            : [...next.visitedSceneIds, reply.advanceToSceneId];
          next = {
            ...next,
            currentSceneId: reply.advanceToSceneId,
            visitedSceneIds: visited,
          };
        }

        return next;
      });

      if (reply.advanceToSceneId) {
        setPhoneOpen(false);
        notify('Night plans set. Advancing scene…', 'gold');
      } else if (reply.hint) {
        notify(reply.hint, 'gold');
      }
    },
    [notify],
  );

  const handleToggleAudio = () => {
    const playing = audioEngine.toggleAmbient();
    setAudioEnabled(playing);
    notify(
      playing ? 'Ambient rain & velvet pad enabled.' : 'Ambient audio muted.',
      'neutral',
    );
  };

  const handleLoadState = (loaded: GameState) => {
    setGameState(loaded);
    saveAutoState(loaded);
    setHasSavedSession(true);
    setScreen('game');
  };

  const currentScene = SCENES[gameState.currentSceneId] ?? SCENES.ch1_dinner_start;

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      {screen === 'title' ? (
        <TitleScreen
          hasContinue={hasSavedSession}
          onContinue={handleContinueGame}
          onNewGame={handleStartNewGame}
          onOpenGallery={() => setGalleryOpen(true)}
          onOpenAgeGate={() => setAgeGateOpen(true)}
        />
      ) : (
        <>
          <TopHud
            alibiRisk={gameState.alibiRisk}
            unreadCount={unreadCount}
            audioEnabled={audioEnabled}
            onOpenPhone={() => setPhoneOpen(true)}
            onOpenSaveLoad={() => setSaveDrawerOpen(true)}
            onToggleAudio={handleToggleAudio}
            onReturnTitle={() => setScreen('title')}
          />

          <SceneView
            key={currentScene.id}
            scene={currentScene}
            gameState={gameState}
            onSelectChoice={handleSelectChoice}
          />
        </>
      )}

      <PhoneOverlay
        open={phoneOpen}
        gameState={gameState}
        onClose={() => setPhoneOpen(false)}
        onMarkRead={handleMarkThreadRead}
        onSendReply={handleSendPhoneReply}
      />

      <SaveLoadDrawer
        open={saveDrawerOpen}
        gameState={gameState}
        onClose={() => setSaveDrawerOpen(false)}
        onLoadState={handleLoadState}
        onNotify={notify}
      />

      <ChaptersGalleryModal
        open={galleryOpen}
        gameState={gameState}
        onClose={() => setGalleryOpen(false)}
        onJumpToStart={handleStartNewGame}
      />

      <AgeGateModal
        open={ageGateOpen}
        onAccept={handleAcceptAgeGate}
        onDecline={hasAgeGateAccepted() ? () => setAgeGateOpen(false) : undefined}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}

export default App;
