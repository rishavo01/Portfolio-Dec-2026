import { Check } from 'lucide-react';
import { NOTES_DATA, PROFILE } from '../../data/desktopData';
import { useDesktopStore } from '../../store/useDesktopStore';
import type { NotesTabId } from '../../types/desktop';

interface NotesWindowContentProps {
  windowId: string;
  activeTab: NotesTabId;
}

const TAB_ORDER: NotesTabId[] = [
  'about',
  'resume',
  'achievements',
  'certificates',
  'interests',
];

export default function NotesWindowContent({
  windowId,
  activeTab,
}: NotesWindowContentProps) {
  const setNotesTab = useDesktopStore((s) => s.setNotesTab);
  const current = NOTES_DATA[activeTab] ?? NOTES_DATA.about;

  return (
    <div className="flex h-full flex-col sm:flex-row bg-white text-[13px] text-[#1d1d1f]">
      {/* Authentic bychudy.com Apple Notes sidebar */}
      <aside
        aria-label="Notes sections"
        className="flex sm:w-[156px] shrink-0 flex-row sm:flex-col overflow-x-auto sm:overflow-y-auto border-b sm:border-b-0 sm:border-r border-black/[0.09] bg-[#f1f1ef] px-[8px] py-[8px] sm:py-[12px] gap-[3px]"
      >
        {TAB_ORDER.map((tabId) => {
          const tab = NOTES_DATA[tabId];
          const isSelected = tabId === activeTab;
          return (
            <button
              key={tabId}
              type="button"
              onClick={() => setNotesTab(windowId, tabId)}
              className={`flex shrink-0 items-center justify-between gap-2 rounded-[5px] px-[8px] py-[5px] text-left text-[12.5px] transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-black/[0.08] font-semibold text-[#1d1d1f]'
                  : 'font-medium text-[#3a3a3c] hover:bg-black/[0.04]'
              }`}
            >
              <span className="truncate">{tab.label}</span>
              <span className="text-[11.5px] font-medium text-[#8e8e93]">
                {tab.count}
              </span>
            </button>
          );
        })}
      </aside>

      {/* Main crisp white Notes document canvas */}
      <div className="macos-scroll selectable-text flex-1 overflow-y-auto bg-white px-[18px] py-[16px]">
        <p className="text-[13px] font-semibold leading-[1.45] text-[#1d1d1f]">
          {current.intro}
        </p>

        {activeTab === 'about' && (
          <p className="mt-[6px] text-[12px] font-medium text-[#6e6e73]">
            {PROFILE.tagline} — {PROFILE.location}
          </p>
        )}

        <h3 className="mt-[16px] mb-[10px] text-[13px] font-bold text-[#1d1d1f]">
          {current.heading}
        </h3>

        {/* Structured experience timeline when on Résumé tab */}
        {current.sections && (
          <div className="mb-[14px] space-y-[12px]">
            {current.sections.map((sec) => (
              <div
                key={sec.title}
                className="rounded-[6px] border border-black/[0.08] bg-[#fafaf9] p-[10px]"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="text-[12.5px] font-bold text-[#1d1d1f]">
                    {sec.title}
                  </h4>
                  <span className="text-[11px] font-medium text-[#8e8e93]">
                    {sec.period}
                  </span>
                </div>
                <p className="text-[11.5px] text-[#6e6e73]">{sec.subtitle}</p>
                <ul className="mt-[6px] space-y-[3px] pl-[14px] list-disc text-[12px] text-[#3a3a3c]">
                  {sec.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {/* Exact bychudy.com Apple Notes golden-yellow checklist */}
        <ul className="space-y-[6px]">
          {current.items.map((entry, idx) => (
            <li key={idx} className="flex items-start gap-[8px] leading-[1.4]">
              <span
                aria-hidden="true"
                className="mt-[2px] flex h-[15px] w-[15px] shrink-0 items-center justify-center rounded-full bg-[#f5b82e] text-white"
              >
                <Check className="h-[10px] w-[10px] stroke-[3]" />
              </span>
              <span className="text-[12.5px] font-medium text-[#1d1d1f]">
                {entry}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
