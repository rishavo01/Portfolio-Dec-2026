import { useRef, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';
import { useDesktopStore } from '../store/useDesktopStore';
import type { OpenWindowState, ViewportMode } from '../types/desktop';

interface MacWindowProps {
  win: OpenWindowState;
  isFocused: boolean;
  viewportMode: ViewportMode;
  children: ReactNode;
}

export function MacWindow({
  win,
  isFocused,
  viewportMode,
  children,
}: MacWindowProps) {
  const focusWindow = useDesktopStore((s) => s.focusWindow);
  const closeWindow = useDesktopStore((s) => s.closeWindow);
  const minimizeWindow = useDesktopStore((s) => s.minimizeWindow);
  const toggleMaximizeWindow = useDesktopStore((s) => s.toggleMaximizeWindow);
  const updateWindowRect = useDesktopStore((s) => s.updateWindowRect);
  const reducedMotion = useReducedMotionPref();

  const [controlsHovered, setControlsHovered] = useState(false);

  const isMobile = viewportMode === 'mobile';
  const isDark =
    win.kind === 'terminal' ||
    win.kind === 'alert' ||
    win.kind === 'flight-deck' ||
    win.kind === 'engineering-lab';
  const isAlert = win.kind === 'alert';

  const dragStateRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const resizeStateRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    origW: number;
    origH: number;
  } | null>(null);

  const onHeaderPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMobile || win.isMaximized) return;
    if ((e.target as HTMLElement).closest('button')) return;
    e.stopPropagation();
    focusWindow(win.id);

    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    dragStateRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      origX: win.rect.x,
      origY: win.rect.y,
    };
  };

  const onHeaderPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragStateRef.current;
    if (!d || d.pointerId !== e.pointerId) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const nextX = Math.min(Math.max(-win.rect.width + 120, d.origX + (e.clientX - d.startX)), vw - 120);
    const nextY = Math.min(Math.max(8, d.origY + (e.clientY - d.startY)), vh - 64);
    updateWindowRect(win.id, { x: Math.round(nextX), y: Math.round(nextY) });
  };

  const onHeaderPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragStateRef.current;
    if (!d || d.pointerId !== e.pointerId) return;
    if ((e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    }
    dragStateRef.current = null;
  };

  const onResizePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMobile || isAlert || win.isMaximized) return;
    e.stopPropagation();
    focusWindow(win.id);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    resizeStateRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      origW: win.rect.width,
      origH: win.rect.height,
    };
  };

  const onResizePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = resizeStateRef.current;
    if (!r || r.pointerId !== e.pointerId) return;
    const minW =
      win.kind === 'tech-stack'
        ? 520
        : win.kind === 'notes' ||
            win.kind === 'personal-notes' ||
            win.kind === 'experiments' ||
            win.kind === 'system-design'
          ? 440
          : 340;
    const minH = 260;
    const maxW = window.innerWidth - win.rect.x - 12;
    const maxH = window.innerHeight - win.rect.y - 16;
    const nextW = Math.min(Math.max(minW, r.origW + (e.clientX - r.startX)), maxW);
    const nextH = Math.min(Math.max(minH, r.origH + (e.clientY - r.startY)), maxH);
    updateWindowRect(win.id, { width: Math.round(nextW), height: Math.round(nextH) });
  };

  const onResizePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = resizeStateRef.current;
    if (!r || r.pointerId !== e.pointerId) return;
    if ((e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    }
    resizeStateRef.current = null;
  };

  const mobileStyle = isAlert
    ? {
        left: 16,
        right: 16,
        top: '50%',
        transform: 'translateY(-50%)',
        height: 'auto',
        zIndex: win.zIndex + 200,
      }
    : {
        inset: '12px 12px 12px 12px',
        zIndex: win.zIndex + 200,
      };

  const desktopStyle = {
    left: win.rect.x,
    top: win.rect.y,
    width: win.rect.width,
    height: isAlert ? 'auto' : win.rect.height,
    zIndex: win.zIndex,
  };

  return (
    <motion.section
      role="dialog"
      aria-label={win.title}
      onPointerDown={() => focusWindow(win.id)}
      initial={
        reducedMotion
          ? { opacity: 1 }
          : { opacity: 0, scale: 0.94, y: 12 }
      }
      animate={
        reducedMotion
          ? { opacity: 1 }
          : { opacity: 1, scale: 1, y: 0 }
      }
      exit={
        reducedMotion
          ? { opacity: 0, transition: { duration: 0.01 } }
          : { opacity: 0, scale: 0.95, y: 8, transition: { duration: 0.14, ease: 'easeOut' } }
      }
      transition={
        reducedMotion
          ? { duration: 0.01 }
          : {
              type: 'spring',
              stiffness: 440,
              damping: 33,
              mass: 0.7,
            }
      }
      style={isMobile ? mobileStyle : desktopStyle}
      className={`pointer-events-auto fixed flex flex-col overflow-hidden rounded-[10px] ${
        isDark
          ? 'bg-[#1e1e20] text-[#f5f5f7]'
          : 'bg-[#ececeb] text-[#1d1d1f]'
      }`}
    >
      {/* Window border + macOS depth shadow */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[10px] z-30"
        style={{
          boxShadow: isDark
            ? 'inset 0 0 0 0.5px rgba(255,255,255,0.16)'
            : 'inset 0 0 0 0.5px rgba(0,0,0,0.14)',
        }}
      />
      <div
        className="flex h-full w-full flex-col overflow-hidden rounded-[10px]"
        style={{
          boxShadow: isFocused
            ? '0 24px 64px rgba(0, 0, 0, 0.28), 0 6px 18px rgba(0, 0, 0, 0.14)'
            : '0 12px 32px rgba(0, 0, 0, 0.16), 0 2px 8px rgba(0, 0, 0, 0.08)',
        }}
      >
        {/* Title bar: traffic lights left with left-aligned window title */}
        {!isAlert ? (
          <div
            onPointerDown={onHeaderPointerDown}
            onPointerMove={onHeaderPointerMove}
            onPointerUp={onHeaderPointerUp}
            onDoubleClick={() => {
              if (!isMobile) toggleMaximizeWindow(win.id);
            }}
            className={`flex h-[36px] shrink-0 items-center gap-[12px] px-[12px] select-none ${
              isMobile ? '' : 'cursor-grab active:cursor-grabbing'
            } ${
              isDark
                ? 'bg-[#2c2c2e] border-b border-white/10'
                : 'bg-[#efefe9] border-b border-black/[0.08]'
            }`}
          >
            {/* Traffic Light Controls */}
            <div
              className="flex items-center gap-[7px]"
              onMouseEnter={() => setControlsHovered(true)}
              onMouseLeave={() => setControlsHovered(false)}
            >
              <button
                type="button"
                aria-label="Close window"
                onClick={(e) => {
                  e.stopPropagation();
                  closeWindow(win.id);
                }}
                className="flex h-[12px] w-[12px] items-center justify-center rounded-full transition-colors cursor-pointer"
                style={{
                  backgroundColor: isFocused || controlsHovered ? '#ff5f56' : '#c8c8c6',
                  boxShadow: 'inset 0 0 0 0.5px rgba(0,0,0,0.16)',
                }}
              >
                {controlsHovered && (
                  <span className="text-[9px] font-bold leading-none text-[#4d0000]">×</span>
                )}
              </button>

              <button
                type="button"
                aria-label="Minimize window"
                onClick={(e) => {
                  e.stopPropagation();
                  minimizeWindow(win.id);
                }}
                className="flex h-[12px] w-[12px] items-center justify-center rounded-full transition-colors cursor-pointer"
                style={{
                  backgroundColor: isFocused || controlsHovered ? '#ffbd2e' : '#c8c8c6',
                  boxShadow: 'inset 0 0 0 0.5px rgba(0,0,0,0.16)',
                }}
              >
                {controlsHovered && (
                  <span className="text-[9px] font-bold leading-none text-[#6b4400]">−</span>
                )}
              </button>

              <button
                type="button"
                aria-label={win.isMaximized ? 'Restore window size' : 'Maximize window'}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleMaximizeWindow(win.id);
                }}
                className="flex h-[12px] w-[12px] items-center justify-center rounded-full transition-colors cursor-pointer"
                style={{
                  backgroundColor: isFocused || controlsHovered ? '#27c93f' : '#c8c8c6',
                  boxShadow: 'inset 0 0 0 0.5px rgba(0,0,0,0.16)',
                }}
              >
                {controlsHovered && (
                  <span className="text-[9px] font-bold leading-none text-[#004d0a]">+</span>
                )}
              </button>
            </div>

            <h2
              className={`truncate text-[13px] font-semibold tracking-[-0.01em] ${
                isDark ? 'text-white/90' : 'text-[#1d1d1f]'
              }`}
            >
              {win.title}
            </h2>
          </div>
        ) : (
          /* Drag strip for dark macOS System Alert dialog */
          <div
            onPointerDown={onHeaderPointerDown}
            onPointerMove={onHeaderPointerMove}
            onPointerUp={onHeaderPointerUp}
            className="flex h-[32px] shrink-0 items-center justify-center bg-[#2c2c2e] px-3 cursor-grab active:cursor-grabbing"
          >
            <span className="text-[12px] font-semibold text-white/90">
              System Alert
            </span>
          </div>
        )}

        {/* Window Body */}
        <div className="relative flex-1 min-h-0 overflow-hidden">
          {children}
        </div>

        {/* Bottom-right resize handle (desktop/tablet, non-alert, non-maximized) */}
        {!isMobile && !isAlert && !win.isMaximized && (
          <div
            aria-hidden="true"
            onPointerDown={onResizePointerDown}
            onPointerMove={onResizePointerMove}
            onPointerUp={onResizePointerUp}
            className="absolute bottom-0 right-0 z-20 h-[16px] w-[16px] cursor-nwse-resize"
          />
        )}
      </div>
    </motion.section>
  );
}
