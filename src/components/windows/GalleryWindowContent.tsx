import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { BIN_ITEMS, GALLERY_ITEMS } from '../../data/desktopData';
import { DockIconSvg } from '../DockIcons';

interface GalleryWindowContentProps {
  mode: 'gallery' | 'bin';
}

export default function GalleryWindowContent({ mode }: GalleryWindowContentProps) {
  const [previewOpen, setPreviewOpen] = useState(true);
  const isBin = mode === 'bin';
  const items = isBin ? BIN_ITEMS : GALLERY_ITEMS;

  return (
    <div className="macos-scroll selectable-text h-full overflow-y-auto bg-[#ececeb] px-[14px] py-[12px] text-[13px] text-[#1d1d1f]">
      {/* Exact bychudy.com Gallery / Bin of ideas header */}
      <div className="flex items-center gap-[10px] pb-[10px]">
        <div className="h-[42px] w-[42px] shrink-0">
          <DockIconSvg id={isBin ? 'dock-trash' : 'dock-gallery'} />
        </div>
        <div>
          <h3 className="text-[14px] font-bold leading-snug text-[#1d1d1f]">
            {isBin ? 'Bin of ideas' : 'Gallery'}
          </h3>
          <p className="text-[13px] font-medium text-[#3a3a3c]">
            {isBin ? 'Unrelated yet cool selection' : 'Lowkey documentation'}
          </p>
        </div>
      </div>

      <div className="mb-[8px] h-[1px] w-full bg-black/[0.09]" />

      <button
        type="button"
        onClick={() => setPreviewOpen((o) => !o)}
        className="mb-[8px] flex items-center gap-[4px] text-[12px] font-semibold text-[#1d1d1f] cursor-pointer"
      >
        {previewOpen ? (
          <ChevronDown className="h-[13px] w-[13px] text-[#6e6e73]" />
        ) : (
          <ChevronRight className="h-[13px] w-[13px] text-[#6e6e73]" />
        )}
        <span>Preview:</span>
      </button>

      {previewOpen && (
        <div className="space-y-[12px] pb-[8px]">
          {items.map((item, idx) => (
            <figure key={idx} className="overflow-hidden">
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="block w-full rounded-[6px] object-cover shadow-[0_1px_5px_rgba(0,0,0,0.1)]"
              />
              {item.caption && (
                <figcaption className="mt-[6px] rounded-[2px] bg-white px-[10px] py-[6px] text-[12px] text-[#5c5c60]">
                  {item.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      )}
    </div>
  );
}
