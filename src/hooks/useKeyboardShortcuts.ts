import { useEffect } from 'react';
import { useDesktopStore } from '../store/useDesktopStore';

export function useKeyboardShortcuts() {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      const store = useDesktopStore.getState();

      // Cmd/Ctrl + K or Backtick opens/focuses Terminal
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        store.openSystemWindow('terminal');
        return;
      }

      if (e.key === 'Escape') {
        if (store.contextMenu.visible) {
          store.closeContextMenu();
          return;
        }
        const hasVisibleWin = store.windows.some((w) => !w.isMinimized);
        if (hasVisibleWin) {
          store.closeActiveWindow();
          return;
        }
        if (store.selectedIconIds.length > 0) {
          store.clearSelection();
        }
        return;
      }

      if (isTyping) return;

      // Cmd/Ctrl + W closes active window
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'w') {
        if (store.windows.some((w) => !w.isMinimized)) {
          e.preventDefault();
          store.closeActiveWindow();
        }
        return;
      }

      // Cmd/Ctrl + A selects all desktop icons (when no window is focused)
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'a') {
        if (!store.windows.some((w) => !w.isMinimized)) {
          e.preventDefault();
          store.selectAllIcons();
        }
        return;
      }

      // Enter opens selected desktop icons
      if (e.key === 'Enter' && store.selectedIconIds.length > 0) {
        const hasVisibleWin = store.windows.some((w) => !w.isMinimized);
        if (!hasVisibleWin) {
          e.preventDefault();
          for (const id of store.selectedIconIds) {
            store.openItem(id);
          }
        }
        return;
      }

      // Alt + R resets icon positions
      if (e.altKey && e.key.toLowerCase() === 'r') {
        e.preventDefault();
        store.resetIconOffsets();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);
}
