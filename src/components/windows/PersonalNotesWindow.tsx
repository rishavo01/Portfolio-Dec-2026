import { useState } from 'react';
import { Folder, Search } from 'lucide-react';
import { PERSONAL_NOTES_DATA, type PersonalNoteEntry } from '../../data/appsData';

const FOLDERS: Array<'All Notes' | PersonalNoteEntry['folder']> = [
  'All Notes',
  'Startups',
  'Engineering',
  'Discipline',
  'Reflections',
];

export default function PersonalNotesWindow() {
  const [activeFolder, setActiveFolder] = useState<'All Notes' | PersonalNoteEntry['folder']>('All Notes');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(PERSONAL_NOTES_DATA[0].id);

  const filtered = PERSONAL_NOTES_DATA.filter((note) => {
    const matchesFolder = activeFolder === 'All Notes' || note.folder === activeFolder;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      note.title.toLowerCase().includes(q) ||
      note.preview.toLowerCase().includes(q) ||
      note.paragraphs.some((p) => p.toLowerCase().includes(q));
    return matchesFolder && matchesQuery;
  });

  const activeNote =
    filtered.find((n) => n.id === selectedId) ?? filtered[0] ?? PERSONAL_NOTES_DATA[0];

  return (
    <div className="flex h-full flex-col sm:flex-row bg-white text-[13px] text-[#1d1d1f]">
      {/* Native macOS Notes left sidebar: folders + note list */}
      <aside className="flex sm:w-[232px] shrink-0 flex-col border-b sm:border-b-0 sm:border-r border-black/[0.09] bg-[#f5f4f0]">
        {/* Search bar */}
        <div className="border-b border-black/[0.07] p-[8px]">
          <div className="relative flex items-center">
            <Search className="pointer-events-none absolute left-[8px] h-[12px] w-[12px] text-[#8e8e93]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search notes"
              aria-label="Search personal notes"
              className="w-full rounded-[5px] border border-black/10 bg-white py-[4px] pl-[25px] pr-[8px] text-[12px] text-[#1d1d1f] outline-none focus:border-[#d99b00]"
            />
          </div>

          {/* Folder pills */}
          <div className="mt-[7px] flex flex-wrap gap-[4px]">
            {FOLDERS.map((folder) => {
              const selected = activeFolder === folder;
              return (
                <button
                  key={folder}
                  type="button"
                  onClick={() => setActiveFolder(folder)}
                  className={`inline-flex items-center gap-[4px] rounded-[4px] px-[6px] py-[2px] text-[11px] font-medium transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#e6b422]/25 text-[#7a5600]'
                      : 'text-[#6e6e73] hover:bg-black/[0.05]'
                  }`}
                >
                  <Folder className="h-[10px] w-[10px]" />
                  <span>{folder}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Notes list */}
        <div className="macos-scroll flex sm:flex-col overflow-x-auto sm:overflow-y-auto sm:flex-1 divide-x sm:divide-x-0 sm:divide-y divide-black/[0.06]">
          {filtered.length === 0 ? (
            <div className="p-[12px] text-[12px] text-[#8e8e93]">No matching notes.</div>
          ) : (
            filtered.map((note) => {
              const isSelected = note.id === activeNote.id;
              return (
                <button
                  key={note.id}
                  type="button"
                  onClick={() => setSelectedId(note.id)}
                  className={`w-[190px] sm:w-full shrink-0 px-[12px] py-[9px] text-left transition-colors cursor-pointer ${
                    isSelected ? 'bg-[#f6e3a1]/65' : 'hover:bg-black/[0.03]'
                  }`}
                >
                  <div className="truncate text-[12.5px] font-semibold text-[#1d1d1f]">
                    {note.title}
                  </div>
                  <div className="mt-[2px] line-clamp-1 text-[11.5px] text-[#6e6e73]">
                    {note.preview}
                  </div>
                  <div className="mt-[3px] text-[10.5px] font-medium text-[#9a7b2c]">
                    {note.folder}
                  </div>
                </button>
              );
            })
          )}
        </div>
      </aside>

      {/* Native macOS Notes editor canvas */}
      <article className="macos-scroll selectable-text flex-1 overflow-y-auto bg-[#fffefb] px-[20px] py-[16px]">
        <div className="flex items-center justify-between gap-2 pb-[8px] border-b border-black/[0.07]">
          <span className="text-[11px] font-medium text-[#8e8e93]">
            Personal Notes / {activeNote.folder}
          </span>
          <span className="rounded-[3px] bg-[#f5e7b8] px-[7px] py-[1px] text-[10.5px] font-semibold text-[#7a5600]">
            {activeNote.tag}
          </span>
        </div>

        <h3 className="mt-[14px] text-[17px] font-bold tracking-[-0.015em] text-[#1d1d1f]">
          {activeNote.title}
        </h3>

        <div className="mt-[10px] space-y-[10px] text-[13px] leading-[1.65] text-[#2c2c2e]">
          {activeNote.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className="mt-[16px] border-t border-black/[0.07] pt-[12px]">
          <h4 className="text-[11.5px] font-bold uppercase tracking-wider text-[#8e8e93]">
            Notes to Self
          </h4>
          <ul className="mt-[8px] space-y-[6px]">
            {activeNote.takeaways.map((t, i) => (
              <li key={i} className="flex items-start gap-[8px] text-[12.5px] leading-[1.5]">
                <span className="mt-[6px] h-[5px] w-[5px] shrink-0 rounded-full bg-[#d99b00]" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </div>
  );
}
