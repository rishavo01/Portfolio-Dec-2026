import { useState } from 'react';
import { TECH_STACK_DATA } from '../../data/appsData';

export default function TechStackWindow() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedTech, setSelectedTech] = useState<{
    category: string;
    name: string;
    usage: string;
  }>({
    category: TECH_STACK_DATA[0].name,
    name: TECH_STACK_DATA[0].items[0].name,
    usage: TECH_STACK_DATA[0].items[0].usage,
  });

  const visibleCategories =
    selectedCategory === 'all'
      ? TECH_STACK_DATA
      : TECH_STACK_DATA.filter((c) => c.id === selectedCategory);

  return (
    <div className="flex h-full flex-col bg-[#ececeb] text-[13px] text-[#1d1d1f]">
      {/* Inspector header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.09] px-[14px] py-[10px]">
        <div className="flex items-center gap-[10px]">
          <img
            src={encodeURI('/assets/TECH STACK.webp')}
            onError={(e) => {
              e.currentTarget.src = encodeURI('/assets/TECH STACK.jpg');
            }}
            alt="Tech Stack"
            className="h-[38px] w-[38px] rounded-[2px] object-cover shadow-sm"
          />
          <div>
            <h3 className="text-[14px] font-bold text-[#1d1d1f]">Tech Stack</h3>
            <p className="text-[11.5px] text-[#55555a]">
              Tools &amp; infrastructure I use in production
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-[4px]">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`rounded-[3px] px-[8px] py-[3px] text-[11px] font-semibold cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#0a60ff] text-white'
                : 'bg-white/80 text-[#3a3a3c] hover:bg-white'
            }`}
          >
            All ({TECH_STACK_DATA.reduce((a, c) => a + c.items.length, 0)})
          </button>
          {TECH_STACK_DATA.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded-[3px] px-[8px] py-[3px] text-[11px] font-semibold cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#0a60ff] text-white'
                  : 'bg-white/80 text-[#3a3a3c] hover:bg-white'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Category table */}
      <div className="macos-scroll selectable-text flex-1 overflow-y-auto px-[14px] py-[12px] space-y-[10px]">
        {visibleCategories.map((cat) => (
          <section
            key={cat.id}
            className="rounded-[3px] bg-white px-[12px] py-[10px] shadow-[0_0_0_0.5px_rgba(0,0,0,0.08)]"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-[6px] border-b border-black/[0.06]">
              <h4 className="text-[12.5px] font-bold uppercase tracking-wide text-[#1d1d1f]">
                {cat.name}
              </h4>
              <span className="text-[11.5px] text-[#6e6e73]">{cat.summary}</span>
            </div>

            <div className="mt-[8px] flex flex-wrap gap-[6px]">
              {cat.items.map((tech) => {
                const isSelected = selectedTech.name === tech.name;
                return (
                  <button
                    key={tech.name}
                    type="button"
                    onClick={() =>
                      setSelectedTech({
                        category: cat.name,
                        name: tech.name,
                        usage: tech.usage,
                      })
                    }
                    className={`rounded-[3px] border px-[10px] py-[5px] text-[12px] font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#0a60ff] bg-[#eef4ff] text-[#0a45b5]'
                        : 'border-black/10 bg-[#fafaf9] text-[#1d1d1f] hover:border-black/25'
                    }`}
                  >
                    {tech.name}
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      {/* Bottom macOS System Info readout bar */}
      <div className="selectable-text border-t border-black/[0.09] bg-[#f5f5f3] px-[14px] py-[9px]">
        <div className="flex flex-wrap items-baseline gap-2">
          <span
            style={{ fontFamily: 'var(--font-mono)' }}
            className="text-[11px] font-semibold uppercase text-[#0a60ff]"
          >
            {selectedTech.category} / {selectedTech.name}
          </span>
        </div>
        <p className="mt-[2px] text-[12px] leading-[1.45] text-[#3a3a3c]">
          {selectedTech.usage}
        </p>
      </div>
    </div>
  );
}
