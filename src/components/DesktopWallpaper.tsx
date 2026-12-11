import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { PROFILE } from '../data/desktopData';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

interface DesktopWallpaperProps {
  booted: boolean;
}

export function DesktopWallpaper({ booted }: DesktopWallpaperProps) {
  const bgRef = useRef<HTMLDivElement | null>(null);
  const [imgReady, setImgReady] = useState(false);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    let active = true;
    const preloader = new Image();
    preloader.src = PROFILE.wallpaper;

    if (preloader.complete && preloader.naturalWidth > 0) {
      setImgReady(true);
      return;
    }

    preloader.onload = () => {
      if (active) setImgReady(true);
    };
    preloader.onerror = () => {
      if (active) setImgReady(true);
    };

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const el = bgRef.current;
    if (!el || !booted || !imgReady) return;

    if (reducedMotion) {
      gsap.set(el, { opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.75,
          ease: 'power2.out',
        }
      );
    });

    return () => ctx.revert();
  }, [booted, imgReady, reducedMotion]);

  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden bg-[#f2f2f0] pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Pure full-screen widescreen wallpaper — zero zoom, blur, gradients, overlays, or filters */}
      <div
        ref={bgRef}
        className="h-full w-full opacity-0"
        style={{
          backgroundImage: `url("${PROFILE.wallpaper}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />
    </div>
  );
}
