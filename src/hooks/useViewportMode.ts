import { useEffect, useState } from 'react';
import type { ViewportMode } from '../types/desktop';

function getMode(): ViewportMode {
  if (typeof window === 'undefined') return 'desktop';
  const w = window.innerWidth;
  // Responsive desktop / tablet / mobile breakpoints
  if (w < 810) return 'mobile';
  if (w < 1200) return 'tablet';
  return 'desktop';
}

export function useViewportMode(): ViewportMode {
  const [mode, setMode] = useState<ViewportMode>(getMode);

  useEffect(() => {
    const onResize = () => setMode(getMode());
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return mode;
}
