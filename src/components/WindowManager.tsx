import { lazy, Suspense } from 'react';
import { AnimatePresence } from 'motion/react';
import { useDesktopStore } from '../store/useDesktopStore';
import type { OpenWindowState, ViewportMode } from '../types/desktop';
import { MacWindow } from './MacWindow';

const ProjectWindowContent = lazy(() => import('./windows/ProjectWindowContent'));
const NotesWindowContent = lazy(() => import('./windows/NotesWindowContent'));
const TerminalWindowContent = lazy(() => import('./windows/TerminalWindowContent'));
const GalleryWindowContent = lazy(() => import('./windows/GalleryWindowContent'));
const FinderWindowContent = lazy(() => import('./windows/FinderWindowContent'));
const ContactWindowContent = lazy(() => import('./windows/ContactWindowContent'));
const AlertWindowContent = lazy(() => import('./windows/AlertWindowContent'));

interface WindowManagerProps {
  viewportMode: ViewportMode;
}

export function WindowManager({ viewportMode }: WindowManagerProps) {
  const windows = useDesktopStore((s) => s.windows);
  const visibleWindows = windows.filter((w) => !w.isMinimized);
  const highestZ = visibleWindows.reduce((acc, w) => Math.max(acc, w.zIndex), 0);

  const isMobile = viewportMode === 'mobile';
  return (
    <div
      className={`pointer-events-none fixed inset-0 ${
        isMobile ? 'z-[220]' : 'z-30'
      }`}
    >
      <AnimatePresence>
        {visibleWindows.map((win) => (
          <div key={win.id} className="pointer-events-auto">
            <MacWindow
              win={win}
              isFocused={win.zIndex === highestZ}
              viewportMode={viewportMode}
            >
              <Suspense
                fallback={
                  <div className="flex h-full items-center justify-center text-[12px] text-[#6e6e73]">
                    Loading…
                  </div>
                }
              >
                <WindowBody win={win} />
              </Suspense>
            </MacWindow>
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}

function WindowBody({ win }: { win: OpenWindowState }) {
  switch (win.kind) {
    case 'project':
      return <ProjectWindowContent itemId={win.itemId} />;
    case 'notes':
      return <NotesWindowContent windowId={win.id} activeTab={win.notesTab ?? 'about'} />;
    case 'terminal':
      return <TerminalWindowContent />;
    case 'gallery':
      return <GalleryWindowContent mode="gallery" />;
    case 'bin':
      return <GalleryWindowContent mode="bin" />;
    case 'finder':
      return <FinderWindowContent />;
    case 'contact':
      return <ContactWindowContent />;
    case 'alert':
      return <AlertWindowContent windowId={win.id} />;
    default:
      return null;
  }
}
