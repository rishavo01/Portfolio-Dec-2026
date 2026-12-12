import { useState } from 'react';
import { VISION_2030_DATA, type VisionPillar } from '../../data/appsData';

const HORIZONS: Array<'All' | VisionPillar['horizon']> = [
  'All',
  'Company',
  'Engineering',
  'Impact',
  'Foundation',
];

export default function Vision2030Window() {
  const [filter, setFilter] = useState<'All' | VisionPillar['horizon']>('All');

  const visiblePillars =
    filter === 'All'
      ? VISION_2030_DATA.pillars
      : VISION_2030_DATA.pillars.filter((p) => p.horizon === filter);

  return (
    <div className="macos-scroll selectable-text h-full overflow-y-auto bg-[#faf9f5] px-[20px] py-[18px] text-[13px] text-[#1c1c1e]">
      {/* Editorial header */}
      <div className="flex items-center gap-[14px] pb-[14px] border-b border-black/10">
        <img
          src={encodeURI('/assets/VISION 2030.webp')}
          onError={(e) => {
            e.currentTarget.src = encodeURI('/assets/VISION 2030.jpg');
          }}
          alt="Vision 2030"
          className="h-[52px] w-[52px] shrink-0 rounded-[2px] object-cover shadow-sm"
        />
        <div>
          <div
            style={{ fontFamily: 'var(--font-mono)' }}
            className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#6e6e73]"
          >
            Direction · 2026 — 2030
          </div>
          <h3 className="mt-[2px] text-[16px] font-bold tracking-[-0.02em] text-[#111113]">
            {VISION_2030_DATA.headline}
          </h3>
        </div>
      </div>

      <p className="mt-[14px] text-[13px] leading-[1.65] text-[#3a3a3c]">
        {VISION_2030_DATA.lead}
      </p>

      {/* Subtle horizon filter bar */}
      <div className="mt-[16px] flex flex-wrap items-center gap-[6px] border-y border-black/[0.08] py-[8px]">
        {HORIZONS.map((h) => (
          <button
            key={h}
            type="button"
            onClick={() => setFilter(h)}
            className={`rounded-[3px] px-[9px] py-[3px] text-[11.5px] font-medium transition-colors cursor-pointer ${
              filter === h
                ? 'bg-[#1c1c1e] text-white'
                : 'text-[#6e6e73] hover:bg-black/[0.06] hover:text-[#1c1c1e]'
            }`}
          >
            {h}
          </button>
        ))}
      </div>

      {/* Clean typographic list — no heavy cards */}
      <ol className="mt-[14px] divide-y divide-black/[0.08]">
        {visiblePillars.map((pillar, idx) => (
          <li key={pillar.id} className="py-[14px] first:pt-[4px]">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-[10px]">
                <span
                  style={{ fontFamily: 'var(--font-mono)' }}
                  className="text-[11px] font-semibold text-[#8e8e93]"
                >
                  0{idx + 1}
                </span>
                <h4 className="text-[14px] font-bold text-[#111113]">{pillar.title}</h4>
              </div>
              <span
                style={{ fontFamily: 'var(--font-mono)' }}
                className="text-[10.5px] uppercase tracking-wider text-[#6e6e73]"
              >
                {pillar.horizon}
              </span>
            </div>

            <p className="mt-[6px] pl-[24px] text-[12.5px] leading-[1.6] text-[#3a3a3c]">
              {pillar.statement}
            </p>

            <ul className="mt-[7px] space-y-[3px] pl-[38px] list-disc text-[12px] text-[#55555a]">
              {pillar.focusPoints.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
