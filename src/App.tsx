import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { DesktopContextMenu } from './components/DesktopContextMenu';
import { DesktopIcon } from './components/DesktopIcon';
import { DesktopWallpaper } from './components/DesktopWallpaper';
import { Dock } from './components/Dock';
import { SelectionMarquee, type MarqueeBox } from './components/SelectionMarquee';
import { WindowManager } from './components/WindowManager';
import { DESKTOP_ITEMS } from './data/desktopData';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { useReducedMotionPref } from './hooks/useReducedMotionPref';
import { useViewportMode } from './hooks/useViewportMode';
import { useDesktopStore } from './store/useDesktopStore';
import type { WindowKind } from './types/desktop';

export default function App() {
  const viewportMode = useViewportMode();
  const reducedMotion = useReducedMotionPref();
  useKeyboardShortcuts();

  const clearSelection = useDesktopStore((s) => s.clearSelection);
  const setSelectedIcons = useDesktopStore((s) => s.setSelectedIcons);
  const openContextMenu = useDesktopStore((s) => s.openContextMenu);
  const closeContextMenu = useDesktopStore((s) => s.closeContextMenu);
  const openItem = useDesktopStore((s) => s.openItem);
  const openSystemWindow = useDesktopStore((s) => s.openSystemWindow);
  const windows = useDesktopStore((s) => s.windows);

  // Keep browser tab title synchronized with the active window without modifying canonical URL
  useEffect(() => {
    const active = windows
      .filter((w) => !w.isMinimized && w.kind !== 'alert')
      .sort((a, b) => b.zIndex - a.zIndex)[0];
    document.title = active
      ? `${active.title} — Rishav Singh`
      : 'Rishav Singh — Software Developer & Founder Portfolio';
  }, [windows]);

  const [booted, setBooted] = useState(false);
  const [marquee, setMarquee] = useState<MarqueeBox | null>(null);
  const [viewportSize, setViewportSize] = useState(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 1440,
    height: typeof window !== 'undefined' ? window.innerHeight : 900,
  }));
  const desktopRef = useRef<HTMLElement | null>(null);
  const dockWrapRef = useRef<HTMLDivElement | null>(null);
  const iconElementsRef = useRef<Map<string, HTMLElement>>(new Map());
  const marqueeActiveRef = useRef<boolean>(false);

  useEffect(() => {
    const onResize = () => {
      setViewportSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const registerIconEl = useCallback((id: string, el: HTMLElement | null) => {
    if (el) {
      iconElementsRef.current.set(id, el);
    } else {
      iconElementsRef.current.delete(id);
    }
  }, []);

  // All 20 approved applications remain visible on desktop & scrollable compact screens
  const visibleDesktopItems = DESKTOP_ITEMS;
  const isCompactScrollable = viewportMode === 'mobile';

  // Boot trigger + URL deep-link resolution
  useEffect(() => {
    setBooted(true);

    const resolveDeepLink = () => {
      const hash = window.location.hash.replace(/^#\/?/, '').trim();
      const searchParam = new URLSearchParams(window.location.search).get('project')?.trim();
      const target = hash || searchParam;
      if (!target) return;

      const systemKinds: WindowKind[] = ['notes', 'terminal', 'gallery', 'bin', 'finder', 'contact'];
      if (systemKinds.includes(target as WindowKind)) {
        openSystemWindow(target as WindowKind);
        return;
      }
      if (target === 'github') {
        openItem('github-hub');
        return;
      }
      const match = DESKTOP_ITEMS.find((i) => i.id === target);
      if (match) {
        openItem(match.id);
      }
    };

    const timer = window.setTimeout(resolveDeepLink, 150);
    window.addEventListener('hashchange', resolveDeepLink);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('hashchange', resolveDeepLink);
    };
  }, [openItem, openSystemWindow]);

  // GSAP cinematic desktop boot choreography: staggered desktop icons + dock entrance
  useEffect(() => {
    if (!booted) return;
    const desktopEl = desktopRef.current;
    if (!desktopEl) return;

    const iconNodes = desktopEl.querySelectorAll('.desktop-icon-node');
    const dockEl = dockWrapRef.current;

    if (reducedMotion) {
      gsap.set(iconNodes, { opacity: 1, scale: 1 });
      if (dockEl) gsap.set(dockEl, { opacity: 1, clearProps: 'transform' });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        iconNodes,
        { opacity: 0, scale: 0.86 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.52,
          delay: 0.16,
          stagger: { amount: 0.36, from: 'center' },
          ease: 'back.out(1.25)',
          clearProps: 'opacity,scale',
        }
      );

      if (dockEl) {
        gsap.fromTo(
          dockEl,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            delay: 0.28,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      }
    }, desktopRef);

    return () => ctx.revert();
  }, [booted, reducedMotion]);

  // Empty desktop click & Finder drag-selection marquee
  const handleDesktopPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (e.button !== 0) return;
    const target = e.target as HTMLElement;
    if (target.closest('[data-desktop-icon]') || target.closest('nav') || target.closest('[role="dialog"]')) {
      return;
    }

    closeContextMenu();
    clearSelection();

    if (viewportMode === 'mobile') return;

    marqueeActiveRef.current = true;
    const startBox: MarqueeBox = {
      startX: e.clientX,
      startY: e.clientY,
      currentX: e.clientX,
      currentY: e.clientY,
    };
    setMarquee(startBox);
  };

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (!marqueeActiveRef.current) return;
      setMarquee((prev) => {
        if (!prev) return null;
        const next: MarqueeBox = {
          ...prev,
          currentX: e.clientX,
          currentY: e.clientY,
        };

        const left = Math.min(next.startX, next.currentX);
        const right = Math.max(next.startX, next.currentX);
        const top = Math.min(next.startY, next.currentY);
        const bottom = Math.max(next.startY, next.currentY);

        if (right - left > 4 || bottom - top > 4) {
          const hitIds: string[] = [];
          iconElementsRef.current.forEach((el, id) => {
            const rect = el.getBoundingClientRect();
            const intersects =
              rect.left < right &&
              rect.right > left &&
              rect.top < bottom &&
              rect.bottom > top;
            if (intersects) hitIds.push(id);
          });
          setSelectedIcons(hitIds);
        }

        return next;
      });
    };

    const onPointerUp = () => {
      if (!marqueeActiveRef.current) return;
      marqueeActiveRef.current = false;
      setMarquee(null);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [setSelectedIcons]);

  const handleDesktopContextMenu = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('[role="dialog"]') || target.closest('nav')) return;
    e.preventDefault();
    openContextMenu(e.clientX, e.clientY, null);
  };

  return (
    <div className="relative h-[100dvh] w-screen overflow-hidden bg-[#f2f2f0]">
      {/* Pure full-bleed soft-focus portrait wallpaper */}
      <DesktopWallpaper booted={booted} />

      {/* Main interactive macOS desktop canvas */}
      <main
        ref={desktopRef}
        aria-label="Interactive Portfolio Desktop"
        onPointerDown={handleDesktopPointerDown}
        onContextMenu={handleDesktopContextMenu}
        className={`relative z-10 h-full w-full ${
          isCompactScrollable
            ? 'macos-scroll overflow-y-auto overflow-x-hidden'
            : 'overflow-hidden'
        }`}
      >
        <h1 className="sr-only">
          Rishav Singh — Software Developer, Founder &amp; Aspiring Computer Engineer Portfolio
        </h1>

        {isCompactScrollable ? (
          <div className="grid grid-cols-2 min-[600px]:grid-cols-3 gap-x-[12px] gap-y-[22px] pl-[72px] pr-[14px] pt-[22px] pb-[32px] items-start justify-items-center">
            {visibleDesktopItems.map((item) => (
              <DesktopIcon
                key={item.id}
                item={item}
                viewportMode={viewportMode}
                viewportSize={viewportSize}
                layoutMode="flow"
                registerIconEl={registerIconEl}
              />
            ))}
          </div>
        ) : (
          visibleDesktopItems.map((item) => (
            <DesktopIcon
              key={item.id}
              item={item}
              viewportMode={viewportMode}
              viewportSize={viewportSize}
              layoutMode="floating"
              registerIconEl={registerIconEl}
            />
          ))
        )}

        {/* Translucent blue macOS Finder drag-selection rectangle */}
        <SelectionMarquee box={marquee} />
      </main>

      {/* Interactive draggable/resizable macOS windows */}
      <WindowManager viewportMode={viewportMode} />

      {/* Floating macOS Dock (bottom-center on desktop/tablet, left-vertical on mobile) */}
      <div ref={dockWrapRef} className="pointer-events-none fixed inset-0 z-[150]">
        <Dock viewportMode={viewportMode} />
      </div>

      {/* Custom frosted desktop right-click context menu */}
      <DesktopContextMenu />
    </div>
  );
}
