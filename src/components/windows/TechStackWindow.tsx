import { useMemo, useState } from 'react';
import { ArrowUpRight, RotateCcw, Search, X } from 'lucide-react';
import {
  ALL_TECH_ITEMS,
  EXPERIENCE_META,
  TECH_STACK_CATEGORIES,
  type TechEntry,
  type TechExperienceLevel,
} from '../../data/techStackData';
import { useDesktopStore } from '../../store/useDesktopStore';

type LevelFilter = 'all' | TechExperienceLevel;

export default function TechStackWindow() {
  const [activeCategoryId, setActiveCategoryId] = useState<string>('all');
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('all');
  const [query, setQuery] = useState('');
  const [selectedKey, setSelectedKey] = useState<string>(
    `${TECH_STACK_CATEGORIES[0].id}:${TECH_STACK_CATEGORIES[0].items[1].id}`
  );

  const openItem = useDesktopStore((s) => s.openItem);

  const normalizedQuery = query.trim().toLowerCase();

  // Compute level counts within the active category + search query
  const levelCounts = useMemo(() => {
    const base = ALL_TECH_ITEMS.filter((t) => {
      const catMatch = activeCategoryId === 'all' || t.categoryId === activeCategoryId;
      const qMatch =
        !normalizedQuery ||
        t.name.toLowerCase().includes(normalizedQuery) ||
        t.purpose.toLowerCase().includes(normalizedQuery) ||
        t.categoryName.toLowerCase().includes(normalizedQuery);
      return catMatch && qMatch;
    });
    return {
      all: base.length,
      'currently-using': base.filter((t) => t.level === 'currently-using').length,
      familiar: base.filter((t) => t.level === 'familiar').length,
      exploring: base.filter((t) => t.level === 'exploring').length,
    };
  }, [activeCategoryId, normalizedQuery]);

  // Compute category counts honoring search + level filter
  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const cat of TECH_STACK_CATEGORIES) {
      map[cat.id] = cat.items.filter((item) => {
        const levelOk = levelFilter === 'all' || item.level === levelFilter;
        const qOk =
          !normalizedQuery ||
          item.name.toLowerCase().includes(normalizedQuery) ||
          item.purpose.toLowerCase().includes(normalizedQuery) ||
          cat.name.toLowerCase().includes(normalizedQuery);
        return levelOk && qOk;
      }).length;
    }
    return map;
  }, [levelFilter, normalizedQuery]);

  const filteredList = useMemo(() => {
    return ALL_TECH_ITEMS.filter((item) => {
      const catOk = activeCategoryId === 'all' || item.categoryId === activeCategoryId;
      const levelOk = levelFilter === 'all' || item.level === levelFilter;
      const qOk =
        !normalizedQuery ||
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.purpose.toLowerCase().includes(normalizedQuery) ||
        item.usage.toLowerCase().includes(normalizedQuery) ||
        item.categoryName.toLowerCase().includes(normalizedQuery);
      return catOk && levelOk && qOk;
    });
  }, [activeCategoryId, levelFilter, normalizedQuery]);

  const selectedItem = useMemo(() => {
    const found = filteredList.find((i) => `${i.categoryId}:${i.id}` === selectedKey);
    return found ?? filteredList[0] ?? null;
  }, [filteredList, selectedKey]);

  const activeCategoryObj =
    activeCategoryId === 'all'
      ? null
      : TECH_STACK_CATEGORIES.find((c) => c.id === activeCategoryId) ?? null;

  const handleListKeyDown = (e: React.KeyboardEvent) => {
    if (filteredList.length === 0 || !selectedItem) return;
    const currentIdx = filteredList.findIndex(
      (i) => `${i.categoryId}:${i.id}` === `${selectedItem.categoryId}:${selectedItem.id}`
    );
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = filteredList[Math.min(currentIdx + 1, filteredList.length - 1)];
      setSelectedKey(`${next.categoryId}:${next.id}`);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = filteredList[Math.max(currentIdx - 1, 0)];
      setSelectedKey(`${prev.categoryId}:${prev.id}`);
    }
  };

  const resetFilters = () => {
    setActiveCategoryId('all');
    setLevelFilter('all');
    setQuery('');
  };

  return (
    <div className="flex h-full flex-col bg-[#ececeb] text-[12.5px] text-[#1d1d1f]">
      {/* Top toolbar: search + experience classification filters */}
      <div className="flex flex-wrap items-center justify-between gap-[8px] border-b border-black/[0.09] bg-[#f1f1ef] px-[12px] py-[8px]">
        <div className="relative flex items-center flex-1 min-w-[180px] max-w-[290px]">
          <Search className="pointer-events-none absolute left-[8px] h-[12px] w-[12px] text-[#8e8e93]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${ALL_TECH_ITEMS.length} technologies…`}
            aria-label="Search technologies"
            className="w-full rounded-[5px] border border-black/12 bg-white py-[4px] pl-[25px] pr-[24px] text-[12px] text-[#1d1d1f] outline-none focus:border-[#0a60ff]"
          />
          {query && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setQuery('')}
              className="absolute right-[6px] text-[#8e8e93] hover:text-[#1d1d1f] cursor-pointer"
            >
              <X className="h-[12px] w-[12px]" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-[4px]" role="group" aria-label="Filter by experience level">
          {(
            [
              { id: 'all', label: 'All' },
              { id: 'currently-using', label: 'Currently Using' },
              { id: 'familiar', label: 'Familiar With' },
              { id: 'exploring', label: 'Currently Exploring' },
            ] as const
          ).map((pill) => {
            const active = levelFilter === pill.id;
            const count = levelCounts[pill.id];
            const dotColor =
              pill.id === 'all' ? undefined : EXPERIENCE_META[pill.id].dot;
            return (
              <button
                key={pill.id}
                type="button"
                onClick={() => setLevelFilter(pill.id)}
                className={`inline-flex items-center gap-[5px] rounded-[4px] border px-[8px] py-[3px] text-[11px] font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'border-[#1d1d1f] bg-[#1d1d1f] text-white'
                    : 'border-black/10 bg-white text-[#3a3a3c] hover:bg-[#f7f7f5]'
                }`}
              >
                {dotColor && (
                  <span
                    aria-hidden="true"
                    className="h-[6px] w-[6px] rounded-full shrink-0"
                    style={{ backgroundColor: dotColor }}
                  />
                )}
                <span>{pill.label}</span>
                <span className={active ? 'text-white/70' : 'text-[#8e8e93]'}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main 3-part macOS Library body: Category sidebar + Technology list + Detail inspector */}
      <div className="flex flex-1 min-h-0 flex-col md:flex-row overflow-hidden">
        {/* Category sidebar */}
        <aside
          aria-label="Technology categories"
          className="macos-scroll flex md:w-[196px] shrink-0 flex-row md:flex-col overflow-x-auto md:overflow-y-auto border-b md:border-b-0 md:border-r border-black/[0.08] bg-[#f4f4f2] p-[6px] gap-[2px]"
        >
          <button
            type="button"
            onClick={() => setActiveCategoryId('all')}
            className={`flex shrink-0 items-center justify-between gap-2 rounded-[4px] px-[8px] py-[5px] text-left text-[11.5px] transition-colors cursor-pointer ${
              activeCategoryId === 'all'
                ? 'bg-[#0a60ff] font-semibold text-white'
                : 'font-medium text-[#2c2c2e] hover:bg-black/[0.05]'
            }`}
          >
            <span className="truncate">All Categories</span>
            <span
              className={`text-[10.5px] ${
                activeCategoryId === 'all' ? 'text-white/80' : 'text-[#8e8e93]'
              }`}
            >
              {Object.values(categoryCounts).reduce((a, b) => a + b, 0)}
            </span>
          </button>

          {TECH_STACK_CATEGORIES.map((cat) => {
            const active = activeCategoryId === cat.id;
            const count = categoryCounts[cat.id];
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategoryId(cat.id)}
                className={`flex shrink-0 items-center justify-between gap-2 rounded-[4px] px-[8px] py-[5px] text-left text-[11.5px] transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0a60ff] font-semibold text-white'
                    : count === 0
                      ? 'font-normal text-[#a1a1a6] hover:bg-black/[0.03]'
                      : 'font-medium text-[#2c2c2e] hover:bg-black/[0.05]'
                }`}
              >
                <span className="truncate">{cat.shortName}</span>
                <span
                  className={`text-[10.5px] ${
                    active ? 'text-white/80' : 'text-[#8e8e93]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </aside>

        {/* Center technology list */}
        <div
          className="macos-scroll flex-1 min-h-0 overflow-y-auto bg-white"
          tabIndex={0}
          onKeyDown={handleListKeyDown}
          aria-label="Technology list"
        >
          {/* Context subheader */}
          <div className="sticky top-0 z-10 flex items-center justify-between gap-2 border-b border-black/[0.07] bg-[#fafaf9]/95 backdrop-blur-sm px-[12px] py-[7px]">
            <div className="min-w-0">
              <div className="truncate text-[12px] font-bold text-[#1d1d1f]">
                {activeCategoryObj ? activeCategoryObj.name : 'All Engineering Technologies'}
              </div>
              <div className="truncate text-[11px] text-[#6e6e73]">
                {activeCategoryObj
                  ? activeCategoryObj.summary
                  : `${TECH_STACK_CATEGORIES.length} categories · ${filteredList.length} shown`}
              </div>
            </div>
            <span
              style={{ fontFamily: 'var(--font-mono)' }}
              className="shrink-0 text-[10.5px] text-[#6e6e73]"
            >
              {filteredList.length} items
            </span>
          </div>

          {filteredList.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
              <p className="text-[13px] font-semibold text-[#1d1d1f]">
                No matching technologies
              </p>
              <p className="mt-[4px] text-[12px] text-[#6e6e73]">
                Try a different keyword or clear the active category/level filters.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-[10px] inline-flex items-center gap-[5px] rounded-[4px] bg-[#0a60ff] px-[10px] py-[4px] text-[11.5px] font-semibold text-white hover:bg-[#0050e0] cursor-pointer"
              >
                <RotateCcw className="h-[11px] w-[11px]" />
                <span>Reset Filters</span>
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-black/[0.05]">
              {filteredList.map((tech) => {
                const key = `${tech.categoryId}:${tech.id}`;
                const isSelected =
                  selectedItem && `${selectedItem.categoryId}:${selectedItem.id}` === key;
                const meta = EXPERIENCE_META[tech.level];

                return (
                  <li key={key}>
                    <button
                      type="button"
                      onClick={() => setSelectedKey(key)}
                      className={`flex w-full items-center gap-[10px] px-[12px] py-[8px] text-left transition-colors cursor-pointer ${
                        isSelected ? 'bg-[#eef4ff]' : 'hover:bg-[#f7f7f5]'
                      }`}
                    >
                      <TechLogoBadge tech={tech} size="sm" />

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-[6px]">
                          <span className="truncate text-[12.5px] font-semibold text-[#1d1d1f]">
                            {tech.name}
                          </span>
                          {activeCategoryId === 'all' && (
                            <span className="hidden sm:inline truncate text-[10.5px] text-[#8e8e93]">
                              · {tech.categoryName}
                            </span>
                          )}
                        </div>
                        <div className="truncate text-[11px] text-[#6e6e73]">
                          {tech.purpose}
                        </div>
                      </div>

                      <span
                        className={`shrink-0 inline-flex items-center gap-[4px] rounded-[3px] border px-[6px] py-[1.5px] text-[10px] font-semibold ${meta.badgeClass}`}
                      >
                        <span
                          className="h-[5px] w-[5px] rounded-full"
                          style={{ backgroundColor: meta.dot }}
                        />
                        <span className="hidden sm:inline">{meta.label}</span>
                        <span className="sm:hidden">{meta.shortLabel}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Right / Bottom detail inspector */}
        {selectedItem && (
          <aside className="macos-scroll selectable-text md:w-[235px] shrink-0 overflow-y-auto border-t md:border-t-0 md:border-l border-black/[0.08] bg-[#f8f8f6] p-[12px]">
            <div className="flex items-center gap-[10px] pb-[10px] border-b border-black/[0.07]">
              <TechLogoBadge tech={selectedItem} size="md" />
              <div className="min-w-0">
                <h4 className="truncate text-[13.5px] font-bold text-[#1d1d1f]">
                  {selectedItem.name}
                </h4>
                <div className="truncate text-[11px] text-[#6e6e73]">
                  {selectedItem.categoryName}
                </div>
              </div>
            </div>

            <div className="mt-[10px]">
              <span
                className={`inline-flex items-center gap-[5px] rounded-[3px] border px-[7px] py-[2px] text-[10.5px] font-semibold ${EXPERIENCE_META[selectedItem.level].badgeClass}`}
              >
                <span
                  className="h-[6px] w-[6px] rounded-full"
                  style={{ backgroundColor: EXPERIENCE_META[selectedItem.level].dot }}
                />
                {EXPERIENCE_META[selectedItem.level].label}
              </span>
            </div>

            <div className="mt-[10px]">
              <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#8e8e93]">
                Purpose
              </div>
              <p className="mt-[3px] text-[12px] leading-[1.5] text-[#2c2c2e]">
                {selectedItem.purpose}
              </p>
            </div>

            <div className="mt-[10px]">
              <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#8e8e93]">
                {selectedItem.level === 'exploring'
                  ? 'Why I Am Exploring It'
                  : 'How I Use It'}
              </div>
              <p className="mt-[3px] text-[12px] leading-[1.5] text-[#3a3a3c]">
                {selectedItem.usage}
              </p>
            </div>

            {selectedItem.projects && selectedItem.projects.length > 0 && (
              <div className="mt-[12px] border-t border-black/[0.07] pt-[10px]">
                <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#8e8e93]">
                  Related Applications
                </div>
                <div className="mt-[6px] flex flex-wrap gap-[5px]">
                  {selectedItem.projects.map((proj) => (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => openItem(proj.id)}
                      className="inline-flex items-center gap-[3px] rounded-[3px] border border-black/12 bg-white px-[7px] py-[3px] text-[11px] font-semibold text-[#1d1d1f] transition-colors hover:border-[#0a60ff] hover:text-[#0a60ff] cursor-pointer"
                    >
                      <span>{proj.label}</span>
                      <ArrowUpRight className="h-[11px] w-[11px]" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </aside>
        )}
      </div>
    </div>
  );
}

function TechLogoBadge({ tech, size }: { tech: TechEntry; size: 'sm' | 'md' }) {
  const dim = size === 'md' ? 'h-[34px] w-[34px] text-[11px]' : 'h-[26px] w-[26px] text-[9.5px]';
  return (
    <span
      aria-hidden="true"
      style={{
        backgroundColor: `${tech.color}16`,
        color: tech.color,
        borderColor: `${tech.color}38`,
        fontFamily: 'var(--font-mono)',
      }}
      className={`inline-flex shrink-0 items-center justify-center rounded-[4px] border font-bold tracking-tight ${dim}`}
    >
      {tech.mark}
    </span>
  );
}
