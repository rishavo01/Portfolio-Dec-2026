export type ViewportMode = 'desktop' | 'tablet' | 'mobile';

export type WindowKind =
  | 'project'
  | 'notes'
  | 'terminal'
  | 'gallery'
  | 'bin'
  | 'finder'
  | 'contact'
  | 'alert';

export type ThumbnailShape = 'square' | 'landscape' | 'portrait';

export type NotesTabId = 'about' | 'resume' | 'achievements' | 'certificates' | 'interests';

export interface ProjectLink {
  label: string;
  url: string;
  kind: 'live' | 'github' | 'case-study';
}

export interface ProjectPreviewItem {
  src: string;
  alt: string;
  caption?: string;
}

export interface DesktopItem {
  id: string;
  title: string;
  /** Short uppercase label shown beneath the desktop thumbnail */
  desktopLabel: string;
  subtitle: string;
  category: string;
  year: string;
  windowKind: WindowKind;
  /** Optional initial Notes tab when windowKind === 'notes' */
  notesTab?: NotesTabId;
  thumbnail: string;
  shape: ThumbnailShape;
  /** Percentage positions (0..100) matching bychudy.com's scattered percentage layout */
  desktopPos: { x: number; y: number };
  tabletPos: { x: number; y: number };
  mobilePos: { x: number; y: number };
  description: string[];
  stack: string[];
  role?: string;
  links?: ProjectLink[];
  previews?: ProjectPreviewItem[];
  /** Optional custom default window placement (percentages of viewport) */
  defaultWindowPos?: { xPct: number; yPct: number };
}

export interface WindowRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface OpenWindowState {
  id: string;
  itemId: string;
  kind: WindowKind;
  title: string;
  zIndex: number;
  isMinimized: boolean;
  isMaximized: boolean;
  rect: WindowRect;
  restoreRect?: WindowRect;
  notesTab?: NotesTabId;
  alertKey?: 'vscode' | 'figma' | 'docker' | 'error';
}

export interface IconOffset {
  dx: number;
  dy: number;
}

export interface ContextMenuState {
  visible: boolean;
  x: number;
  y: number;
  targetItemId: string | null;
}

export interface DockItemDef {
  id: string;
  label: string;
  group: 'apps' | 'info' | 'socials' | 'trash';
  action: 'window' | 'external' | 'alert';
  windowId?: string;
  windowKind?: WindowKind;
  notesTab?: NotesTabId;
  alertKey?: 'vscode' | 'figma' | 'docker' | 'error';
  href?: string;
}
