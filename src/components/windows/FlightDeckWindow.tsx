import { useState } from 'react';
import { Compass, Gauge, Plane, ShieldCheck } from 'lucide-react';
import { FLIGHT_DECK_DATA } from '../../data/appsData';

export default function FlightDeckWindow() {
  const [selectedId, setSelectedId] = useState(FLIGHT_DECK_DATA.systems[0].id);
  const [activeTab, setActiveTab] = useState<'systems' | 'operations'>('systems');
  const activeSystem =
    FLIGHT_DECK_DATA.systems.find((s) => s.id === selectedId) ??
    FLIGHT_DECK_DATA.systems[0];

  return (
    <div className="macos-scroll-dark selectable-text flex h-full flex-col bg-[#14171d] text-[13px] text-[#e5e7eb]">
      {/* Avionics top strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#1b1f27] px-[14px] py-[10px]">
        <div className="flex items-center gap-[10px]">
          <img
            src={encodeURI('/assets/FLIGHT DECK.jpg')}
            alt="Flight Deck"
            className="h-[34px] w-[51px] rounded-[2px] object-cover border border-white/15"
          />
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-[13.5px] font-semibold tracking-tight text-white">
                Flight Deck
              </h3>
              <span
                style={{ fontFamily: 'var(--font-mono)' }}
                className="rounded-[3px] border border-amber-400/30 bg-amber-400/10 px-[6px] py-[1px] text-[10px] font-medium uppercase tracking-wider text-amber-300"
              >
                Hobby · Enthusiast
              </span>
            </div>
            <p className="text-[11.5px] text-[#9ca3af]">
              Aircraft engineering, cockpit systems &amp; flight operations
            </p>
          </div>
        </div>

        <div className="flex items-center gap-[4px] rounded-[5px] bg-black/30 p-[3px]">
          <button
            type="button"
            onClick={() => setActiveTab('systems')}
            className={`rounded-[4px] px-[9px] py-[3px] text-[11.5px] font-medium transition-colors cursor-pointer ${
              activeTab === 'systems'
                ? 'bg-[#2a3140] text-white'
                : 'text-[#9ca3af] hover:text-white'
            }`}
          >
            Cockpit Systems
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('operations')}
            className={`rounded-[4px] px-[9px] py-[3px] text-[11.5px] font-medium transition-colors cursor-pointer ${
              activeTab === 'operations'
                ? 'bg-[#2a3140] text-white'
                : 'text-[#9ca3af] hover:text-white'
            }`}
          >
            Flight Ops Notes
          </button>
        </div>
      </div>

      <div className="macos-scroll-dark flex-1 overflow-y-auto px-[16px] py-[14px] space-y-[14px]">
        {/* Explicit enthusiast note */}
        <div className="border-l-2 border-amber-400/70 bg-white/[0.03] px-[12px] py-[8px] text-[12px] leading-[1.5] text-[#cbd5e1]">
          {FLIGHT_DECK_DATA.disclaimer}
        </div>

        <p className="leading-[1.55] text-[#d1d5db]">{FLIGHT_DECK_DATA.intro}</p>

        {activeTab === 'systems' ? (
          <div className="grid grid-cols-1 md:grid-cols-[210px_1fr] gap-[12px]">
            {/* Subsystem list */}
            <div className="space-y-[4px]">
              <div
                style={{ fontFamily: 'var(--font-mono)' }}
                className="mb-[6px] text-[10.5px] uppercase tracking-wider text-[#6b7280]"
              >
                Inspect Subsystem
              </div>
              {FLIGHT_DECK_DATA.systems.map((sys) => {
                const selected = sys.id === activeSystem.id;
                return (
                  <button
                    key={sys.id}
                    type="button"
                    onClick={() => setSelectedId(sys.id)}
                    className={`flex w-full items-center justify-between gap-2 rounded-[4px] border px-[10px] py-[7px] text-left transition-colors cursor-pointer ${
                      selected
                        ? 'border-sky-400/50 bg-sky-500/12 text-white'
                        : 'border-white/[0.07] bg-white/[0.02] text-[#cbd5e1] hover:bg-white/[0.05]'
                    }`}
                  >
                    <span className="truncate text-[12px] font-medium">{sys.name}</span>
                    <span
                      style={{ fontFamily: 'var(--font-mono)' }}
                      className={`shrink-0 text-[10px] ${
                        selected ? 'text-sky-300' : 'text-[#6b7280]'
                      }`}
                    >
                      {sys.code}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active subsystem detail + clean PFD instrument schematic */}
            <div className="flex flex-col justify-between border border-white/10 bg-[#191e28] p-[14px] rounded-[4px]">
              <div>
                <div className="flex items-center justify-between gap-2 pb-[8px] border-b border-white/10">
                  <div>
                    <div
                      style={{ fontFamily: 'var(--font-mono)' }}
                      className="text-[10.5px] uppercase tracking-wider text-sky-400"
                    >
                      {activeSystem.code} · {activeSystem.area}
                    </div>
                    <h4 className="mt-[2px] text-[14px] font-semibold text-white">
                      {activeSystem.name}
                    </h4>
                  </div>
                  <Gauge className="h-[18px] w-[18px] text-sky-400/80 shrink-0" />
                </div>

                <p className="mt-[10px] text-[12.5px] leading-[1.55] text-[#d1d5db]">
                  {activeSystem.summary}
                </p>

                <div className="mt-[12px] border-t border-white/10 pt-[10px]">
                  <div
                    style={{ fontFamily: 'var(--font-mono)' }}
                    className="text-[10px] uppercase tracking-wider text-emerald-400"
                  >
                    Why it fascinates me as an engineer
                  </div>
                  <p className="mt-[4px] text-[12.5px] leading-[1.55] text-[#e5e7eb]">
                    {activeSystem.engineeringAngle}
                  </p>
                </div>
              </div>

              {/* Minimalist schematic attitude/horizon strip */}
              <div className="mt-[14px] flex items-center justify-between border-t border-white/10 pt-[10px]">
                <svg
                  viewBox="0 0 180 42"
                  className="h-[36px] w-[155px]"
                  aria-hidden="true"
                >
                  <rect x="1" y="1" width="178" height="40" rx="3" fill="#0f131a" stroke="#2d3748" />
                  <rect x="2" y="2" width="176" height="19" fill="#183a5a" opacity="0.55" />
                  <rect x="2" y="21" width="176" height="19" fill="#4a3420" opacity="0.45" />
                  <line x1="12" y1="21" x2="168" y2="21" stroke="#e2e8f0" strokeWidth="1" />
                  <line x1="68" y1="13" x2="112" y2="13" stroke="#94a3b8" strokeWidth="0.9" />
                  <line x1="76" y1="29" x2="104" y2="29" stroke="#94a3b8" strokeWidth="0.9" />
                  <path d="M74 21 H85 L90 25 L95 21 H106" fill="none" stroke="#fbbf24" strokeWidth="1.8" />
                </svg>
                <div
                  style={{ fontFamily: 'var(--font-mono)' }}
                  className="text-right text-[10px] leading-[1.45] text-[#9ca3af]"
                >
                  <div>MODE: ENTHUSIAST LOG</div>
                  <div className="text-emerald-400">SYS: {activeSystem.code}</div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-[10px]">
            <div className="flex items-center gap-2 text-[12px] font-semibold text-white">
              <Compass className="h-[15px] w-[15px] text-sky-400" />
              <span>What Aviation Operations Teach Software Engineering</span>
            </div>
            <ul className="space-y-[8px]">
              {FLIGHT_DECK_DATA.operationsNotes.map((note, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-[10px] border border-white/10 bg-white/[0.025] px-[12px] py-[10px] rounded-[4px]"
                >
                  <ShieldCheck className="mt-[2px] h-[14px] w-[14px] shrink-0 text-emerald-400" />
                  <span className="text-[12.5px] leading-[1.5] text-[#e5e7eb]">{note}</span>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-2 pt-[4px] text-[11.5px] text-[#9ca3af]">
              <Plane className="h-[13px] w-[13px] text-amber-300" />
              <span>Strictly a personal fascination with aerospace systems, avionics design, and airmanship discipline.</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
