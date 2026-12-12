import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { RESEARCH_DATA, type ResearchItem } from '../../data/appsData';

export default function ResearchWindow() {
  const [statusFilter, setStatusFilter] = useState<'All' | ResearchItem['status']>('All');

  const items =
    statusFilter === 'All'
      ? RESEARCH_DATA.items
      : RESEARCH_DATA.items.filter((i) => i.status === statusFilter);

  return (
    <div className="macos-scroll selectable-text h-full overflow-y-auto bg-[#ececeb] px-[16px] py-[14px] text-[13px] text-[#1d1d1f]">
      {/* Dossier header */}
      <div className="flex items-center gap-[12px] pb-[10px] border-b border-black/[0.09]">
        <img
          src={encodeURI('/assets/RESEARCH.webp')}
          onError={(e) => {
            e.currentTarget.src = encodeURI('/assets/RESEARCH.jpg');
          }}
          alt="Research"
          className="h-[42px] w-[63px] shrink-0 rounded-[2px] object-cover shadow-sm"
        />
        <div>
          <h3 className="text-[14.5px] font-bold text-[#1d1d1f]">
            Research Interests &amp; Proposed Projects
          </h3>
          <p className="text-[12px] text-[#55555a]">
            Machine learning, semiconductor technology &amp; computer engineering
          </p>
        </div>
      </div>

      {/* Explicit academic transparency callout */}
      <div className="mt-[10px] flex items-start gap-[8px] border-l-2 border-[#1d1d1f] bg-white px-[12px] py-[9px] text-[12px] leading-[1.55] text-[#3a3a3c]">
        <BookOpen className="mt-[2px] h-[14px] w-[14px] shrink-0 text-[#1d1d1f]" />
        <div className="space-y-[3px]">
          <p>{RESEARCH_DATA.integrityNote}</p>
          <p className="text-[11.5px] font-semibold text-[#1d1d1f]">
            {RESEARCH_DATA.publishedStatus}
          </p>
        </div>
      </div>

      {/* Status filter */}
      <div className="mt-[12px] flex flex-wrap gap-[5px]">
        {(['All', 'Proposed Research', 'Ongoing Exploration', 'Research Interest'] as const).map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setStatusFilter(st)}
            className={`rounded-[3px] px-[9px] py-[3px] text-[11.5px] font-semibold transition-colors cursor-pointer ${
              statusFilter === st
                ? 'bg-[#1d1d1f] text-white'
                : 'bg-white text-[#3a3a3c] shadow-[0_0_0_0.5px_rgba(0,0,0,0.1)] hover:bg-[#f7f7f5]'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Research entries */}
      <div className="mt-[10px] space-y-[10px] pb-[6px]">
        {items.map((item) => (
          <article
            key={item.id}
            className="rounded-[2px] bg-white px-[14px] py-[12px] shadow-[0_0_0_0.5px_rgba(0,0,0,0.08)]"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <div
                  style={{ fontFamily: 'var(--font-mono)' }}
                  className="text-[10.5px] uppercase tracking-wide text-[#6e6e73]"
                >
                  {item.domain}
                </div>
                <h4 className="mt-[2px] text-[14px] font-bold text-[#1d1d1f]">
                  {item.title}
                </h4>
              </div>
              <span
                className={`shrink-0 rounded-[3px] px-[7px] py-[2px] text-[10.5px] font-semibold ${
                  item.status === 'Proposed Research'
                    ? 'bg-[#eef4ff] text-[#0a45b5] border border-[#0a60ff]/25'
                    : item.status === 'Ongoing Exploration'
                      ? 'bg-[#eefaf0] text-[#176428] border border-[#27c93f]/30'
                      : 'bg-[#f4f4f2] text-[#48484a] border border-black/10'
                }`}
              >
                {item.status}
              </span>
            </div>

            <p className="mt-[7px] text-[12.5px] leading-[1.6] text-[#3a3a3c]">
              {item.summary}
            </p>

            <div className="mt-[9px] border-t border-black/[0.06] pt-[7px]">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-[#6e6e73]">
                Questions I am exploring
              </div>
              <ul className="mt-[4px] space-y-[3px] pl-[15px] list-disc text-[12px] leading-[1.5] text-[#48484a]">
                {item.questions.map((q, idx) => (
                  <li key={idx}>{q}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
