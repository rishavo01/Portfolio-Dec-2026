import { useEffect, useRef } from 'react';
import { DESKTOP_ITEMS } from '../data/desktopData';
import { useDesktopStore } from '../store/useDesktopStore';

export function DesktopContextMenu() {
  const contextMenu = useDesktopStore((s) => s.contextMenu);
  const closeContextMenu = useDesktopStore((s) => s.closeContextMenu);
  const openItem = useDesktopStore((s) => s.openItem);
  const openSystemWindow = useDesktopStore((s) => s.openSystemWindow);
  const resetIconOffsets = useDesktopStore((s) => s.resetIconOffsets);
  const closeAllWindows = useDesktopStore((s) => s.closeAllWindows);
  const selectAllIcons = useDesktopStore((s) => s.selectAllIcons);
  const windows = useDesktopStore((s) => s.windows);

  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!contextMenu.visible) return;
    const onPointerDown = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        closeContextMenu();
      }
    };
    window.addEventListener('pointerdown', onPointerDown);
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, [contextMenu.visible, closeContextMenu]);

  if (!contextMenu.visible) return null;

  const targetItem = contextMenu.targetItemId
    ? DESKTOP_ITEMS.find((i) => i.id === contextMenu.targetItemId)
    : null;

  const run = (fn: () => void) => {
    closeContextMenu();
    fn();
  };

  return (
    <div
      ref={menuRef}
      role="menu"
      aria-label="Desktop Context Menu"
      style={{
        left: contextMenu.x,
        top: contextMenu.y,
        background: 'rgba(246, 246, 246, 0.88)',
        backdropFilter: 'blur(22px) saturate(180%)',
        WebkitBackdropFilter: 'blur(22px) saturate(180%)',
        boxShadow:
          '0 12px 32px rgba(0, 0, 0, 0.18), 0 0 0 0.5px rgba(0, 0, 0, 0.14)',
      }}
      className="fixed z-[9999] w-[216px] rounded-[8px] py-[5px] text-[13px] text-[#1d1d1f] select-none"
    >
      {targetItem ? (
        <>
          <MenuItem
            label={`Open "${targetItem.title}"`}
            shortcut="↵"
            onClick={() => run(() => openItem(targetItem.id))}
          />
          <MenuItem
            label="Get Info"
            shortcut="⌘I"
            onClick={() => run(() => openItem(targetItem.id))}
          />
          <MenuDivider />
        </>
      ) : (
        <>
          <MenuItem
            label="Open Finder (Projects)"
            onClick={() => run(() => openSystemWindow('finder'))}
          />
          <MenuItem
            label="Open Terminal"
            shortcut="⌘K"
            onClick={() => run(() => openSystemWindow('terminal'))}
          />
          <MenuItem
            label="About & Résumé"
            onClick={() => run(() => openSystemWindow('notes', { notesTab: 'about' }))}
          />
          <MenuDivider />
        </>
      )}

      <MenuItem
        label="Select All Icons"
        shortcut="⌘A"
        onClick={() => run(selectAllIcons)}
      />
      <MenuItem
        label="Clean Up / Reset Layout"
        shortcut="⌥R"
        onClick={() => run(resetIconOffsets)}
      />
      {windows.length > 0 && (
        <>
          <MenuDivider />
          <MenuItem
            label="Close All Windows"
            onClick={() => run(closeAllWindows)}
          />
        </>
      )}
    </div>
  );
}

function MenuItem({
  label,
  shortcut,
  onClick,
}: {
  label: string;
  shortcut?: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      role="menuitem"
      onClick={onClick}
      className="mx-[5px] flex w-[calc(100%-10px)] items-center justify-between rounded-[5px] px-[10px] py-[4px] text-left font-medium text-[#1d1d1f] transition-colors hover:bg-[#0a60ff] hover:text-white group"
    >
      <span className="truncate">{label}</span>
      {shortcut && (
        <span className="ml-3 text-[11px] text-[#86868b] group-hover:text-white/80">
          {shortcut}
        </span>
      )}
    </button>
  );
}

function MenuDivider() {
  return <div className="my-[4px] mx-[10px] h-[1px] bg-black/10" />;
}
