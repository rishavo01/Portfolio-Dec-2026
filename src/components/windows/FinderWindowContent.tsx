import { useState } from 'react';
import { LayoutGrid, List, Search } from 'lucide-react';
import { DESKTOP_ITEMS } from '../../data/desktopData';
import { useDesktopStore } from '../../store/useDesktopStore';

export default function FinderWindowContent() {
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [query, setQuery] = useState('');
  const openItem = useDesktopStore((s) => s.openItem);

  const filtered = DESKTOP_ITEMS.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase()) ||
      item.stack.some((s) => s.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div className="flex h-full flex-col bg-[#f5f5f4] text-[13px] text-[#1d1d1f]">
      {/* Finder toolbar */}
      <div className="flex items-center justify-between gap-2 border-b border-black/[0.08] bg-[#ececeb] px-[12px] py-[7px]">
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
            {filtered.length} items
          </span>
        </div>

        <div className="relative flex items-center">
          <Search className="pointer-events-none absolute left-[7px] h-[12px] w-[12px] text-[#8e8e93]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter…"
            aria-label="Filter items"
            className="w-[140px] sm:w-[175px] rounded-[6px] border border-black/10 bg-white/90 py-[3px] pl-[24px] pr-[8px] text-[12px] text-[#1d1d1f] outline-none focus:border-[#0a60ff]"
          />
        </div>
      </div>

      {/* Finder body */}
      <div className="macos-scroll flex-1 overflow-y-auto bg-white p-[12px]">
        {view === 'grid' ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-[12px]">
            {filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => openItem(item.id)}
                className="group flex flex-col items-center rounded-[8px] p-[8px] text-center transition-colors hover:bg-[#0a60ff]/10 cursor-pointer"
              >
                <div className="h-[58px] w-[58px] overflow-hidden rounded-[4px] bg-black/5 shadow-sm transition-transform group-hover:scale-105">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="mt-[6px] text-[12px] font-semibold text-[#1d1d1f] group-hover:text-[#0a60ff]">
                  {item.title}
                </span>
                <span className="text-[10.5px] text-[#8e8e93] line-clamp-1">
                  {item.year} · {item.subtitle}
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
                  className="h-[28px] w-[28px] shrink-0 rounded-[3px] object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[12.5px] font-semibold">{item.title}</div>
                  <div className="truncate text-[11px] text-[#6e6e73] group-hover:text-white/80">
                    {item.subtitle}
                  </div>
                </div>
                <span className="shrink-0 text-[11px] text-[#8e8e93] group-hover:text-white/80">
                  {item.year}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
