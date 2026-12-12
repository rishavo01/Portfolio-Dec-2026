import { useState } from 'react';
import { LayoutGrid, List, Search } from 'lucide-react';
import { DESKTOP_ITEMS } from '../../data/desktopData';
import { useDesktopStore } from '../../store/useDesktopStore';
import type { FinderCategory } from '../../types/desktop';

const CATEGORIES: { id: FinderCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'projects', label: 'Projects' },
  { id: 'engineering', label: 'Engineering' },
  { id: 'founder', label: 'Founder & Career' },
  { id: 'personal', label: 'Personal' },
];

export default function FinderWindowContent() {
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [category, setCategory] = useState<FinderCategory>('all');
  const [query, setQuery] = useState('');
  const openItem = useDesktopStore((s) => s.openItem);

  const filtered = DESKTOP_ITEMS.filter((item) => {
    const matchesCat =
      category === 'all' || (item.finderCategory ?? 'projects') === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.subtitle.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.stack.some((s) => s.toLowerCase().includes(q));
    return matchesCat && matchesQuery;
  });

  return (
    <div className="flex h-full flex-col bg-[#f5f5f4] text-[13px] text-[#1d1d1f]">
      {/* Finder toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.08] bg-[#ececeb] px-[12px] py-[7px]">
        <div className="flex items-center gap-[4px]">
          <button
            type="button"
            aria-label="Grid view"
            onClick={() => setView('grid')}
            className={`rounded-[5px] p-[5px] cursor-pointer ${
              view === 'grid' ? 'bg-black/10 text-[#1d1d1f]' : 'text-[#6e6e73] hover:bg-black/5'
            }`}
          >
            <LayoutGrid className="h-[14px] w-[14px]" />
          </button>
          <button
            type="button"
            aria-label="List view"
            onClick={() => setView('list')}
            className={`rounded-[5px] p-[5px] cursor-pointer ${
              view === 'list' ? 'bg-black/10 text-[#1d1d1f]' : 'text-[#6e6e73] hover:bg-black/5'
            }`}
          >
            <List className="h-[14px] w-[14px]" />
          </button>
          <span className="ml-2 text-[11.5px] font-medium text-[#6e6e73]">
            {filtered.length} of {DESKTOP_ITEMS.length} apps
          </span>
        </div>

        <div className="relative flex items-center">
          <Search className="pointer-events-none absolute left-[7px] h-[12px] w-[12px] text-[#8e8e93]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search apps & projects…"
            aria-label="Search Finder applications"
            className="w-[155px] sm:w-[195px] rounded-[6px] border border-black/10 bg-white/90 py-[3px] pl-[24px] pr-[8px] text-[12px] text-[#1d1d1f] outline-none focus:border-[#0a60ff]"
          />
        </div>
      </div>

      {/* Category strip organizing all desktop items cleanly */}
      <div className="flex items-center gap-[4px] overflow-x-auto border-b border-black/[0.07] bg-[#f4f4f2] px-[10px] py-[6px]">
        {CATEGORIES.map((cat) => {
          const active = category === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`shrink-0 rounded-[4px] px-[9px] py-[3px] text-[11.5px] font-semibold transition-colors cursor-pointer ${
                active
                  ? 'bg-[#0a60ff] text-white'
                  : 'text-[#48484a] hover:bg-black/[0.06]'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Finder body */}
      <div className="macos-scroll flex-1 overflow-y-auto bg-white p-[12px]">
        {filtered.length === 0 ? (
          <div className="flex h-full items-center justify-center text-[12.5px] text-[#8e8e93]">
            No applications match &ldquo;{query}&rdquo;.
          </div>
        ) : view === 'grid' ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-[10px]">
            {filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => openItem(item.id)}
                className="group flex flex-col items-center rounded-[6px] p-[8px] text-center transition-colors hover:bg-[#0a60ff]/10 cursor-pointer"
              >
                <div className="flex h-[56px] w-[76px] items-center justify-center">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    loading="lazy"
                    onError={(e) => {
                      if (item.fallbackThumbnail && e.currentTarget.dataset.fb !== '1') {
                        e.currentTarget.dataset.fb = '1';
                        e.currentTarget.src = item.fallbackThumbnail;
                      }
                    }}
                    className="max-h-[54px] max-w-[74px] rounded-[2px] object-contain shadow-sm transition-transform group-hover:scale-105"
                  />
                </div>
                <span className="mt-[6px] text-[11.5px] font-semibold leading-tight text-[#1d1d1f] group-hover:text-[#0a60ff]">
                  {item.title}
                </span>
                <span className="mt-[2px] text-[10px] text-[#8e8e93] line-clamp-1">
                  {item.subtitle}
                </span>
              </button>
            ))}
          </div>
        ) : (
          <div className="divide-y divide-black/[0.06]">
            {filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => openItem(item.id)}
                className="flex w-full items-center gap-[10px] rounded-[5px] px-[8px] py-[7px] text-left transition-colors hover:bg-[#0a60ff] hover:text-white group cursor-pointer"
              >
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  onError={(e) => {
                    if (item.fallbackThumbnail && e.currentTarget.dataset.fb !== '1') {
                      e.currentTarget.dataset.fb = '1';
                      e.currentTarget.src = item.fallbackThumbnail;
                    }
                  }}
                  className="h-[28px] w-[36px] shrink-0 rounded-[2px] object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[12.5px] font-semibold">{item.title}</div>
                  <div className="truncate text-[11px] text-[#6e6e73] group-hover:text-white/80">
                    {item.subtitle}
                  </div>
                </div>
                <span className="shrink-0 text-[10.5px] text-[#8e8e93] group-hover:text-white/80">
                  {item.finderCategory ?? 'project'}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
