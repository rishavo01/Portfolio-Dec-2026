import { useState } from 'react';
import { ChevronDown, ChevronRight, ExternalLink, Github } from 'lucide-react';
import { DESKTOP_ITEMS } from '../../data/desktopData';

interface ProjectWindowContentProps {
  itemId: string;
}

export default function ProjectWindowContent({ itemId }: ProjectWindowContentProps) {
  const item = DESKTOP_ITEMS.find((i) => i.id === itemId);
  const [detailsOpen, setDetailsOpen] = useState(true);
  const [previewOpen, setPreviewOpen] = useState(true);

  if (!item) return null;

  return (
    <div className="macos-scroll selectable-text h-full overflow-y-auto bg-[#ececeb] px-[14px] py-[12px] text-[13px] text-[#1d1d1f]">
      {/* Inspector header row */}
      <div className="flex items-center gap-[12px] pb-[10px]">
        <div
          className={`shrink-0 overflow-hidden rounded-[3px] flex items-center justify-center ${
            item.hasTransparency ? 'bg-white px-[6px] shadow-[0_0_0_0.5px_rgba(0,0,0,0.08)]' : 'bg-black/5 shadow-sm'
          }`}
          style={{
            width: item.shape === 'landscape' ? '78px' : item.shape === 'portrait' ? '40px' : '48px',
            height: '48px',
          }}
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
            className={item.hasTransparency ? 'max-h-[38px] max-w-full object-contain' : 'h-full w-full object-cover'}
          />
        </div>
        <div className="min-w-0">
          <h3 className="truncate text-[14px] font-bold leading-snug text-[#1d1d1f]">
            {item.title}
          </h3>
          <p className="truncate text-[13px] font-medium text-[#3a3a3c]">
            {item.subtitle}
          </p>
        </div>
      </div>

      {/* Crisp divider */}
      <div className="mb-[10px] h-[1px] w-full bg-black/[0.09]" />

      {/* Crisp white description card */}
      <div className="mb-[12px] rounded-[2px] bg-white px-[12px] py-[10px] leading-[1.48] text-[#5c5c60] shadow-[0_0_0_0.5px_rgba(0,0,0,0.06)]">
        {item.description.map((paragraph, i) => (
          <p key={i} className={i > 0 ? 'mt-[8px]' : ''}>
            {paragraph}
          </p>
        ))}
      </div>

      {/* Collapsible Details section */}
      <div className="mb-[10px]">
        <button
          type="button"
          onClick={() => setDetailsOpen((o) => !o)}
          className="flex items-center gap-[4px] py-[3px] text-[12px] font-semibold text-[#1d1d1f] hover:text-black cursor-pointer"
        >
          {detailsOpen ? (
            <ChevronDown className="h-[13px] w-[13px] text-[#6e6e73]" />
          ) : (
            <ChevronRight className="h-[13px] w-[13px] text-[#6e6e73]" />
          )}
          <span>Details:</span>
        </button>

        {detailsOpen && (
          <div className="mt-[4px] space-y-[6px] pl-[17px] text-[12.5px]">
            <div className="flex flex-wrap gap-x-2">
              <span className="font-semibold text-[#1d1d1f]">Type:</span>
              <span className="text-[#3a3a3c]">{item.category}</span>
            </div>

            {item.role && (
              <div className="flex flex-wrap gap-x-2">
                <span className="font-semibold text-[#1d1d1f]">Role:</span>
                <span className="text-[#3a3a3c]">
                  {item.role} · {item.year}
                </span>
              </div>
            )}

            {item.stack.length > 0 && (
              <div className="flex flex-wrap items-center gap-[5px] pt-[2px]">
                <span className="font-semibold text-[#1d1d1f] mr-1">Stack:</span>
                {item.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-[4px] bg-white/90 px-[7px] py-[1.5px] text-[11.5px] font-medium text-[#2c2c2e] shadow-[0_0_0_0.5px_rgba(0,0,0,0.1)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}

            {item.links && item.links.length > 0 && (
              <div className="flex flex-wrap items-center gap-[8px] pt-[4px]">
                {item.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-[5px] rounded-[5px] bg-[#0a60ff] px-[10px] py-[4px] text-[11.5px] font-medium text-white transition-colors hover:bg-[#0050e0]"
                  >
                    {link.kind === 'github' ? (
                      <Github className="h-[12px] w-[12px]" />
                    ) : (
                      <ExternalLink className="h-[12px] w-[12px]" />
                    )}
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Collapsible Preview section */}
      {item.previews && item.previews.length > 0 && (
        <div>
          <button
            type="button"
            onClick={() => setPreviewOpen((o) => !o)}
            className="flex items-center gap-[4px] py-[3px] text-[12px] font-semibold text-[#1d1d1f] hover:text-black cursor-pointer"
          >
            {previewOpen ? (
              <ChevronDown className="h-[13px] w-[13px] text-[#6e6e73]" />
            ) : (
              <ChevronRight className="h-[13px] w-[13px] text-[#6e6e73]" />
            )}
            <span>Preview:</span>
          </button>

          {previewOpen && (
            <div className="mt-[6px] space-y-[10px] pb-[6px]">
              {item.previews.map((preview, idx) => (
                <figure key={idx} className="overflow-hidden rounded-[6px]">
                  <img
                    src={preview.src}
                    alt={preview.alt}
                    loading="lazy"
                    decoding="async"
                    className={
                      item.hasTransparency
                        ? 'block w-full max-h-[200px] rounded-[6px] bg-white p-[24px] object-contain shadow-[0_1px_4px_rgba(0,0,0,0.08)]'
                        : 'block w-full rounded-[6px] object-cover shadow-[0_1px_4px_rgba(0,0,0,0.1)]'
                    }
                  />
                  {preview.caption && (
                    <figcaption className="mt-[6px] rounded-[2px] bg-white px-[10px] py-[6px] text-[12px] text-[#6e6e73]">
                      {preview.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
