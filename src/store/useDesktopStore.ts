import { create } from 'zustand';
import { DESKTOP_ITEMS, PROFILE } from '../data/desktopData';
import type {
  ContextMenuState,
  IconOffset,
  NotesTabId,
  OpenWindowState,
  WindowKind,
  WindowRect,
} from '../types/desktop';

const LEGACY_V1_STORAGE_KEY = 'desktop-portfolio-icon-offsets-v1';
const LEGACY_V2_STORAGE_KEY = 'desktop-portfolio-icon-offsets-v2';
const STORAGE_KEY = 'desktop-portfolio-icon-offsets-v3';

const EXCLUDED_APP_IDS = new Set([
  'kinetic',
  'monolith',
  'signal-lab',
  'nightshift',
  'nepal-atlas',
  'shubham',
  'certificates',
]);

const ACTIVE_DESKTOP_IDS = new Set(
  DESKTOP_ITEMS.filter((i) => (i.desktopVisibility ?? 'all') !== 'finder-only').map((i) => i.id)
);

function sanitizeOffsets(
  parsed: Record<string, IconOffset> | null | undefined,
  maxDelta = 320
): { cleaned: Record<string, IconOffset>; mutated: boolean } {
  const cleaned: Record<string, IconOffset> = {};
  let mutated = false;
  if (!parsed || typeof parsed !== 'object') {
    return { cleaned, mutated: false };
  }
  for (const [id, offset] of Object.entries(parsed)) {
    if (
      ACTIVE_DESKTOP_IDS.has(id) &&
      !EXCLUDED_APP_IDS.has(id) &&
      offset &&
      typeof offset.dx === 'number' &&
      Number.isFinite(offset.dx) &&
      typeof offset.dy === 'number' &&
      Number.isFinite(offset.dy)
    ) {
      const dx = Math.round(Math.max(-maxDelta, Math.min(maxDelta, offset.dx)));
      const dy = Math.round(Math.max(-maxDelta, Math.min(maxDelta, offset.dy)));
      cleaned[id] = { dx, dy };
      if (dx !== offset.dx || dy !== offset.dy) mutated = true;
    } else {
      mutated = true;
    }
  }
  return { cleaned, mutated };
}

function loadSavedOffsets(): Record<string, IconOffset> {
  try {
    // Remove obsolete v1 layout offsets without touching unrelated localStorage keys
    if (window.localStorage.getItem(LEGACY_V1_STORAGE_KEY) !== null) {
      window.localStorage.removeItem(LEGACY_V1_STORAGE_KEY);
    }

    const rawV3 = window.localStorage.getItem(STORAGE_KEY);
    if (rawV3) {
      const parsed = JSON.parse(rawV3) as Record<string, IconOffset>;
      const { cleaned, mutated } = sanitizeOffsets(parsed, 1200);
      if (mutated) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cleaned));
      }
      // Clean up legacy v2 key if still present
      if (window.localStorage.getItem(LEGACY_V2_STORAGE_KEY) !== null) {
        window.localStorage.removeItem(LEGACY_V2_STORAGE_KEY);
      }
      return cleaned;
    }

    // Safe versioned migration from v2 -> v3: preserve valid offsets for active apps,
    // prune excluded apps, and leave restored 12 apps at collision-free defaults
    const rawV2 = window.localStorage.getItem(LEGACY_V2_STORAGE_KEY);
    if (rawV2) {
      const parsedV2 = JSON.parse(rawV2) as Record<string, IconOffset>;
      const { cleaned } = sanitizeOffsets(parsedV2, 240);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cleaned));
      window.localStorage.removeItem(LEGACY_V2_STORAGE_KEY);
      return cleaned;
    }

    return {};
  } catch {
    return {};
  }
}

function saveOffsets(offsets: Record<string, IconOffset>) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(offsets));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

function computeDefaultRect(
  kind: WindowKind,
  openCount: number,
  customPos?: { xPct: number; yPct: number }
): WindowRect {
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1440;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 900;

  if (kind === 'alert') {
    const width = Math.min(380, vw - 32);
    const height = 166;
    return {
      x: Math.round((vw - width) / 2),
      y: Math.round((vh - height) / 2) - 18,
      width,
      height,
    };
  }

  const maxAvailW = Math.max(320, vw - 32);
  const maxAvailH = Math.max(320, vh - 116);

  let width = Math.round(Math.min(Math.max(vw * 0.44, 480), 680, maxAvailW));
  let height = Math.round(Math.min(Math.max(vh * 0.64, 420), 610, maxAvailH));

  if (kind === 'tech-stack') {
    width = Math.round(Math.min(Math.max(vw * 0.64, 680), 920, maxAvailW));
    height = Math.round(Math.min(Math.max(vh * 0.72, 480), 660, maxAvailH));
  } else if (
    kind === 'notes' ||
    kind === 'personal-notes' ||
    kind === 'experiments' ||
    kind === 'achievements' ||
    kind === 'resume' ||
    kind === 'github'
  ) {
    width = Math.round(Math.min(Math.max(vw * 0.50, 560), 740, maxAvailW));
    height = Math.round(Math.min(Math.max(vh * 0.66, 450), 620, maxAvailH));
  } else if (kind === 'system-design' || kind === 'flight-deck' || kind === 'engineering-lab') {
    width = Math.round(Math.min(Math.max(vw * 0.52, 580), 760, maxAvailW));
    height = Math.round(Math.min(Math.max(vh * 0.68, 460), 630, maxAvailH));
  } else if (kind === 'finder') {
    width = Math.round(Math.min(Math.max(vw * 0.50, 560), 720, maxAvailW));
    height = Math.round(Math.min(Math.max(vh * 0.66, 450), 610, maxAvailH));
  } else if (kind === 'terminal') {
    width = Math.round(Math.min(Math.max(vw * 0.44, 500), 640, maxAvailW));
    height = Math.round(Math.min(Math.max(vh * 0.52, 360), 460, maxAvailH));
  } else if (kind === 'contact') {
    width = Math.round(Math.min(460, vw - 40));
    height = Math.round(Math.min(440, vh - 120));
  }

  const cascade = (openCount % 6) * 26;
  const baseX = customPos
    ? Math.round((vw * customPos.xPct) / 100)
    : Math.round((vw - width) / 2 + cascade - 30);
  const baseY = customPos
    ? Math.round((vh * customPos.yPct) / 100)
    : Math.round((vh - height) / 2 - 36 + cascade - 20);

  const maxX = Math.max(16, vw - width - 16);
  const maxY = Math.max(16, vh - height - 96);

  return {
    x: Math.min(Math.max(16, baseX), maxX),
    y: Math.min(Math.max(16, baseY), maxY),
    width,
    height,
  };
}

function getWindowTitle(kind: WindowKind, itemTitle?: string): string {
  switch (kind) {
    case 'notes':
      return `Information about: ${PROFILE.name}, ${PROFILE.email}`;
    case 'terminal':
      return `${PROFILE.handle}@macbook — zsh`;
    case 'gallery':
      return 'Information about: Gallery';
    case 'bin':
      return 'Information about: Bin of ideas';
    case 'finder':
      return 'Finder — Applications & Projects';
    case 'contact':
      return 'Information about: Contact';
    case 'alert':
      return 'System Alert';
    case 'github':
      return 'GitHub — @rishavo01';
    case 'achievements':
      return 'Achievements & Certificates';
    case 'resume':
      return `My Résumé — ${PROFILE.name}`;
    case 'flight-deck':
      return 'Flight Deck — Aviation Log';
    case 'vision-2030':
      return 'Vision 2030';
    case 'personal-notes':
      return 'Personal Notes';
    case 'engineering-lab':
      return 'Engineering Lab';
    case 'system-design':
      return 'System Design — Architecture';
    case 'tech-stack':
      return 'Tech Stack — Engineering Library';
    case 'experiments':
      return 'Experiments';
    case 'research':
      return 'Research';
    case 'founder-log':
      return 'Founder Log';
    case 'experience':
      return 'Experience';
    case 'beyond-code':
      return 'Beyond Code';
    case 'education':
      return 'Education';
    case 'project':
    default:
      return `Information about: ${itemTitle ?? 'Project'}`;
  }
}

interface DesktopStore {
  windows: OpenWindowState[];
  topZ: number;
  selectedIconIds: string[];
  iconOffsets: Record<string, IconOffset>;
  contextMenu: ContextMenuState;
  bouncingDockId: string | null;

  openItem: (itemId: string) => void;
  openSystemWindow: (
    kind: WindowKind,
    options?: { notesTab?: NotesTabId; alertKey?: 'vscode' | 'figma' | 'docker' | 'error' }
  ) => void;
  closeWindow: (windowId: string) => void;
  closeActiveWindow: () => void;
  closeAllWindows: () => void;
  minimizeWindow: (windowId: string) => void;
  toggleMaximizeWindow: (windowId: string) => void;
  focusWindow: (windowId: string) => void;
  updateWindowRect: (windowId: string, rect: Partial<WindowRect>) => void;
  setNotesTab: (windowId: string, tab: NotesTabId) => void;

  selectIcon: (itemId: string, additive?: boolean) => void;
  setSelectedIcons: (ids: string[]) => void;
  clearSelection: () => void;
  selectAllIcons: () => void;

  setIconOffset: (itemId: string, offset: IconOffset) => void;
  resetIconOffsets: () => void;
  tidyIconOffsets: () => void;

  openContextMenu: (x: number, y: number, targetItemId?: string | null) => void;
  closeContextMenu: () => void;

  triggerDockBounce: (dockId: string) => void;
}

function syncUrlHash(windows: OpenWindowState[]) {
  if (typeof window === 'undefined') return;
  const visible = windows
    .filter((w) => !w.isMinimized && w.kind !== 'alert')
    .sort((a, b) => b.zIndex - a.zIndex);
  const active = visible[0];
  const nextHash = active ? `#/${active.id}` : '';
  if (window.location.hash !== nextHash) {
    if (nextHash) {
      window.history.replaceState(null, '', nextHash);
    } else {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }
}

export const useDesktopStore = create<DesktopStore>((set, get) => ({
  windows: [],
  topZ: 30,
  selectedIconIds: [],
  iconOffsets: typeof window !== 'undefined' ? loadSavedOffsets() : {},
  contextMenu: { visible: false, x: 0, y: 0, targetItemId: null },
  bouncingDockId: null,

  openItem: (itemId) => {
    const item = DESKTOP_ITEMS.find((i) => i.id === itemId);
    if (!item) return;

    if (item.windowKind === 'notes') {
      get().openSystemWindow('notes', { notesTab: item.notesTab ?? 'about' });
      return;
    }
    if (item.windowKind === 'finder') {
      get().openSystemWindow('finder');
      return;
    }
    if (item.windowKind === 'contact') {
      get().openSystemWindow('contact');
      return;
    }

    const { windows, topZ } = get();
    const existing = windows.find((w) => w.id === item.id);
    const nextZ = topZ + 1;

    if (existing) {
      const updated = windows.map((w) =>
        w.id === item.id ? { ...w, isMinimized: false, zIndex: nextZ } : w
      );
      set({ windows: updated, topZ: nextZ });
      syncUrlHash(updated);
      return;
    }

    const newWin: OpenWindowState = {
      id: item.id,
      itemId: item.id,
      kind: item.windowKind,
      title: getWindowTitle(item.windowKind, item.title),
      zIndex: nextZ,
      isMinimized: false,
      isMaximized: false,
      rect: computeDefaultRect(item.windowKind, windows.length, item.defaultWindowPos),
    };

    const updated = [...windows, newWin];
    set({ windows: updated, topZ: nextZ });
    syncUrlHash(updated);
  },

  openSystemWindow: (kind, options) => {
    const windowId =
      kind === 'alert'
        ? `alert-${options?.alertKey ?? 'error'}`
        : kind;

    const { windows, topZ } = get();
    const existing = windows.find((w) => w.id === windowId);
    const nextZ = topZ + 1;

    if (existing) {
      const updated = windows.map((w) =>
        w.id === windowId
          ? {
              ...w,
              isMinimized: false,
              zIndex: nextZ,
              notesTab: options?.notesTab ?? w.notesTab,
            }
          : w
      );
      set({ windows: updated, topZ: nextZ });
      syncUrlHash(updated);
      return;
    }

    const newWin: OpenWindowState = {
      id: windowId,
      itemId: windowId,
      kind,
      title: getWindowTitle(kind),
      zIndex: nextZ,
      isMinimized: false,
      isMaximized: false,
      rect: computeDefaultRect(kind, windows.length),
      notesTab: options?.notesTab ?? (kind === 'notes' ? 'about' : undefined),
      alertKey: options?.alertKey,
    };

    const updated = [...windows, newWin];
    set({ windows: updated, topZ: nextZ });
    syncUrlHash(updated);
  },

  closeWindow: (windowId) => {
    const updated = get().windows.filter((w) => w.id !== windowId);
    set({ windows: updated });
    syncUrlHash(updated);
  },

  closeActiveWindow: () => {
    const visible = get()
      .windows.filter((w) => !w.isMinimized)
      .sort((a, b) => b.zIndex - a.zIndex);
    if (visible.length === 0) return;
    get().closeWindow(visible[0].id);
  },

  closeAllWindows: () => {
    set({ windows: [] });
    syncUrlHash([]);
  },

  minimizeWindow: (windowId) => {
    const updated = get().windows.map((w) =>
      w.id === windowId ? { ...w, isMinimized: true } : w
    );
    set({ windows: updated });
    syncUrlHash(updated);
  },

  toggleMaximizeWindow: (windowId) => {
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1440;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 900;
    const nextZ = get().topZ + 1;

    const updated = get().windows.map((w) => {
      if (w.id !== windowId) return w;
      if (w.kind === 'alert') return w;
      if (w.isMaximized && w.restoreRect) {
        return {
          ...w,
          isMaximized: false,
          rect: w.restoreRect,
          restoreRect: undefined,
          zIndex: nextZ,
        };
      }
      return {
        ...w,
        isMaximized: true,
        restoreRect: w.rect,
        rect: {
          x: 24,
          y: 20,
          width: Math.max(320, vw - 48),
          height: Math.max(320, vh - 124),
        },
        zIndex: nextZ,
      };
    });

    set({ windows: updated, topZ: nextZ });
  },

  focusWindow: (windowId) => {
    const { windows, topZ } = get();
    const target = windows.find((w) => w.id === windowId);
    if (!target) return;
    if (target.zIndex === topZ && !target.isMinimized) return;

    const nextZ = topZ + 1;
    const updated = windows.map((w) =>
      w.id === windowId ? { ...w, zIndex: nextZ, isMinimized: false } : w
    );
    set({ windows: updated, topZ: nextZ });
    syncUrlHash(updated);
  },

  updateWindowRect: (windowId, partial) => {
    set({
      windows: get().windows.map((w) =>
        w.id === windowId ? { ...w, rect: { ...w.rect, ...partial } } : w
      ),
    });
  },

  setNotesTab: (windowId, tab) => {
    set({
      windows: get().windows.map((w) =>
        w.id === windowId ? { ...w, notesTab: tab } : w
      ),
    });
  },

  selectIcon: (itemId, additive = false) => {
    const current = get().selectedIconIds;
    if (additive) {
      const exists = current.includes(itemId);
      set({
        selectedIconIds: exists
          ? current.filter((id) => id !== itemId)
          : [...current, itemId],
      });
    } else {
      set({ selectedIconIds: [itemId] });
    }
  },

  setSelectedIcons: (ids) => set({ selectedIconIds: ids }),
  clearSelection: () => set({ selectedIconIds: [] }),
  selectAllIcons: () =>
    set({
      selectedIconIds: DESKTOP_ITEMS.filter(
        (i) => (i.desktopVisibility ?? 'all') !== 'finder-only'
      ).map((i) => i.id),
    }),

  setIconOffset: (itemId, offset) => {
    const next = { ...get().iconOffsets, [itemId]: offset };
    set({ iconOffsets: next });
    saveOffsets(next);
  },

  resetIconOffsets: () => {
    set({ iconOffsets: {} });
    saveOffsets({});
  },

  tidyIconOffsets: () => {
    // Snap any dragged icons cleanly back to default balanced desktop coordinates
    set({ iconOffsets: {} });
    saveOffsets({});
  },

  openContextMenu: (x, y, targetItemId = null) => {
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1440;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 900;
    const menuW = 216;
    const menuH = 230;
    set({
      contextMenu: {
        visible: true,
        x: Math.min(x, vw - menuW - 12),
        y: Math.min(y, vh - menuH - 12),
        targetItemId,
      },
    });
  },

  closeContextMenu: () =>
    set({ contextMenu: { visible: false, x: 0, y: 0, targetItemId: null } }),

  triggerDockBounce: (dockId) => {
    set({ bouncingDockId: dockId });
    window.setTimeout(() => {
      if (get().bouncingDockId === dockId) {
        set({ bouncingDockId: null });
      }
    }, 620);
  },
}));
