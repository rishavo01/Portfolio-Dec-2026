export interface MarqueeBox {
  startX: number;
  startY: number;
  currentX: number;
  currentY: number;
}

interface SelectionMarqueeProps {
  box: MarqueeBox | null;
}

export function SelectionMarquee({ box }: SelectionMarqueeProps) {
  if (!box) return null;

  const left = Math.min(box.startX, box.currentX);
  const top = Math.min(box.startY, box.currentY);
  const width = Math.abs(box.currentX - box.startX);
  const height = Math.abs(box.currentY - box.startY);

  if (width < 4 && height < 4) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed pointer-events-none z-20 rounded-[2px]"
      style={{
        left,
        top,
        width,
        height,
        backgroundColor: 'rgba(10, 132, 255, 0.14)',
        border: '1px solid rgba(10, 132, 255, 0.55)',
      }}
    />
  );
}
