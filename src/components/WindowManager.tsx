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
const GitHubWindow = lazy(() => import('./windows/GitHubWindow'));
const AchievementsWindow = lazy(() => import('./windows/AchievementsWindow'));
const ResumeWindow = lazy(() => import('./windows/ResumeWindow'));

const FlightDeckWindow = lazy(() => import('./windows/FlightDeckWindow'));
const Vision2030Window = lazy(() => import('./windows/Vision2030Window'));
const PersonalNotesWindow = lazy(() => import('./windows/PersonalNotesWindow'));
const EngineeringLabWindow = lazy(() => import('./windows/EngineeringLabWindow'));
const SystemDesignWindow = lazy(() => import('./windows/SystemDesignWindow'));
const TechStackWindow = lazy(() => import('./windows/TechStackWindow'));
const ExperimentsWindow = lazy(() => import('./windows/ExperimentsWindow'));
const ResearchWindow = lazy(() => import('./windows/ResearchWindow'));
const FounderLogWindow = lazy(() => import('./windows/FounderLogWindow'));
const ExperienceWindow = lazy(() => import('./windows/ExperienceWindow'));
const BeyondCodeWindow = lazy(() => import('./windows/BeyondCodeWindow'));
const EducationWindow = lazy(() => import('./windows/EducationWindow'));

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
          <MacWindow
            key={win.id}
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
    case 'github':
      return <GitHubWindow />;
    case 'achievements':
      return <AchievementsWindow />;
    case 'resume':
      return <ResumeWindow />;
    case 'flight-deck':
      return <FlightDeckWindow />;
    case 'vision-2030':
      return <Vision2030Window />;
    case 'personal-notes':
      return <PersonalNotesWindow />;
    case 'engineering-lab':
      return <EngineeringLabWindow />;
    case 'system-design':
      return <SystemDesignWindow />;
    case 'tech-stack':
      return <TechStackWindow />;
    case 'experiments':
      return <ExperimentsWindow />;
    case 'research':
      return <ResearchWindow />;
    case 'founder-log':
      return <FounderLogWindow />;
    case 'experience':
      return <ExperienceWindow />;
    case 'beyond-code':
      return <BeyondCodeWindow />;
    case 'education':
      return <EducationWindow />;
    default:
      return null;
  }
}
