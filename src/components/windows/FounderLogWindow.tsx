import { FOUNDER_LOG_DATA } from '../../data/appsData';

export default function FounderLogWindow() {
  return (
    <div className="macos-scroll selectable-text h-full overflow-y-auto bg-[#fbfaf7] px-[22px] py-[18px] text-[13px] text-[#1c1c1e]">
      {/* Editorial masthead */}
      <header className="border-b-2 border-[#1c1c1e] pb-[12px]">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div
              style={{ fontFamily: 'var(--font-mono)' }}
              className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#6e6e73]"
            >
              Editorial Journal · Rishav Singh
            </div>
            <h3 className="mt-[2px] text-[20px] font-extrabold tracking-[-0.03em] text-[#111113]">
              {FOUNDER_LOG_DATA.masthead}
            </h3>
          </div>
          <img
            src={encodeURI('/assets/FOUNDER LOG.webp')}
            onError={(e) => {
              e.currentTarget.src = encodeURI('/assets/FOUNDER LOG.jpg');
            }}
            alt="Founder Log"
            className="h-[46px] w-[46px] shrink-0 rounded-[2px] object-cover shadow-sm"
          />
        </div>
        <p className="mt-[6px] text-[12.5px] text-[#55555a]">{FOUNDER_LOG_DATA.subtitle}</p>
      </header>

      {/* Chronological editorial timeline */}
      <div className="mt-[16px] space-y-[18px] pb-[8px]">
        {FOUNDER_LOG_DATA.entries.map((entry, idx) => (
          <article
            key={entry.id}
            className="relative pl-[20px] border-l border-black/15"
          >
            {/* Timeline dot */}
            <span
              aria-hidden="true"
              className="absolute -left-[4.5px] top-[5px] h-[8px] w-[8px] rounded-full bg-[#1c1c1e]"
            />

            <div className="flex flex-wrap items-center gap-[8px]">
              <span
                style={{ fontFamily: 'var(--font-mono)' }}
                className="text-[10.5px] font-semibold uppercase tracking-wider text-[#6e6e73]"
              >
                {entry.chapter}
              </span>
              <span className="text-black/25">·</span>
              <span
                style={{ fontFamily: 'var(--font-mono)' }}
                className="text-[10.5px] font-semibold uppercase tracking-wider text-[#0a60ff]"
              >
                {entry.tag}
              </span>
            </div>

            <h4 className="mt-[3px] text-[15px] font-bold tracking-[-0.015em] text-[#111113]">
              {entry.title}
            </h4>

            <div className="mt-[7px] space-y-[7px] text-[12.5px] leading-[1.65] text-[#2c2c2e]">
              {entry.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <blockquote className="mt-[10px] border-l-2 border-[#1c1c1e]/40 pl-[10px] text-[12px] italic text-[#55555a]">
              Lesson {idx + 1}: {entry.lesson}
            </blockquote>
          </article>
        ))}
      </div>
    </div>
  );
}
