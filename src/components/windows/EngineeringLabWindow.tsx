import { useState } from 'react';
import { Cpu, Layers } from 'lucide-react';
import { ENGINEERING_LAB_DATA } from '../../data/appsData';

export default function EngineeringLabWindow() {
  const [activeTrackId, setActiveTrackId] = useState(ENGINEERING_LAB_DATA.tracks[0].id);
  const [activeLayer, setActiveLayer] = useState(ENGINEERING_LAB_DATA.stackLayers[0].level);

  const track =
    ENGINEERING_LAB_DATA.tracks.find((t) => t.id === activeTrackId) ??
    ENGINEERING_LAB_DATA.tracks[0];

  return (
    <div className="macos-scroll-dark selectable-text flex h-full flex-col bg-[#16171b] text-[13px] text-[#e4e4e7]">
      {/* Workbench header */}
      <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#1d1f25] px-[14px] py-[10px]">
        <div className="flex items-center gap-[10px]">
          <img
            src={encodeURI('/assets/ENGINEERING LAB.webp')}
            onError={(e) => {
              e.currentTarget.src = encodeURI('/assets/ENGINEERING LAB.jpg');
            }}
            alt="Engineering Lab"
            className="h-[34px] w-[60px] rounded-[2px] object-cover border border-white/15"
          />
          <div>
            <h3 className="text-[13.5px] font-semibold text-white">Engineering Lab</h3>
            <p className="text-[11.5px] text-[#9ca3af]">
              Computer engineering, silicon, hardware &amp; applied AI
            </p>
          </div>
        </div>
        <Cpu className="h-[18px] w-[18px] text-emerald-400 shrink-0" />
      </div>

      <div className="macos-scroll-dark flex-1 overflow-y-auto px-[16px] py-[14px] space-y-[16px]">
        <p className="text-[12.5px] leading-[1.55] text-[#cbd5e1]">
          {ENGINEERING_LAB_DATA.intro}
        </p>

        {/* Explicit distinction between existing builds and future learning tracks */}
        <div className="rounded-[4px] border border-emerald-400/25 bg-emerald-500/[0.06] px-[12px] py-[10px]">
          <div
            style={{ fontFamily: 'var(--font-mono)' }}
            className="text-[10.5px] font-semibold uppercase tracking-wider text-emerald-300"
          >
            Existing Engineering Builds (vs. Future Learning Tracks Below)
          </div>
          <ul className="mt-[6px] space-y-[4px] text-[12px] text-[#e4e4e7]">
            {ENGINEERING_LAB_DATA.existingBuilds.map((item, idx) => (
              <li key={idx} className="flex items-start gap-[7px]">
                <span style={{ fontFamily: 'var(--font-mono)' }} className="text-emerald-400">
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Track selector tabs */}
        <div className="flex flex-wrap gap-[5px]">
          {ENGINEERING_LAB_DATA.tracks.map((t) => {
            const active = t.id === track.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTrackId(t.id)}
                className={`rounded-[3px] border px-[9px] py-[4px] text-[11.5px] font-medium transition-colors cursor-pointer ${
                  active
                    ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-200'
                    : 'border-white/10 bg-white/[0.02] text-[#a1a1aa] hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                <span style={{ fontFamily: 'var(--font-mono)' }} className="mr-[5px] opacity-70">
                  {t.code}
                </span>
                {t.title}
              </button>
            );
          })}
        </div>

        {/* Active track bench detail */}
        <div className="border border-white/10 bg-[#1c1e24] p-[14px] rounded-[4px]">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-[8px] border-b border-white/10">
            <div>
              <div
                style={{ fontFamily: 'var(--font-mono)' }}
                className="text-[10.5px] text-emerald-400"
              >
                {track.code}
              </div>
              <h4 className="text-[14.5px] font-semibold text-white">{track.title}</h4>
            </div>
            <span
              style={{ fontFamily: 'var(--font-mono)' }}
              className="rounded-[3px] border border-white/15 bg-white/[0.05] px-[7px] py-[2px] text-[10.5px] text-[#d4d4d8]"
            >
              {track.status}
            </span>
          </div>

          <p className="mt-[10px] text-[12.5px] leading-[1.6] text-[#d4d4d8]">
            {track.summary}
          </p>

          <ul className="mt-[10px] space-y-[5px]">
            {track.topics.map((topic, idx) => (
              <li key={idx} className="flex items-start gap-[8px] text-[12px] text-[#e4e4e7]">
                <span
                  style={{ fontFamily: 'var(--font-mono)' }}
                  className="text-emerald-400 select-none"
                >
                  &gt;
                </span>
                <span>{topic}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Interactive vertical computing stack explorer */}
        <div>
          <div className="mb-[8px] flex items-center gap-[6px] text-[11.5px] font-semibold uppercase tracking-wider text-[#a1a1aa]">
            <Layers className="h-[13px] w-[13px] text-emerald-400" />
            <span>Computing Abstraction Stack (Click a Layer)</span>
          </div>

          <div className="divide-y divide-white/[0.07] border border-white/10 rounded-[4px] overflow-hidden">
            {ENGINEERING_LAB_DATA.stackLayers.map((layer) => {
              const selected = activeLayer === layer.level;
              return (
                <button
                  key={layer.level}
                  type="button"
                  onClick={() => setActiveLayer(layer.level)}
                  className={`flex w-full flex-col sm:flex-row sm:items-center justify-between gap-1 px-[12px] py-[8px] text-left transition-colors cursor-pointer ${
                    selected ? 'bg-emerald-500/12 text-white' : 'bg-[#1a1c22] text-[#a1a1aa] hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="flex items-center gap-[10px]">
                    <span
                      style={{ fontFamily: 'var(--font-mono)' }}
                      className={`text-[11px] font-semibold ${
                        selected ? 'text-emerald-300' : 'text-[#71717a]'
                      }`}
                    >
                      {layer.level}
                    </span>
                    <span className="text-[12.5px] font-medium text-white">{layer.name}</span>
                  </div>
                  <span className="text-[11.5px] text-[#a1a1aa] sm:text-right">
                    {layer.note}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
