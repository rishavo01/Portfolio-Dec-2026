import { useRef, useState } from 'react';
import { useDesktopStore } from '../store/useDesktopStore';
import type { DesktopItem, ViewportMode } from '../types/desktop';

interface DesktopIconProps {
  item: DesktopItem;
  viewportMode: ViewportMode;
  registerIconEl: (id: string, el: HTMLElement | null) => void;
}

function getThumbDimensions(
  shape: DesktopItem['shape'],
  mode: ViewportMode,
  aspectRatio?: number
) {
  const isCompact = mode === 'mobile';
  const isTablet = mode === 'tablet';
  const baseH = isCompact ? 50 : isTablet ? 56 : 60;
  const maxW = isCompact ? 104 : isTablet ? 114 : 126;

  if (aspectRatio && Number.isFinite(aspectRatio) && aspectRatio > 0) {
    if (aspectRatio < 0.92) {
      const h = Math.round(baseH * 1.06);
      return { width: Math.round(h * aspectRatio), height: h };
    }
    const idealW = Math.round(baseH * aspectRatio);
    if (idealW > maxW) {
      return { width: maxW, height: Math.max(32, Math.round(maxW / aspectRatio)) };
    }
    return { width: idealW, height: baseH };
  }

  switch (shape) {
    case 'landscape':
      return { width: Math.min(maxW, Math.round(baseH * 1.78)), height: baseH };
    case 'portrait':
      return { width: Math.round(baseH * 0.78), height: Math.round(baseH * 1.06) };
    case 'square':
    default:
      return { width: baseH, height: baseH };
  }
}

export function DesktopIcon({
  item,
  viewportMode,
  registerIconEl,
}: DesktopIconProps) {
  const selectedIconIds = useDesktopStore((s) => s.selectedIconIds);
  const iconOffset = useDesktopStore((s) => s.iconOffsets[item.id]);
  const selectIcon = useDesktopStore((s) => s.selectIcon);
  const openItem = useDesktopStore((s) => s.openItem);
  const setIconOffset = useDesktopStore((s) => s.setIconOffset);
  const openContextMenu = useDesktopStore((s) => s.openContextMenu);
  const closeContextMenu = useDesktopStore((s) => s.closeContextMenu);

  const isSelected = selectedIconIds.includes(item.id);
  const [isDragging, setIsDragging] = useState(false);
  const [liveOffset, setLiveOffset] = useState<{ dx: number; dy: number } | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originDx: number;
    originDy: number;
    moved: boolean;
    pointerType: string;
  } | null>(null);

  const lastTapRef = useRef<number>(0);

  const basePos =
    viewportMode === 'mobile'
      ? item.mobilePos
      : viewportMode === 'tablet'
        ? item.tabletPos
        : item.desktopPos;

  const dx = viewportMode === 'mobile' ? 0 : (liveOffset?.dx ?? iconOffset?.dx ?? 0);
  const dy = viewportMode === 'mobile' ? 0 : (liveOffset?.dy ?? iconOffset?.dy ?? 0);

  const dims = getThumbDimensions(item.shape, viewportMode, item.aspectRatio);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button === 2) return;
    e.stopPropagation();
    closeContextMenu();

    selectIcon(item.id, e.shiftKey || e.metaKey || e.ctrlKey);

    if (viewportMode === 'mobile') {
      return;
    }

    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originDx: iconOffset?.dx ?? 0,
      originDy: iconOffset?.dy ?? 0,
      moved: false,
      pointerType: e.pointerType,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d || d.pointerId !== e.pointerId) return;

    const deltaX = e.clientX - d.startX;
    const deltaY = e.clientY - d.startY;

    if (!d.moved && Math.hypot(deltaX, deltaY) > 4) {
      d.moved = true;
      setIsDragging(true);
    }

    if (d.moved) {
      setLiveOffset({
        dx: Math.round(d.originDx + deltaX),
        dy: Math.round(d.originDy + deltaY),
      });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;

    if (viewportMode === 'mobile') {
      // Touch-friendly single tap opens project on mobile
      e.stopPropagation();
      openItem(item.id);
      return;
    }

    if (!d || d.pointerId !== e.pointerId) return;

    if ((e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    }

    if (d.moved && liveOffset) {
      setIconOffset(item.id, liveOffset);
    } else if (d.pointerType === 'touch') {
      const now = Date.now();
      if (now - lastTapRef.current < 360) {
        openItem(item.id);
      }
      lastTapRef.current = now;
    }

    dragRef.current = null;
    setIsDragging(false);
    setLiveOffset(null);
  };

  const handleDoubleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    openItem(item.id);
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isSelected) {
      selectIcon(item.id, false);
    }
    openContextMenu(e.clientX, e.clientY, item.id);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openItem(item.id);
    }
  };

  return (
    <div
      ref={(el) => registerIconEl(item.id, el)}
      data-desktop-icon={item.id}
      role="button"
      tabIndex={0}
      aria-label={`Open ${item.title}`}
      aria-pressed={isSelected}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onDoubleClick={handleDoubleClick}
      onContextMenu={handleContextMenu}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        left: `${basePos.x}%`,
        top: `${basePos.y}%`,
        transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`,
        zIndex: isDragging ? 25 : isSelected ? 12 : isHovered ? 11 : 5,
        touchAction: viewportMode === 'mobile' ? 'manipulation' : 'none',
      }}
      className={`desktop-icon-node absolute flex flex-col items-center outline-none focus-visible:ring-2 focus-visible:ring-[#0a60ff] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent rounded ${
        isDragging ? 'cursor-grabbing' : 'cursor-pointer'
      }`}
    >
      {/* Thumbnail container with hover expansion and macOS Finder selection highlight */}
      <div
        className="flex items-center justify-center transition-all duration-150 ease-out"
        style={{
          padding: isSelected ? '5px' : isHovered ? '3px' : '0px',
          borderRadius: isSelected ? '6px' : '4px',
          backgroundColor: isSelected
            ? 'rgba(10, 96, 255, 0.22)'
            : isHovered
              ? 'rgba(0, 0, 0, 0.08)'
              : 'transparent',
          boxShadow: isSelected
            ? 'inset 0 0 0 1.5px rgba(255, 255, 255, 0.65), 0 4px 14px rgba(10, 96, 255, 0.2)'
            : 'none',
        }}
      >
        <div
          className={`relative transition-transform duration-150 ease-out ${
            item.hasTransparency ? 'overflow-visible' : 'overflow-hidden'
          }`}
          style={{
            width: `${dims.width}px`,
            height: `${dims.height}px`,
            borderRadius: item.hasTransparency ? '0px' : '2px',
            transform: isDragging
              ? 'scale(1.06)'
              : isHovered
                ? 'scale(1.12)'
                : 'scale(1)',
            boxShadow: item.hasTransparency
              ? 'none'
              : isDragging
                ? '0 14px 26px rgba(0, 0, 0, 0.28)'
                : '0 2px 8px rgba(0, 0, 0, 0.16)',
            filter: item.hasTransparency
              ? isDragging
                ? 'drop-shadow(0 10px 16px rgba(0, 0, 0, 0.28))'
                : 'drop-shadow(0 2px 6px rgba(0, 0, 0, 0.22))'
              : undefined,
          }}
        >
          <img
            src={item.thumbnail}
            alt={item.title}
            draggable={false}
            loading="eager"
            decoding="async"
            onError={(e) => {
              if (item.fallbackThumbnail && e.currentTarget.dataset.fallbackApplied !== '1') {
                e.currentTarget.dataset.fallbackApplied = '1';
                e.currentTarget.src = item.fallbackThumbnail;
              }
            }}
            className={`block h-full w-full pointer-events-none ${
              item.hasTransparency ? 'object-contain' : 'object-cover object-center'
            }`}
          />
        </div>
      </div>

      {/* Bold uppercase white label with macOS Finder blue highlight when selected */}
      <div
        className="mt-[7px] flex items-center justify-center max-w-[132px]"
      >
        <span
          className={`desktop-icon-label block break-words ${
            isSelected ? 'desktop-icon-label-selected' : 'px-[3px] py-[1px]'
          }`}
        >
          {item.desktopLabel}
        </span>
      </div>
    </div>
  );
}
