import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from 'motion/react';
import { DESKTOP_ITEMS, DOCK_ITEMS } from '../data/desktopData';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';
import { useDesktopStore } from '../store/useDesktopStore';
import type { DockItemDef, OpenWindowState, ViewportMode } from '../types/desktop';
import { DockIconSvg } from './DockIcons';

interface DockProps {
  viewportMode: ViewportMode;
}

export function Dock({ viewportMode }: DockProps) {
  const mouseX = useMotionValue(Infinity);
  const windows = useDesktopStore((s) => s.windows);
  const openSystemWindow = useDesktopStore((s) => s.openSystemWindow);
  const focusWindow = useDesktopStore((s) => s.focusWindow);
  const triggerDockBounce = useDesktopStore((s) => s.triggerDockBounce);
  const bouncingDockId = useDesktopStore((s) => s.bouncingDockId);
  const reducedMotion = useReducedMotionPref();

  const isVertical = viewportMode === 'mobile';

  // Minimized desktop app/project windows appear dynamically in the dock before Trash so users can restore them
  const dockNativeKinds = new Set([
    'notes',
    'terminal',
    'gallery',
    'bin',
    'finder',
    'contact',
    'alert',
  ]);
  const minimizedProjectWindows = windows.filter(
    (w) => !dockNativeKinds.has(w.kind) && w.isMinimized
  );

  const isDockItemActive = (item: DockItemDef): boolean => {
    if (!item.windowKind) return false;
    return windows.some((w) =>
      item.windowKind === 'alert'
        ? w.kind === 'alert'
        : w.kind === item.windowKind
    );
  };

  const handleDockClick = (item: DockItemDef) => {
    if (item.action === 'external' && item.href) {
      triggerDockBounce(item.id);
      window.open(item.href, '_blank', 'noopener,noreferrer');
      return;
    }

    triggerDockBounce(item.id);

    if (item.action === 'alert') {
      openSystemWindow('alert', { alertKey: item.alertKey ?? 'error' });
      return;
    }

    if (item.windowKind) {
      openSystemWindow(item.windowKind, { notesTab: item.notesTab });
    }
  };

  const groups: DockItemDef['group'][] = ['apps', 'info', 'socials', 'trash'];

  return (
    <nav
      aria-label="Application Dock"
      onMouseMove={(e) => {
        if (!isVertical && !reducedMotion) mouseX.set(e.clientX);
      }}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={
        isVertical
          ? 'macos-dock-surface pointer-events-auto fixed left-[10px] top-1/2 z-[150] -translate-y-1/2 flex max-h-[calc(100dvh-20px)] flex-col items-center gap-[6px] overflow-y-auto rounded-[16px] px-[7px] py-[10px]'
          : 'macos-dock-surface pointer-events-auto fixed bottom-[28px] md:bottom-[42px] left-1/2 z-[150] -translate-x-1/2 flex flex-row items-end gap-[10px] md:gap-[12px] rounded-[20px] px-[14px] md:px-[18px] py-[9px]'
      }
    >
      {groups.map((group, groupIdx) => {
        const items = DOCK_ITEMS.filter((d) => d.group === group);
        const showDividerBefore = groupIdx > 0;

        return (
          <div
            key={group}
            className={
              isVertical
                ? 'flex flex-col items-center gap-[6px]'
                : 'flex flex-row items-end gap-[10px] md:gap-[12px]'
            }
          >
            {showDividerBefore && (
              <div
                aria-hidden="true"
                className={
                  isVertical
                    ? 'my-[2px] h-[1px] w-[28px] bg-black/15'
                    : 'mx-[2px] mb-[4px] h-[34px] w-[1px] bg-black/15'
                }
              />
            )}

            {/* Dynamic minimized project windows right before Trash */}
            {group === 'trash' &&
              minimizedProjectWindows.map((win) => (
                <MinimizedDockThumb
                  key={win.id}
                  win={win}
                  mouseX={mouseX}
                  isVertical={isVertical}
                  reducedMotion={reducedMotion}
                  onRestore={() => focusWindow(win.id)}
                />
              ))}

            {items.map((item) => (
              <DockIconButton
                key={item.id}
                item={item}
                mouseX={mouseX}
                isVertical={isVertical}
                isActive={isDockItemActive(item)}
                isBouncing={bouncingDockId === item.id}
                reducedMotion={reducedMotion}
                onClick={() => handleDockClick(item)}
              />
            ))}
          </div>
        );
      })}
    </nav>
  );
}

interface DockIconButtonProps {
  item: DockItemDef;
  mouseX: MotionValue<number>;
  isVertical: boolean;
  isActive: boolean;
  isBouncing: boolean;
  reducedMotion: boolean;
  onClick: () => void;
}

function DockIconButton({
  item,
  mouseX,
  isVertical,
  isActive,
  isBouncing,
  reducedMotion,
  onClick,
}: DockIconButtonProps) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const [hovered, setHovered] = useState(false);

  const baseSize = isVertical ? 31 : 42;
  const maxSize = isVertical ? 31 : 58;

  const distance = useTransform(mouseX, (val) => {
    if (isVertical || reducedMotion || !ref.current || !Number.isFinite(val)) {
      return 999;
    }
    const bounds = ref.current.getBoundingClientRect();
    return val - (bounds.left + bounds.width / 2);
  });

  const widthSync = useTransform(distance, [-125, 0, 125], [baseSize, maxSize, baseSize]);
  const size = useSpring(widthSync, { mass: 0.12, stiffness: 260, damping: 18 });

  return (
    <div className="relative flex flex-col items-center">
      {/* Dark frosted tooltip above hovered dock icon */}
      {hovered && !isVertical && (
        <div
          role="tooltip"
          className="pointer-events-none absolute -top-[34px] left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-[6px] px-[9px] py-[3px] text-[11px] font-semibold text-white"
          style={{
            backgroundColor: 'rgba(26, 26, 28, 0.84)',
            backdropFilter: 'blur(8px)',
            boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          }}
        >
          {item.label}
        </div>
      )}

      <motion.button
        ref={ref}
        type="button"
        aria-label={item.label}
        onClick={onClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={
          isVertical || reducedMotion
            ? { width: baseSize, height: baseSize }
            : { width: size, height: size }
        }
        animate={
          isBouncing && !reducedMotion
            ? { y: [0, -14, 0, -6, 0] }
            : { y: 0 }
        }
        transition={
          isBouncing
            ? { duration: 0.55, ease: 'easeOut' }
            : { duration: 0.15 }
        }
        className="relative flex items-center justify-center rounded-[10px] outline-none focus-visible:ring-2 focus-visible:ring-[#0a60ff] cursor-pointer active:brightness-90"
      >
        <DockIconSvg id={item.id} />
      </motion.button>

      {/* Active app indicator dot */}
      {!isVertical && (
        <span
          aria-hidden="true"
          className={`mt-[3px] h-[4px] w-[4px] rounded-full transition-opacity duration-200 ${
            isActive ? 'bg-[#1d1d1f]/75 opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}

function MinimizedDockThumb({
  win,
  mouseX,
  isVertical,
  reducedMotion,
  onRestore,
}: {
  win: OpenWindowState;
  mouseX: MotionValue<number>;
  isVertical: boolean;
  reducedMotion: boolean;
  onRestore: () => void;
}) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const [hovered, setHovered] = useState(false);
  const item = DESKTOP_ITEMS.find((i) => i.id === win.itemId);
  const baseSize = isVertical ? 32 : 40;

  const distance = useTransform(mouseX, (val) => {
    if (isVertical || reducedMotion || !ref.current || !Number.isFinite(val)) {
      return 999;
    }
    const bounds = ref.current.getBoundingClientRect();
    return val - (bounds.left + bounds.width / 2);
  });
  const widthSync = useTransform(distance, [-110, 0, 110], [baseSize, 54, baseSize]);
  const size = useSpring(widthSync, { mass: 0.12, stiffness: 260, damping: 18 });

  return (
    <div className="relative flex flex-col items-center">
      {hovered && !isVertical && (
        <div
          className="pointer-events-none absolute -top-[34px] left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-[6px] px-[9px] py-[3px] text-[11px] font-semibold text-white"
          style={{ backgroundColor: 'rgba(26, 26, 28, 0.84)' }}
        >
          Restore {item?.title ?? win.title}
        </div>
      )}
      <motion.button
        ref={ref}
        type="button"
        aria-label={`Restore ${item?.title ?? win.title}`}
        onClick={onRestore}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={
          isVertical || reducedMotion
            ? { width: baseSize, height: baseSize }
            : { width: size, height: size }
        }
        className="relative overflow-hidden rounded-[8px] border border-white/60 bg-[#ececeb] shadow-md cursor-pointer"
      >
        {item?.thumbnail && (
          <img
            src={item.thumbnail}
            alt={item.title}
            className="h-full w-full object-cover"
          />
        )}
      </motion.button>
      {!isVertical && (
        <span className="mt-[3px] h-[4px] w-[4px] rounded-full bg-[#0a60ff]" />
      )}
    </div>
  );
}
