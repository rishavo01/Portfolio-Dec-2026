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

const LEGACY_STORAGE_KEY = 'desktop-portfolio-icon-offsets-v1';
const STORAGE_KEY = 'desktop-portfolio-icon-offsets-v2';

const ACTIVE_DESKTOP_IDS = new Set(
  DESKTOP_ITEMS.filter((i) => (i.desktopVisibility ?? 'all') !== 'finder-only').map((i) => i.id)
);

function loadSavedOffsets(): Record<string, IconOffset> {
  try {
    // Clear stale v1 layout offsets so removed icons or old coordinates never reappear
    if (window.localStorage.getItem(LEGACY_STORAGE_KEY) !== null) {
      window.localStorage.removeItem(LEGACY_STORAGE_KEY);
    }

    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, IconOffset>;
    if (!parsed || typeof parsed !== 'object') return {};

    // Prune any offset belonging to a removed or non-desktop item
    const cleaned: Record<string, IconOffset> = {};
    let mutated = false;
    for (const [id, offset] of Object.entries(parsed)) {
      if (
        ACTIVE_DESKTOP_IDS.has(id) &&
        offset &&
        typeof offset.dx === 'number' &&
        typeof offset.dy === 'number'
      ) {
        cleaned[id] = offset;
      } else {
        mutated = true;
      }
    }
    if (mutated) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cleaned));
    }
    return cleaned;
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

  let width = Math.round(Math.min(Math.max(vw * 0.42, 460), 660));
  let height = Math.round(Math.min(Math.max(vh * 0.62, 420), 600));

  if (kind === 'notes' || kind === 'personal-notes' || kind === 'experiments') {
    width = Math.round(Math.min(Math.max(vw * 0.48, 560), 720));
    height = Math.round(Math.min(Math.max(vh * 0.64, 450), 600));
  } else if (kind === 'system-design' || kind === 'flight-deck' || kind === 'engineering-lab') {
    width = Math.round(Math.min(Math.max(vw * 0.50, 580), 740));
    height = Math.round(Math.min(Math.max(vh * 0.66, 460), 620));
  } else if (kind === 'finder') {
    width = Math.round(Math.min(Math.max(vw * 0.48, 540), 700));
    height = Math.round(Math.min(Math.max(vh * 0.64, 450), 600));
  } else if (kind === 'terminal') {
    width = Math.round(Math.min(Math.max(vw * 0.44, 500), 640));
    height = Math.round(Math.min(Math.max(vh * 0.52, 360), 460));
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
      return 'Tech Stack';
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
