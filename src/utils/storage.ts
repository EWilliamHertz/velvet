import type { GameState, SaveSlot } from '../data/story';
import { SCENES } from '../data/story';

const AUTOSAVE_KEY = 'velvet_alibis_autosave_v1';
const SLOT_KEY_PREFIX = 'velvet_alibis_slot_v1_';
const AGE_GATE_KEY = 'velvet_alibis_age_verified_v1';

export function hasAgeGateAccepted(): boolean {
  try {
    return localStorage.getItem(AGE_GATE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setAgeGateAccepted(): void {
  try {
    localStorage.setItem(AGE_GATE_KEY, 'true');
  } catch {
    // Ignore storage quota errors
  }
}

export function saveAutoState(state: GameState): void {
  try {
    localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors
  }
}

export function loadAutoState(): GameState | null {
  try {
    const raw = localStorage.getItem(AUTOSAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as GameState;
    if (!isValidGameState(parsed)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function clearAutoState(): void {
  try {
    localStorage.removeItem(AUTOSAVE_KEY);
  } catch {
    // Ignore
  }
}

export function getManualSlots(): (SaveSlot | null)[] {
  return [1, 2, 3].map((slotId) => {
    try {
      const raw = localStorage.getItem(`${SLOT_KEY_PREFIX}${slotId}`);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as SaveSlot;
      if (!parsed || typeof parsed.slotId !== 'number' || !isValidGameState(parsed.state)) {
        return null;
      }
      return parsed;
    } catch {
      return null;
    }
  });
}

export function saveManualSlot(slotId: number, state: GameState): SaveSlot {
  const scene = SCENES[state.currentSceneId];
  const slot: SaveSlot = {
    slotId,
    savedAt: Date.now(),
    sceneTitle: scene ? scene.title : 'Unknown Scene',
    chapter: scene ? scene.chapter : 1,
    alibiRisk: state.alibiRisk,
    state: { ...state, lastUpdated: Date.now() },
  };
  localStorage.setItem(`${SLOT_KEY_PREFIX}${slotId}`, JSON.stringify(slot));
  return slot;
}

export function deleteManualSlot(slotId: number): void {
  localStorage.removeItem(`${SLOT_KEY_PREFIX}${slotId}`);
}

export function exportSaveString(state: GameState): string {
  const json = JSON.stringify(state);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return `VA1:${btoa(binary)}`;
}

export function importSaveString(encoded: string): GameState {
  const trimmed = encoded.trim();
  const payload = trimmed.startsWith('VA1:') ? trimmed.slice(4) : trimmed;
  const binary = atob(payload);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  const json = new TextDecoder().decode(bytes);
  const parsed = JSON.parse(json) as GameState;
  if (!isValidGameState(parsed)) {
    throw new Error('Invalid Velvet & Alibis save string.');
  }
  return parsed;
}

function isValidGameState(candidate: unknown): candidate is GameState {
  if (!candidate || typeof candidate !== 'object') return false;
  const obj = candidate as Partial<GameState>;
  return (
    typeof obj.currentSceneId === 'string' &&
    Boolean(SCENES[obj.currentSceneId]) &&
    typeof obj.alibiRisk === 'number' &&
    Boolean(obj.stats?.julian) &&
    Boolean(obj.stats?.marcus) &&
    Boolean(obj.stats?.soren) &&
    Boolean(obj.phoneThreads)
  );
}
